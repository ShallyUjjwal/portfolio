/**
 * Single source of truth for personal facts shown in About / Contact / Resume.
 * Empty strings / empty arrays are hidden by the UI — fill in only what is true.
 * Nothing here is invented: fields marked TODO are waiting on you.
 */

export interface ContactLink {
  label: string;
  /** Full URL, or mailto: link. */
  href: string;
  /** Shorter text to show in place of the address. */
  text?: string;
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

export const CERTIFICATES = ["Product Management Job Simulation – Forage", "Mobile App Product Management – UXCam Academy"];

export const PROFILE = {
  name: "Shally Ujjwal",
  role: "Aspiring Product Manager · AI Products",
  location: "India",
  /** Previous employer (confirmed by Shally: Accenture is past experience). */
  previous: "Accenture · Oct 2023 – Dec 2025",
  /** Welcome-window copy (from the Vintage Mac design brief — edit freely). */
  headline: "Hello, I'm Shally.",
  tagline: "Product thinker. AI explorer.",
  focus: ["Product Management", "AI Products"],
  interests: ["Product Strategy", "AI", "Data", "Human-Centred Design", "Creative Technology", "Interactive Experiences"],

  /** Intro line shown in the welcome window — replace with your own voice when ready. */
  bio: "I explore user problems, shape product ideas and build AI-powered experiences. I'm interested in how thoughtful product decisions, data and AI can come together to solve meaningful problems.",

  /** TODO: e.g. "Open to product, data and AI roles." Leave empty to hide. */
  availability: "",

  /** Shown only after a visitor clicks "Show number". Empty hides the row. */
  phone: "+91 89299 66586",

  /** Free access key from web3forms.com, so the contact form sends without opening an email app. */
  formKey: "",

  /** Shown on Contact, in this order. */
  contact: [{ label: "Email", href: "mailto:shallyujjwall@gmail.com" }, { label: "LinkedIn", href: "https://www.linkedin.com/in/shally-ujjwal-83056b219/", text: "linkedin.com/shally-ujjwal" }, { label: "GitHub", href: "https://github.com/ShallyUjjwal" }] as ContactLink[],

  /** The downloadable resume in public/. Replace the file to update it. */
  resumeUrl: "/shally-ujjwal-resume.pdf",
};
