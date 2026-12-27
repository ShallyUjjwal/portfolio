"use client";

import type { ReactNode } from "react";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { gsap, useGSAP } from "@/lib/gsap/gsap.config";
import { prefersReducedMotion } from "@/lib/gsap/reduced-motion";
import { useOSStore } from "@/lib/store/os-store";
import { useIsDesktopViewport } from "@/lib/hooks/use-is-desktop-viewport";
import { toScreenCoords } from "@/lib/crt/screen";
import { DESKTOP_ORDER } from "@/lib/apps";
import {
  isProjectWindowId,
  type WindowId,
} from "@/lib/types";
import { ContextMenu, type ContextMenuState } from "./context-menu";
import { DesktopIcon } from "./desktop-icon";
import { IconContextMenu } from "./icon-context-menu";
import { SystemMenu } from "./system-menu";
import { Taskbar } from "./taskbar";
import { MobileTabBar } from "./mobile-tab-bar";
import { WindowManager } from "./window-manager";
import { Wallpaper } from "./wallpaper";
import { Scrapbook } from "./scrapbook";
import { UpdatePopup } from "./update-popup";

interface DesktopProps {
  appContent: Record<WindowId, ReactNode>;
}

export function Desktop({ appContent }: DesktopProps) {
  const isBooted = useOSStore((s) => s.isBooted);
  const openWindow = useOSStore((s) => s.openWindow);
  const router = useRouter();
  const isDesktop = useIsDesktopViewport();
  const iconsRef = useRef<HTMLDivElement>(null);
  const [selectedIconId, setSelectedIconId] = useState<WindowId | null>(null);
  const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [iconMenu, setIconMenu] = useState<{ id: WindowId; x: number; y: number } | null>(null);
  const iconPositions = useOSStore((s) => s.iconPositions);
  const desktopLayout = useOSStore((s) => s.desktopLayout);

  /**
   * Open a project: straight to the full-viewport case-study page — the
   * icon runs its folder-open animation, then the route takes over. No
   * floating window first.
   */
  const openProject = (id: WindowId) => {
    router.push(`/projects/${id.replace("project-", "")}`);
  };

  useGSAP(
    () => {
      if (!isBooted || !iconsRef.current) return;
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        "[data-desktop-icon]",
        { opacity: 0, y: 4 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.03,
          duration: 0.22,
          ease: "power1.out",
        },
      );
    },
    { dependencies: [isBooted, refreshKey], scope: iconsRef },
  );

  return (
    <div
      id="desktop-surface"
      // h-full (not h-dvh): the desktop fills the CRT glass, not the viewport.
      className="desktop-grid texture-desktop relative flex h-full w-full flex-col overflow-hidden bg-background"
      onClick={() => setSelectedIconId(null)}
      onContextMenu={(e) => {
        if (!isDesktop) return;
        e.preventDefault();
        setSelectedIconId(null);
        // Inside the CRT glass, fixed elements position in content space —
        // convert the viewport-space pointer coords first.
        const p = toScreenCoords(e.clientX, e.clientY);
        setContextMenu({ x: p.x, y: p.y });
      }}
    >
      <SystemMenu />
      <div className="relative flex-1 overflow-hidden">
        <Wallpaper />
        <Scrapbook />
        {isDesktop && (
          <div
            ref={iconsRef}
            className={
              desktopLayout === "grid"
                ? "relative z-[1] flex h-full min-h-0 flex-col flex-wrap content-start gap-3 p-4"
                : "relative z-[1] flex h-full min-h-0 flex-col flex-nowrap content-start gap-1 overflow-y-auto p-6"
            }
          >
            {DESKTOP_ORDER.map((id) => {
              const fixed = iconPositions[id];
              return (
                <div
                  key={id}
                  data-desktop-icon
                  className={fixed ? "absolute" : undefined}
                  style={fixed ? { left: fixed.x, top: fixed.y } : undefined}
                >
                  <DesktopIcon
                    id={id}
                    isSelected={selectedIconId === id}
                    onSelect={setSelectedIconId}
                    onOpen={(openId) => {
                      setSelectedIconId(openId);
                      if (isProjectWindowId(openId)) {
                        openProject(openId);
                      } else {
                        openWindow(openId);
                      }
                    }}
                    onContextMenu={(x, y) => {
                      const p = toScreenCoords(x, y);
                      setSelectedIconId(id);
                      setIconMenu({ id, x: p.x, y: p.y });
                    }}
                  />
                </div>
              );
            })}
          </div>
        )}
        <WindowManager appContent={appContent} />
        {isDesktop && <UpdatePopup />}
      </div>
      {isDesktop ? <Taskbar /> : <MobileTabBar />}
      {contextMenu && (
        <ContextMenu
          state={contextMenu}
          onClose={() => setContextMenu(null)}
          onRefresh={() => setRefreshKey((k) => k + 1)}
          onSystemInfo={() => openWindow("about")}
          onSettings={() => openWindow("settings")}
          onArrangeIcons={() => useOSStore.getState().arrangeIcons()}
        />
      )}
      {iconMenu && (
        <IconContextMenu
          iconId={iconMenu.id}
          position={{ x: iconMenu.x, y: iconMenu.y }}
          onClose={() => setIconMenu(null)}
          onOpen={(id) => {
            if (isProjectWindowId(id)) {
              openProject(id);
            } else {
              openWindow(id);
            }
          }}
          onProperties={(id) => openWindow(id)}
        />
      )}
    </div>
  );
}
