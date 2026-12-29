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
  /** AI feature walkthrough deck in public/case-studies/. */
  walkthrough?: string;
  /** Extra buttons on the case page, as [label, URL]. */
  links?: [label: string, href: string][];
  live?: string;
  /** Has content/prd/<id>.md, read in the book at /prd/<id>. */
  prd?: boolean;
}

export const CASE_STUDIES: CaseStudyCard[] = [
  {
    id: "niva",
    prd: true,
    title: "NIVA",
    kicker: "Hyperlocal Plant & Garden Marketplace",
    kind: "Build",
    summary:
      "A two-sided marketplace connecting apartment residents with trusted neighbourhood nurseries. Customers can discover nearby plants, check availability, place orders and access garden services, supported by an AI-powered plant assistant.",
    evidence: "Live MVP · some features still partial",
    tags: ["RAG", "Tool calling", "React", "PostgreSQL"],
    cover: { bg: "#2f5d46", ink: "#f4efdf", accent: "#e2b83f" },
    page: "/projects/niva",
    deck: "/case-studies/niva-prd-deck.pdf",
    walkthrough: "/case-studies/niva-ai-agent-walkthrough.pdf",
    live: "https://niva-yssi.onrender.com/#/",
  },
  {
    id: "souly",
    prd: true,
    deck: "/case-studies/souly-deck.pdf",
    title: "Souly AI",
    links: [
      ["AI Evaluation Documentation", "https://github.com/ShallyUjjwal/souly/blob/main/docs/testing/EVALUATION.md"],
      ["GitHub Repository", "https://github.com/ShallyUjjwal/souly"],
    ],
    kicker: "AI-Powered Business Intelligence & Analytics Workspace",
    kind: "Build",
    summary:
      "An AI-powered analytics platform that helps business users turn spreadsheets into meaningful, verifiable insights. Users can upload datasets, ask questions in plain English, explore results and create reports without manually writing SQL.",
    evidence: "MVP done · other features in implementation",
    tags: ["SQL", "LLM", "Evaluation"],
    cover: { bg: "#4b3a7a", ink: "#f4efff", accent: "#7fd4ff" },
    page: "/projects/souly",
    live: "https://souly-frontend-5xo2.onrender.com",
  },
  {
    id: "languagetest",
    page: "/projects/languagetest",
    title: "LanguageTest",
    kicker: "Making language assessment more personalised, understandable and actionable",
    kind: "Strategy",
    summary:
      "A concept for an AI-powered language coach that helps IELTS candidates identify recurring weaknesses across Listening, Reading, Writing and Speaking, practise targeted improvements, and check whether those weaknesses return. The first version focuses on IELTS candidates in India, with a long-term vision of supporting multiple languages and learning goals.",
    evidence: "Practice case · simulated interviews · nothing built",
    tags: ["Discovery", "AI strategy", "MVP"],
    cover: { bg: "#23508f", ink: "#f2f7ff", accent: "#ffab91" },
  },
  {
    id: "eldercare",
    prd: true,
    title: "ElderCare",
    kicker: "Family Care Coordination Platform",
    kind: "Build",
    summary:
      "A care-coordination application that gives a family, their older relative and the caregiver one shared record of everyday care: medicines, appointments, visits, tasks and messages.",
    evidence: "MVP built and tested locally · not deployed",
    tags: ["React", "Express", "PostgreSQL"],
    cover: { bg: "#2f7a72", ink: "#f2fbf9", accent: "#ffb4a2" },
    page: "/projects/eldercare",
    deck: "/case-studies/eldercare-deck.pdf",
    links: [
      ["Architecture Documentation", "https://github.com/ShallyUjjwal/eldercare/blob/master/docs/ARCHITECTURE.md"],
      ["Testing Documentation", "https://github.com/ShallyUjjwal/eldercare/blob/master/docs/TESTING.md"],
      ["GitHub Repository", "https://github.com/ShallyUjjwal/eldercare"],
    ],
  },
  {
    id: "freebuff",
    page: "/projects/freebuff",
    prd: true,
    title: "Freebuff",
    kicker: "AI agent change management",
    kind: "Analysis",
    summary:
      "A product teardown of an AI workspace, exploring how users can inspect, review and recover from changes made by an AI agent.",
    evidence: "One-user evaluation · proposed concepts",
    tags: ["Teardown", "Usability", "PRD"],
    cover: { bg: "#1f2933", ink: "#e8f1f8", accent: "#5ee08a" },
    deck: "/case-studies/freebuff-change-management.pdf",
    links: [["GitHub Repository", "https://github.com/ShallyUjjwal/rca/tree/main/freebuff"]],
  },
  {
    id: "swiggy",
    page: "/projects/swiggy",
    title: "Swiggy RCA",
    kicker: "Why are repeat orders falling?",
    kind: "Analysis",
    summary:
      "An 18% decline in repeat orders in Bengaluru, investigated through customer segmentation, delivery-funnel analysis and root-cause mapping.",
    evidence: "Practice case · illustrative numbers",
    tags: ["Root cause", "Funnel", "Metrics"],
    cover: { bg: "#e8702a", ink: "#fff8f1", accent: "#ffd9ac" },
    deck: "/case-studies/swiggy-repeat-orders-rca.pdf",
    links: [["GitHub Repository", "https://github.com/ShallyUjjwal/rca/tree/main/root-cause-analysis"]],
  },
  {
    id: "duolingo",
    page: "/projects/duolingo",
    title: "Duolingo RCA",
    kicker: "Why do new users drop out?",
    kind: "Analysis",
    summary:
      "An investigation into an onboarding completion decline from 46% to 33%, using segmentation, experiment analysis and funnel diagnosis to identify potential friction and propose a testable solution.",
    evidence: "Practice case · illustrative numbers",
    tags: ["A/B test", "Onboarding", "RCA"],
    cover: { bg: "#2b6404", ink: "#f6ffe9", accent: "#ffe14d" },
    deck: "/case-studies/duolingo-onboarding-rca.pdf",
    links: [["GitHub Repository", "https://github.com/ShallyUjjwal/rca/tree/main/onboarding"]],
  },
  {
    id: "ugly",
    page: "/projects/ugly",
    title: "UGLY",
    kicker: "Beauty before beauty standards",
    kind: "Strategy",
    summary:
      "A conceptual 0-to-1 beauty brand strategy, from discovery to go-to-market: distinctive beauty products designed to be kept, with refillable formats that reduce the need to replace the packaging.",
    evidence: "Conceptual · no interviews or tests run",
    tags: ["Brand", "Pricing", "Go-to-market"],
    cover: { bg: "#9c3d2a", ink: "#fbeee2", accent: "#d9a441" },
    deck: "/case-studies/ugly-product-strategy.pdf",
    links: [["GitHub Repository", "https://github.com/ShallyUjjwal/rca/tree/main/product-strategy-case-study"]],
  },
];
