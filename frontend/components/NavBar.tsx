"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavBar() {
  const pathname = usePathname();
  const onDashboard = pathname?.startsWith("/dashboard");

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-14 items-center border-b border-box-border bg-background/85 px-6 backdrop-blur-sm sm:px-8">
      <Link href="/" className="font-mono text-lg font-bold tracking-tight text-box-text">
        pqbtc-fuzz
      </Link>

      {!onDashboard && (
        <nav className="ml-auto flex items-center gap-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 border border-highlight bg-highlight px-3 py-1.5 text-sm font-bold text-background transition-opacity hover:opacity-90"
          >
            View Dashboard →
          </Link>
        </nav>
      )}
    </header>
  );
}
