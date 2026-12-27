import type { CaseSectionKey } from "@/lib/case-study-sections";

/**
 * ElderCare (Family & Caregiver Support Platform) — case-study copy. FILL IN ONLY WHAT IS TRUE.
 *
 * - Leave a section as "" to keep it hidden. Once any section has text, the
 *   page shows only the sections you've written.
 * - Separate paragraphs with a blank line.
 * - Be specific about what the AI does and doesn't do; avoid hype.
 */
export const ELDERCARE_COPY: Record<CaseSectionKey, string> = {
  // What is ElderCare, who is it for, and what was your role?
  overview:
    "ElderCare is a platform concept to improve coordination between families, seniors, and caregivers through task management, reminders, and communication features.\n\nWorked on user workflows, application architecture, database integration, and real-time functionality.",
  // What problem is AI the right tool for here, and why?
  problem:
    "Care for an older relative is coordinated across phone calls, paper notes, messaging apps and memory. Records get fragmented, ownership is unclear, routine care gets missed, and every change needs repeating to each person.",
  // Why now; constraints (data, cost, safety, time).
  context: "",
  // What you tested or studied before building; what you learned.
  research: "",
  // Who uses it and what they expect from it.
  audience: "",
  // Why this AI approach over simpler alternatives?
  strategy: "",
  // Quality bar, behaviours required, behaviours ruled out.
  requirements:
    "Three roles share one permission-scoped record. Family coordinates medicines, appointments, caregivers and tasks. The senior gets a simple large-type workspace for today. The caregiver gets a visit-focused view with checklist, observations and reports.\n\nIt is a coordination aid, not a clinical system, and makes no medical claims. All demonstration data is synthetic.",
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
