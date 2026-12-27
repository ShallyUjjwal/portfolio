"use client";

import { useEffect, type ReactNode } from "react";
import { applyCrt, readCrtPreference } from "@/lib/crt/effect";

/**
 * SHALLY OS 1.0 — GlassShell.
 *
 * The interface renders beneath a barely-curved sheet of glass: soft
 * center-pooling light, gentle edge falloff, one faint diagonal reflection,
 * and the identity's own paper grain. Elegantly invisible — no CRT devices
 * (no scanlines, no RGB ring, no flicker, no bezel or monitor frame).
 *
 * `.glass-screen-content` carries a transform, making it the containing
 * block for fixed-position descendants: boot screen, maximized windows,
 * menus, and context menus all stay inside the surface. Pointer coordinates
 * inside the surface must be converted with `toScreenCoords()`
 * (lib/crt/screen.ts).
 */
export function GlassShell({ children }: { children: ReactNode }) {
  useEffect(() => {
    applyCrt(readCrtPreference());
  }, []);

  return (
    <div className="glass-root">
      <div className="glass-screen">
        <div className="glass-screen-content">{children}</div>
        <div className="glass-layer glass-crt" aria-hidden />
        <div className="glass-layer glass-curvature" aria-hidden />
        <div className="glass-layer glass-edge" aria-hidden />
        <div className="glass-layer glass-grain" aria-hidden />
        <div className="glass-layer glass-reflection" aria-hidden />
        <div className="glass-layer glass-glow" aria-hidden />
      </div>
    </div>
  );
}
