"use client";

import { useEffect, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap/gsap.config";
import { prefersReducedMotion } from "@/lib/gsap/reduced-motion";
import { APPS } from "@/lib/apps";
import { isProjectWindowId, type WindowId } from "@/lib/types";

interface IconContextMenuProps {
  iconId: WindowId;
  position: { x: number; y: number };
  onClose: () => void;
  onOpen: (id: WindowId) => void;
  onProperties: (id: WindowId) => void;
}

/**
 * Right-click menu for a desktop icon. Items without a real implementation
 * are intentionally harmless (they close the menu and do nothing else).
 */
export function IconContextMenu({
  iconId,
  position,
  onClose,
  onOpen,
  onProperties,
}: IconContextMenuProps) {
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

  const label = APPS[iconId].shortLabel;
  const isProject = isProjectWindowId(iconId);

  const items: { label: string; hint?: string; run: () => void }[] = [
    { label: "Open", run: () => onOpen(iconId) },
    ...(isProject
      ? [{ label: "Open With…", hint: "DEFAULT", run: () => onOpen(iconId) }]
      : []),
    { label: "Rename", hint: "LOCKED", run: () => {} },
    { label: "Move", hint: "DRAG", run: () => {} },
    { label: "Properties", run: () => onProperties(iconId) },
  ];

  return (
    <div
      ref={menuRef}
      role="menu"
      aria-label={`${label} options`}
      className="fixed z-50 w-44 border border-border bg-background-secondary font-mono text-xs shadow-[2px_2px_0_0_rgba(0,0,0,0.35)]"
      style={{ left: position.x, top: position.y }}
    >
      <div className="border-b border-border px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-subtle">
        {label}
      </div>
      <ul className="py-1">
        {items.map((item, i) => (
          <li key={`${item.label}-${i}`}>
            {i === items.length - 1 && <div className="mb-1 border-t border-border" />}
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                onClose();
                item.run();
              }}
              className="menu-item flex w-full items-center justify-between px-3 py-1 text-left uppercase tracking-wide text-foreground"
            >
              <span>{item.label}</span>
              {item.hint && (
                <span className="ml-3 text-[9px] tracking-widest opacity-50">{item.hint}</span>
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
