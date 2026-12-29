import type { ReactNode } from "react";
import type { WindowId } from "@/lib/types";

/**
 * SHALLY OS 1.0 — hand-drawn style illustrations.
 *
 * One family: 64×64 canvas, warm dark outline, rounded joins, flat colour with
 * a single highlight. Used for desktop/menu icons and case-study covers.
 */

export type IllustrationName =
  | "about"
  | "work"
  | "resume"
  | "contact"
  | "settings"
  | "skills"
  | "side-projects"
  | "niva"
  | "souly"
  | "eldercare"
  | "freebuff"
  | "swiggy"
  | "duolingo"
  | "ugly"
  | "languagetest";

const O = "#2b1d18";
const CREAM = "#fff6e6";
const SKIN = "#f2b58a";
const CORAL = "#ef6f5e";
const SUN = "#ffc94a";
const LEAF = "#57b36a";
const LEAF_D = "#2f8550";
const SKY = "#6fb7f0";
const BLUE = "#3f6fd1";
const PLUM = "#7b5cc4";
const TERRA = "#d9774a";

const ART: Record<IllustrationName, ReactNode> = {
  // A person at their desk.
  about: (
    <>
      <circle cx="32" cy="32" r="27" fill={SKY} />
      <path d="M14 56c1-12 8-18 18-18s17 6 18 18z" fill={CORAL} />
      <circle cx="32" cy="27" r="12" fill={SKIN} />
      <path d="M19 30c-3-14 5-21 14-21s15 7 12 21c-3-4-3-8-5-11-4 5-12 7-21 11z" fill={O} />
      <path d="M27 28h.1M37 28h.1" strokeWidth="3.6" />
      <path d="M28 33q4 3.5 8 0" fill="none" />
    </>
  ),
  // A folder with work spilling out.
  work: (
    <>
      <path d="M6 16h18l5 6h29v32H6z" fill={TERRA} />
      <path d="M13 12l26-3 3 30-26 3z" fill={CREAM} />
      <path d="M20 30v-6M26 30V18M32 30v-9" stroke={BLUE} strokeWidth="4" />
      <path d="M6 29h52l-4 27H10z" fill={SUN} />
      <path d="M26 42h12" />
    </>
  ),
  // A CV page with a ribbon.
  resume: (
    <>
      <path d="M13 6h29l10 10v42H13z" fill={CREAM} />
      <path d="M42 6v10h10" fill={SUN} />
      <circle cx="24" cy="22" r="6" fill={SKY} />
      <path d="M34 20h10M34 26h8M20 36h24M20 43h24M20 50h13" fill="none" />
      <circle cx="47" cy="47" r="9" fill={CORAL} />
      <path d="M43 54l-2 9 6-4 6 4-2-9" fill={CORAL} />
      <path d="M43 47l3 3 5-6" fill="none" stroke={CREAM} />
    </>
  ),
  // An envelope with a heart.
  contact: (
    <>
      <rect x="6" y="16" width="52" height="36" rx="5" fill={CREAM} />
      <path d="M7 19l25 20 25-20" fill="none" />
      <path d="M7 50l18-17M57 50L39 33" fill="none" />
      <path d="M47 18c-8-5-12-10-8-14 3-3 7-1 8 2 1-3 5-5 8-2 4 4 0 9-8 14z" fill={CORAL} />
    </>
  ),
  // Three stacked blocks.
  skills: (
    <>
      <rect x="8" y="34" width="24" height="22" fill={SUN} />
      <rect x="32" y="34" width="24" height="22" fill={LEAF} />
      <rect x="20" y="12" width="24" height="22" fill={CORAL} />
    </>
  ),
  // A code window.
  "side-projects": (
    <>
      <rect x="6" y="10" width="52" height="44" fill={CREAM} />
      <rect x="6" y="10" width="52" height="11" fill={PLUM} />
      <path d="M22 30l-8 8 8 8M42 30l8 8-8 8M36 28l-8 20" fill="none" />
    </>
  ),
  settings: (
    <>
      <path d="M27 6h10l2 7 5 3 7-2 5 9-5 5v8l5 5-5 9-7-2-5 3-2 7H27l-2-7-5-3-7 2-5-9 5-5v-8l-5-5 5-9 7 2 5-3z" fill={PLUM} />
      <circle cx="32" cy="32" r="9" fill={CREAM} />
    </>
  ),
  // A potted plant.
  niva: (
    <>
      <path d="M32 38V20" fill="none" />
      <path d="M32 26C18 28 10 20 11 10c12-1 21 5 21 16z" fill={LEAF} />
      <path d="M32 32c14 1 22-6 21-17-12-1-21 6-21 17z" fill={LEAF_D} />
      <path d="M32 26L19 16M32 32l13-11" fill="none" strokeWidth="1.6" />
      <path d="M16 38h32v7H16z" fill={SUN} />
      <path d="M19 45h26l-4 15H23z" fill={TERRA} />
    </>
  ),
  // A chat question turning into a chart.
  souly: (
    <>
      <rect x="6" y="14" width="42" height="42" rx="6" fill={CREAM} />
      <path d="M16 47V36M27 47V25M38 47V31" fill="none" stroke={BLUE} strokeWidth="6" />
      <path d="M30 4h28v18H46l-7 7v-7h-9z" fill={SUN} />
      <path d="M38 13h.1M44 13h.1M50 13h.1" strokeWidth="4" />
      <path d="M54 36l2.5 6 6 2.500-6 2.500-2.500 6-2.500-6-6-2.500 6-2.500z" fill={PLUM} />
    </>
  ),
  // A home holding a heart.
  eldercare: (
    <>
      <path d="M8 30L32 9l24 21v27H8z" fill={CREAM} />
      <path d="M3 32L32 6l29 26" fill="none" stroke={TERRA} strokeWidth="6" />
      <path d="M32 51c-10-6-14-11-14-16 0-7 10-10 14-3 4-7 14-4 14 3 0 5-4 10-14 16z" fill={CORAL} />
      <path d="M24 34q1-3 4-3" fill="none" stroke={CREAM} />
    </>
  ),
  // Review, keep or revert.
  freebuff: (
    <>
      <rect x="6" y="9" width="48" height="42" rx="5" fill={CREAM} />
      <path d="M6 19h48" fill="none" />
      <path d="M15 28h20" fill="none" stroke={LEAF} strokeWidth="5" />
      <path d="M15 38h26" fill="none" stroke={CORAL} strokeWidth="5" />
      <circle cx="47" cy="46" r="13" fill={SUN} />
      <path d="M41 46a6.500 6.500 0 1 0 3-5.500M44 35v6h6" fill="none" />
    </>
  ),
  // A delivery scooter.
  swiggy: (
    <>
      <rect x="6" y="16" width="22" height="22" rx="3" fill={SUN} />
      <path d="M12 27h10" fill="none" />
      <path d="M10 38h25l8-20h9M43 18l8 26" fill="none" strokeWidth="4" />
      <path d="M13 38h24l6 9H13z" fill={CORAL} />
      <circle cx="17" cy="49" r="8" fill={O} />
      <circle cx="51" cy="49" r="8" fill={O} />
      <path d="M17 49h.1M51 49h.1" stroke={CREAM} strokeWidth="5" />
    </>
  ),
  // A phone with a funnel and a microphone.
  duolingo: (
    <>
      <rect x="10" y="4" width="34" height="56" rx="7" fill={CREAM} />
      <path d="M16 14h22l-7 10v9l-8 4V24z" fill={LEAF} />
      <path d="M23 52h8" fill="none" />
      <rect x="43" y="24" width="14" height="22" rx="7" fill={SKY} />
      <path d="M38 39c0 16 24 16 24 0M50 51v10M43 61h14" fill="none" />
    </>
  ),
  // A compact mirror and a lipstick.
  ugly: (
    <>
      <circle cx="24" cy="20" r="17" fill={SUN} />
      <circle cx="24" cy="20" r="11" fill={SKY} />
      <path d="M19 18q2-4 6-4" fill="none" stroke={CREAM} />
      <ellipse cx="24" cy="49" rx="19" ry="10" fill={TERRA} />
      <ellipse cx="24" cy="47" rx="12" ry="5" fill={SKIN} />
      <path d="M46 34V16l11-8v26z" fill={CORAL} />
      <path d="M44 34h15v8H44z" fill={SUN} />
      <path d="M46 42h11v18H46z" fill={PLUM} />
    </>
  ),
  // An essay with one mistake marked, and a pencil.
  languagetest: (
    <>
      <path d="M8 5h34v50H8z" fill={CREAM} />
      <path d="M15 15h20M15 23h20M15 44h11" fill="none" stroke={BLUE} />
      <path d="M15 34l3.500-3 3.500 3 3.500-3 3.500 3 3.500-3" fill="none" stroke={CORAL} strokeWidth="3.600" />
      <path d="M52 20l8 6-20 28-10 4 2-10z" fill={SUN} />
      <path d="M52 20l8 6-3.500 5-8-6z" fill={CORAL} />
    </>
  ),
};

export function Illustration({ name, className }: { name: IllustrationName; className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden
      stroke={O}
      strokeWidth="2.4"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {ART[name]}
    </svg>
  );
}

const WINDOW_ART: Record<WindowId, IllustrationName> = {
  about: "about",
  work: "work",
  resume: "resume",
  contact: "contact",
  settings: "settings",
  skills: "skills",
  "side-projects": "side-projects",
  "project-niva": "niva",
  "project-souly": "souly",
  "project-eldercare": "eldercare",
};

export function AppIcon({ id, className }: { id: WindowId; className?: string }) {
  return <Illustration name={WINDOW_ART[id]} className={className} />;
}
