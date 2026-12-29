"use client";

import { gsap } from "@/lib/gsap/gsap.config";
import { prefersReducedMotion } from "@/lib/gsap/reduced-motion";

/**
 * SHALLY OS 1.0 — MotionSystem.
 *
 * Centralized, reusable animation logic. Mechanical + tactile + fast
 * (150–350ms), never cinematic. All helpers respect prefers-reduced-motion.
 * Project-specific motion is intentionally NOT defined here yet.
 */

export const MOTION = {
  fast: 0.16,
  base: 0.24,
  expand: 0.34,
  easeIn: "power3.in",
  easeOut: "power2.out",
  stagger: 0.045,
} as const;

/** Reveal a case-study frame from slightly-small, settling into place. */
export function animateFrameIn(el: HTMLElement): gsap.core.Timeline {
  const reduced = prefersReducedMotion();
  const tl = gsap.timeline();
  if (reduced) {
    tl.set(el, { opacity: 1, scale: 1, y: 0 });
    return tl;
  }
  tl.fromTo(
    el,
    { opacity: 0, scale: 0.94, y: 24 },
    { opacity: 1, scale: 1, y: 0, duration: MOTION.expand, ease: MOTION.easeOut },
  );
  return tl;
}

/** Reveal case-study content: header first, then sections in a quick stagger. */
export function animateCaseContent(el: HTMLElement): gsap.core.Timeline {
  const reduced = prefersReducedMotion();
  const tl = gsap.timeline();
  if (reduced || window.matchMedia("(max-width: 1023px)").matches) {
    tl.set(el.querySelectorAll("[data-cs-reveal]"), { opacity: 1, y: 0 });
    return tl;
  }
  tl.fromTo(
    el.querySelectorAll("[data-cs-reveal]"),
    { opacity: 0, y: 14 },
    { opacity: 1, y: 0, duration: MOTION.base, ease: MOTION.easeOut, stagger: MOTION.stagger },
  );
  return tl;
}

/** Icon reaction on launch: a tiny mechanical dip. */
export function animateIconLaunch(el: HTMLElement | null): void {
  if (!el || prefersReducedMotion()) return;
  gsap.fromTo(
    el,
    { scale: 1 },
    { scale: 0.9, duration: MOTION.fast, ease: MOTION.easeIn, yoyo: true, repeat: 1 },
  );
}

/** Subtle desktop shift while launching: the shell presses back slightly. */
export function animateDesktopShift(el: HTMLElement | null): void {
  if (!el || prefersReducedMotion()) return;
  gsap.fromTo(
    el,
    { scale: 1, opacity: 1 },
    { scale: 0.985, opacity: 0.92, duration: MOTION.base, ease: MOTION.easeIn, yoyo: true, repeat: 1 },
  );
}

/**
 * Folder-open sequence (steps 2–5 of the launch):
 * icon compresses (1 → 0.94), lifts (-4px), overshoots to 1.04, then the
 * closed SVG swaps to the open SVG which reveals with a tiny back.out pop.
 * `swap` is called by the caller at the moment of the asset change.
 * Total ≈ 150ms + 120ms — fast and mechanical.
 */
export function animateFolderOpen(
  el: HTMLElement,
  swap: () => void,
): gsap.core.Timeline {
  const reduced = prefersReducedMotion();
  const tl = gsap.timeline();
  if (reduced) {
    swap();
    return tl;
  }
  tl.to(el, { scale: 0.94, y: -4, duration: 0.08, ease: MOTION.easeIn })
    .to(el, { scale: 1.04, duration: 0.07, ease: MOTION.easeOut })
    .add(swap)
    .fromTo(
      el,
      { scale: 0.92, opacity: 0.7 },
      { scale: 1, opacity: 1, duration: 0.12, ease: "back.out(2.2)" },
    );
  return tl;
}

/**
 * Window-grows-out-of-the-icon: tween a freshly-mounted window from the
 * icon's on-screen rect to its final layout. Returns the tween so callers
 * can clean it up.
 */
export function animateWindowFromIcon(
  windowEl: HTMLElement,
  iconRect: { left: number; top: number; width: number; height: number },
): gsap.core.Tween | null {
  if (prefersReducedMotion()) {
    gsap.set(windowEl, { opacity: 1, scale: 1, x: 0, y: 0 });
    return null;
  }
  const rect = windowEl.getBoundingClientRect();
  const originX = iconRect.left + iconRect.width / 2 - (rect.left + rect.width / 2);
  const originY = iconRect.top + iconRect.height / 2 - (rect.top + rect.height / 2);
  const scale = Math.max(0.3, Math.min(0.85, iconRect.width / Math.max(rect.width, 1)));
  return gsap.fromTo(
    windowEl,
    { opacity: 0, scale, x: originX, y: originY, transformOrigin: "center center" },
    {
      opacity: 1,
      scale: 1,
      x: 0,
      y: 0,
      duration: 0.32,
      ease: "power3.out",
    },
  );
}

export const MotionSystem = {
  MOTION,
  animateFrameIn,
  animateCaseContent,
  animateIconLaunch,
  animateDesktopShift,
  animateFolderOpen,
  animateWindowFromIcon,
};
