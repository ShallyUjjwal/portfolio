"use client";

import type { WindowId } from "@/lib/types";
import { cn } from "@/lib/utils/cn";
import { AppIcon } from "./illustrations";

interface TaskbarItemProps {
  label: string;
  icon: WindowId;
  isFocused: boolean;
  isMinimized: boolean;
  onClick: () => void;
}

export function TaskbarItem({ label, icon, isFocused, isMinimized, onClick }: TaskbarItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isFocused}
      aria-label={isMinimized ? `${label} (minimized)` : label}
      className={cn(
        "flex h-7 w-36 shrink-0 items-center gap-1.5 px-2 text-left font-sans text-[11px] text-black",
        isFocused
          ? "bevel98-pressed bg-[repeating-conic-gradient(#c0c0c0_0%_25%,#fff_0%_50%)] bg-[length:2px_2px] font-bold"
          : "bevel98-raised bg-[#c0c0c0]",
        isMinimized && "italic opacity-70",
      )}
    >
      <AppIcon id={icon} className="h-4 w-4 shrink-0" />
      <span className="truncate">{label}</span>
    </button>
  );
}
