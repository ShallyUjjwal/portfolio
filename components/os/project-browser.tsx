"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { PROJECT_THEMES, type ProjectThemeId } from "@/lib/project-themes";

interface ProjectBrowserProps {
  themeId: ProjectThemeId;
  children: ReactNode;
}

/**
 * Full-viewport retro browser shell around a project environment.
 * The themed project takes over the entire viewport — no floating window,
 * no desktop visible behind. Includes working Back / Forward / Reload,
 * a fake-address bar, and a persistent BACK TO SHALLY OS action.
 */
export function ProjectBrowser({ themeId, children }: ProjectBrowserProps) {
  const theme = PROJECT_THEMES[themeId];

  return (
    <div
      className="texture-grain flex h-full w-full flex-col font-mono"
      style={
        {
          "--pb-bg": theme.colors.bg,
          "--pb-ink": theme.colors.ink,
          "--pb-accent": theme.colors.accent,
          "--pb-secondary": theme.colors.secondary,
          background: "var(--pb-bg)",
          color: "var(--pb-ink)",
        } as React.CSSProperties
      }
    >
      {/* Browser toolbar */}
      <div
        className="flex shrink-0 items-center gap-2 border-b-2 px-2 py-1.5 text-[11px]"
        style={{ borderColor: "var(--pb-ink)" }}
      >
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
              <path
                d="M10 6a4 4 0 1 1-1.2-2.8M10 1v3H7"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            </svg>
          </NavButton>
        </div>
        <div
          className="flex min-w-0 flex-1 items-center gap-2 border-2 px-2 py-1 text-[11px]"
          style={{ borderColor: "var(--pb-ink)", background: "#fff" }}
        >
          <span
            className="inline-block h-2 w-2 shrink-0"
            style={{ background: "var(--pb-accent)" }}
            aria-hidden
          />
          <span className="truncate">{theme.address}</span>
        </div>
        <Link
          href="/"
          className="shrink-0 border-2 px-2 py-1 text-[10px] font-bold uppercase tracking-wide transition-colors hover:text-[var(--pb-bg)]"
          style={{ borderColor: "var(--pb-ink)", background: "var(--pb-accent)", color: "var(--pb-bg)" }}
        >
          ← Back to SHALLY OS
        </Link>
      </div>

      {/* Site banner: project wordmark + tagline, flat poster style */}
      <div
        className="flex shrink-0 flex-wrap items-baseline gap-x-3 gap-y-0.5 border-b-2 px-3 py-2"
        style={{ borderColor: "var(--pb-ink)" }}
      >
        <span
          className="font-display text-xl font-black uppercase leading-none tracking-tight"
          style={{ color: "var(--pb-accent)" }}
        >
          {theme.name}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-widest opacity-80">
          {theme.tagline} · {theme.descriptor}
        </span>
      </div>

      {/* The modern case study / project content lives here */}
      <main className="min-h-0 flex-1 overflow-y-auto">{children}</main>

      {/* Status bar */}
      <div
        className="flex shrink-0 items-center gap-3 border-t-2 px-2 py-1 text-[10px] uppercase tracking-wide"
        style={{ borderColor: "var(--pb-ink)" }}
      >
        <span className="flex items-center gap-1.5">
          <span
            className="inline-block h-1.5 w-1.5"
            style={{ background: "var(--pb-accent)" }}
            aria-hidden
          />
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
      className="flex h-6 w-6 items-center justify-center border-2 transition-colors"
      style={{
        borderColor: "var(--pb-ink)",
        background: "var(--pb-bg)",
        color: "var(--pb-ink)",
      }}
    >
      {children}
    </button>
  );
}
