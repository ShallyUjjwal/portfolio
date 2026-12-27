"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import { PROJECT_THEMES, type ProjectThemeId } from "@/lib/project-themes";
import { animateFrameIn, animateCaseContent } from "@/lib/motion/motion-system";

interface CaseStudyFrameProps {
  themeId: ProjectThemeId;
  children: ReactNode;
}

/**
 * SHALLY OS 1.0 — CaseStudyFrame.
 *
 * The fullscreen case-study AppShell: persistent header on top
 * (flex-shrink-0, never unmounted, never duplicated), scrollable case-study
 * area below (flex-1 min-h-0 overflow-y-auto), status bar at the bottom.
 * Win95-era chrome — navy title styling, grey controls, OS texture. Original
 * design — inspired by early-web browsers, not a copy.
 */
export function CaseStudyFrame({ themeId, children }: CaseStudyFrameProps) {
  const theme = PROJECT_THEMES[themeId];
  const frameRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (frameRef.current) void animateFrameIn(frameRef.current);
    if (contentRef.current) void animateCaseContent(contentRef.current);
  }, []);

  return (
    <div
      ref={frameRef}
      // h-full: fills the CRT glass, not the browser viewport.
      className="texture-grain flex h-full w-full flex-col bg-[var(--background)] font-mono text-[var(--foreground)]"
    >
      {/* Browser toolbar — early-web chrome, OS palette */}
      <div className="flex shrink-0 items-center gap-2 border-b-2 border-border px-2 py-1.5 text-[11px]">
        <div className="flex items-center gap-1">
          <NavButton label="Back" onClick={() => window.history.back()}>
            <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden>
              <path d="M8 1 3 6l5 5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </NavButton>
          <NavButton label="Forward" onClick={() => window.history.forward()}>
            <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden>
              <path d="M4 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </NavButton>
          <NavButton label="Reload" onClick={() => window.location.reload()}>
            <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden>
              <path d="M10 6a4 4 0 1 1-1.2-2.8M10 1v3H7" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </NavButton>
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-2 border-2 border-border bg-well px-2 py-1 text-[11px]">
          <span className="inline-block h-2 w-2 shrink-0 bg-accent" aria-hidden />
          <span className="truncate">{theme.address}</span>
        </div>
        <Link
          href="/"
          className="shrink-0 border-2 border-border bg-accent px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-accent-foreground transition-colors hover:bg-[var(--foreground)] hover:text-[var(--highlight)]"
        >
          ← SHALLY OS
        </Link>
      </div>

      {/* The case study content lives here — the ONLY scrolling region */}
      <div className="relative min-h-0 flex-1">
        <main ref={contentRef} className="relative z-10 h-full overflow-y-auto overflow-x-hidden">
          {children}
        </main>
      </div>

      {/* Status bar */}
      <div className="flex shrink-0 items-center gap-3 border-t-2 border-border px-2 py-1 text-[10px] uppercase tracking-wide text-muted">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-1.5 w-1.5 bg-accent" aria-hidden />
          READY.
        </span>
        <span className="opacity-70">{theme.address}</span>
        <span className="ml-auto opacity-70">SHALLY OS 1.0</span>
      </div>
    </div>
  );
}

function NavButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="flex h-6 w-6 items-center justify-center border-2 border-border bg-surface text-foreground transition-colors hover:bg-elevated"
    >
      {children}
    </button>
  );
}
