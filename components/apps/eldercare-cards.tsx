/**
 * ElderCare's illustrated cards, drawn like NIVA's and Souly's. The people are
 * archetypes, not interviewed users.
 */
import { Leaf, LEAF, LINE, outline } from "@/components/apps/personas";
import { CardGrid, Person, Scene, Sheet, Tick, type Card } from "@/components/apps/souly-cards";
import type { CaseSectionKey } from "@/lib/case-study-sections";

const PAPER = "#fffaf0";
const TEAL = "#2f7d76";
const MINT = "#a9d3c8";
const PEACH = "#efb99b";
const BUTTER = "#f0cd6e";
const ROSE = "#d9705f";
const SKY = "#b7d4e6";

const Heart = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 16C-22 2-20-16-9-16q7 0 9 8 2-8 9-8c11 0 13 18-9 32z" fill={ROSE} {...outline} strokeWidth={2.5 / s} />
);

/* ---- people ---- */

const Family = () => (
  <Person bg={PEACH} skin="#d99e73" hair="#33221d" top={TEAL} back="M100 32c-30 0-40 22-40 48 0 22-6 30-8 42h96c-2-12-8-20-8-42 0-26-10-48-40-48z">
    <rect x="80" y="138" width="40" height="62" rx="7" fill={LINE} />
    <rect x="85" y="145" width="30" height="47" rx="3" fill={PAPER} />
    <Heart x={100} y={163} s={0.6} />
  </Person>
);

const Senior = () => (
  <Person bg={BUTTER} skin="#c98e66" hair="#d8d4cf" top="#7a6a8f" glasses>
    <path d="M76 98q4 6 9 7M124 98q-4 6-9 7" fill="none" {...outline} strokeWidth={1.6} />
    <rect x="66" y="150" width="68" height="30" rx="6" fill={PAPER} {...outline} />
    <path d="M89 150v30M111 150v30" fill="none" {...outline} strokeWidth={2} />
    <circle cx="78" cy="165" r="5" fill={ROSE} />
    <circle cx="100" cy="165" r="5" fill={TEAL} />
  </Person>
);

const Caregiver = () => (
  <Person bg={MINT} skin="#bd8159" hair="#2b1f1c" top={SKY} back="M100 30c-28 0-38 20-38 46 0 14 2 22 8 30h60c6-8 8-16 8-30 0-26-10-46-38-46z">
    <Sheet x={72} y={142} w={56} h={54} />
    <Tick x={132} y={148} fill={TEAL} />
  </Person>
);

/* ---- journeys ---- */

const Home = () => (
  <Scene bg={SKY}>
    <path d="M36 92l64-54 64 54v70H36z" fill={PAPER} {...outline} />
    <path d="M24 94l76-64 76 64-10 10-66-54-66 54z" fill={ROSE} {...outline} />
    <path d="M84 162v-44h32v44z" fill={TEAL} {...outline} />
    <Heart x={100} y={86} />
    <Leaf x={164} y={162} r={20} s={1.3} />
  </Scene>
);

const Visit = () => (
  <Scene bg={MINT}>
    <path d="M52 70h96v84H52z" fill={ROSE} {...outline} />
    <path d="M80 70V52h40v18" fill="none" {...outline} strokeWidth={8} />
    <circle cx="100" cy="112" r="28" fill={PAPER} {...outline} />
    <path d="M93 96h14v9h9v14h-9v9H93v-9h-9v-14h9z" fill={TEAL} {...outline} />
  </Scene>
);

const Bell = () => (
  <Scene bg={BUTTER}>
    <path d="M62 126q0-72 38-72t38 72l14 18H48z" fill={PAPER} {...outline} />
    <circle cx="100" cy="46" r="9" fill={TEAL} {...outline} />
    <path d="M86 148q14 20 28 0" fill={TEAL} {...outline} />
    <path d="M46 62q-14 16-12 36M154 62q14 16 12 36" fill="none" {...outline} strokeWidth={5} />
  </Scene>
);

/* ---- features ---- */

const Medicines = () => (
  <Scene bg={PEACH}>
    <rect x="38" y="68" width="56" height="94" rx="10" fill={TEAL} {...outline} />
    <rect x="46" y="52" width="40" height="18" rx="4" fill={PAPER} {...outline} />
    <path d="M48 96h36v34H48z" fill={PAPER} {...outline} />
    <path d="M60 102h12v8h8v10h-8v8H60v-8h-8v-10h8z" fill={ROSE} />
    <rect x="104" y="80" width="66" height="62" rx="7" fill={PAPER} {...outline} />
    <path d="M104 98h66" fill="none" {...outline} />
    <path d="M118 72v16M156 72v16" fill="none" {...outline} strokeWidth={5} />
    <Tick x={137} y={120} fill={LEAF} />
  </Scene>
);

const Tasks = () => (
  <Scene bg={SKY}>
    <Sheet x={46} y={40} w={88} h={118} />
    <path d="M60 100l8 8 14-16M60 130l8 8 14-16" fill="none" stroke={TEAL} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M92 104h28M92 134h28" fill="none" {...outline} strokeWidth={4} />
    <rect x="116" y="110" width="56" height="42" rx="8" fill={ROSE} {...outline} />
    <path d="M132 110l5-10h14l5 10z" fill={ROSE} {...outline} />
    <circle cx="144" cy="131" r="11" fill={PAPER} {...outline} />
  </Scene>
);

const Messages = () => (
  <Scene bg={BUTTER}>
    <path d="M42 46h82q10 0 10 10v42q0 10-10 10H78l-24 20 5-20H42q-10 0-10-10V56q0-10 10-10z" fill={PAPER} {...outline} />
    <Heart x={83} y={76} />
    <path d="M100 118h62q8 0 8 8v22q0 8-8 8h-6l4 14-20-14h-40q-8 0-8-8v-22q0-8 8-8z" fill={TEAL} {...outline} />
    <path d="M110 137h4M130 137h4M150 137h4" fill="none" stroke={PAPER} strokeWidth="7" strokeLinecap="round" />
  </Scene>
);

const Sos = () => (
  <Scene bg={MINT}>
    <circle cx="100" cy="100" r="58" fill={PAPER} {...outline} />
    <circle cx="100" cy="100" r="43" fill={ROSE} {...outline} />
    <text x="100" y="111" textAnchor="middle" fontSize="30" fontWeight="900" fill={PAPER} fontFamily="sans-serif">SOS</text>
    <path d="M36 56l-14-10M164 56l14-10M100 30V14" fill="none" {...outline} strokeWidth={5} />
  </Scene>
);

/* ---- trust and metrics ---- */

const Access = () => (
  <Scene bg={SKY}>
    <path d="M100 30l56 20v40c0 40-27 58-56 72-29-14-56-32-56-72V50z" fill={TEAL} {...outline} />
    <circle cx="100" cy="86" r="15" fill={PAPER} {...outline} />
    <path d="M74 132c2-22 12-30 26-30s24 8 26 30z" fill={PAPER} {...outline} />
  </Scene>
);

const Request = () => (
  <Scene bg={PEACH}>
    <Sheet x={36} y={38} w={74} h={82} />
    <Sheet x={96} y={84} w={68} h={74} />
    <path d="M118 46q36 2 34 30M162 66l-10 12-12-9" fill="none" {...outline} strokeWidth={5} />
    <Tick x={88} y={140} fill={TEAL} />
  </Scene>
);

const Star = () => (
  <Scene bg={TEAL}>
    <path d="M100 26l17 40 43 4-33 29 10 43-37-23-37 23 10-43-33-29 43-4z" fill={BUTTER} {...outline} />
    <Tick x={144} y={146} fill={ROSE} />
  </Scene>
);

const Uptake = () => (
  <Scene bg={BUTTER}>
    <path d="M48 162v-36h26v36zM86 162v-58h26v58zM124 162V80h26v82z" fill={TEAL} {...outline} />
    <path d="M46 100l38-22 28 8 40-40M132 46h22v22" fill="none" {...outline} strokeWidth={5} />
    <Heart x={60} y={48} />
  </Scene>
);

/* ---- content ---- */

const SECTIONS: Partial<Record<CaseSectionKey, Card[]>> = {
  audience: [
    {
      id: "family", title: "Family Coordinator", role: "Primary User", Art: Family, alt: "Illustration of a woman holding a phone",
      text: "A relative who manages care around work and is often the person others call first.",
      facts: [["Primary goal", "See what happened today and fix what is missing."], ["Key pain point", "Scattered details and only verbal confirmation that care was done."]],
    },
    {
      id: "senior", title: "Senior", role: "Care Recipient", Art: Senior, alt: "Illustration of an older person with a pill organiser",
      text: "An older person living independently with support, who may have reduced vision or dexterity.",
      facts: [["Primary goal", "Know what to take and when, and ask for help without hunting."], ["Key pain point", "Small, dense screens that are hard to use."]],
    },
    {
      id: "caregiver", title: "Caregiver", role: "Care Provider", Art: Caregiver, alt: "Illustration of a caregiver with a checklist",
      text: "A home caregiver who visits several households.",
      facts: [["Primary goal", "Work the checklist, record evidence, report and be done."], ["Key pain point", "Unclear instructions and unpaid administration."]],
    },
  ],
  flow: [
    { id: "home", title: "Family Experience", Art: Home, alt: "Illustration of a home with a heart", ordered: true, items: ["Register and add the senior's details", "Add medicines, appointments and emergency contacts", "Invite the senior with a single-use link", "Assign a caregiver", "Create care tasks", "Review reports and verify evidence"] },
    { id: "visit", title: "Caregiver Experience", Art: Visit, alt: "Illustration of a care bag", ordered: true, items: ["Accept an assignment", "Open the day's visit", "Start it and work the task checklist", "Submit evidence", "File a visit report"] },
    { id: "bell", title: "Senior Experience", Art: Bell, alt: "Illustration of a ringing bell", ordered: true, items: ["Accept the family's invitation", "Check today's medicine and appointments", "Complete a daily check-in", "Request an appointment change", "Raise an SOS, which family acknowledges in the app"] },
  ],
  features: [
    { id: "medicines", title: "Medicines and Appointments", Art: Medicines, alt: "Illustration of a medicine bottle and calendar", items: ["Medicines and schedules", "Taken, postponed or unable dose status", "Dose history", "Appointments and outcomes", "Senior-initiated change requests"] },
    { id: "tasks", title: "Caregivers, Visits and Tasks", Art: Tasks, alt: "Illustration of a ticked list and camera", items: ["Caregiver directory and assignments", "Visit schedules and reports", "Care tasks with a lifecycle", "Evidence submission", "Family verification and audit history"] },
    { id: "messages", title: "Communication", Art: Messages, alt: "Illustration of two message bubbles", items: ["Daily wellbeing check-in", "Care-team and direct messaging", "Attachments, reactions and read receipts", "Presence and typing", "In-app notifications with quiet hours"] },
    { id: "sos", title: "Safety and Access", Art: Sos, alt: "Illustration of an SOS button", items: ["Emergency contacts", "In-app SOS with family acknowledgement", "Multiple seniors per family", "Family permissions", "Large-type senior workspace"] },
  ],
  assistant: [
    { id: "access", title: "Who Can See What", Art: Access, alt: "Illustration of a shield protecting a person", items: ["Families see only their linked seniors", "Caregivers see only accepted assignments", "Seniors see their own records", "Permissions are checked on the server", "Uploads use signed, expiring links"] },
    { id: "request", title: "Changes Need Agreement", Art: Request, alt: "Illustration of a request being approved", ordered: true, items: ["The senior asks to reschedule", "The appointment stays unchanged while pending", "The family approves or rejects with a note", "The senior sees the answer"] },
  ],
  metrics: [
    { id: "north-star", title: "North Star Metric", Art: Star, alt: "Illustration of a star with a tick", headline: "Weekly Verified Care Tasks", text: "Care tasks a family has confirmed as done, counted each week." },
    { id: "adoption", title: "Supporting Metrics", Art: Uptake, alt: "Illustration of rising bars and a heart", items: ["Households that finish onboarding", "Invitations accepted by seniors", "Caregiver assignments accepted", "Visits with a submitted report", "Doses with a recorded status", "Weekly returning households"] },
  ],
};

export function EldercareCards({ section }: { section: CaseSectionKey }) {
  const cards = SECTIONS[section];
  if (!cards) return null;
  return <CardGrid cards={cards} prefix={`eldercare-${section}`} accent={TEAL} tints={["#e8f3ef", "#fbf0e4", "#faf3d9", "#e9f1f6"]} />;
}
