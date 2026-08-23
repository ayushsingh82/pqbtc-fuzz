import { Inbox } from "lucide-react";
import type { Finding } from "@/lib/data";
import { StatusBadge } from "./StatusBadge";

export function FindingsTable({ findings }: { findings: Finding[] }) {
  if (findings.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 border border-box-border py-16 text-center">
        <Inbox size={22} className="text-box-text-muted" strokeWidth={1.75} />
        <p className="text-sm text-box-text">No findings yet</p>
        <p className="max-w-sm text-xs text-box-text-muted">
          The Milestone 2 differential suite will populate this table as
          cross-implementation divergences and crashes are confirmed.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto border border-box-border">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-box-border text-xs text-box-text-muted">
            <th className="px-4 py-3 font-medium">Target</th>
            <th className="px-4 py-3 font-medium">Kind</th>
            <th className="px-4 py-3 font-medium">Severity</th>
            <th className="px-4 py-3 font-medium">Summary</th>
            <th className="px-4 py-3 font-medium">Discovered</th>
            <th className="px-4 py-3 font-medium">Disclosure</th>
          </tr>
        </thead>
        <tbody>
          {findings.map((f) => (
            <tr key={f.id} className="border-b border-box-border last:border-0">
              <td className="px-4 py-3 font-mono text-xs text-box-text">{f.target}</td>
              <td className="px-4 py-3 text-box-text-muted">{f.kind}</td>
              <td className="px-4 py-3">
                <StatusBadge status={f.severity} />
              </td>
              <td className="px-4 py-3 text-box-text">{f.summary}</td>
              <td className="px-4 py-3 tabular-nums text-box-text-muted">{f.discovered}</td>
              <td className="px-4 py-3 text-box-text-muted">{f.disclosureStatus}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
