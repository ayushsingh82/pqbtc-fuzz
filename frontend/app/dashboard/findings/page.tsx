import { Eyebrow } from "@/components/Eyebrow";
import { FindingsTable } from "@/components/FindingsTable";
import { findings } from "@/lib/data";

export default function FindingsPage() {
  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-6 py-12 sm:px-8">
      <header className="border-b border-box-border pb-8">
        <Eyebrow>Findings</Eyebrow>
        <h1 className="font-display text-2xl font-black tracking-[-0.02em] text-box-text sm:text-3xl">
          Findings
        </h1>
        <p className="mt-1.5 max-w-xl text-sm text-box-text-muted">
          Confirmed divergences, crashes, and hangs. Populated by the
          Milestone 2 differential suite as cross-implementation
          disagreements are found and confirmed.
        </p>
      </header>

      <section className="mt-8 pb-4">
        <FindingsTable findings={findings} />
      </section>
    </div>
  );
}
