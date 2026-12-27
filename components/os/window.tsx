"use client";

import { useRef, useState, type ReactNode } from "react";
import { gsap, useGSAP, Draggable } from "@/lib/gsap/gsap.config";
import { prefersReducedMotion } from "@/lib/gsap/reduced-motion";
import { useOSStore } from "@/lib/store/os-store";
import type { WindowId } from "@/lib/types";
import { APPS } from "@/lib/apps";
import { useIsDesktopViewport } from "@/lib/hooks/use-is-desktop-viewport";
import { cn } from "@/lib/utils/cn";
import { MenuBar } from "./menu-bar";
import { StatusBar } from "./status-bar";
import { WindowHeader } from "./window-header";

interface WindowProps {
  id: WindowId;
  children: ReactNode;
}

export function Window({ id, children }: WindowProps) {
  const app = APPS[id];
  const windowState = useOSStore((s) => s.windows[id]);
  const focusedWindowId = useOSStore((s) => s.focusedWindowId);
  const closeWindow = useOSStore((s) => s.closeWindow);
  const focusWindow = useOSStore((s) => s.focusWindow);
  const toggleMinimize = useOSStore((s) => s.toggleMinimize);
  const toggleMaximize = useOSStore((s) => s.toggleMaximize);
  const commitBounds = useOSStore((s) => s.commitBounds);
  const openWindow = useOSStore((s) => s.openWindow);

  const isDesktop = useIsDesktopViewport();
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(windowState.isOpen);
  const [isMounted, setIsMounted] = useState(windowState.isOpen);

  const isFocused = focusedWindowId === id;
  const isVisible = windowState.isOpen && !windowState.isMinimized;

  useGSAP(
    () => {
      const isOpen = windowState.isOpen;

      if (isOpen && !isMounted) {
        // Mount first so the container exists in the DOM; this effect re-runs
        // once `isMounted` flips true and the ref is attached.
        setIsMounted(true);
        return;
      }

      const el = containerRef.current;
      if (!el) return;
      const reduced = prefersReducedMotion();
      const wasOpen = wasOpenRef.current;

      if (isOpen && isVisible) {
        if (reduced) {
          gsap.set(el, { opacity: 1, scale: 1, y: 0 });
        } else {
          gsap.fromTo(
            el,
            { opacity: 0, scale: 0.96, y: 10 },
            { opacity: 1, scale: 1, y: 0, duration: 0.22, ease: "power2.out" },
          );
        }
      } else if (isOpen && windowState.isMinimized) {
        gsap.to(el, {
          opacity: 0,
          y: 28,
          scale: 0.92,
          duration: reduced ? 0 : 0.16,
          ease: "power2.in",
        });
      } else if (wasOpen && !isOpen) {
        gsap.to(el, {
          opacity: 0,
          scale: 0.96,
          duration: reduced ? 0 : 0.14,
          ease: "power2.in",
          onComplete: () => setIsMounted(false),
        });
        // Fallback: never depend on a single tween callback for unmount
        // (tweens can be interrupted when windows close while minimized).
        const t = window.setTimeout(() => setIsMounted(false), 400);
        return () => window.clearTimeout(t);
      }

      wasOpenRef.current = isOpen;
    },
    { dependencies: [windowState.isOpen, windowState.isMinimized, isMounted], scope: containerRef },
  );


  useGSAP(
    () => {
      if (!isDesktop || windowState.isMaximized) return;
      const headerEl = headerRef.current;
      const containerEl = containerRef.current;
      const desktopEl = document.getElementById("desktop-surface");
      if (!headerEl || !containerEl || !desktopEl) return;

      const [instance] = Draggable.create(containerEl, {
        trigger: headerEl,
        type: "top,left",
        bounds: desktopEl,
        dragClickables: false,
        onPress: () => focusWindow(id),
        onDragEnd: () => {
          const left = parseFloat(containerEl.style.left) || 0;
          const top = parseFloat(containerEl.style.top) || 0;
          commitBounds(id, {
            position: { x: left, y: top },
            size: windowState.size,
          });
        },
      });

      return () => {
        instance.kill();
      };
    },
    { dependencies: [isDesktop, windowState.isMaximized, isMounted], scope: containerRef },
  );

  if (!isMounted) return null;

  const isFloating = isDesktop && !windowState.isMaximized;

  const style: React.CSSProperties = isFloating
    ? {
        left: windowState.position.x,
        top: windowState.position.y,
        width: windowState.size.width,
        height: windowState.size.height,
        zIndex: windowState.zIndex,
      }
    : { zIndex: windowState.zIndex };

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={app.title}
      aria-hidden={!isVisible}
      inert={!isVisible ? true : undefined}
      className={cn(
        // AppShell: flex column — header (shrink-0) on top, content (flex-1
        // min-h-0) below. Maximized is `absolute inset-0` INSIDE the desktop
        // content area (between the top SystemMenu and the taskbar), so the
        // window's own header stays visible and nothing covers it; `fixed`
        // would span the whole CRT glass and slide the header under the
        // SystemMenu. Toggling maximize only changes this layout state —
        // the header is never unmounted or duplicated.
        "flex flex-col overflow-hidden bg-background-secondary select-text",
        isFloating ? "absolute bevel-window p-[3px]" : "absolute inset-0 h-full w-full p-[2px]",
      )}
      style={style}
      onMouseDownCapture={() => focusWindow(id)}
      onKeyDown={(e) => {
        if (e.key === "Escape" && isFocused) {
          e.stopPropagation();
          closeWindow(id);
        }
      }}
    >
      <WindowHeader
        ref={headerRef}
        app={app}
        isFocused={isFocused}
        isMaximized={windowState.isMaximized}
        onMinimize={() => toggleMinimize(id)}
        onMaximize={() => toggleMaximize(id)}
        onClose={() => closeWindow(id)}
      />
      {app.chrome === "explorer" && (
        <MenuBar onClose={() => closeWindow(id)} onHelp={() => openWindow("about")} />
      )}
      <div
        className={cn(
          "min-h-0 flex-1 overflow-y-auto bevel-sunken bg-surface text-foreground mt-[2px]",
          app.chrome === "explorer" ? "p-1" : app.kind === "project" ? "p-0" : "p-4",
        )}
      >
        {children}
      </div>
      {app.chrome === "explorer" && (
        <StatusBar
          items={[
            app.statusHint ?? "",
            `${windowState.size.width} × ${windowState.size.height}`,
          ]}
        />
      )}
    </div>
  );
}
