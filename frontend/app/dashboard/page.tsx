import { Bug, GitCompareArrows, Target, Zap } from "lucide-react";
import { StatTile } from "@/components/StatTile";
import { TargetCard } from "@/components/TargetCard";
import { FindingsTable } from "@/components/FindingsTable";
import { Eyebrow } from "@/components/Eyebrow";
import { summary, targets, findings } from "@/lib/data";

function formatCompact(n: number): string {
  return new Intl.NumberFormat("en-US", { notation: "compact" }).format(n);
}

export default function DashboardPage() {
  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-6 py-12 sm:px-8">
      <header className="border-b border-box-border pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Eyebrow>Live status</Eyebrow>
          <span className="inline-flex items-center gap-1.5 border border-box-border px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-box-text-muted">
            Milestone 1 · Pre-launch
          </span>
        </div>
        <h1 className="font-display text-2xl font-black tracking-[-0.02em] text-box-text sm:text-3xl">
          Coverage &amp; findings
        </h1>
        <p className="mt-1.5 max-w-xl text-sm text-box-text-muted">
          The structural stub backend exercises the harness and CI end-to-end
          while real backends (libbitcoinpqc, BTQ testnet, NIST vectors) are
          wired in.
        </p>
      </header>

      <section className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatTile
          icon={Zap}
          label="Total executions"
          value={formatCompact(summary.totalExecs)}
        />
        <StatTile
          icon={Target}
          label="Line coverage"
          value={summary.coveragePct !== null ? `${summary.coveragePct}%` : "—"}
          hint="across all targets"
        />
        <StatTile
          icon={GitCompareArrows}
          label="Divergences found"
          value={String(summary.divergences)}
        />
        <StatTile icon={Bug} label="Crashes found" value={String(summary.crashes)} />
      </section>

      <section id="targets" className="mt-10 scroll-mt-20">
        <h2 className="text-sm font-medium text-box-text-muted">Fuzz targets</h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          {targets.map((t) => (
            <TargetCard key={t.id} target={t} />
          ))}
        </div>
      </section>

      <section id="findings" className="mt-10 scroll-mt-20 pb-4">
        <h2 className="text-sm font-medium text-box-text-muted">Findings</h2>
        <div className="mt-3">
          <FindingsTable findings={findings} />
        </div>
      </section>
    </div>
  );
}
