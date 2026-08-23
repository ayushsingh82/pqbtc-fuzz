// Placeholder data for the pre-launch dashboard. Milestone 1 has no fuzz
// campaigns run yet, so every numeric value here is a static zero/empty
// state. Structural fields (param sets, CI stages, milestones) mirror the
// actual repo layout so the dashboard is accurate even before real runs
// are wired in.
// TODO(M1 completion): replace numeric fields with a fetch against
// published run reports (e.g. a reports/latest.json artifact from the CI
// fuzz job).

export type Status = "good" | "warning" | "serious" | "critical" | "pending";

export interface FuzzTarget {
  id: string;
  scheme: string;
  binary: string;
  status: Status;
  coveragePct: number | null;
  totalExecs: number;
  crashes: number;
  hangs: number;
  corpusFiles: number;
  paramSets: string[];
  lastRun: string | null;
}

export interface Finding {
  id: string;
  target: string;
  kind: "divergence" | "crash" | "hang";
  severity: Status;
  summary: string;
  discovered: string;
  disclosureStatus: "unpublished" | "reported" | "public";
}

export type MilestoneStatus = "done" | "in-progress" | "planned";

export interface Milestone {
  id: string;
  title: string;
  status: MilestoneStatus;
  body: string;
}

export type CiStageStatus = "passing" | "pending";

export interface CiStage {
  id: string;
  label: string;
  detail: string;
  status: CiStageStatus;
}

export interface CoverageSnapshot {
  date: string;
  mldsaPct: number | null;
  slhdsaPct: number | null;
}

// Empty until Milestone 1's real backends land and CI starts publishing
// per-run coverage artifacts — deliberately not backfilled with fake
// history. The chart renders an honest "no runs yet" state until then.
export const coverageHistory: CoverageSnapshot[] = [];

export const summary = {
  totalExecs: 0,
  coveragePct: null as number | null,
  divergences: 0,
  crashes: 0,
};

export const targets: FuzzTarget[] = [
  {
    id: "mldsa_verify",
    scheme: "ML-DSA (FIPS 204 / Dilithium)",
    binary: "fuzz/fuzz_targets/mldsa_verify.rs",
    status: "pending",
    coveragePct: null,
    totalExecs: 0,
    crashes: 0,
    hangs: 0,
    corpusFiles: 0,
    paramSets: ["ML-DSA-44", "ML-DSA-65", "ML-DSA-87"],
    lastRun: null,
  },
  {
    id: "slhdsa_verify",
    scheme: "SLH-DSA (FIPS 205 / SPHINCS+)",
    binary: "fuzz/fuzz_targets/slhdsa_verify.rs",
    status: "pending",
    coveragePct: null,
    totalExecs: 0,
    crashes: 0,
    hangs: 0,
    corpusFiles: 0,
    paramSets: ["SLH-DSA-128s", "SLH-DSA-128f"],
    lastRun: null,
  },
];

export const findings: Finding[] = [];

export const milestones: Milestone[] = [
  {
    id: "m1",
    title: "Fuzzing harness + CI",
    status: "in-progress",
    body: "Fuzz targets, CI pipeline, and differential-comparison plumbing run end-to-end against a structural stub backend. Real libbitcoinpqc FFI integration is the remaining step.",
  },
  {
    id: "m2",
    title: "Differential test suite",
    status: "planned",
    body: "libbitcoinpqc vs. the BTQ P2MR testnet vs. NIST reference vectors, with automated divergence reporting.",
  },
  {
    id: "m3",
    title: "Public report",
    status: "planned",
    body: "Recurring published findings, coverage metrics, and a public dashboard. Confirmed issues go through responsible disclosure first.",
  },
];

export const ciStages: CiStage[] = [
  {
    id: "build-test",
    label: "build + test",
    detail: "cargo build --workspace --all-targets · cargo test --workspace",
    status: "passing",
  },
  {
    id: "fuzz-smoke-mldsa",
    label: "fuzz smoke (mldsa_verify)",
    detail: "60s timed cargo-fuzz run, every push/PR",
    status: "passing",
  },
  {
    id: "fuzz-smoke-slhdsa",
    label: "fuzz smoke (slhdsa_verify)",
    detail: "60s timed cargo-fuzz run, every push/PR",
    status: "passing",
  },
];
