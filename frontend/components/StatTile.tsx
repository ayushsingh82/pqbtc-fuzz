import type { LucideIcon } from "lucide-react";

interface StatTileProps {
  label: string;
  value: string;
  hint?: string;
  icon?: LucideIcon;
}

export function StatTile({ label, value, hint, icon: Icon }: StatTileProps) {
  return (
    <div className="border border-box-border bg-box-background px-5 py-4">
      <div className="flex items-center justify-between">
        <div className="text-sm text-box-text-muted">{label}</div>
        {Icon && <Icon size={15} className="text-box-text-muted/60" />}
      </div>
      <div className="mt-1.5 text-3xl font-semibold text-box-text">{value}</div>
      {hint && <div className="mt-1 text-xs text-box-text-muted">{hint}</div>}
    </div>
  );
}
