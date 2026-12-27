"use client";

import { useEffect, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap/gsap.config";
import { prefersReducedMotion } from "@/lib/gsap/reduced-motion";

export interface ContextMenuState {
  x: number;
  y: number;
}

interface ContextMenuProps {
  state: ContextMenuState;
  onClose: () => void;
  onRefresh: () => void;
  onSystemInfo: () => void;
  onSettings?: () => void;
  onArrangeIcons?: () => void;
}

export function ContextMenu({
  state,
  onClose,
  onRefresh,
  onSystemInfo,
  onSettings,
  onArrangeIcons,
}: ContextMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = menuRef.current;
      if (!el || prefersReducedMotion()) return;
      gsap.fromTo(el, { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1, duration: 0.12, ease: "power2.out" });
    },
    { scope: menuRef },
  );

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) onClose();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const onScroll = () => onClose();
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, true);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [onClose]);

  return (
    <div
      ref={menuRef}
      role="menu"
      aria-label="Desktop options"
      className="fixed z-50 w-52 bevel-raised bg-background-secondary font-mono text-xs shadow-[3px_3px_0_0_rgba(0,0,0,0.5)]"
      style={{ left: state.x, top: state.y }}
    >
      <ul className="py-1">
        <li>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onRefresh();
              onClose();
            }}
            className="menu-item flex w-full items-center px-3 py-1.5 text-left uppercase tracking-wide text-foreground"
          >
            Refresh
          </button>
        </li>
        {onArrangeIcons && (
          <li>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                onArrangeIcons();
                onClose();
              }}
              className="menu-item flex w-full items-center px-3 py-1.5 text-left uppercase tracking-wide text-foreground"
            >
              Arrange Icons
            </button>
          </li>
        )}
        <li className="my-1 border-t border-border" />
        <li>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onSystemInfo();
              onClose();
            }}
            className="menu-item flex w-full items-center px-3 py-1.5 text-left uppercase tracking-wide text-foreground"
          >
            About
          </button>
        </li>
        {onSettings && (
          <li>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                onSettings();
                onClose();
              }}
              className="menu-item flex w-full items-center px-3 py-1.5 text-left uppercase tracking-wide text-foreground font-bold"
            >
              Properties / Display
            </button>
          </li>
        )}
      </ul>
    </div>
  );
}
