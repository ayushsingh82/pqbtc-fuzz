"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bug,
  FileWarning,
  LayoutDashboard,
  TrendingUp,
  FileText,
} from "lucide-react";

const NAV = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/targets", label: "Fuzz Targets", icon: Bug },
  { href: "/dashboard/findings", label: "Findings", icon: FileWarning },
  { href: "/dashboard/coverage", label: "Coverage Trends", icon: TrendingUp },
  { href: "/dashboard/reports", label: "Reports", icon: FileText },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-56 shrink-0 border-r border-box-border lg:block">
      <div className="sticky top-16 flex h-[calc(100vh-4rem)] flex-col overflow-y-auto px-4 py-6">
        <div className="mb-2 px-2 text-[11px] font-bold uppercase tracking-[0.1em] text-box-text-muted">
          Monitoring
        </div>
        <nav className="flex flex-col gap-1">
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={label}
                href={href}
                className={`flex items-center gap-2.5 px-2 py-2 text-sm transition-colors ${
                  active
                    ? "border-l-2 border-highlight bg-highlight/10 font-medium text-highlight"
                    : "border-l-2 border-transparent text-box-text-muted hover:text-box-text"
                }`}
              >
                <Icon size={16} />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-8">
          <div className="border border-box-border px-3 py-3">
            <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-box-text-muted">
              Status
            </div>
            <div className="mt-1.5 flex items-center gap-1.5 text-xs text-box-text">
              <span className="h-1.5 w-1.5 rounded-full bg-highlight" />
              Milestone 1 · Pre-launch
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
