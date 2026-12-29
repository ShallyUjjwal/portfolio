export type WindowId =
  | "work"
  | "skills"
  | "about"
  | "resume"
  | "contact"
  | "settings"
  | "project-niva"
  | "project-eldercare"
  | "project-souly";

export type ProjectWindowId = Extract<WindowId, `project-${string}`>;

export const PROJECT_WINDOW_IDS: ProjectWindowId[] = [
  "project-niva",
  "project-eldercare",
  "project-souly",
];

export function isProjectWindowId(id: WindowId): id is ProjectWindowId {
  return id.startsWith("project-");
}
