import type { IconId } from "@/components/os/icons";
import type { WindowId } from "@/lib/types";
import type { ProjectThemeId } from "@/lib/project-themes";

export interface AppDefinition {
  id: WindowId;
  title: string;
  shortLabel: string;
  icon: IconId;
  description: string;
  defaultPosition: { x: number; y: number };
  defaultSize: { width: number; height: number };
  /**
   * Window chrome flavor:
   * - "explorer": menu bar + sunken file well + status bar (folders/system windows)
   * - "plain": content fills the window body (documents, viewer-style apps)
   */
  chrome?: "explorer" | "plain";
  /** Status-bar text; used when chrome === "explorer". First cell gets full width. */
  statusHint?: string;
  /** Small category label shown under the desktop icon (PRODUCT / DATA / AI / EXPERIMENTS). */
  category?: string;
  /**
   * "window" = classic OS window (default).
   * "project" = double-click launches a full-viewport themed project environment.
   */
  kind?: "window" | "project";
  /**
   * Closed/open public SVG asset pair for the folder-open interaction.
   * GSAP swaps the asset mid-sequence (closed → open) — the SVGs are static
   * art; all motion lives in lib/motion/motion-system.ts.
   */
  closedIcon?: string;
  openIcon?: string;
  /** Desktop-icon label/art override (e.g. About shows as "MY COMPUTER"). */
  desktopLabel?: string;
  desktopIcon?: IconId;
}

export const APP_ORDER: WindowId[] = [
  "project-niva",
  "project-eldercare",
  "project-souly",
  "work",
  "side-projects",
  "about",
  "skills",
  "settings",
  "resume",
  "contact",
];

/** Icons shown on the desktop, in order. Everything else stays reachable from the Apps menu. */
export const DESKTOP_ORDER: WindowId[] = [
  "about",
  "work",
  "side-projects",
  "skills",
  "resume",
  "contact",
  "settings",
];

function projectDef(
  id: Extract<WindowId, `project-${string}`>,
  themeId: ProjectThemeId,
  title: string,
  category: string,
  position: { x: number; y: number },
): AppDefinition {
  const extension =
    themeId === "souly" ? "AI" : "EXE";
  return {
    id,
    title: `${title}.${extension}`,
    shortLabel: title,
    icon: "document",
    description: `Open the ${title} project environment.`,
    defaultPosition: position,
    defaultSize: { width: 380, height: 300 },
    category,
    kind: "project",
    closedIcon: `/icons/${themeId}-closed.svg`,
    openIcon: `/icons/${themeId}-open.svg`,
  };
}

export const APPS: Record<WindowId, AppDefinition> = {
  "project-niva": projectDef("project-niva", "niva", "NIVA", "PRODUCT", { x: 60, y: 60 }),
  "project-eldercare": projectDef("project-eldercare", "eldercare", "ELDERCARE", "PRODUCT", { x: 170, y: 60 }),
  "project-souly": projectDef("project-souly", "souly", "SOULY", "AI", { x: 280, y: 60 }),

  work: {
    id: "work",
    title: "CASE STUDIES",
    shortLabel: "CASE STUDIES",
    icon: "docs",
    description: "Products built, teardowns, root-cause analyses and strategy.",
    desktopLabel: "CASE STUDIES",
    desktopIcon: "folder",
    defaultPosition: { x: 104, y: 36 },
    defaultSize: { width: 690, height: 580 },
  },
  skills: {
    id: "skills",
    title: "SKILLS",
    shortLabel: "SKILLS",
    icon: "docs",
    description: "My skills, as falling blocks.",
    closedIcon: "/icons/skills-closed.svg",
    openIcon: "/icons/skills-open.svg",
    defaultPosition: { x: 200, y: 30 },
    defaultSize: { width: 720, height: 600 },
    chrome: "plain",
  },
  "side-projects": {
    id: "side-projects",
    title: "SIDE PROJECTS",
    shortLabel: "SIDE PROJECTS",
    icon: "docs",
    description: "Data analysis and data engineering projects.",
    closedIcon: "/icons/side-projects-closed.svg",
    openIcon: "/icons/side-projects-open.svg",
    defaultPosition: { x: 180, y: 24 },
    defaultSize: { width: 720, height: 600 },
    chrome: "plain",
  },
  about: {
    id: "about",
    title: "ABOUT.TXT",
    shortLabel: "ABOUT.TXT",
    icon: "shally-txt",
    description: "Who I am and how I work.",
    desktopLabel: "ABOUT ME",
    desktopIcon: "computer",
    defaultPosition: { x: 812, y: 56 },
    defaultSize: { width: 440, height: 500 },
  },
  resume: {
    id: "resume",
    title: "RESUME.PDF",
    shortLabel: "RESUME",
    icon: "document",
    description: "View or download my resume.",
    desktopLabel: "RESUME",
    desktopIcon: "docs",
    defaultPosition: { x: 260, y: 180 },
    defaultSize: { width: 460, height: 380 },
  },
  contact: {
    id: "contact",
    title: "CONTACT",
    shortLabel: "CONTACT",
    icon: "mail",
    description: "Get in touch.",
    defaultPosition: { x: 220, y: 16 },
    defaultSize: { width: 540, height: 540 },
  },
  settings: {
    id: "settings",
    title: "SETTINGS.EXE",
    shortLabel: "SETTINGS",
    icon: "settings",
    description: "System customizer and control panel.",
    defaultPosition: { x: 320, y: 160 },
    defaultSize: { width: 500, height: 440 },
    chrome: "plain",
  },
};
