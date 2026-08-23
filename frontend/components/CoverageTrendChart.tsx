import { TrendingUp } from "lucide-react";
import type { CoverageSnapshot } from "@/lib/data";

const SERIES: { key: "mldsaPct" | "slhdsaPct"; label: string; color: string }[] = [
  { key: "mldsaPct", label: "mldsa_verify", color: "var(--highlight)" },
  { key: "slhdsaPct", label: "slhdsa_verify", color: "var(--status-warning)" },
];

const WIDTH = 720;
const HEIGHT = 200;
const PAD_X = 8;
const PAD_Y = 12;

function pathFor(points: (number | null)[]): string {
  const step = (WIDTH - PAD_X * 2) / Math.max(points.length - 1, 1);
  let d = "";
  let pen = false;
  points.forEach((v, i) => {
    if (v === null) {
      pen = false;
      return;
    }
    const x = PAD_X + i * step;
    const y = PAD_Y + (HEIGHT - PAD_Y * 2) * (1 - v / 100);
    d += `${pen ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)} `;
    pen = true;
  });
  return d.trim();
}

export function CoverageTrendChart({ history }: { history: CoverageSnapshot[] }) {
  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 border border-dashed border-box-border py-16 text-center">
        <TrendingUp size={22} className="text-box-text-muted" strokeWidth={1.75} />
        <p className="text-sm text-box-text">No coverage runs recorded yet</p>
        <p className="max-w-sm text-xs text-box-text-muted">
          Once real backends replace the stub and CI starts publishing
          per-run coverage artifacts, line-coverage history for each target
          will plot here.
        </p>
      </div>
    );
  }

  return (
    <div className="border border-box-border p-5">
      <div className="mb-4 flex flex-wrap items-center gap-4">
        {SERIES.map((s) => (
          <div key={s.key} className="flex items-center gap-1.5 text-xs text-box-text-muted">
            <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
            {s.label}
          </div>
        ))}
      </div>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="w-full" preserveAspectRatio="none">
        {[0, 25, 50, 75, 100].map((pct) => {
          const y = PAD_Y + (HEIGHT - PAD_Y * 2) * (1 - pct / 100);
          return (
            <line
              key={pct}
              x1={PAD_X}
              x2={WIDTH - PAD_X}
              y1={y}
              y2={y}
              stroke="var(--box-border)"
              strokeWidth={1}
            />
          );
        })}
        {SERIES.map((s) => (
          <path
            key={s.key}
            d={pathFor(history.map((h) => h[s.key]))}
            fill="none"
            stroke={s.color}
            strokeWidth={2}
          />
        ))}
      </svg>
      <div className="mt-2 flex justify-between text-[10px] text-box-text-muted">
        <span>{history[0]?.date}</span>
        <span>{history[history.length - 1]?.date}</span>
      </div>
    </div>
  );
}
