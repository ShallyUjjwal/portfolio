"use client";

import { useRef } from "react";
import { APPS } from "@/lib/apps";
import { useOSStore } from "@/lib/store/os-store";
import type { WindowId } from "@/lib/types";
import { cn } from "@/lib/utils/cn";
import { AppIcon } from "./illustrations";
import { StartMenu } from "./start-menu";

const PRIMARY_TABS: WindowId[] = ["work", "about", "resume", "contact"];

export function MobileTabBar() {
  const windows = useOSStore((s) => s.windows);
  const focusedWindowId = useOSStore((s) => s.focusedWindowId);
  const handleTaskbarClick = useOSStore((s) => s.handleTaskbarClick);
  const isStartMenuOpen = useOSStore((s) => s.isStartMenuOpen);
  const toggleStartMenu = useOSStore((s) => s.toggleStartMenu);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <nav
      aria-label="SHALLY OS applications"
      className="relative flex h-16 shrink-0 items-stretch justify-around border-t border-border bg-background-secondary text-foreground"
    >
      {PRIMARY_TABS.map((id) => {
        const win = windows[id];
        const isActive = focusedWindowId === id && win.isOpen && !win.isMinimized;
        return (
          <button
            key={id}
            type="button"
            onClick={() => handleTaskbarClick(id)}
            aria-pressed={isActive}
            className={cn(
              "flex min-w-0 flex-1 flex-col items-center justify-center gap-1 whitespace-nowrap font-mono text-[8px] uppercase tracking-normal min-[440px]:text-[9px] min-[440px]:tracking-wide",
              isActive ? "text-accent" : "text-muted",
            )}
          >
            <span
              aria-hidden
              className={cn(
                "flex h-7 w-7 items-center justify-center border",
                isActive ? "bevel-pressed bg-background-secondary" : "bevel-raised bg-background-secondary",
              )}
            >
              <AppIcon id={id} className="h-6 w-6" />
            </span>
            {id === "work" ? <><span className="min-[440px]:hidden">Cases</span><span className="hidden min-[440px]:inline">{APPS[id].shortLabel}</span></> : APPS[id].shortLabel}
          </button>
        );
      })}
      <button
        ref={menuButtonRef}
        type="button"
        onClick={() => toggleStartMenu()}
        aria-pressed={isStartMenuOpen}
        aria-haspopup="menu"
        className={cn(
          "flex min-w-0 flex-1 flex-col items-center justify-center gap-1 whitespace-nowrap font-mono text-[8px] uppercase tracking-normal min-[440px]:text-[9px] min-[440px]:tracking-wide",
          isStartMenuOpen ? "text-accent" : "text-muted",
        )}
      >
        <span
          aria-hidden
          className={cn(
            "flex h-7 w-7 items-center justify-center border",
            isStartMenuOpen ? "bevel-pressed bg-background-secondary" : "bevel-raised bg-background-secondary",
          )}
        >
          <svg viewBox="0 0 16 16" aria-hidden className="h-3.5 w-3.5" fill="currentColor">
            <rect x="2" y="3" width="12" height="2" />
            <rect x="2" y="7" width="12" height="2" />
            <rect x="2" y="11" width="12" height="2" />
          </svg>
        </span>
        Menu
      </button>
      <StartMenu anchorRef={menuButtonRef} bottomClassName="bottom-16" />
    </nav>
  );
}
