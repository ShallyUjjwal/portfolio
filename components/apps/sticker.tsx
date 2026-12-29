"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

/**
 * A taped-on vinyl sticker: die-cut edge, gloss, a corner that peels. With a
 * mouse or pen it peels off and can be stuck somewhere else; double-click puts
 * it back. Touch is left alone so the page still scrolls.
 *
 * The outer box takes the page's reveal tween and the drag offset, so neither
 * overrides the tilt or hover lift of the sticker itself.
 */
export function Sticker({ tilt = 0, bg = "#fff6e6", color = "#2b1d18", className = "", children }: {
  tilt?: number;
  bg?: string;
  color?: string;
  className?: string;
  children: ReactNode;
}) {
  const drag = useRef({ moved: false, x: 0, y: 0 });

  // Follows the pointer on the window, so a fast flick can't leave the sticker
  // behind. No pointer capture: that would swallow clicks on its links.
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || e.button !== 0) return;
    const el = e.currentTarget;
    const d = drag.current;
    const startX = e.clientX - d.x;
    const startY = e.clientY - d.y;
    d.moved = false;

    const move = (ev: globalThis.PointerEvent) => {
      const x = ev.clientX - startX;
      const y = ev.clientY - startY;
      // A few pixels of slack, so a slightly shaky click is still a click.
      if (!d.moved && Math.hypot(x - d.x, y - d.y) < 5) return;
      d.moved = true;
      el.dataset.dragging = "true";
      Object.assign(d, { x, y });
      el.style.translate = `${x}px ${y}px`;
      el.style.zIndex = "30";
    };
    const release = () => {
      delete el.dataset.dragging;
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
  };

  return (
    <div
      data-cs-reveal
      className="sticker-drag"
      onPointerDown={onPointerDown}
      onDragStart={(e) => e.preventDefault()}
      onClickCapture={(e) => {
        // The click that ends a drag must not follow the sticker's link.
        if (drag.current.moved) e.preventDefault();
        drag.current.moved = false;
      }}
      onDoubleClick={(e) => {
        Object.assign(drag.current, { x: 0, y: 0 });
        e.currentTarget.style.translate = "";
        e.currentTarget.style.zIndex = "";
      }}
    >
      <div className={`sticker p-3 ${className}`} style={{ backgroundColor: bg, color, rotate: `${tilt}deg` }}>
        <span aria-hidden className="sticker-tape" />
        {children}
      </div>
    </div>
  );
}
