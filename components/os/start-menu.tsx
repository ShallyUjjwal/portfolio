"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { gsap, useGSAP } from "@/lib/gsap/gsap.config";
import { prefersReducedMotion } from "@/lib/gsap/reduced-motion";
import { useOSStore } from "@/lib/store/os-store";
import { isProjectWindowId, type WindowId } from "@/lib/types";
import { cn } from "@/lib/utils/cn";
import { AppIcon } from "./illustrations";

const MENU_ITEMS: { id: WindowId; label: string }[] = [
  { id: "work", label: "Case Studies" },
  { id: "side-projects", label: "Side Projects" },
  { id: "skills", label: "Skills" },
  { id: "project-niva", label: "NIVA" },
  { id: "project-souly", label: "SOULY" },
  { id: "project-eldercare", label: "ELDERCARE" },
  { id: "about", label: "About.txt" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
  { id: "settings", label: "Settings" },
];

interface StartMenuProps {
  anchorRef: React.RefObject<HTMLElement | null>;
  bottomClassName?: string;
}

export function StartMenu({ anchorRef, bottomClassName = "bottom-9" }: StartMenuProps) {
  const isOpen = useOSStore((s) => s.isStartMenuOpen);
  const openWindow = useOSStore((s) => s.openWindow);
  const closeStartMenu = useOSStore((s) => s.closeStartMenu);
  const reboot = useOSStore((s) => s.reboot);
  const menuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useGSAP(
    () => {
      const el = menuRef.current;
      if (!el) return;
      const reduced = prefersReducedMotion();
      if (isOpen) {
        gsap.fromTo(
          el,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: reduced ? 0 : 0.16, ease: "power2.out" },
        );
      }
    },
    { dependencies: [isOpen], scope: menuRef },
  );

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (menuRef.current?.contains(target)) return;
      if (anchorRef.current?.contains(target)) return;
      closeStartMenu();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeStartMenu();
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, anchorRef, closeStartMenu]);

  if (!isOpen) return null;

  return (
    <div
      ref={menuRef}
      role="menu"
      aria-label="Start menu"
      className={cn(
        "absolute left-0 z-50 w-56 bevel98-raised bg-[#c0c0c0] p-[3px] font-sans text-xs",
        bottomClassName,
      )}
    >
      <div className="bg-[linear-gradient(90deg,#000080,#1084d0)] px-3 py-2 text-sm font-bold text-white">
        <span>Shally&apos;s World</span>
      </div>
      <ul className="py-1">
        {MENU_ITEMS.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                closeStartMenu();
                if (isProjectWindowId(item.id)) {
                  // Case studies open directly in fullscreen via their route.
                  router.push(`/projects/${item.id.replace("project-", "")}`);
                } else {
                  openWindow(item.id);
                }
              }}
              className="menu-item flex w-full items-center gap-2 px-3 py-1.5 text-left tracking-wide text-foreground"
            >
              <AppIcon id={item.id} className="h-6 w-6" />
              {item.label}
            </button>
          </li>
        ))}
      </ul>
      <div className="border-t border-border py-1">
        <button
          type="button"
          role="menuitem"
          onClick={() => reboot()}
          className="menu-item flex w-full items-center gap-2 px-3 py-1.5 text-left tracking-wide text-foreground"
        >
          Shut Down
        </button>
      </div>
    </div>
  );
}
