import { Eyebrow } from "@/components/Eyebrow";
import { CoverageTrendChart } from "@/components/CoverageTrendChart";
import { CiPipeline } from "@/components/CiPipeline";
import { targets, coverageHistory, ciStages } from "@/lib/data";

export default function CoveragePage() {
  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-6 py-12 sm:px-8">
      <header className="border-b border-box-border pb-8">
        <Eyebrow>Coverage</Eyebrow>
        <h1 className="font-display text-2xl font-black tracking-[-0.02em] text-box-text sm:text-3xl">
          Coverage report &amp; trend
        </h1>
        <p className="mt-1.5 max-w-xl text-sm text-box-text-muted">
          Per-target line coverage over time, and the CI pipeline that will
          keep it fresh. No campaigns have run against real backends yet, so
          the trend below is empty by design.
        </p>
      </header>

      <section className="mt-8">
        <h2 className="text-sm font-medium text-box-text-muted">Line coverage over time</h2>
        <div className="mt-3">
          <CoverageTrendChart history={coverageHistory} />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-sm font-medium text-box-text-muted">Current coverage by target</h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          {targets.map((t) => (
            <div key={t.id} className="border border-box-border bg-box-background px-5 py-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm text-box-text">{t.id}</span>
                <span className="font-mono text-sm text-box-text-muted">
                  {t.coveragePct !== null ? `${t.coveragePct}%` : "—"}
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full bg-highlight/15">
                <div
                  className="h-full bg-highlight"
                  style={{ width: `${t.coveragePct ?? 0}%` }}
                />
              </div>
              <div className="mt-2 text-xs text-box-text-muted">
                {t.corpusFiles} corpus files · {t.totalExecs.toLocaleString()} executions
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 pb-4">
        <h2 className="text-sm font-medium text-box-text-muted">CI pipeline</h2>
        <p className="mt-1 text-xs text-box-text-muted">
          Runs on every push and pull request — see{" "}
          <code className="font-mono text-box-text">.github/workflows/ci.yml</code>.
        </p>
        <div className="mt-3">
          <CiPipeline stages={ciStages} />
        </div>
      </section>
    </div>
  );
}
