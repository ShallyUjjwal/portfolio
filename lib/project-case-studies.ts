import type { ProjectThemeId } from "@/lib/project-themes";

/**
 * SHALLY OS 1.0 — Project case-study scaffolds.
 *
 * Presentation config only: names, taglines, categories, and the case-study
 * section index come from the design brief. No case-study copy is invented —
 * each section is an honest slot awaiting the real content.
 */

export interface ProjectSection {
  label: string;
  /** Honest status note shown until real case-study copy lands. */
  note?: string;
}

export interface ProjectCaseStudy {
  id: ProjectThemeId;
  windowId: `project-${ProjectThemeId}`;
  title: string;
  tagline: string;
  category: string;
  sections: ProjectSection[];
}

const STANDARD_SECTIONS: ProjectSection[] = [
  { label: "Overview", note: "Real overview copy lands with the case-study content." },
  { label: "Problem", note: "The problem statement arrives with the real case study." },
  { label: "Context", note: undefined },
  { label: "Research", note: undefined },
  { label: "Requirements", note: undefined },
  { label: "Product Decisions", note: undefined },
  { label: "MVP", note: undefined },
  { label: "Architecture", note: undefined },
  { label: "UX", note: undefined },
  { label: "Data / AI", note: undefined },
  { label: "Execution", note: undefined },
  { label: "Testing", note: undefined },
  { label: "Launch", note: undefined },
  { label: "Metrics", note: undefined },
  { label: "Future", note: undefined },
];

export const PROJECT_CASE_STUDIES: Record<ProjectThemeId, ProjectCaseStudy> = {
  niva: {
    id: "niva",
    windowId: "project-niva",
    title: "NIVA",
    tagline: "Plant Market",
    category: "PRODUCT",
    sections: STANDARD_SECTIONS,
  },
  eldercare: {
    id: "eldercare",
    windowId: "project-eldercare",
    title: "ELDERCARE",
    tagline: "Family & Caregiver Support",
    category: "PRODUCT",
    sections: STANDARD_SECTIONS,
  },
  souly: {
    id: "souly",
    windowId: "project-souly",
    title: "SOULY",
    tagline: "AI Data Analyst",
    category: "AI",
    sections: STANDARD_SECTIONS,
  },
};

export const PROJECT_CASE_STUDY_IDS = Object.keys(
  PROJECT_CASE_STUDIES,
) as ProjectThemeId[];
