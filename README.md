# pqbtc-fuzz

Differential fuzzing and conformance harness for Bitcoin's post-quantum
signature schemes — **ML-DSA** (FIPS 204 / Dilithium) and **SLH-DSA** (FIPS
205 / SPHINCS+), as defined in [BIP-360](https://github.com/bitcoin/bips).

Consensus-critical PQ signature code needs the same fuzzing and
differential-testing groundwork that `libsecp256k1` has had for a decade,
before a manual security audit can meaningfully begin. `pqbtc-fuzz` provides
that groundwork: structured fuzz targets, a pluggable backend abstraction,
and a differential-comparison engine that catches disagreement between
independent implementations rather than bugs in just one of them.

## Why differential fuzzing

A single fuzzer against a single implementation only tells you that
implementation doesn't crash on the inputs it happened to try. The more
dangerous class of bug in consensus-critical code is *semantic* divergence:
two conforming implementations that disagree on whether the same
`(pubkey, msg, sig)` triple is valid. If that ever happens on mainnet, it's
a consensus split. `pqbtc-fuzz` is built around comparing verdicts across
independent backends — real implementations, reference test vectors, and a
live testnet — on the exact same input, and flagging any disagreement as a
finding.

## Layout

```
pqbtc-fuzz/
├── crates/
│   └── pqbtc-fuzz-core/     # shared harness: SigBackend trait, per-scheme
│                             # parameter sets, fuzz-case types, differential
│                             # comparison engine
├── fuzz/                    # cargo-fuzz / libFuzzer targets
│   └── fuzz_targets/
│       ├── mldsa_verify.rs
│       └── slhdsa_verify.rs
├── frontend/                 # dashboard UI (Next.js) for browsing findings
├── .github/workflows/ci.yml  # build + test + timed fuzz smoke run per PR
└── Cargo.toml                 # workspace root
```

### `crates/pqbtc-fuzz-core`

The shared harness code that both the fuzz targets and the differential test
suite build on:

- **`SigBackend`** — the core trait a signature-verification backend must
  implement (`name()`, `verify(pubkey, msg, sig)`). Fuzz targets and the
  differential suite are written against this trait, not against any
  concrete crate, so swapping in a real backend never touches the fuzz
  targets themselves.
- **`mldsa` / `slhdsa`** — per-scheme parameter sets (`ML-DSA-44/65/87`,
  the SLH-DSA parameter sets) with their canonical FIPS public-key and
  signature lengths, plus `Arbitrary`-derived `FuzzCase` types used to
  generate structured fuzz input — including deliberately boundary-length
  and malformed inputs.
- **`differential`** — `compare()` runs the same input against every
  supplied backend and reports whether their verdicts agree. A
  `DivergenceReport` is the artifact a confirmed finding is built from.
- **`StubBackend`** — a structural-only placeholder (bounds checks, never
  real cryptography) that lets the harness, CI, and fuzz targets run
  end-to-end before real backends are wired in. Never treat it as a
  security backend.

### `fuzz/`

`cargo-fuzz` / `libFuzzer` targets, one per scheme:

- `mldsa_verify` — feeds structured `FuzzCase` input into ML-DSA
  verification. Malformed encodings and boundary-length inputs must return
  `Err`, never panic — a panic is itself a finding.
- `slhdsa_verify` — same contract for SLH-DSA.

### `frontend/`

A Next.js dashboard for browsing fuzz targets, run status, and findings —
stat tiles, a findings table, target cards per scheme, and per-target
status badges. See [`frontend/README.md`](frontend/README.md) for
frontend-specific setup.

## Running locally

### Harness + unit tests

```sh
cargo build --workspace --all-targets
cargo test --workspace
```

### Fuzzing

Requires `cargo-fuzz` (`cargo install cargo-fuzz`) and a nightly toolchain.

```sh
cargo fuzz run mldsa_verify
cargo fuzz run slhdsa_verify
```

### Dashboard

```sh
cd frontend
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## CI

Every push and pull request runs:

1. `cargo build --workspace --all-targets` + `cargo test --workspace`.
2. A short timed fuzz smoke run (`-max_total_time=60`) per target, to catch
   build breakage and immediate crashes without burning CI time on a full
   fuzzing campaign.

## Status

**Milestone 1 — Fuzzing harness + CI** *(in progress)*. The fuzz targets,
CI pipeline, and differential-comparison plumbing all run end-to-end today
against a structural `StubBackend`. Real backends —
[`libbitcoinpqc`](https://github.com/bitcoin/bitcoin) FFI bindings, the BTQ
P2MR testnet, and NIST reference KAT vectors — plug into the same
`SigBackend` trait without any change to the fuzz targets themselves.

## Roadmap

- **Milestone 1 — Fuzzing harness + CI**: this scaffold, plus real
  `libbitcoinpqc` target integration in place of the stub backend.
- **Milestone 2 — Differential test suite**: `libbitcoinpqc` vs. BTQ P2MR
  testnet vs. NIST reference vectors, with automated divergence reporting.
- **Milestone 3 — Public report**: recurring published findings, coverage
  metrics, and a public dashboard. Confirmed issues go through responsible
  disclosure before any public write-up.

## Contributing

Issues and PRs are welcome. If you're adding a new backend, implement
`SigBackend` in a new module under `crates/pqbtc-fuzz-core/src/` and wire it
into `differential::compare` — the fuzz targets themselves shouldn't need to
change.

## License

Dual-licensed under [MIT](LICENSE-MIT) or [Apache-2.0](LICENSE-APACHE), at
your option.
