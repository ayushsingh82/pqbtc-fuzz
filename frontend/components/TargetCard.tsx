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

      <div className="mt-4 flex items-center justify-between text-xs text-box-text-muted">
        <span>{target.totalExecs.toLocaleString()} executions</span>
        <span>{target.lastRun ?? "no runs yet"}</span>
      </div>
    </div>
  );
}
