"use client";

import { useRef } from "react";
import { APP_ORDER, APPS } from "@/lib/apps";
import type { WindowId } from "@/lib/types";
import { useOSStore } from "@/lib/store/os-store";
import { cn } from "@/lib/utils/cn";
import { Clock } from "./clock";
import { StartMenu } from "./start-menu";
import { TaskbarItem } from "./taskbar-item";
import { AppIcon } from "./illustrations";

/** Quick Launch strip: one-click shortcuts that open real windows. */
const QUICK_LAUNCH: { id: WindowId; label: string }[] = [
  { id: "about", label: "About" },
  { id: "work", label: "Case Studies" },
  { id: "contact", label: "Contact" },
  { id: "resume", label: "Resume" },
];

/** Windows 98-style taskbar: grey bar, Start button, Quick Launch, task buttons, tray clock. */
export function Taskbar() {
  const windows = useOSStore((s) => s.windows);
  const focusedWindowId = useOSStore((s) => s.focusedWindowId);
  const handleTaskbarClick = useOSStore((s) => s.handleTaskbarClick);
  const openWindow = useOSStore((s) => s.openWindow);
  const isStartMenuOpen = useOSStore((s) => s.isStartMenuOpen);
  const toggleStartMenu = useOSStore((s) => s.toggleStartMenu);
  const startButtonRef = useRef<HTMLButtonElement>(null);

  const openApps = APP_ORDER.filter((id) => windows[id].isOpen);

  return (
    <div className="relative flex h-9 shrink-0 items-center gap-1.5 border-t border-white bg-[#c0c0c0] px-1 font-sans text-[11px] text-black shadow-[inset_0_1px_0_#dfdfdf]">
      <button
        ref={startButtonRef}
        type="button"
        onClick={() => toggleStartMenu()}
        aria-pressed={isStartMenuOpen}
        aria-haspopup="menu"
        className={cn(
          "flex h-7 shrink-0 items-center gap-1.5 bg-[#c0c0c0] px-2 text-[13px] font-black",
          isStartMenuOpen ? "bevel98-pressed" : "bevel98-raised",
        )}
      >
        Start
      </button>
      <StartMenu anchorRef={startButtonRef} bottomClassName="bottom-9" />

      <span aria-hidden className="h-6 w-[2px] shrink-0 bevel98-sunken" />

      {/* Quick Launch */}
      <div className="flex shrink-0 items-center gap-0.5" role="group" aria-label="Quick launch">
        {QUICK_LAUNCH.map((q) => (
          <button
            key={q.id}
            type="button"
            title={q.label}
            aria-label={`Open ${q.label}`}
            onClick={() => openWindow(q.id)}
            className="flex h-7 w-7 items-center justify-center hover:bevel98-raised"
          >
            <AppIcon id={q.id} className="h-5 w-5" />
          </button>
        ))}
      </div>

      <span aria-hidden className="h-6 w-[2px] shrink-0 bevel98-sunken" />

      {/* Open windows */}
      <div className="flex h-full min-w-0 flex-1 items-center gap-1 overflow-x-auto">
        {openApps.map((id) => (
          <TaskbarItem
            key={id}
            label={APPS[id].shortLabel}
            icon={id}
            isFocused={focusedWindowId === id && !windows[id].isMinimized}
            isMinimized={windows[id].isMinimized}
            onClick={() => handleTaskbarClick(id)}
          />
        ))}
      </div>

      {/* Tray */}
      <div className="flex h-7 shrink-0 items-center bevel98-sunken px-3">
        <Clock />
      </div>
    </div>
  );
}
