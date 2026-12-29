import Link from "next/link";
import type { ReactNode } from "react";

const PAGES = [
  ["/work", "Case studies"],
  ["/about", "About"],
  ["/resume", "Resume"],
  ["/contact", "Contact"],
];

export function StandalonePage({ children, wide }: { children: ReactNode; wide?: boolean }) {
  return (
    <main
      className={`desktop-grid mx-auto flex min-h-dvh flex-col gap-4 px-3 py-4 sm:gap-6 sm:px-6 sm:py-16 ${wide ? "max-w-6xl" : "max-w-2xl"}`}
    >
      <Link
        href="/"
        className="tap self-start border border-border bg-surface px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wide text-foreground shadow-[var(--shadow-offset)] hover:bg-elevated"
      >
        ← Back to SHALLY OS 1.0
      </Link>
      <div className="border border-border bg-surface p-3 shadow-[var(--shadow-offset)] sm:p-6">{children}</div>
      <nav aria-label="Other pages" className="flex flex-wrap gap-2">
        {PAGES.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            className="tap border border-border bg-surface px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wide text-foreground hover:bg-elevated"
          >
            {label}
          </Link>
        ))}
      </nav>
    </main>
  );
}
