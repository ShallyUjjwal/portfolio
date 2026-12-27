/**
 * Single source of truth for personal facts shown in About / Contact / Resume.
 * Empty strings / empty arrays are hidden by the UI — fill in only what is true.
 * Nothing here is invented: fields marked TODO are waiting on you.
 */

export interface ContactLink {
  label: string;
  /** Full URL, or mailto: link. */
  href: string;
}

export interface ExperienceItem {
  title: string;
  org: string;
  period: string;
  bullets: string[];
}
export interface EducationItem {
  degree: string;
  school: string;
  cgpa: string;
}

/** Source: Shally's own resume (shally.docx), copied verbatim in meaning. */
export const EXPERIENCE: ExperienceItem[] = [
  {
    title: "Incident & Performance Reporting Analyst",
    org: "Accenture",
    period: "Oct 2023 – Dec 2025",
    bullets: [
      "Analyse incident and performance data to identify recurring issues, operational trends, and opportunities for service improvement.",
      "Create and maintain performance reports and dashboards to track KPIs, monitor service performance, and support data-driven decisions.",
      "Collaborate with cross-functional teams to investigate performance deviations, communicate insights, and support incident resolution.",
      "Use SQL and reporting tools to analyse operational data and translate findings into actionable insights.",
    ],
  },
  {
    title: "Independent Study & Development",
    org: "Technology & Product Management",
    period: "1 year",
    bullets: [
      "Explored multiple technology domains, including Data Engineering, Software Development, Artificial Intelligence, and Product Management.",
      "Developed knowledge of databases, SQL, APIs, application architecture, AI workflows, product discovery, and feature prioritisation.",
      "Applied these concepts through hands-on independent projects, gaining exposure to the end-to-end process of building technology products.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  { degree: "Master of Computer Applications (MCA)", school: "Lovely Professional University", cgpa: "8.6" },
  { degree: "Bachelor of Computer Applications (BCA)", school: "Guru Gobind Singh Indraprastha University (GGSIPU)", cgpa: "9.2" },
];

export const SKILLS: { group: string; items: string }[] = [
  { group: "Product Management", items: "Product Discovery, User Journey Mapping, Feature Prioritisation, Product Requirements, Product Development, Problem Resolution" },
  { group: "Data & Analytics", items: "SQL, Data Analysis, KPI Tracking, ETL, Data Modelling, Performance Reporting, Power BI, Grafana" },
  { group: "AI & Cloud", items: "AI Applications, LLM Fundamentals, AI Evaluation & Monitoring, Cloud Computing Fundamentals, Cloud Deployment Concepts" },
  { group: "Technical", items: "Software Development Fundamentals, APIs, Database Management, Application Architecture, Docker, Git & GitHub" },
  { group: "Professional", items: "Stakeholder Communication, Cross-functional Collaboration, Analytical Thinking, Planning & Organization, Adaptability, Critical Thinking" },
];

export const CERTIFICATES = ["Product Management Job Simulation – Forage"];

export const PROFILE = {
  name: "Shally Ujjwal",
  role: "Aspiring Product Manager",
  location: "India",
  /** Previous employer (confirmed by Shally: Accenture is past experience). */
  previous: "Accenture (Oct 2023 – Dec 2025)",
  /** Welcome-window copy (from the Vintage Mac design brief — edit freely). */
  headline: "Hello, I'm Shally.",
  tagline: "Product thinker. AI explorer.",
  focus: ["Product Management", "AI Products"],
  interests: ["Product", "Data", "AI", "Systems", "Interfaces"],

  /** Intro line shown in the welcome window — replace with your own voice when ready. */
  bio: "I explore problems, build product concepts and experiment with AI-powered solutions.",

  /** TODO: e.g. "Open to product, data and AI roles." Leave empty to hide. */
  availability: "",

  /** TODO: add real links, e.g. { label: "Email", href: "mailto:you@example.com" }. */
  contact: [{ label: "GitHub", href: "https://github.com/ShallyUjjwal" }] as ContactLink[],

  /** TODO: drop the PDF at public/shally-ujjwal-resume.pdf, then set this to "/shally-ujjwal-resume.pdf". */
  resumeUrl: "",
};
