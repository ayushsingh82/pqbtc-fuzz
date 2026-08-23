import { FileText } from "lucide-react";
import { Eyebrow } from "@/components/Eyebrow";
import { milestones, type MilestoneStatus } from "@/lib/data";

const STATUS_LABEL: Record<MilestoneStatus, string> = {
  done: "Done",
  "in-progress": "In progress",
  planned: "Planned",
};

const STATUS_COLOR: Record<MilestoneStatus, string> = {
  done: "text-status-good",
  "in-progress": "text-highlight",
  planned: "text-box-text-muted",
};

export default function ReportsPage() {
  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-6 py-12 sm:px-8">
      <header className="border-b border-box-border pb-8">
        <Eyebrow>Reports</Eyebrow>
        <h1 className="font-display text-2xl font-black tracking-[-0.02em] text-box-text sm:text-3xl">
          Public reports
        </h1>
        <p className="mt-1.5 max-w-xl text-sm text-box-text-muted">
          Milestone 3 publishes a recurring report of findings and coverage
          metrics. Nothing has been published yet — here&rsquo;s the
          milestone path that leads there.
        </p>
      </header>

      <section className="mt-8">
        <div className="border border-box-border">
          {milestones.map((m, i) => (
            <div
              key={m.id}
              className={`flex gap-4 px-5 py-5 ${i < milestones.length - 1 ? "border-b border-box-border" : ""}`}
            >
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center border font-mono text-xs font-bold ${
                    m.status === "done"
                      ? "border-status-good text-status-good"
                      : m.status === "in-progress"
                        ? "border-highlight text-highlight"
                        : "border-box-border text-box-text-muted"
                  }`}
                >
                  {i + 1}
                </div>
                {i < milestones.length - 1 && (
                  <div className="mt-1 w-px flex-1 bg-box-border" />
                )}
              </div>
              <div className="pb-1">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="font-display text-sm font-bold text-box-text">{m.title}</div>
                  <span className={`text-[11px] font-bold uppercase tracking-wide ${STATUS_COLOR[m.status]}`}>
                    {STATUS_LABEL[m.status]}
                  </span>
                </div>
                <p className="mt-1 max-w-xl text-sm text-box-text-muted">{m.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 pb-4">
        <h2 className="text-sm font-medium text-box-text-muted">Published reports</h2>
        <div className="mt-3 flex flex-col items-center gap-2 border border-box-border py-16 text-center">
          <FileText size={22} className="text-box-text-muted" strokeWidth={1.75} />
          <p className="text-sm text-box-text">Nothing published yet</p>
          <p className="max-w-sm text-xs text-box-text-muted">
            The first report lands with Milestone 3, once confirmed findings
            have cleared responsible disclosure.
          </p>
        </div>
      </section>
    </div>
  );
}
