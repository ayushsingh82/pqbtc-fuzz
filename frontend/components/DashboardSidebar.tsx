"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bug,
  FileText,
  FileWarning,
  LayoutDashboard,
  TrendingUp,
} from "lucide-react";

const NAV = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard#targets", label: "Fuzz Targets", icon: Bug },
  { href: "/dashboard#findings", label: "Findings", icon: FileWarning },
];

const SOON = [
  { label: "Coverage Trends", icon: TrendingUp },
  { label: "Reports", icon: FileText },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-56 shrink-0 border-r border-box-border lg:block">
      <div className="sticky top-14 flex h-[calc(100vh-3.5rem)] flex-col overflow-y-auto px-4 py-6">
        <div className="mb-2 px-2 text-[11px] font-bold uppercase tracking-[0.1em] text-box-text-muted">
          Monitoring
        </div>
        <nav className="flex flex-col gap-1">
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = href === "/dashboard" && pathname === "/dashboard";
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

        <div className="mb-2 mt-8 px-2 text-[11px] font-bold uppercase tracking-[0.1em] text-box-text-muted">
          Coming soon
        </div>
        <nav className="flex flex-col gap-1">
          {SOON.map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="flex cursor-not-allowed items-center justify-between gap-2.5 border-l-2 border-transparent px-2 py-2 text-sm text-box-text-muted/50"
            >
              <span className="flex items-center gap-2.5">
                <Icon size={16} />
                {label}
              </span>
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );
}
