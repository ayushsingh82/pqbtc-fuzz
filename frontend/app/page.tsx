import {
  AlertTriangle,
  BarChart3,
  Bug,
  Check,
  FileLock2,
  GitCompareArrows,
  Layers,
  Megaphone,
  ScrollText,
  ShieldAlert,
  X,
} from "lucide-react";
import { Eyebrow } from "@/components/Eyebrow";
import LightTunnel from "@/components/LightTunnel";

const STEPS = [
  {
    n: "01",
    title: "Fuzz",
    body: "Generate malformed encodings, boundary-length inputs, and malleable signatures with libFuzzer / cargo-fuzz.",
  },
  {
    n: "02",
    title: "Verify",
    body: "Run each case through the ML-DSA and SLH-DSA parsing and verification code paths.",
  },
  {
    n: "03",
    title: "Compare",
    body: "Differentially test libbitcoinpqc against the BTQ P2MR testnet and NIST reference vectors.",
  },
  {
    n: "04",
    title: "Report",
    body: "Publish coverage and confirmed divergences through responsible disclosure.",
  },
];

const COVERAGE = [
  {
    icon: Bug,
    title: "ML-DSA (Dilithium)",
    body: "Malformed encodings, invalid lattice points, and boundary-length inputs against FIPS 204.",
    filled: true,
  },
  {
    icon: ShieldAlert,
    title: "SLH-DSA (SPHINCS+)",
    body: "Malformed encodings, boundary-length inputs, and malleable signatures against FIPS 205.",
    filled: false,
  },
  {
    icon: GitCompareArrows,
    title: "Differential comparison",
    body: "libbitcoinpqc vs. the BTQ P2MR testnet vs. NIST reference vectors, flagged automatically.",
    filled: false,
  },
  {
    icon: BarChart3,
    title: "Public coverage reports",
    body: "A recurring published report of findings and coverage metrics — not a one-off audit.",
    filled: true,
  },
];

const COMPARISON = [
  ["No fuzzing coverage for PQ signature code paths", "libFuzzer targets for ML-DSA and SLH-DSA verification"],
  ["No cross-implementation consensus checking", "Automated divergence detection across implementations"],
  ["Findings stay private, if found at all", "Recurring public report with responsible disclosure"],
  ["A formal audit starts from zero groundwork", "Auditor-ready coverage metrics and vector counts"],
];

const WHY = [
  {
    icon: ScrollText,
    title: "BIP-360",
    body: "Defines ML-DSA and SLH-DSA as Bitcoin's candidate post-quantum signature schemes.",
  },
  {
    icon: AlertTriangle,
    title: "Consensus-critical",
    body: "A single divergent implementation on signature validity can split the network.",
  },
  {
    icon: Layers,
    title: "libsecp256k1 precedent",
    body: "A decade of fuzz and differential-testing infrastructure the PQ code paths still lack.",
  },
  {
    icon: Megaphone,
    title: "Responsible disclosure",
    body: "Confirmed issues are reported through appropriate channels before public write-up.",
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-24 sm:px-8 sm:py-32">
        <div className="pointer-events-none absolute inset-0">
          <LightTunnel />
        </div>
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="mb-8 inline-flex items-center gap-2 border border-highlight bg-highlight/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-highlight">
            Galaxy Bitcoin Quantum Readiness Initiative
          </div>
          <h1 className="font-display text-4xl font-black italic leading-[1.03] tracking-[-0.03em] text-box-text sm:text-5xl md:text-6xl">
            Differential fuzzing for
            <br />
            Bitcoin&rsquo;s post-quantum
            <br />
            <span className="text-highlight">signature implementations</span>
          </h1>
          <p className="mt-6 max-w-xl text-base text-box-text-muted sm:text-lg">
            An open-source fuzzing and differential-testing harness for ML-DSA
            and SLH-DSA (BIP-360) — surfacing the consensus-critical edge
            cases a formal audit needs to check.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="/dashboard"
              className="inline-flex h-12 items-center justify-center border border-highlight bg-highlight px-6 text-sm font-bold text-background transition-opacity hover:opacity-90"
            >
              View Dashboard →
            </a>
            <a
              href="#how-it-works"
              className="inline-flex h-12 items-center justify-center border border-box-border-strong px-6 text-sm font-bold text-box-text transition-colors hover:border-highlight"
            >
              See how it works
            </a>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-background px-6 py-20 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="font-display text-2xl font-black tracking-[-0.02em] text-box-text sm:text-3xl">
            Four stages. One pipeline.
          </h2>

          <div className="mt-10 grid grid-cols-1 border border-box-border sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => {
              const filled = i % 2 === 0;
              return (
                <div
                  key={step.n}
                  className={`flex flex-col gap-3 border-box-border p-7 ${
                    filled ? "bg-highlight text-background" : "text-box-text"
                  } ${i < STEPS.length - 1 ? "border-b sm:border-b-0 sm:border-r" : ""} ${
                    i === 1 ? "sm:border-r-0 lg:border-r" : ""
                  }`}
                >
                  <div
                    className={`font-display text-4xl font-black ${
                      filled ? "text-background/25" : "text-white/[0.06]"
                    }`}
                  >
                    {step.n}
                  </div>
                  <div className="font-display text-sm font-black">{step.title}</div>
                  <p
                    className={`text-sm ${
                      filled ? "text-background/80" : "text-box-text-muted"
                    }`}
                  >
                    {step.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* The problem */}
      <section className="bg-panel px-6 py-20 sm:px-8">
        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow>The problem</Eyebrow>
            <h2 className="font-display text-2xl font-black tracking-[-0.02em] text-box-text sm:text-3xl">
              One divergent implementation splits the chain.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-box-text-muted sm:text-base">
              BIP-360 defines ML-DSA and SLH-DSA as Bitcoin&rsquo;s candidate
              post-quantum signature schemes, and early implementations
              already exist (libbitcoinpqc, the BTQ Technologies P2MR
              testnet). These are consensus-critical: if two implementations
              diverge on whether a given signature is valid, the network can
              split. Bitcoin&rsquo;s classical signature code
              (libsecp256k1) has a decade of mature fuzzing and
              differential-testing infrastructure behind it — the
              post-quantum code paths have none of that yet.
            </p>
          </div>

          <div className="border border-box-border bg-background">
            <div className="border-b border-box-border px-5 py-3 text-xs uppercase tracking-wide text-box-text-muted">
              Signature 0x7f3a… — ML-DSA-65
            </div>
            <div className="divide-y divide-box-border">
              <div className="flex items-center justify-between px-5 py-3 text-sm">
                <span className="text-box-text-muted">libbitcoinpqc</span>
                <span className="font-mono text-status-good">VALID</span>
              </div>
              <div className="flex items-center justify-between px-5 py-3 text-sm">
                <span className="text-box-text-muted">BTQ P2MR testnet</span>
                <span className="font-mono text-status-good">VALID</span>
              </div>
              <div className="flex items-center justify-between px-5 py-3 text-sm">
                <span className="text-box-text-muted">Reference vector replay</span>
                <span className="font-mono text-status-critical">INVALID</span>
              </div>
            </div>
            <div className="flex items-center gap-2 border-t border-box-border bg-status-critical/10 px-5 py-3 text-sm font-semibold text-status-critical">
              <AlertTriangle size={16} />
              Divergence flagged
            </div>
          </div>
        </div>
      </section>

      {/* What it covers */}
      <section className="bg-background px-6 py-20 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <Eyebrow>What it covers</Eyebrow>
          <h2 className="font-display text-2xl font-black tracking-[-0.02em] text-box-text sm:text-3xl">
            Built for Bitcoin&rsquo;s PQ code paths.
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {COVERAGE.map(({ icon: Icon, title, body, filled }) => (
              <div
                key={title}
                className={`border p-7 ${
                  filled
                    ? "border-highlight bg-highlight text-background"
                    : "border-box-border text-box-text"
                }`}
              >
                <div
                  className={`mb-4 flex h-9 w-9 items-center justify-center border ${
                    filled ? "border-background/30" : "border-box-border"
                  }`}
                >
                  <Icon size={18} />
                </div>
                <div className="font-display text-base font-bold">{title}</div>
                <p
                  className={`mt-1.5 text-sm ${
                    filled ? "text-background/80" : "text-box-text-muted"
                  }`}
                >
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="bg-panel px-6 py-20 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <Eyebrow>Why this fills a gap</Eyebrow>
          <h2 className="font-display text-2xl font-black tracking-[-0.02em] text-box-text sm:text-3xl">
            Groundwork an audit needs first.
          </h2>

          <div className="mt-10 border border-box-border bg-background">
            <div className="grid grid-cols-2">
              <div className="border-b border-r border-box-border px-5 py-3 text-xs font-bold uppercase tracking-wide text-box-text-muted">
                Without pqbtc-fuzz
              </div>
              <div className="border-b border-box-border bg-highlight/10 px-5 py-3 text-xs font-bold uppercase tracking-wide text-highlight">
                With pqbtc-fuzz
              </div>
            </div>
            {COMPARISON.map(([before, after]) => (
              <div key={before} className="grid grid-cols-2 border-b border-box-border last:border-b-0">
                <div className="flex items-start gap-2 border-r border-box-border px-5 py-4 text-sm text-box-text-muted">
                  <X size={16} className="mt-0.5 shrink-0 text-box-text-muted" />
                  {before}
                </div>
                <div className="flex items-start gap-2 bg-highlight/5 px-5 py-4 text-sm text-box-text">
                  <Check size={16} className="mt-0.5 shrink-0 text-highlight" />
                  {after}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why it matters */}
      <section className="bg-background px-6 py-20 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <Eyebrow>Why it matters</Eyebrow>
          <h2 className="font-display text-2xl font-black tracking-[-0.02em] text-box-text sm:text-3xl">
            Enshrined risk, not a hypothetical.
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map(({ icon: Icon, title, body }) => (
              <div key={title} className="border border-box-border p-6">
                <Icon size={18} className="text-highlight" />
                <div className="font-display mt-3 text-sm font-bold text-box-text">{title}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-box-text-muted">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-background px-6 py-24 text-center sm:px-8">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 border-t border-box-border pt-16">
          <FileLock2 size={28} className="text-highlight" />
          <h2 className="font-display text-2xl font-black italic tracking-[-0.02em] text-box-text sm:text-3xl">
            Open source. Auditable. Public.
          </h2>
          <p className="text-sm text-box-text-muted sm:text-base">
            All code and reports are MIT/Apache-2.0, with a working demo at
            the end of each milestone.
          </p>
          <a
            href="/dashboard"
            className="mt-3 inline-flex h-12 items-center justify-center border border-highlight bg-highlight px-6 text-sm font-bold text-background transition-opacity hover:opacity-90"
          >
            View Dashboard →
          </a>
        </div>
      </section>
    </div>
  );
}
