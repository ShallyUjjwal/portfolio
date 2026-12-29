"use client";

import { useState } from "react";
import { PROFILE } from "@/lib/profile";

/**
 * The number stays off the page until a visitor asks for it, and can be hidden again. It is imported
 * here, not passed in as a prop, so it is not written into the page's HTML.
 */
export function PhoneReveal() {
  const [shown, setShown] = useState(false);
  if (!PROFILE.phone) return null;

  return (
    <li className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      <span className="w-24 shrink-0 uppercase tracking-widest text-muted">
        <span aria-hidden className="mr-1.5">📞</span>
        Phone
      </span>
      <span aria-hidden className="text-subtle">:</span>
      {shown && (
        <a href={`tel:${PROFILE.phone.replace(/[^+\d]/g, "")}`} className="tap font-bold text-accent underline hover:no-underline">
          {PROFILE.phone}
        </a>
      )}
      <button type="button" aria-expanded={shown} onClick={() => setShown(!shown)} className="tap bevel-raised active:bevel-pressed bg-background-secondary px-2.5 py-1 font-bold uppercase text-foreground hover:bg-elevated">
        {shown ? "Hide" : "Show number"}
      </button>
    </li>
  );
}
