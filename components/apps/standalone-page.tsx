import Link from "next/link";
import type { ReactNode } from "react";

export function StandalonePage({ children, wide }: { children: ReactNode; wide?: boolean }) {
  return (
    <main
      className={`desktop-grid mx-auto flex min-h-dvh flex-col gap-6 px-6 py-10 sm:py-16 ${wide ? "max-w-6xl" : "max-w-2xl"}`}
    >
      <Link
        href="/"
        className="self-start border border-border bg-surface px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wide text-foreground shadow-[var(--shadow-offset)] hover:bg-elevated"
      >
        ← Back to SHALLY OS 1.0
      </Link>
      <div className="border border-border bg-surface p-6 shadow-[var(--shadow-offset)]">{children}</div>
    </main>
  );
}
