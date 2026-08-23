import { Bug, GitCompareArrows, Target, Zap, ArrowRight } from "lucide-react";
import { StatTile } from "@/components/StatTile";
import { TargetCard } from "@/components/TargetCard";
import { Eyebrow } from "@/components/Eyebrow";
import { CoverageTrendChart } from "@/components/CoverageTrendChart";
import { summary, targets, findings, coverageHistory } from "@/lib/data";

function formatCompact(n: number): string {
  return new Intl.NumberFormat("en-US", { notation: "compact" }).format(n);
}

function SectionLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-1 text-xs font-medium text-highlight hover:opacity-80"
    >
      View all <ArrowRight size={12} />
    </a>
  );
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
          Overview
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

      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-medium text-box-text-muted">Fuzz targets</h2>
          <SectionLink href="/dashboard/targets" />
        </div>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          {targets.map((t) => (
            <TargetCard key={t.id} target={t} />
          ))}
        </div>
      </section>

      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-medium text-box-text-muted">Coverage trend</h2>
          <SectionLink href="/dashboard/coverage" />
        </div>
        <div className="mt-3">
          <CoverageTrendChart history={coverageHistory} />
        </div>
      </section>

      <section className="mt-10 pb-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-medium text-box-text-muted">Findings</h2>
          <SectionLink href="/dashboard/findings" />
        </div>
        <p className="mt-3 text-sm text-box-text-muted">
          {findings.length === 0
            ? "No findings yet."
            : `${findings.length} finding${findings.length === 1 ? "" : "s"} recorded.`}
        </p>
      </section>
    </div>
  );
}
