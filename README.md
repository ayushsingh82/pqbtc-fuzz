# pqbtc-fuzz

Differential fuzzing and conformance harness for Bitcoin's post-quantum
signature schemes (ML-DSA / SLH-DSA, as defined in [BIP-360](https://github.com/bitcoin/bips)).

Built for the Galaxy Bitcoin Quantum Readiness Initiative's "formal security
audits" priority area: consensus-critical PQ signature code needs the same
fuzzing/differential-testing groundwork that `libsecp256k1` has had for a
decade, before a manual audit can meaningfully begin.

## Status

Milestone 1 (harness scaffolding + CI) in progress. Currently ships a
structural `StubBackend` so the fuzz targets, CI, and differential-comparison
plumbing all run end-to-end today. Real backends — `libbitcoinpqc` FFI
bindings, the BTQ P2MR testnet, NIST reference KAT vectors — plug into the
same `SigBackend` trait without changing the fuzz targets.

## Layout

- `crates/pqbtc-fuzz-core` — shared harness code: the `SigBackend` trait,
  per-scheme (`mldsa`, `slhdsa`) parameter sets and fuzz-case types, and the
  `differential` module used to compare backends' verdicts on the same input.
- `fuzz/` — `cargo-fuzz` / `libFuzzer` targets (`mldsa_verify`, `slhdsa_verify`).
- `.github/workflows/ci.yml` — build + test on every push/PR, plus a short
  timed fuzz smoke run per target to catch build breakage and immediate
  crashes.

## Running locally

```sh
# build + unit tests
cargo build --workspace --all-targets
cargo test --workspace

# fuzz (requires cargo-fuzz: `cargo install cargo-fuzz`, nightly toolchain)
cargo fuzz run mldsa_verify
cargo fuzz run slhdsa_verify
```

## Roadmap

- **Milestone 1 — Fuzzing harness + CI**: this scaffold, plus real
  `libbitcoinpqc` target integration.
- **Milestone 2 — Differential test suite**: `libbitcoinpqc` vs. BTQ P2MR
  testnet vs. NIST reference vectors, automated divergence reporting.
- **Milestone 3 — Public report**: recurring published findings, coverage
  metrics, and a public dashboard; confirmed issues go through responsible
  disclosure before public write-up.

## License

Dual-licensed under [MIT](LICENSE-MIT) or [Apache-2.0](LICENSE-APACHE), at
your option.
