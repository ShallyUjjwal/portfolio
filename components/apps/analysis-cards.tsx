/**
 * Illustrated cards for the Swiggy, Duolingo and UGLY pages. The first two are
 * practice cases with illustrative numbers; the pictures are generic and use
 * neither company's artwork.
 */
import { outline } from "@/components/apps/personas";
import { CardGrid, Scene, Tick, type Card } from "@/components/apps/souly-cards";
import type { AnalysisId } from "@/lib/case-content/analysis";
import type { CaseSectionKey } from "@/lib/case-study-sections";

const PAPER = "#fffaf0";
const DARK = "#33302e";
const ORANGE = "#ef8a3c";
const PEACH = "#f6c29a";
const GREEN = "#6fae4a";
const MINT = "#c3e2b0";
const YELLOW = "#f4d35e";
const SKY = "#b9d8ea";
const ROSE = "#dd7564";
const LILAC = "#cbc0e6";
const GOLD = "#d9a441";

const line = (d: string, color = DARK, width = 7) => <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />;
const shape = (d: string, fill: string) => <path d={d} fill={fill} {...outline} />;
const dot = (cx: number, cy: number, r: number, fill: string) => <circle cx={cx} cy={cy} r={r} fill={fill} {...outline} />;

/** A picture is a coloured circle and a few shapes. */
const art = (bg: string, children: React.ReactNode) => {
  const Art = () => <Scene bg={bg}>{children}</Scene>;
  return Art;
};

/* ---- swiggy ---- */
const Regulars = art(PEACH, <>{dot(100, 72, 22, PAPER)}{shape("M62 150c4-34 18-48 38-48s34 14 38 48z", ORANGE)}{line("M150 62v50M136 98l14 16 14-16", ROSE)}</>);
const Clock = art(SKY, <>{dot(100, 100, 56, PAPER)}{line("M100 64v36l24 16")}{line("M100 30V20M86 18h28")}</>);
const Riders = art(YELLOW, <>{shape("M58 62h44v40H58z", ORANGE)}{line("M62 128l40-4 16-40h20M118 84l22 44")}{dot(62, 140, 18, PAPER)}{dot(142, 140, 18, PAPER)}</>);
const Rejected = art(LILAC, <>{shape("M52 44h96v112H52z", PAPER)}{line("M68 70h64M68 90h40")}{dot(118, 132, 26, ROSE)}{line("M108 122l20 20M128 122l-20 20", PAPER)}</>);
const Match = art(MINT, <>{line("M54 140q10-50 46-40t46-44", DARK, 5)}{shape("M54 100c-22-24-18-52 0-52s22 28 0 52z", ORANGE)}{dot(54, 70, 7, PAPER)}{shape("M146 150c-22-24-18-52 0-52s22 28 0 52z", GREEN)}{dot(146, 120, 7, PAPER)}</>);
const Incentive = art(PEACH, <>{dot(84, 112, 40, YELLOW)}{line("M70 98h28M70 110h28M76 98q30 14-2 24l22 16", DARK, 5)}{shape("M128 44l12 30h-12l8 36-34-46h16l-8-20z", ROSE)}</>);
const Notice = art(SKY, <>{shape("M44 52h112q10 0 10 10v56q0 10-10 10h-50l-30 26 6-26H44q-10 0-10-10V62q0-10 10-10z", PAPER)}{line("M58 78h84M58 102h54")}</>);
const Accept = art(MINT, <>{dot(100, 96, 58, PAPER)}{line("M70 96l22 22 40-44", GREEN, 14)}</>);
const Stopwatch = art(YELLOW, <>{dot(100, 110, 52, PAPER)}{shape("M88 40h24v16H88z", DARK)}{line("M100 110l26-24", ROSE)}{line("M146 60l12-10")}</>);
const OnTime = art(PEACH, <>{shape("M56 70h88l10 84H46z", ORANGE)}{line("M78 76V60a22 22 0 0144 0v16")}<Tick x={100} y={112} fill={GREEN} /></>);

/* ---- duolingo ---- */
const Cleared = art(SKY, <>{dot(90, 90, 40, PAPER)}{line("M120 120l34 34", DARK, 13)}<Tick x={90} y={90} fill={GREEN} /></>);
const Split = art(LILAC, <>{shape("M40 56h54v96H40z", PAPER)}{shape("M106 56h54v96h-54z", YELLOW)}<text x="67" y="116" textAnchor="middle" fontSize="36" fontWeight="900" fill={DARK} fontFamily="sans-serif">A</text><text x="133" y="116" textAnchor="middle" fontSize="36" fontWeight="900" fill={DARK} fontFamily="sans-serif">B</text></>);
const Mic = art(PEACH, <>{shape("M80 62a20 20 0 0140 0v40a20 20 0 01-40 0z", DARK)}{line("M64 98q0 38 36 38t36-38M100 138v20M80 160h40")}{dot(146, 62, 20, PAPER)}<text x="146" y="71" textAnchor="middle" fontSize="28" fontWeight="900" fill={ROSE} fontFamily="sans-serif">?</text></>);
const Optional = art(MINT, <>{shape("M44 78h112q22 0 22 24t-22 24H44q-22 0-22-24t22-24z", PAPER)}{dot(52, 102, 18, GREEN)}{line("M92 102h58", DARK, 6)}</>);
const Shorter = art(YELLOW, <>{shape("M46 48h82v22H46zM46 80h82v22H46z", PAPER)}{line("M46 126h40M46 146h20", DARK, 8)}{dot(132, 134, 12, ROSE)}{dot(158, 134, 12, ROSE)}{line("M136 122l24-44M154 122l-24-44", DARK, 5)}</>);
const Later = art(SKY, <>{shape("M44 46h112v108H44z", PAPER)}{line("M62 100h24M114 100h24M100 70v18", DARK, 6)}{dot(100, 108, 15, ORANGE)}{line("M100 126v14")}</>);
const Finish = art(MINT, <>{line("M62 166V36", DARK, 8)}{shape("M66 42h84l-18 26 18 26H66z", GREEN)}<Tick x={132} y={138} fill={ORANGE} /></>);
const Retain = art(LILAC, <>{shape("M42 52h116v106H42z", PAPER)}{shape("M42 52h116v26H42z", ROSE)}<text x="100" y="142" textAnchor="middle" fontSize="52" fontWeight="900" fill={DARK} fontFamily="sans-serif">7</text></>);

const Returning = art(LILAC, <>{shape("M70 82h60l7 72H63z", ORANGE)}{line("M86 88V74a14 14 0 0128 0v14")}{line("M42 90a62 62 0 01100-40M140 30l4 24-24 2", DARK, 7)}</>);
const Speaking = art(YELLOW, <>{dot(76, 104, 30, PAPER)}{line("M122 78q18 26 0 52M142 62q32 42 0 84", DARK, 8)}{line("M64 110q12 12 24 0", DARK, 6)}</>);
const Learning = art(SKY, <>{shape("M36 62q32-14 64 6 32-20 64-6v86q-32-12-64 6-32-18-64-6z", PAPER)}{line("M100 68v86", DARK, 4)}<Tick x={146} y={56} fill={GREEN} /></>);

/* ---- ugly ---- */
const Compact = art(PEACH, <>{shape("M44 108h112v18q0 34-56 34t-56-34z", GOLD)}<ellipse cx="100" cy="108" rx="56" ry="20" fill={GOLD} {...outline} /><ellipse cx="100" cy="106" rx="34" ry="11" fill={PEACH} {...outline} />{shape("M52 90q48-78 96 0-48-16-96 0z", GOLD)}</>);
const Lipstick = art(LILAC, <>{shape("M78 108h44v56H78z", GOLD)}{shape("M84 82h32v26H84z", PAPER)}{shape("M88 82V52q22-18 24 2v28z", ROSE)}{line("M78 130h44", DARK, 4)}</>);
const Parcel = art(SKY, <>{shape("M48 78l52-26 52 26v60l-52 26-52-26z", GOLD)}{line("M48 78l52 26 52-26M100 104v60", DARK, 3)}<text x="126" y="134" textAnchor="middle" fontSize="20" fontWeight="900" fill={DARK} fontFamily="sans-serif">01</text></>);
const Waitlist = art(YELLOW, <>{shape("M52 46h96v112H52z", PAPER)}{[72, 100, 128].map((y) => <g key={y}>{dot(72, y, 8, ROSE)}{line(`M90 ${y}h42`)}</g>)}</>);
const Bag = art(MINT, <>{shape("M54 76h92l8 82H46z", ROSE)}{line("M76 80V66a24 24 0 0148 0v14")}{dot(100, 118, 15, PAPER)}</>);
const Refill = art(SKY, <>{dot(100, 100, 24, GOLD)}{line("M52 90a50 50 0 0190-20M148 110a50 50 0 01-90 20", DARK, 9)}{shape("M150 52l4 34-32-12zM50 148l-4-34 32 12z", DARK)}</>);
const Margin = art(PEACH, <>{dot(100, 100, 56, PAPER)}{shape("M100 100V44a56 56 0 0153 74z", GOLD)}{line("M100 44v56l53 18", DARK, 3)}</>);

/* ---- languagetest ---- */
const Proven = art(MINT, <>{shape("M100 34l54 18v46q0 42-54 68-54-26-54-68V52z", PAPER)}<Tick x={100} y={96} fill={GREEN} /></>);
const Coach = art(SKY, <>{line("M100 58V40")}{dot(100, 36, 9, ORANGE)}{shape("M52 58h96v80H52z", PAPER)}{dot(80, 90, 10, DARK)}{dot(120, 90, 10, DARK)}{line("M78 116q22 16 44 0")}</>);
const Estimate = art(YELLOW, <>{shape("M36 70h128v60H36z", PAPER)}{line("M56 100h88M70 86v28M130 86v28", DARK, 6)}{dot(100, 100, 13, ORANGE)}</>);
const Write = art(PEACH, <>{shape("M42 40h86v120H42z", PAPER)}{line("M56 64h56M56 84h56M56 104h36")}{shape("M150 56l18 14-52 66-24 10 6-24z", GOLD)}</>);
const OneMistake = art(LILAC, <>{dot(88, 88, 44, PAPER)}{line("M122 122l36 36", DARK, 13)}{line("M68 92q7-10 14 0t14 0 14 0", ROSE, 6)}</>);
const Rewrite = art(SKY, <>{line("M54 96a48 48 0 0184-30M146 104a48 48 0 01-84 30", DARK, 10)}{shape("M142 38l2 36-34-6zM58 162l-2-36 34 6z", DARK)}<Tick x={100} y={100} fill={GREEN} /></>);
const Gone = art(MINT, <>{shape("M42 52h116v106H42z", PAPER)}{shape("M42 52h116v26H42z", GREEN)}<Tick x={100} y={118} fill={GREEN} /></>);
const Skills = art(PEACH, <>{shape("M76 48a18 18 0 0136 0v38a18 18 0 01-36 0z", DARK)}{line("M62 82q0 34 32 34t32-34M94 116v30M74 148h40")}{line("M142 56q16 26 0 52M160 44q30 40 0 78", DARK, 6)}</>);
const Exams = art(YELLOW, <>{shape("M40 70l60-30 60 30-60 30z", DARK)}{shape("M66 90v36q34 26 68 0V90l-34 17z", PAPER)}{line("M160 72v46")}{dot(160, 126, 9, ORANGE)}</>);
const Languages = art(LILAC, <>{dot(100, 100, 58, SKY)}{line("M42 100h116M100 42q-56 58 0 116M100 42q56 58 0 116", DARK, 4)}</>);

const Headphones = art(MINT, <>{line("M54 112V98a46 46 0 0192 0v14", DARK, 10)}{shape("M44 106h26v46H44zM130 106h26v46h-26z", ORANGE)}{line("M90 122v18M110 114v34", DARK, 6)}</>);

/** Head and shoulders, with whatever marks the person out. */
const person = (bg: string, shirt: string, extra: React.ReactNode) => art(bg, <>{shape("M52 172c2-40 22-56 48-56s46 16 48 56z", shirt)}{dot(100, 82, 30, "#e8b48c")}{shape("M70 80q0-38 30-38t30 38q-14-20-30-20t-30 20z", DARK)}{dot(90, 86, 3, DARK)}{dot(110, 86, 3, DARK)}{line("M90 98q10 8 20 0", DARK, 4)}{extra}</>);
const Professional = person(SKY, LILAC, <>{shape("M126 138h46v34h-46z", GOLD)}{line("M140 138v-10h18v10", DARK, 5)}</>);
const Graduate = person(YELLOW, GREEN, <>{shape("M60 50l40-20 40 20-40 20z", DARK)}{line("M140 50v30")}{dot(140, 84, 6, ORANGE)}</>);
const Returner = person(MINT, ROSE, <>{dot(150, 138, 26, PAPER)}{line("M140 132a14 14 0 1 1 2 16M136 122v14h14", DARK, 5)}</>);
const Juggler = person(PEACH, SKY, <>{dot(46, 56, 17, PAPER)}{line("M46 48v9l7 5", DARK, 4)}{shape("M142 40h34v40h-34z", PAPER)}{line("M150 52h18M150 66h18", DARK, 4)}</>);

type Group = { cards: Card[]; note?: string; then?: { heading: string; intro: string; cards: Card[] } };
const SECTIONS: Record<Exclude<AnalysisId, "freebuff">, Partial<Record<CaseSectionKey, Group>>> = {
  languagetest: {
    audience: { cards: [
      { id: "professional", title: "Working professionals", Art: Professional, alt: "Illustration of a person with a briefcase", text: "Planning to pursue a master's degree abroad." },
      { id: "graduate", title: "Graduates", Art: Graduate, alt: "Illustration of a person in a graduation cap", text: "Preparing for undergraduate or postgraduate admissions." },
      { id: "returner", title: "Returning adults", Art: Returner, alt: "Illustration of a person beside a circling arrow", text: "Returning to education after a career break." },
      { id: "student", title: "Busy students", Art: Juggler, alt: "Illustration of a person with a clock and notes", text: "Balancing IELTS preparation with college, work or other responsibilities." },
    ], note: "The product should help them prepare across all four IELTS skills while identifying weaknesses and providing actionable practice. This is an assumption that needs validation through real learner research." },
    strategy: { cards: [
      { id: "trust", title: "Trust before price", Art: Proven, alt: "Illustration of a shield with a tick", text: "Compete on feedback that is proven right." },
      { id: "coach", title: "An AI coach", Art: Coach, alt: "Illustration of a friendly robot", text: "Cheaper and faster than a teacher for every essay." },
      { id: "scores", title: "Scores with safeguards", Art: Estimate, alt: "Illustration of a score range", text: "Writing and Speaking estimates stay off until checked by examiners." },
    ] },
    mvp: { cards: [
      { id: "listening", title: "Listening", Art: Headphones, alt: "Illustration of headphones", items: ["Complete IELTS-style listening exercises.", "Review answers and understand why mistakes occurred.", "Identify recurring listening difficulties.", "Practise targeted question types and track improvement."] },
      { id: "reading", title: "Reading", Art: Learning, alt: "Illustration of an open book", items: ["Complete IELTS-style reading exercises.", "Review answers with explanations.", "Identify recurring comprehension and question-solving difficulties.", "Receive recommendations for targeted practice."] },
      { id: "writing", title: "Writing", Art: Write, alt: "Illustration of a pencil and an essay", items: ["Submit an IELTS Writing response.", "Receive structured feedback on task response, coherence and cohesion, lexical resource and grammatical range and accuracy.", "Identify a priority weakness and receive an explanation.", "Practise correcting it and check whether it returns in subsequent responses."] },
      { id: "speaking", title: "Speaking", Art: Skills, alt: "Illustration of a microphone", items: ["Record an IELTS speaking response.", "Receive feedback on fluency and coherence, lexical resource, grammatical range and pronunciation.", "Identify recurring speaking weaknesses.", "Practise targeted improvements and review progress."] },
    ], then: { heading: "The Core Experience", intro: "Across all four skills, the product follows the same underlying coaching approach:", cards: [
      { id: "assess", title: "1. Assess", Art: Write, alt: "Illustration of a pencil and an answer sheet", text: "Complete a skill-specific practice activity." },
      { id: "identify", title: "2. Identify", Art: OneMistake, alt: "Illustration of a magnifying glass", text: "Understand the most important weakness." },
      { id: "improve", title: "3. Improve", Art: Rewrite, alt: "Illustration of two circling arrows", text: "Receive an explanation and practise correcting it." },
      { id: "track", title: "4. Track", Art: Gone, alt: "Illustration of a ticked calendar", text: "Check whether the weakness returns or improves." },
    ] }, note: "The experience will be adapted to each skill rather than forcing identical feedback methods across all four. The initial version prioritises assessment, actionable feedback and targeted practice. Full mock tests, photo uploads, payments and an advanced progress dashboard are not part of the initial scope." },
    future: { cards: [
      { id: "done", title: "Done", Art: Accept, alt: "Illustration of a large tick", items: ["Competitor comparison.", "App review analysis.", "Market estimate.", "Solution comparison.", "Initial product direction.", "Four-skill MVP scope.", "Initial user stories."] },
      { id: "not-done", title: "Not done", Art: Clock, alt: "Illustration of a clock", items: ["Interviews with real learners.", "Validation of the four-skill problem.", "Independent assessment accuracy testing.", "Product design and prototyping.", "Development and user testing."] },
    ], then: { heading: "Product Roadmap", intro: "If this became a real product, those activities would follow, with research and validation preceding development.", cards: [
      { id: "skills", title: "IELTS", role: "Initial MVP", Art: Skills, alt: "Illustration of a microphone", text: "All four skills, with personalised feedback and targeted improvement." },
      { id: "exams", title: "Other English goals", role: "Next", Art: Exams, alt: "Illustration of a graduation cap", text: "Other examinations, and everyday, academic and professional English." },
      { id: "languages", title: "Multilingual", role: "Long-term", Art: Languages, alt: "Illustration of a globe", text: "Additional languages, each with its own evaluation and validation." },
    ] } },
  },
  swiggy: {
    research: { cards: [
      { id: "regulars", title: "Regular customers declined most", Art: Regulars, alt: "Illustration of a person and a falling arrow", headline: "32%", text: "New customers changed by only 5%, suggesting the issue may be more closely linked to the experience of existing customers." },
      { id: "time", title: "Delivery time increased", Art: Clock, alt: "Illustration of a clock", headline: "32 → 41 min", text: "Partner assignment accounted for 8 of the additional 9 minutes, making it an important stage to investigate." },
      { id: "partners", title: "Active delivery partners decreased", Art: Riders, alt: "Illustration of a delivery scooter", headline: "10,000 → 8,000", text: "A smaller active partner pool could have reduced delivery capacity." },
      { id: "acceptance", title: "Assignment acceptance fell", Art: Rejected, alt: "Illustration of a rejected order", headline: "90% → 65%", text: "Longer pickup distances and lower earnings after fuel could have made assignments less attractive." },
    ] },
    strategy: { cards: [
      { id: "match", title: "Nearest-partner matching and distance-based pay", role: "First priority", Art: Match, alt: "Illustration of two map pins and a route", text: "Reduce unnecessary pickup distance and make assignment economics more reasonable for delivery partners." },
      { id: "peak", title: "Peak-hour incentives", role: "Next priority", Art: Incentive, alt: "Illustration of a coin and a lightning bolt", text: "Test targeted incentives to improve partner availability during high-demand periods." },
      { id: "messages", title: "Proactive delay communication", role: "Quick win", Art: Notice, alt: "Illustration of a message bubble", text: "Set clearer expectations when an order is delayed, reducing uncertainty for customers while operational issues are addressed." },
    ] },
    metrics: {
      cards: [
        { id: "accept", title: "Assignment acceptance", Art: Accept, alt: "Illustration of a large tick", headline: "65% → 85%" },
        { id: "assign", title: "Average assignment time", Art: Stopwatch, alt: "Illustration of a stopwatch", headline: "11 → 5 min" },
        { id: "ontime", title: "On-time delivery", Art: OnTime, alt: "Illustration of a delivery bag with a tick", headline: "70% → 90%" },
        { id: "repeat", title: "Repeat-order rate", Art: Returning, alt: "Illustration of a bag with a return arrow", text: "Track change against comparison zones to assess whether operational improvements lead to stronger customer retention." },
      ],
      note: "The first three are leading indicators. Repeat-order rate is the customer outcome the intervention ultimately needs to improve.",
    },
  },
  duolingo: {
    research: { cards: [
      { id: "ruled-out", title: "External causes investigated", Art: Cleared, alt: "Illustration of a magnifying glass with a tick", text: "No major outage, competitor launch or unrelated onboarding release was identified in the illustrative case. The decline was similar across markets and on iOS and Android, making a single market or platform issue less likely." },
      { id: "ab", title: "New first-lesson experiment", Art: Split, alt: "Illustration of two test versions, A and B", headline: "51% vs 83%", text: "The new lesson had substantially lower completion than the old version in the illustrative A/B test data." },
      { id: "mic", title: "Microphone permission friction", Art: Mic, alt: "Illustration of a microphone with a question mark", headline: "20% vs 72%", text: "Completion was much lower among users who denied microphone access than among those who allowed it. This highlighted the microphone step as a potential friction point, although the comparison alone does not establish causation." },
    ] },
    strategy: { cards: [
      { id: "optional", title: "Make microphone access optional", role: "First priority", Art: Optional, alt: "Illustration of a switch", text: "Allow users to continue without granting microphone permission immediately, while preserving the ability to complete speaking exercises later." },
      { id: "shorter", title: "Shorten the first lesson", role: "Second priority", Art: Shorter, alt: "Illustration of scissors and exercise cards", text: "Remove repetitive exercises and reduce unnecessary steps to make the initial learning experience more manageable." },
      { id: "later", title: "Request microphone access at the relevant moment", role: "Later", Art: Later, alt: "Illustration of a screen with a friendly prompt", text: "Explain why microphone access is needed when users reach a speaking exercise, rather than requesting it before they understand its value." },
    ] },
    metrics: { cards: [
      { id: "finish", title: "First-lesson completion rate", role: "Primary metric", Art: Finish, alt: "Illustration of a finish flag", text: "Measure the percentage of new users who complete the first lesson and profile setup." },
      { id: "retention", title: "Seven-day retention", role: "Guardrail", Art: Retain, alt: "Illustration of a seven-day calendar", text: "Ensure improved onboarding completion does not lead to weaker continued engagement." },
      { id: "speaking", title: "Speaking-exercise participation", role: "Guardrail", Art: Speaking, alt: "Illustration of sound waves", text: "Check whether making microphone access optional reduces participation in speaking activities." },
      { id: "quality", title: "Lesson completion quality", role: "Guardrail", Art: Learning, alt: "Illustration of an open book with a tick", text: "Ensure users are still completing meaningful learning activities rather than simply moving through fewer steps." },
    ] },
  },
  ugly: {
    strategy: { cards: [
      { id: "cushion", title: "Cushion foundation", role: "Hero product", Art: Compact, alt: "Illustration of an open metal compact", text: "An engraved metal compact with replaceable foundation refills. The reusable case is the central product differentiator." },
      { id: "lipstick", title: "Lipstick", role: "Second product", Art: Lipstick, alt: "Illustration of a lipstick in a metal case", text: "A lipstick housed in a distinctive metal case, extending the design language across the range." },
      { id: "launch", title: "Direct-to-consumer launch", role: "Go-to-market", Art: Parcel, alt: "Illustration of a numbered parcel", text: "Start with a small, numbered batch sold directly. Use early demand, conversion and customer feedback to inform the next production decision before expanding to marketplaces." },
    ] },
    metrics: {
      cards: [
        { id: "waitlist", title: "Waitlist signups", Art: Waitlist, alt: "Illustration of a list of names", text: "Initial demand and interest." },
        { id: "conversion", title: "Conversion rate", Art: Bag, alt: "Illustration of a shopping bag", text: "Whether interest translates into purchases." },
        { id: "refill", title: "Refill rate", Art: Refill, alt: "Illustration of a refill cycle", text: "Whether customers return to replenish the product." },
        { id: "margin", title: "Margin per order", Art: Margin, alt: "Illustration of a pie chart", text: "Whether the business model can support the product and packaging costs." },
      ],
      note: "No numeric targets have been set because there is no customer or sales data to establish a meaningful baseline.",
    },
  },
};

const ACCENTS = { swiggy: "#a34a12", duolingo: "#2b6404", ugly: "#9c3d2a", languagetest: "#2f4f8f" };

export function AnalysisCards({ id, section }: { id: keyof typeof SECTIONS; section: CaseSectionKey }) {
  const found = SECTIONS[id][section];
  if (!found) return null;
  return (
    <>
      <CardGrid cards={found.cards} prefix={`${id}-${section}`} accent={ACCENTS[id]} tints={["#fdf0e4", "#eef5e8", "#fbf4da", "#eef2f8"]} />
      {found.then && (
        <>
          <h3 className="mt-5 font-sans text-[13px] font-bold sm:text-sm" style={{ color: ACCENTS[id] }}>{found.then.heading}</h3>
          <p className="mt-1 font-serif text-[13px] leading-relaxed text-foreground/90 sm:text-[14px]">{found.then.intro}</p>
          <CardGrid cards={found.then.cards} prefix={`${id}-${section}-then`} accent={ACCENTS[id]} tints={["#fdf0e4", "#eef5e8", "#fbf4da", "#eef2f8"]} />
        </>
      )}
      {found.note && <p className="mt-3 font-serif text-[13px] leading-relaxed text-foreground/90 sm:text-[14px]">{found.note}</p>}
    </>
  );
}
