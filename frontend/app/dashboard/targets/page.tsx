import { Eyebrow } from "@/components/Eyebrow";
import { TargetCard } from "@/components/TargetCard";
import { targets } from "@/lib/data";

export default function TargetsPage() {
  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-6 py-12 sm:px-8">
      <header className="border-b border-box-border pb-8">
        <Eyebrow>Fuzz targets</Eyebrow>
        <h1 className="font-display text-2xl font-black tracking-[-0.02em] text-box-text sm:text-3xl">
          Fuzz targets
        </h1>
        <p className="mt-1.5 max-w-xl text-sm text-box-text-muted">
          One `cargo-fuzz` / libFuzzer target per scheme, run against the
          structural stub backend today and against real backends once
          Milestone 1 lands.
        </p>
      </header>

      <section className="mt-8 pb-4">
        <div className="grid gap-4 sm:grid-cols-2">
          {targets.map((t) => (
            <TargetCard key={t.id} target={t} />
          ))}
        </div>
      </section>
    </div>
  );
}
