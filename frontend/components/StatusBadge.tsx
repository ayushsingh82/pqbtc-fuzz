import { AlertTriangle, CheckCircle2, CircleDot, XCircle } from "lucide-react";
import type { Status } from "@/lib/data";

const STATUS_META: Record<
  Status,
  { label: string; color: string; Icon: typeof CheckCircle2 }
> = {
  good: { label: "Passing", color: "var(--status-good)", Icon: CheckCircle2 },
  warning: { label: "Warning", color: "var(--status-warning)", Icon: AlertTriangle },
  serious: { label: "Serious", color: "var(--status-serious)", Icon: AlertTriangle },
  critical: { label: "Critical", color: "var(--status-critical)", Icon: XCircle },
  pending: { label: "Not run yet", color: "var(--box-text-muted)", Icon: CircleDot },
};

export function StatusBadge({ status }: { status: Status }) {
  const { label, color, Icon } = STATUS_META[status];
  return (
    <span
      className="inline-flex items-center gap-1.5 text-xs font-medium"
      style={{ color }}
    >
      <Icon size={14} strokeWidth={2.25} />
      {label}
    </span>
  );
}
