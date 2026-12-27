"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useOSStore } from "@/lib/store/os-store";

/**
 * XP-style "software update" dialog announcing a featured project. Both
 * buttons are real: View opens the NIVA case study, Later dismisses it.
 * Appears a couple of seconds after boot (desktop only — mounted by Desktop).
 */
export function UpdatePopup() {
  const isBooted = useOSStore((s) => s.isBooted);
  const router = useRouter();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isBooted) return;
    const id = window.setTimeout(() => setVisible(true), 2500);
    return () => {
      window.clearTimeout(id);
      setVisible(false);
    };
  }, [isBooted]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="New project discovered"
      className="bevel-raised absolute bottom-3 right-3 z-[9999] w-72 bg-background-secondary p-[3px] shadow-[3px_3px_0_rgba(0,0,0,0.4)]"
    >
      <div className="titlebar-active-bg flex items-center justify-between px-1.5 py-[3px] font-sans text-[12px] font-bold text-white">
        <span>Software Update</span>
        <button
          type="button"
          aria-label="Close"
          onClick={() => setVisible(false)}
          className="bevel-raised flex h-[14px] w-[16px] items-center justify-center bg-background-secondary"
        >
          <svg viewBox="0 0 8 8" className="h-2 w-2" aria-hidden>
            <path d="M0.8 0.8 7.2 7.2M7.2 0.8 0.8 7.2" stroke="#000" strokeWidth="1.7" strokeLinecap="square" />
          </svg>
        </button>
      </div>
      <div className="flex gap-3 p-3 font-sans text-xs text-foreground">
        <span
          aria-hidden
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-black bg-[#ffff00] text-lg font-black"
        >
          !
        </span>
        <div className="min-w-0">
          <p className="font-bold">New project discovered!</p>
          <p className="mt-0.5 text-muted">NIVA — Plant Market is ready to view.</p>
          <div aria-hidden className="mt-2 flex h-3.5 gap-[2px] border border-[#7f9db9] bg-white p-[2px]">
            {Array.from({ length: 14 }).map((_, i) => (
              <span key={i} className="h-full flex-1 bg-[#3bb143]" />
            ))}
          </div>
        </div>
      </div>
      <div className="flex justify-end gap-2 px-3 pb-3">
        <button
          type="button"
          onClick={() => {
            setVisible(false);
            router.push("/projects/niva");
          }}
          className="bevel-raised px-4 py-1 font-sans text-xs font-bold"
        >
          View
        </button>
        <button
          type="button"
          onClick={() => setVisible(false)}
          className="bevel-raised px-4 py-1 font-sans text-xs"
        >
          Later
        </button>
      </div>
    </div>
  );
}
