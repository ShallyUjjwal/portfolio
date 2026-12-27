import type { CaseSectionKey } from "@/lib/case-study-sections";

/**
 * SOULY (AI Laboratory) — case-study copy. FILL IN ONLY WHAT IS TRUE.
 *
 * - Leave a section as "" to keep it hidden. Once any section has text, the
 *   page shows only the sections you've written.
 * - Separate paragraphs with a blank line.
 * - Be specific about what the AI does and doesn't do; avoid hype.
 */
export const SOULY_COPY: Record<CaseSectionKey, string> = {
  // What is SOULY, what does it do, and what was your role?
  overview:
    "Souly is an AI-powered analytics application: upload a dataset, ask questions in natural language, and get SQL-based insights.\n\nWorked on data ingestion, SQL generation and validation, query execution, AI evaluation, and monitoring to improve reliability.",
  // What problem is AI the right tool for here, and why?
  problem: "",
  // Why now; constraints (data, cost, safety, time).
  context: "",
  // What you tested or studied before building; what you learned.
  research: "",
  // Who uses it and what they expect from it.
  audience: "",
  // Why this AI approach over simpler alternatives?
  strategy: "",
  // Quality bar, behaviours required, behaviours ruled out.
  requirements: "",
  // In scope vs. out of scope.
  scope: "",
  // The smallest version that proved the idea.
  mvp: "",
  // How the experience and its parts are organised.
  ia: "",
  // The key interaction loop between user and system.
  flow: "",
  // How you designed for uncertainty, errors and trust.
  ux: "",
  // Models, prompts, data, evaluation setup — only what was actually used.
  architecture: "",
  // How it was built; iterations; what failed.
  execution: "",
  // How you evaluated outputs and what you changed because of it.
  testing: "",
  // How it was released and to whom.
  launch: "",
  // Real results or observations; say plainly if it is still early.
  metrics: "",
  // What surprised you; what you would do differently.
  learnings: "",
  // What comes next.
  future: "",
};
