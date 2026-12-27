import type { IllustrationName } from "@/components/os/illustrations";

/**
 * The case-study library. Every line here comes from Shally's own documents;
 * `evidence` states plainly how far each one can be trusted.
 */
export type CaseKind = "Build" | "Analysis" | "Strategy";

export interface CaseStudyCard {
  id: IllustrationName;
  title: string;
  kicker: string;
  kind: CaseKind;
  summary: string;
  evidence: string;
  tags: string[];
  cover: { bg: string; ink: string; accent: string };
  /** On-site case page. */
  page?: string;
  /** Slide deck (PDF or PPTX) in public/case-studies/. */
  deck?: string;
  live?: string;
  /** Has content/prd/<id>.md, read in the book at /prd/<id>. */
  prd?: boolean;
}

export const CASE_STUDIES: CaseStudyCard[] = [
  {
    id: "niva",
    prd: true,
    title: "NIVA",
    kicker: "Plant & garden marketplace",
    kind: "Build",
    summary:
      "A hyperlocal marketplace connecting apartment residents with approved nearby nurseries: browse stock, order and book garden services, with an AI assistant built on RAG and tool calling.",
    evidence: "Live MVP · some features still partial",
    tags: ["RAG", "Tool calling", "React", "PostgreSQL"],
    cover: { bg: "#2f5d46", ink: "#f4efdf", accent: "#e2b83f" },
    page: "/projects/niva",
    deck: "/case-studies/niva-prd-deck.pdf",
    live: "https://niva-yssi.onrender.com/#/",
  },
  {
    id: "souly",
    prd: true,
    title: "Souly",
    kicker: "AI-powered data analyst",
    kind: "Build",
    summary:
      "Upload a dataset, ask a question in plain English, and get SQL-based insights, with SQL validation, AI evaluation and monitoring.",
    evidence: "Independent project",
    tags: ["SQL", "LLM", "Evaluation"],
    cover: { bg: "#4b3a7a", ink: "#f4efff", accent: "#7fd4ff" },
    page: "/projects/souly",
  },
  {
    id: "eldercare",
    prd: true,
    title: "ElderCare",
    kicker: "Family & caregiver coordination",
    kind: "Build",
    summary:
      "One shared record of everyday care for a family, the older relative and the caregiver: medicines, appointments, tasks and messages.",
    evidence: "MVP built and tested locally · not deployed",
    tags: ["React", "Express", "PostgreSQL"],
    cover: { bg: "#2f7a72", ink: "#f2fbf9", accent: "#ffb4a2" },
    page: "/projects/eldercare",
    deck: "/case-studies/eldercare-deck.pptx",
  },
  {
    id: "freebuff",
    prd: true,
    title: "Freebuff",
    kicker: "AI agent change management",
    kind: "Analysis",
    summary:
      "A teardown of an AI workspace used daily, proposing a better way to review, keep or revert what the agent changed.",
    evidence: "One-user evaluation · proposed concepts",
    tags: ["Teardown", "Usability", "PRD"],
    cover: { bg: "#1f2933", ink: "#e8f1f8", accent: "#5ee08a" },
    deck: "/case-studies/freebuff-change-management.pdf",
  },
  {
    id: "swiggy",
    title: "Swiggy RCA",
    kicker: "Why are repeat orders falling?",
    kind: "Analysis",
    summary:
      "An 18% drop in repeat orders in Bengaluru, worked through with segmentation, a delivery funnel and a root-cause tree.",
    evidence: "Practice case · illustrative numbers",
    tags: ["Root cause", "Funnel", "Metrics"],
    cover: { bg: "#e8702a", ink: "#fff8f1", accent: "#1f2933" },
    deck: "/case-studies/swiggy-repeat-orders-rca.pdf",
  },
  {
    id: "duolingo",
    title: "Duolingo RCA",
    kicker: "Why do new users drop out?",
    kind: "Analysis",
    summary:
      "Onboarding completion fell from 46% to 33%. Ruling out causes, reading the A/B test and planning a fix one change at a time.",
    evidence: "Practice case · illustrative numbers",
    tags: ["A/B test", "Onboarding", "RCA"],
    cover: { bg: "#46a302", ink: "#f6ffe9", accent: "#ffe14d" },
    deck: "/case-studies/duolingo-onboarding-rca.pdf",
  },
  {
    id: "ugly",
    title: "UGLY",
    kicker: "Beauty before beauty standards",
    kind: "Strategy",
    summary:
      "A 0-to-1 beauty brand, from discovery to go-to-market: products worth using and cases worth keeping, with refills.",
    evidence: "Conceptual · no interviews or tests run",
    tags: ["Brand", "Pricing", "Go-to-market"],
    cover: { bg: "#9c3d2a", ink: "#fbeee2", accent: "#d9a441" },
    deck: "/case-studies/ugly-product-strategy.pdf",
  },
];
