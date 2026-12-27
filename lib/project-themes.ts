/**
 * SHALLY OS 1.0 — Project color worlds.
 *
 * Each project gets its own flat, 90s-graphic-design palette applied via CSS
 * custom properties (see ProjectBrowser). Colors come from the global palette;
 * no gradients anywhere.
 */

export type ProjectThemeId = "niva" | "eldercare" | "souly";

export interface ProjectTheme {
  id: ProjectThemeId;
  name: string;
  tagline: string;
  /** Address shown in the retro browser bar, e.g. http://shally.os/niva */
  address: string;
  /** Flat palette — background, ink, accent, secondary. */
  colors: {
    bg: string;
    ink: string;
    accent: string;
    secondary: string;
  };
  /** One-line descriptor shown in the browser chrome / status bar. */
  descriptor: string;
}

export const PROJECT_THEMES: Record<ProjectThemeId, ProjectTheme> = {
  niva: {
    id: "niva",
    name: "NIVA",
    tagline: "PLANT MARKET",
    address: "http://shally.os/niva",
    descriptor: "1990s marketplace · modern botanical commerce",
    colors: {
      bg: "#f4efdf",
      ink: "#1c2419",
      accent: "#42634f",
      secondary: "#e2b83f",
    },
  },
  eldercare: {
    id: "eldercare",
    name: "ELDERCARE",
    tagline: "FAMILY & CAREGIVER SUPPORT",
    address: "http://shally.os/eldercare",
    descriptor: "platform concept · family coordination",
    colors: {
      bg: "#eaf3f1",
      ink: "#12231f",
      accent: "#2f7a72",
      secondary: "#e2b83f",
    },
  },
  souly: {
    id: "souly",
    name: "SOULY",
    tagline: "AI DATA ANALYST",
    address: "http://shally.os/souly",
    descriptor: "plain-English questions · SQL answers",
    colors: {
      bg: "#f2ecf3",
      ink: "#191225",
      accent: "#68518f",
      secondary: "#3157a6",
    },
  },
};

export const PROJECT_THEME_IDS = Object.keys(PROJECT_THEMES) as ProjectThemeId[];

export function isProjectThemeId(value: string): value is ProjectThemeId {
  return PROJECT_THEME_IDS.includes(value as ProjectThemeId);
}
