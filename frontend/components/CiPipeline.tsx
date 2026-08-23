import { CheckCircle2, CircleDot } from "lucide-react";
import type { CiStage } from "@/lib/data";

export function CiPipeline({ stages }: { stages: CiStage[] }) {
  return (
    <div className="divide-y divide-box-border border border-box-border">
      {stages.map((stage) => (
        <div key={stage.id} className="flex items-center justify-between gap-4 px-5 py-3.5">
          <div>
            <div className="font-mono text-sm text-box-text">{stage.label}</div>
            <div className="mt-0.5 text-xs text-box-text-muted">{stage.detail}</div>
          </div>
          {stage.status === "passing" ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-status-good">
              <CheckCircle2 size={14} strokeWidth={2.25} />
              Passing
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-box-text-muted">
              <CircleDot size={14} strokeWidth={2.25} />
              Pending
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
