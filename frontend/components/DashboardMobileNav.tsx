"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bug, FileText, FileWarning, LayoutDashboard, TrendingUp } from "lucide-react";

const NAV = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/targets", label: "Targets", icon: Bug },
  { href: "/dashboard/findings", label: "Findings", icon: FileWarning },
  { href: "/dashboard/coverage", label: "Coverage", icon: TrendingUp },
  { href: "/dashboard/reports", label: "Reports", icon: FileText },
];

export function DashboardMobileNav() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-16 z-40 flex gap-1 overflow-x-auto border-b border-box-border bg-background/95 px-4 py-2 backdrop-blur-sm lg:hidden">
      {NAV.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={label}
            href={href}
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap px-3 py-1.5 text-xs font-medium transition-colors ${
              active
                ? "bg-highlight/10 text-highlight"
                : "text-box-text-muted hover:text-box-text"
            }`}
          >
            <Icon size={14} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
