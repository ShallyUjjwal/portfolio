"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils/cn";

interface MenuBarProps {
  onClose: () => void;
  onHelp: () => void;
}

interface MenuDefinition {
  label: string;
  items: { label: string; onSelect: () => void }[];
}

/** Per-window File/Help menu strip (explorer windows). */
export function MenuBar({ onClose, onHelp }: MenuBarProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const barRef = useRef<HTMLDivElement>(null);

  const MENUS: MenuDefinition[] = [
    {
      label: "File",
      items: [{ label: "Close", onSelect: onClose }],
    },
    {
      label: "Help",
      items: [{ label: "System Information...", onSelect: onHelp }],
    },
  ];

  useEffect(() => {
    if (!openMenu) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!barRef.current?.contains(e.target as Node)) setOpenMenu(null);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenu]);

  return (
    <div
      ref={barRef}
      className="relative flex shrink-0 items-center gap-0 border-b border-border bg-background-secondary px-0.5 font-mono text-[11px]"
      role="menubar"
      aria-label="Window menu"
    >
      {MENUS.map((menu) => (
        <div key={menu.label} className="relative">
          <button
            type="button"
            role="menuitem"
            aria-haspopup="menu"
            aria-expanded={openMenu === menu.label}
            onClick={() => setOpenMenu((v) => (v === menu.label ? null : menu.label))}
            onMouseEnter={() => setOpenMenu((v) => (v === null ? v : menu.label))}
            className={cn(
              "menu-item px-2 py-0.5 text-foreground",
            )}
          >
            {menu.label}
          </button>
          {openMenu === menu.label && (
            <div
              role="menu"
              aria-label={menu.label}                className="absolute left-0 top-full z-40 min-w-36 border border-border bg-background-secondary py-0.5 shadow-[2px_2px_0_0_rgba(0,0,0,0.35)]"
            >
              {menu.items.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setOpenMenu(null);
                    item.onSelect();
                  }}
                  className="menu-item flex w-full items-center px-3 py-1 text-left text-foreground"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
