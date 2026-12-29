"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useOSStore } from "@/lib/store/os-store";
import { PROJECT_CASE_STUDIES, PROJECT_CASE_STUDY_IDS } from "@/lib/project-case-studies";
import { cn } from "@/lib/utils/cn";

type MenuId = "system" | "file" | "view" | "projects" | "aboutMenu" | "help";

interface MenuSpec {
  id: MenuId;
  label: string;
  items: MenuItemSpec[];
}

type MenuItemSpec =
  | { kind: "action"; label: string; run: () => void; disabled?: boolean }
  | { kind: "sep" };

/**
 * SHALLY OS 1.0 top system menu. Every item performs a real action —
 * no decorative entries.
 */
export function SystemMenu() {
  const router = useRouter();
  const focusedWindowId = useOSStore((s) => s.focusedWindowId);
  const openWindow = useOSStore((s) => s.openWindow);
  const closeWindow = useOSStore((s) => s.closeWindow);
  const arrangeIcons = useOSStore((s) => s.arrangeIcons);
  const desktopLayout = useOSStore((s) => s.desktopLayout);
  const setDesktopLayout = useOSStore((s) => s.setDesktopLayout);

  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!openMenu) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!barRef.current?.contains(e.target as Node)) setOpenMenu(null);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenu]);

  const MENUS: MenuSpec[] = [
    {
      id: "system",
      label: "Shally",
      items: [
        { kind: "action", label: "About This System", run: () => openWindow("about") },
        { kind: "action", label: "Control Panel", run: () => openWindow("settings") },
        { kind: "sep" },
        { kind: "action", label: "Shut Down", run: () => useOSStore.getState().reboot() },
      ],
    },
    {
      id: "file",
      label: "File",
      items: [
        {
          kind: "action",
          label: "Close Window",
          run: () => focusedWindowId && closeWindow(focusedWindowId),
          disabled: !focusedWindowId,
        },
      ],
    },
    {
      id: "view",
      label: "View",
      items: [
        { kind: "action", label: "Arrange Icons", run: () => arrangeIcons() },
        {
          kind: "action",
          label: desktopLayout === "grid" ? "Grid ✓" : "Grid",
          run: () => setDesktopLayout("grid"),
        },
        {
          kind: "action",
          label: desktopLayout === "list" ? "List ✓" : "List",
          run: () => setDesktopLayout("list"),
        },
      ],
    },
    {
      id: "projects",
      label: "Projects",
      items: PROJECT_CASE_STUDY_IDS.map((id) => {
        const cs = PROJECT_CASE_STUDIES[id];
        return {
          kind: "action" as const,
          label: `${cs.title} — ${cs.category}`,
          run: () => {
            // Case studies open directly in fullscreen via their route.
            router.push(`/projects/${cs.id}`);
          },
        };
      }),
    },
    {
      id: "aboutMenu",
      label: "About",
      items: [{ kind: "action", label: "ABOUT.TXT", run: () => openWindow("about") }],
    },
  ];

  return (
    <header
      ref={barRef}
      role="menubar"
      aria-label="SHALLY OS system menu"
      className="relative z-40 flex h-7 shrink-0 items-stretch gap-0 border-b border-[#808080] bg-background-secondary px-1 font-sans text-[12px] text-foreground"
    >
      {MENUS.map((menu) => (
        <div key={menu.id} className="relative flex items-stretch">
          <button
            type="button"
            role="menuitem"
            aria-haspopup="menu"
            aria-expanded={openMenu === menu.id}
            onClick={() => setOpenMenu((v) => (v === menu.id ? null : menu.id))}
            onMouseEnter={() => setOpenMenu((v) => (v === null ? v : menu.id))}
            className={cn(
              "flex items-center px-2",
              menu.id === "system" && "gap-1.5 font-bold tracking-wide",
            )}
          >
            {menu.label}
          </button>
          {openMenu === menu.id && (
            <div
              role="menu"
              aria-label={menu.label}
              className="absolute left-0 top-full z-50 min-w-44 border border-border bg-background-secondary py-0.5 shadow-[2px_2px_0_0_rgba(0,0,0,0.35)]"
            >
              {menu.items.map((item, i) =>
                item.kind === "sep" ? (
                  <div key={`sep-${i}`} className="my-0.5 border-t border-border" />
                ) : (
                  <button
                    key={item.label}
                    type="button"
                    role="menuitem"
                    disabled={item.disabled}
                    onClick={() => {
                      setOpenMenu(null);
                      item.run();
                    }}
                    className={cn(
                      "menu-item flex w-full items-center px-3 py-1 text-left",
                      item.disabled && "opacity-40",
                    )}
                  >
                    {item.label}
                  </button>
                ),
              )}
            </div>
          )}
        </div>
      ))}
      <div className="ml-auto flex items-center gap-2 whitespace-nowrap pr-1 text-[10px] uppercase tracking-wide text-muted">
        <span aria-hidden title="Region" className="max-[359px]:hidden">IND</span>
        <SystemClock />
      </div>
    </header>
  );
}

function SystemClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () =>
      setTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    update();
    const id = window.setInterval(update, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return <span className="tabular-nums text-foreground">{time ?? "--:--"}</span>;
}
