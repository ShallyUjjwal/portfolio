/* eslint-disable @next/next/no-img-element -- tiny pixel-art SVG icons; next/image adds no value for 40px static assets */
"use client";

import { useRef, useState } from "react";
import { APPS } from "@/lib/apps";
import type { WindowId } from "@/lib/types";
import { useOSStore } from "@/lib/store/os-store";
import { useIsDesktopViewport } from "@/lib/hooks/use-is-desktop-viewport";
import { useDraggableIcon } from "@/lib/hooks/use-draggable-icon";
import { animateFolderOpen } from "@/lib/motion/motion-system";
import { prefersReducedMotion } from "@/lib/gsap/reduced-motion";
import { cn } from "@/lib/utils/cn";
import { AppIcon } from "./illustrations";

interface DesktopIconProps {
  id: WindowId;
  isSelected: boolean;
  onSelect: (id: WindowId) => void;
  onOpen: (id: WindowId) => void;
  onContextMenu?: (x: number, y: number) => void;
}

/**
 * A desktop icon object. Projects render their data-driven closed/open SVG
 * pair from /public/icons; double-click runs the mechanical folder-open
 * sequence (compress → lift → closed→open swap → back.out reveal) before the
 * window grows out of the icon.
 */
export function DesktopIcon({ id, isSelected, onSelect, onOpen, onContextMenu }: DesktopIconProps) {
  const app = APPS[id];
  const label = app.desktopLabel ?? app.shortLabel;
  const dragRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<HTMLSpanElement>(null);
  const [isOpening, setIsOpening] = useState(false);
  const isDesktop = useIsDesktopViewport();
  const iconPositions = useOSStore((s) => s.iconPositions);
  const desktopLayout = useOSStore((s) => s.desktopLayout);
  const hasFixedPosition = Boolean(iconPositions[id]);
  useDraggableIcon(dragRef, id, isDesktop, desktopLayout, hasFixedPosition);

  const hasFolderArt = Boolean(app.closedIcon && app.openIcon);

  const runOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    const el = artRef.current;
    if (!el || !app.openIcon) {
      onOpen(id);
      setIsOpening(false);
      return;
    }

    // Idempotent finish — runs once, whether the GSAP timeline completes or
    // the wall-clock fallback fires first.
    let opened = false;
    const finish = () => {
      if (opened) return;
      opened = true;
      onOpen(id);
      // Reset to the closed asset so re-opening replays the full sequence.
      window.setTimeout(() => {
        el.dataset.state = "closed";
        setIsOpening(false);
      }, 350);
    };

    // Background tab: rAF (and therefore the GSAP ticker) is paused — skip
    // the theater and open immediately so the action always completes.
    if (document.hidden || prefersReducedMotion()) {
      el.dataset.state = "open";
      finish();
      return;
    }

    // Closed → open swap happens inside the GSAP timeline.
    const tl = animateFolderOpen(el, () => {
      el.dataset.state = "open";
    });
    tl.eventCallback("onComplete", finish);
    // Fallback: if the tab goes hidden mid-timeline the ticker freezes and
    // onComplete never fires — guarantee the open with a timer instead.
    window.setTimeout(finish, 350);
  };

  return (
    <div ref={dragRef} data-icon-id={id} className="touch-none group/icon">
      <button
        type="button"
        data-is-folder={id === "work"}
        aria-pressed={isSelected}
        aria-label={`Open ${label}${app.category ? ` — ${app.category}` : ""}`}
        onClick={(e) => {
          e.stopPropagation();
          if (!isSelected) onSelect(id);
        }}
        onDoubleClick={(e) => {
          e.stopPropagation();
          runOpen();
        }}
        onContextMenu={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onContextMenu?.(e.clientX, e.clientY);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            if (hasFolderArt) {
              onSelect(id);
              runOpen();
            } else {
              onOpen(id);
            }
          }
          if (e.key === "ContextMenu" || (e.shiftKey && e.key === "F10")) {
            e.preventDefault();
            const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
            onContextMenu?.(rect.left + rect.width / 2, rect.bottom);
          }
        }}
        className="group flex w-20 cursor-grab flex-col items-center gap-1 p-1.5 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] active:cursor-grabbing data-[folder-hover=true]:ring-2 data-[folder-hover=true]:ring-[#ffe27a] data-[folder-hover=true]:bg-white/20 transition-colors"
      >
        <span
          ref={artRef}
          data-state="closed"
          className={cn(
            "relative flex h-11 w-11 items-center justify-center text-desktop-foreground [&[data-state=open]_.icon-closed]:hidden [&[data-state=closed]_.icon-open]:hidden",
            isSelected && "bg-[#316ac5]/50",
          )}
        >
          {hasFolderArt ? (
            <>
              <img
                src={app.closedIcon}
                alt=""
                aria-hidden
                draggable={false}
                width={40}
                height={40}
                className="icon-closed h-10 w-10 select-none [image-rendering:pixelated]"
              />
              <img
                src={app.openIcon}
                alt=""
                aria-hidden
                draggable={false}
                width={40}
                height={40}
                className="icon-open absolute inset-0 m-auto h-10 w-10 select-none [image-rendering:pixelated]"
              />
            </>
          ) : (
            <span className="contents">
              <AppIcon id={id} className="h-11 w-11 drop-shadow-[1px_2px_0_rgba(0,0,0,0.35)]" />
            </span>
          )}
        </span>
        <span
          className={cn(
            "px-1 font-mono text-[10px] leading-tight",
            isSelected
              ? "bg-titlebar-active text-titlebar-active-foreground"
              : "label-shadow text-white",
          )}
        >
          {label}
        </span>
        {app.category && (
          <span
            className={cn(
              "font-mono text-[8px] uppercase tracking-[0.18em]",
              isSelected ? "bg-titlebar-active text-titlebar-active-foreground" : "label-shadow text-white/90",
            )}
          >
            {app.category}
          </span>
        )}
      </button>
    </div>
  );
}
