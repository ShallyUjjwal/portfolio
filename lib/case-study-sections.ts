import type { ProjectThemeId } from "@/lib/project-themes";
import { NIVA_COPY } from "@/lib/case-content/niva";
import { ELDERCARE_COPY } from "@/lib/case-content/eldercare";
import { SOULY_COPY } from "@/lib/case-content/souly";

/**
 * SHALLY OS 1.0 — Case-study section model.
 *
 * Data-driven, per-project availability. Only sections that exist for a
 * project are rendered; nothing is invented. Projects currently have no real
 * case-study content, so `sections` is empty for all — the components render
 * an honest "awaiting content" state until the real material lands.
 */

export type CaseSectionKey =
  | "overview"
  | "problem"
  | "context"
  | "research"
  | "audience"
  | "strategy"
  | "requirements"
  | "scope"
  | "mvp"
  | "ia"
  | "flow"
  | "ux"
  | "architecture"
  | "execution"
  | "testing"
  | "launch"
  | "metrics"
  | "learnings"
  | "future";

export interface CaseSectionDef {
  key: CaseSectionKey;
  label: string;
  /** Short nav label (falls back to label). */
  navLabel?: string;
}

export const ALL_SECTIONS: CaseSectionDef[] = [
  { key: "overview", label: "Overview" },
  { key: "problem", label: "Problem" },
  { key: "context", label: "Context" },
  { key: "research", label: "Research" },
  { key: "audience", label: "User / Audience", navLabel: "Audience" },
  { key: "strategy", label: "Product Strategy", navLabel: "Strategy" },
  { key: "requirements", label: "Requirements" },
  { key: "scope", label: "Scope" },
  { key: "mvp", label: "MVP" },
  { key: "ia", label: "Information Architecture", navLabel: "IA" },
  { key: "flow", label: "User Flow", navLabel: "Flow" },
  { key: "ux", label: "UX / UI", navLabel: "UX" },
  { key: "architecture", label: "Data / AI / Technical", navLabel: "Data / AI" },
  { key: "execution", label: "Execution" },
  { key: "testing", label: "Testing" },
  { key: "launch", label: "Launch" },
  { key: "metrics", label: "Metrics / Outcomes", navLabel: "Outcome" },
  { key: "learnings", label: "Learnings" },
  { key: "future", label: "Future Roadmap", navLabel: "Future" },
];

export interface ProjectCaseContent {
  /** Ordered sections that actually exist for this project. */
  sections: CaseSectionKey[];
  /**
   * Per-section prose. Empty until real case-study content is provided —
   * components render an honest awaiting-content state instead of filler.
   */
  copy?: Partial<Record<CaseSectionKey, string>>;
  /** Per-section media captions (images land in a later phase). */
  media?: Partial<Record<CaseSectionKey, string>>;
}

/**
 * Every project exposes the FULL canonical section index for navigation
 * (search, category rail, quick-nav all work from day one). Sections without
 * real content render an honest awaiting-content state — no invented copy.
 * When real material lands: add `copy` for a section and trim `sections`
 * to only what genuinely exists.
 */
const ALL_SECTION_KEYS = ALL_SECTIONS.map((s) => s.key);

/**
 * Build a project's content from a copy map. Sections with text are shown;
 * if nothing is written yet, fall back to the full awaiting-content index.
 */
function fromCopy(copy: Record<CaseSectionKey, string>): ProjectCaseContent {
  const written = ALL_SECTION_KEYS.filter((k) => copy[k].trim() !== "");
  return {
    sections: written.length > 0 ? written : ALL_SECTION_KEYS,
    copy,
  };
}

export const PROJECT_CASE_CONTENT: Record<ProjectThemeId, ProjectCaseContent> = {
  niva: fromCopy(NIVA_COPY),
  eldercare: fromCopy(ELDERCARE_COPY),
  souly: fromCopy(SOULY_COPY),
};

export function getSections(themeId: ProjectThemeId): CaseSectionDef[] {
  const content = PROJECT_CASE_CONTENT[themeId];
  return content.sections
    .map((key) => ALL_SECTIONS.find((s) => s.key === key))
    .filter((s): s is CaseSectionDef => Boolean(s));
}
