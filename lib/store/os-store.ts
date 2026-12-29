"use client";

import { create } from "zustand";
import { APPS, APP_ORDER } from "@/lib/apps";
import type { WindowId } from "@/lib/types";

export type { WindowId } from "@/lib/types";

export interface WindowBounds {
  position: { x: number; y: number };
  size: { width: number; height: number };
}

export interface WindowState extends WindowBounds {
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
}

export type DesktopLayout = "grid" | "list";

interface OSStore {
  windows: Record<WindowId, WindowState>;
  focusedWindowId: WindowId | null;
  nextZIndex: number;
  isBooted: boolean;
  isStartMenuOpen: boolean;
  /** User-dragged desktop-icon positions (desktop viewport only). */
  iconPositions: Partial<Record<WindowId, { x: number; y: number }>>;
  /** Desktop icon arrangement: "grid" (flowing grid) or "list" (single column). */
  desktopLayout: DesktopLayout;
  /** "slideshow", a pixel scene id, "hills", or "solid" for a plain colour. */
  wallpaper: string;
  setWallpaper: (wallpaper: string) => void;
  setIconPosition: (id: WindowId, pos: { x: number; y: number }) => void;
  arrangeIcons: () => void;
  setDesktopLayout: (layout: DesktopLayout) => void;
  openWindow: (id: WindowId) => void;
  closeWindow: (id: WindowId) => void;
  focusWindow: (id: WindowId) => void;
  toggleMinimize: (id: WindowId) => void;
  toggleMaximize: (id: WindowId) => void;
  commitBounds: (id: WindowId, bounds: WindowBounds) => void;
  handleTaskbarClick: (id: WindowId) => void;
  setBooted: () => void;
  toggleStartMenu: () => void;
  closeStartMenu: () => void;
  reboot: () => void;
}

const BASE_Z_INDEX = 10;

function createInitialWindows(): Record<WindowId, WindowState> {
  return APP_ORDER.reduce(
    (acc, id) => {
      const def = APPS[id];
      acc[id] = {
        isOpen: false,
        isMinimized: false,
        isMaximized: false,
        zIndex: BASE_Z_INDEX,
        position: { ...def.defaultPosition },
        size: { ...def.defaultSize },
      };
      return acc;
    },
    {} as Record<WindowId, WindowState>,
  );
}

function findTopWindow(
  windows: Record<WindowId, WindowState>,
  excludeId: WindowId,
): WindowId | null {
  let top: WindowId | null = null;
  let topZ = -Infinity;
  for (const key of Object.keys(windows) as WindowId[]) {
    if (key === excludeId) continue;
    const w = windows[key];
    if (w.isOpen && !w.isMinimized && w.zIndex > topZ) {
      top = key;
      topZ = w.zIndex;
    }
  }
  return top;
}

const STORAGE_KEY = "shally_os_icon_positions";

function getSavedPositions(): Partial<Record<WindowId, { x: number; y: number }>> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function persistPositions(positions: Partial<Record<WindowId, { x: number; y: number }>>) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(positions));
  } catch {
    // Ignore storage quota errors
  }
}

export const useOSStore = create<OSStore>((set, get) => ({
  windows: createInitialWindows(),
  focusedWindowId: null,
  nextZIndex: BASE_Z_INDEX + 1,
  isBooted: false,
  isStartMenuOpen: false,
  iconPositions: typeof window !== "undefined" ? getSavedPositions() : {},
  desktopLayout: "grid",
  wallpaper: "slideshow",
  setWallpaper: (wallpaper) => set({ wallpaper }),

  openWindow: (id) => {
    set((state) => {
      const z = state.nextZIndex;
      return {
        windows: {
          ...state.windows,
          [id]: { ...state.windows[id], isOpen: true, isMinimized: false, zIndex: z },
        },
        focusedWindowId: id,
        nextZIndex: z + 1,
        isStartMenuOpen: false,
      };
    });
  },

  closeWindow: (id) => {
    set((state) => {
      const wasFocused = state.focusedWindowId === id;
      const nextFocused = wasFocused
        ? findTopWindow(state.windows, id)
        : state.focusedWindowId;
      return {
        windows: {
          ...state.windows,
          [id]: {
            ...state.windows[id],
            isOpen: false,
            isMinimized: false,
            isMaximized: false,
          },
        },
        focusedWindowId: nextFocused,
      };
    });
  },

  focusWindow: (id) => {
    set((state) => {
      if (!state.windows[id].isOpen) return {};
      const z = state.nextZIndex;
      return {
        windows: {
          ...state.windows,
          [id]: { ...state.windows[id], zIndex: z, isMinimized: false },
        },
        focusedWindowId: id,
        nextZIndex: z + 1,
      };
    });
  },

  toggleMinimize: (id) => {
    set((state) => {
      const win = state.windows[id];
      const willMinimize = !win.isMinimized;
      const wasFocused = state.focusedWindowId === id;
      const nextFocused =
        willMinimize && wasFocused
          ? findTopWindow(state.windows, id)
          : state.focusedWindowId;
      return {
        windows: { ...state.windows, [id]: { ...win, isMinimized: willMinimize } },
        focusedWindowId: nextFocused,
      };
    });
  },

  toggleMaximize: (id) => {
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: { ...state.windows[id], isMaximized: !state.windows[id].isMaximized },
      },
    }));
    get().focusWindow(id);
  },

  commitBounds: (id, bounds) => {
    set((state) => ({
      windows: { ...state.windows, [id]: { ...state.windows[id], ...bounds } },
    }));
  },

  handleTaskbarClick: (id) => {
    const state = get();
    const win = state.windows[id];
    if (!win.isOpen) {
      get().openWindow(id);
      return;
    }
    if (win.isMinimized) {
      get().focusWindow(id);
      return;
    }
    if (state.focusedWindowId === id) {
      get().toggleMinimize(id);
      return;
    }
    get().focusWindow(id);
  },

  setBooted: () => {
    set({ isBooted: true });
    get().openWindow("work");
    get().openWindow("about");
  },

  toggleStartMenu: () => set((state) => ({ isStartMenuOpen: !state.isStartMenuOpen })),

  closeStartMenu: () => set({ isStartMenuOpen: false }),

  reboot: () => {
    // Forget the earlier start-up, so it plays again like a first visit.
    sessionStorage.removeItem("shally-booted");
    set({
      windows: createInitialWindows(),
      focusedWindowId: null,
      nextZIndex: BASE_Z_INDEX + 1,
      isBooted: false,
      isStartMenuOpen: false,
      iconPositions: getSavedPositions(),
      desktopLayout: "grid",
    });
  },

  setIconPosition: (id, pos) => {
    set((state) => {
      const updated = { ...state.iconPositions, [id]: pos };
      persistPositions(updated);
      return { iconPositions: updated };
    });
  },

  arrangeIcons: () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(STORAGE_KEY);
    }
    set({ iconPositions: {} });
  },

  setDesktopLayout: (layout) => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(STORAGE_KEY);
    }
    set({ desktopLayout: layout, iconPositions: {} });
  },
}));
