/** Freebuff's illustrated cards, drawn like the product pages'. */
import { LINE, outline } from "@/components/apps/personas";
import { CardGrid, Scene, Sheet, Tick, type Card } from "@/components/apps/souly-cards";
import type { CaseSectionKey } from "@/lib/case-study-sections";

const PAPER = "#fffaf0";
const SLATE = "#2f3d4a";
const GREEN = "#5ee08a";
const MINT = "#bfe8cd";
const SKY = "#b9d8ea";
const SAND = "#f0d28a";
const CORAL = "#e8907a";
const LILAC = "#c9bfe6";

const Eye = () => (
  <Scene bg={SKY}>
    <path d="M30 98q70-72 140 0-70 72-140 0z" fill={PAPER} {...outline} />
    <circle cx="100" cy="98" r="23" fill={SLATE} {...outline} />
    <circle cx="108" cy="90" r="6" fill={PAPER} />
    <path d="M44 152L156 44" fill="none" stroke={CORAL} strokeWidth="10" strokeLinecap="round" />
  </Scene>
);

const Undo = () => (
  <Scene bg={CORAL}>
    <circle cx="100" cy="100" r="58" fill={PAPER} {...outline} />
    <path d="M78 82h30a24 24 0 010 48H82" fill="none" stroke={SLATE} strokeWidth="11" strokeLinecap="round" />
    <path d="M90 60L64 82l26 22z" fill={SLATE} />
  </Scene>
);

const Locked = () => (
  <Scene bg={SAND}>
    <Sheet x={50} y={38} w={84} h={112} />
    <rect x="62" y="96" width="42" height="34" rx="3" fill={SKY} {...outline} strokeWidth={2} />
    <path d="M64 128l13-17 10 11 7-8 8 14" fill="none" {...outline} strokeWidth={2} />
    <rect x="112" y="112" width="50" height="42" rx="7" fill={SLATE} {...outline} />
    <path d="M123 112v-10a14 14 0 0128 0v10" fill="none" {...outline} strokeWidth={6} />
    <circle cx="137" cy="133" r="6" fill={PAPER} />
  </Scene>
);

const Folders = () => (
  <Scene bg={LILAC}>
    <path d="M46 52h38l10 12h60v34H46z" fill={SAND} {...outline} />
    <path d="M70 104h32l9 10h49v46H70z" fill={SAND} {...outline} />
    <path d="M54 98v38h16" fill="none" {...outline} strokeWidth={4} />
  </Scene>
);

const Review = () => (
  <Scene bg={MINT}>
    <rect x="42" y="42" width="116" height="118" rx="10" fill={PAPER} {...outline} />
    <path d="M56 68h56M56 90h72M56 112h44" fill="none" {...outline} strokeWidth={5} />
    <path d="M132 62v14M125 69h14" fill="none" stroke="#2f9e5b" strokeWidth="6" strokeLinecap="round" />
    <path d="M138 112h14" fill="none" stroke={CORAL} strokeWidth="6" strokeLinecap="round" />
    <rect x="54" y="128" width="42" height="20" rx="5" fill={GREEN} {...outline} />
    <rect x="104" y="128" width="42" height="20" rx="5" fill={CORAL} {...outline} />
  </Scene>
);

const Preview = () => (
  <Scene bg={SKY}>
    <rect x="34" y="46" width="132" height="106" rx="10" fill={PAPER} {...outline} />
    <path d="M34 70h132" fill="none" {...outline} />
    <circle cx="48" cy="58" r="4" fill={CORAL} />
    <circle cx="62" cy="58" r="4" fill={SAND} />
    <path d="M48 140l32-40 24 28 16-18 32 30z" fill={GREEN} {...outline} />
    <circle cx="132" cy="90" r="11" fill={SAND} {...outline} />
  </Scene>
);

const Gauge = () => (
  <Scene bg={SAND}>
    <path d="M38 136a62 62 0 01124 0z" fill={PAPER} {...outline} />
    <path d="M52 136a48 48 0 0114-34M84 90a48 48 0 0132 0M134 102a48 48 0 0114 34" fill="none" stroke={SLATE} strokeWidth="9" />
    <path d="M100 136l30-38" fill="none" stroke={CORAL} strokeWidth="7" strokeLinecap="round" />
    <circle cx="100" cy="136" r="10" fill={SLATE} {...outline} />
  </Scene>
);

const Opened = () => (
  <Scene bg={LILAC}>
    <Sheet x={56} y={38} w={82} h={116} />
    <path d="M70 108h54M70 124h38" fill="none" {...outline} strokeWidth={4} />
    <Tick x={138} y={142} fill="#2f9e5b" />
  </Scene>
);

const Guard = () => (
  <Scene bg={MINT}>
    <path d="M100 32l54 20v38c0 40-26 56-54 70-28-14-54-30-54-70V52z" fill={SLATE} {...outline} />
    <circle cx="100" cy="94" r="28" fill={PAPER} {...outline} />
    <path d="M100 76v18l13 9" fill="none" stroke={LINE} strokeWidth="6" strokeLinecap="round" />
  </Scene>
);

const SECTIONS: Partial<Record<CaseSectionKey, { cards: Card[]; note?: string }>> = {
  research: {
    cards: [
      { id: "visibility", title: "Limited change visibility", Art: Eye, alt: "Illustration of a crossed-out eye", text: "I struggled to find where agent-made changes could be reviewed." },
      { id: "recovery", title: "No clear recovery path", Art: Undo, alt: "Illustration of an undo arrow", text: "I could not find a straightforward way to undo an unwanted change." },
      { id: "preview", title: "Limited file preview", Art: Locked, alt: "Illustration of a locked file", text: "Images, PDFs and slide files could not be opened inside the workspace during my evaluation." },
      { id: "folders", title: "Folder organisation", Art: Folders, alt: "Illustration of nested folders", text: "The workspace initially lacked a folder structure; a later update introduced one." },
    ],
    note: "These observations helped identify two opportunities: improving change management and reducing the need to leave the workspace to inspect files.",
  },
  strategy: {
    cards: [
      {
        id: "review", title: "AI Agent Change Review", role: "First priority", Art: Review, alt: "Illustration of a change list with keep and revert buttons",
        text: "Introduce a review flow that separates permission to act from approval of the result.", ordered: true,
        items: ["Permission request — explain what the agent intends to change.", "Execution — let the agent perform the approved action.", "Change summary — show what was created, modified or removed.", "File-level inspection — let users inspect the affected content.", "Review decision — allow users to keep or revert changes."],
      },
      { id: "preview", title: "In-workspace File Preview", role: "Second priority", Art: Preview, alt: "Illustration of an image opened in a window", text: "Allow users to preview images, PDFs and slide files without switching to another application. This would make the workspace more self-contained and reduce friction when checking agent outputs." },
    ],
  },
  metrics: {
    cards: [
      { id: "change", title: "Change Review", Art: Gauge, alt: "Illustration of a gauge", items: ["Change inspection rate: percentage of agent tasks where users inspect the generated changes.", "Reversal rate: percentage of reviewed changes that users revert.", "Recovery time: time taken to identify and recover from an unwanted change.", "Re-prompt rate: percentage of tasks requiring a full re-prompt because the result was incorrect."] },
      { id: "file", title: "File Preview", Art: Opened, alt: "Illustration of an opened document with a tick", items: ["In-workspace preview rate: percentage of supported file opens handled inside Freebuff.", "Preview completion rate: percentage of previews successfully opened and viewed."] },
      { id: "guardrails", title: "Guardrails", Art: Guard, alt: "Illustration of a shield with a clock", text: "Monitor task completion time and review abandonment to ensure the added review steps do not create unnecessary friction." },
    ],
  },
};

export function FreebuffCards({ section }: { section: CaseSectionKey }) {
  const found = SECTIONS[section];
  if (!found) return null;
  return (
    <>
      <CardGrid cards={found.cards} prefix={`freebuff-${section}`} accent={SLATE} tints={["#eaf3f8", "#f8ece7", "#faf1da", "#efecf8"]} />
      {found.note && <p className="mt-3 font-serif text-[13px] leading-relaxed text-foreground/90 sm:text-[14px]">{found.note}</p>}
    </>
  );
}
