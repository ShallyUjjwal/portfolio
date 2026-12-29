"use client";

import type { AppDefinition } from "@/lib/apps";
import { cn } from "@/lib/utils/cn";
import { AppIcon } from "./illustrations";

interface WindowHeaderProps {
  ref?: React.Ref<HTMLDivElement>;
  app: AppDefinition;
  isFocused: boolean;
  isMaximized: boolean;
  onMinimize: () => void;
  onMaximize: () => void;
  onClose: () => void;
}

/** Classic 9x control button: silver beveled square, bold black glyph. */
function ControlButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="bevel-raised active:bevel-pressed flex h-[14px] w-[16px] items-center justify-center bg-background-secondary max-md:h-7 max-md:w-8"
    >
      {children}
    </button>
  );
}

export function WindowHeader({
  ref,
  app,
  isFocused,
  isMaximized,
  onMinimize,
  onMaximize,
  onClose,
}: WindowHeaderProps) {
  return (
    <div
      ref={ref}
      className={cn(
        // Persistent header: shrink-0 keeps it fixed at the top of the app
        // shell in both floating and maximized states; never unmounted.
        "z-10 flex shrink-0 cursor-grab select-none items-center gap-1.5 px-1.5 py-[3px] active:cursor-grabbing",
        isFocused
          ? "titlebar-active-bg text-white"
          : "titlebar-inactive-bg text-[#d4d4d4]",
      )}
    >
      <span className="flex min-w-0 items-center gap-1.5">
      <AppIcon id={app.id} className="h-4 w-4 shrink-0" />
      <span className="truncate font-sans text-[12px] font-bold">
        {app.title}
      </span>
      </span>
      <div className="ml-auto flex shrink-0 items-center gap-[2px]">
        {/* minimize */}
        <ControlButton label={`Minimize ${app.shortLabel}`} onClick={onMinimize}>
          <svg viewBox="0 0 8 8" className="h-2 w-2" aria-hidden>
            <rect x="1" y="5.5" width="5" height="1.8" fill="#000" />
          </svg>
        </ControlButton>
        {/* maximize / restore */}
        <ControlButton
          label={isMaximized ? `Restore ${app.shortLabel}` : `Maximize ${app.shortLabel}`}
          onClick={onMaximize}
        >
          {isMaximized ? (
            <svg viewBox="0 0 9 9" className="h-2.5 w-2.5" aria-hidden>
              <rect x="2.5" y="0.5" width="5.5" height="5.5" fill="none" stroke="#000" strokeWidth="1.1" />
              <rect x="2.5" y="0.5" width="5.5" height="1.6" fill="#000" />
              <rect x="0.5" y="2.8" width="5.5" height="5.5" fill="#c0c0c0" stroke="#000" strokeWidth="1.1" />
              <rect x="0.5" y="2.8" width="5.5" height="1.6" fill="#000" />
            </svg>
          ) : (
            <svg viewBox="0 0 9 9" className="h-2.5 w-2.5" aria-hidden>
              <rect x="0.8" y="0.8" width="7.4" height="7.4" fill="none" stroke="#000" strokeWidth="1.2" />
              <rect x="0.8" y="0.8" width="7.4" height="2.2" fill="#000" />
            </svg>
          )}
        </ControlButton>
        {/* close */}
        <ControlButton label={`Close ${app.shortLabel}`} onClick={onClose}>
          <svg viewBox="0 0 8 8" className="h-2 w-2" aria-hidden>
            <path d="M0.8 0.8 7.2 7.2M7.2 0.8 0.8 7.2" stroke="#000" strokeWidth="1.7" strokeLinecap="square" />
          </svg>
        </ControlButton>
      </div>
    </div>
  );
}
