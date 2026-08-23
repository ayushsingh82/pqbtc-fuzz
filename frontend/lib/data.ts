// Placeholder data for the pre-launch dashboard. Milestone 1 has no fuzz
// campaigns run yet, so every value here is a static zero/empty state.
// TODO(M1 completion): replace with a fetch against published run reports
// (e.g. a reports/latest.json artifact from the CI fuzz job).

export type Status = "good" | "warning" | "serious" | "critical" | "pending";

export interface FuzzTarget {
  id: string;
  scheme: string;
  binary: string;
  status: Status;
  coveragePct: number | null;
  totalExecs: number;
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
    lastRun: null,
  },
  {
    id: "slhdsa_verify",
    scheme: "SLH-DSA (FIPS 205 / SPHINCS+)",
    binary: "fuzz/fuzz_targets/slhdsa_verify.rs",
    status: "pending",
    coveragePct: null,
    totalExecs: 0,
    lastRun: null,
  },
];

export const findings: Finding[] = [];
