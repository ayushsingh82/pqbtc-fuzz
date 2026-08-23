import type { FuzzTarget, Status } from "@/lib/data";
import { StatusBadge } from "./StatusBadge";

const ACCENT: Record<Status, string> = {
  good: "border-l-status-good",
  warning: "border-l-status-warning",
  serious: "border-l-status-serious",
  critical: "border-l-status-critical",
  pending: "border-l-box-border-strong",
};

export function TargetCard({ target }: { target: FuzzTarget }) {
  return (
    <div
      className={`border border-l-[3px] border-box-border bg-box-background px-5 py-4 ${ACCENT[target.status]}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-mono text-sm text-box-text">{target.id}</div>
          <div className="mt-0.5 text-xs text-box-text-muted">{target.scheme}</div>
        </div>
        <StatusBadge status={target.status} />
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {target.paramSets.map((p) => (
          <span
            key={p}
            className="border border-box-border px-1.5 py-0.5 font-mono text-[10px] text-box-text-muted"
          >
            {p}
          </span>
        ))}
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between text-xs text-box-text-muted">
          <span>Line coverage</span>
          <span>{target.coveragePct !== null ? `${target.coveragePct}%` : "—"}</span>
        </div>
        <div className="mt-1.5 h-1.5 w-full bg-highlight/15">
          <div
            className="h-full bg-highlight"
            style={{ width: `${target.coveragePct ?? 0}%` }}
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 divide-x divide-box-border border-t border-box-border pt-3 text-center">
        <div>
          <div className="font-mono text-sm text-box-text">{target.crashes}</div>
          <div className="mt-0.5 text-[10px] uppercase tracking-wide text-box-text-muted">
            Crashes
          </div>
        </div>
        <div>
          <div className="font-mono text-sm text-box-text">{target.hangs}</div>
          <div className="mt-0.5 text-[10px] uppercase tracking-wide text-box-text-muted">
            Hangs
          </div>
        </div>
        <div>
          <div className="font-mono text-sm text-box-text">{target.corpusFiles}</div>
          <div className="mt-0.5 text-[10px] uppercase tracking-wide text-box-text-muted">
            Corpus
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-box-text-muted">
        <span>{target.totalExecs.toLocaleString()} executions</span>
        <span>{target.lastRun ?? "no runs yet"}</span>
      </div>
    </div>
  );
}
