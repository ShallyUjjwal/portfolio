/**
 * Souly's illustrated cards. Same visual language as NIVA's (personas.tsx),
 * with its own pictures. The people are archetypes, not interviewed users.
 */
import type { ReactNode } from "react";
import { Head, Leaf, LEAF, LINE, outline, Portrait } from "@/components/apps/personas";
import type { CaseSectionKey } from "@/lib/case-study-sections";

const CREAM = "#f6eedb";
const PAPER = "#fffaf0";
const LILAC = "#b9aee0";
const PLUM = "#4b3a7a";
const SKY = "#9fd0e8";
const CORAL = "#d9826a";
const GOLD = "#e3b755";
const MINT = "#a9cdb4";

/* ---- shared pieces ---- */

export function Scene({ bg, floor = true, children }: { bg: string; floor?: boolean; children: ReactNode }) {
  return (
    <>
      <rect width="200" height="200" fill={bg} />
      {floor && <path d="M0 162h200v38H0z" fill={CREAM} {...outline} />}
      {children}
    </>
  );
}

export function Sheet({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={PAPER} {...outline} />
      <path d={`M${x + 10} ${y + 14}h${w - 20}M${x + 10} ${y + 26}h${w - 32}M${x + 10} ${y + 38}h${w - 24}`} fill="none" {...outline} strokeWidth={3} />
    </>
  );
}

function Bars({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0v-18h12V0zM18 0v-34h12V0zM36 0v-26h12V0z" fill={PLUM} {...outline} strokeWidth={2 / s} />
    </g>
  );
}

function Magnifier({ x, y }: { x: number; y: number }) {
  return (
    <>
      <path d={`M${x + 18} ${y + 18}l24 24`} fill="none" stroke={LINE} strokeWidth="12" strokeLinecap="round" />
      <circle cx={x} cy={y} r="25" fill="#cfe2e6" fillOpacity=".7" {...outline} strokeWidth={5} />
    </>
  );
}

export function Tick({ x, y, fill = LEAF }: { x: number; y: number; fill?: string }) {
  return (
    <>
      <circle cx={x} cy={y} r="17" fill={fill} {...outline} />
      <path d={`M${x - 8} ${y}l6 6 11-12`} fill="none" stroke={PAPER} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

function Bubble({ x, y, mark }: { x: number; y: number; mark?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M8 0h68q8 0 8 8v34q0 8-8 8H34L14 66l4-16H8q-8 0-8-8V8q0-8 8-8z" fill={PAPER} {...outline} />
      {mark ? (
        <path d="M33 17q1-9 10-9t9 9q0 5-8 9v6M44 41v1" fill="none" stroke={PLUM} strokeWidth="5" strokeLinecap="round" />
      ) : (
        <path d="M14 18h56M14 33h38" fill="none" {...outline} strokeWidth={4} />
      )}
    </g>
  );
}

/* ---- people ---- */

export function Person({ bg, skin, hair, top, back, glasses, children }: {
  bg: string;
  skin: string;
  hair: string;
  top: string;
  back?: string;
  glasses?: boolean;
  children?: ReactNode;
}) {
  return (
    <>
      <rect width="200" height="200" fill={bg} />
      {back && <path d={back} fill={hair} {...outline} />}
      <path d="M42 205c2-55 26-83 58-85 32 2 56 30 58 85z" fill={top} {...outline} />
      <path d="M86 122l14 16 14-16" fill={PAPER} {...outline} />
      <Head skin={skin} />
      <path d="M73 72c-3-24 10-36 28-36 18 0 30 13 26 36-4-10-8-14-12-18-10 7-24 8-34 3-4 4-6 9-8 15z" fill={hair} {...outline} />
      {glasses && (
        <g fill="none" {...outline} strokeWidth={2}>
          <circle cx="89" cy="80" r="9" />
          <circle cx="111" cy="80" r="9" />
          <path d="M98 78q2-2 4 0" />
        </g>
      )}
      <path d="M90 98q10 9 20 0" fill="none" {...outline} />
      {children}
    </>
  );
}

const Analyst = () => (
  <Person bg={LILAC} skin="#d99e73" hair="#33221d" top={CORAL} back="M100 32c-30 0-40 22-40 48 0 22-6 34-10 46h100c-4-12-10-24-10-46 0-26-10-48-40-48z">
    <rect x="62" y="142" width="76" height="52" rx="6" fill={PAPER} {...outline} />
    <Bars x={76} y={184} />
  </Person>
);

const Owner = () => (
  <Person bg={GOLD} skin="#bd8159" hair="#2f2624" top={PLUM}>
    <Sheet x={68} y={140} w={64} h={56} />
    <Tick x={134} y={146} />
  </Person>
);

const Reviewer = () => (
  <Person bg={MINT} skin="#e0a97e" hair="#5a3626" top="#4f7f86" glasses back="M100 30c-28 0-38 20-38 46 0 16 2 28 8 36h60c6-8 8-20 8-36 0-26-10-46-38-46z">
    <Magnifier x={130} y={150} />
  </Person>
);

/* ---- journey ---- */

const Upload = () => (
  <Scene bg={SKY}>
    <path d="M42 64h40l10 12h66v78H42z" fill={GOLD} {...outline} />
    <Sheet x={66} y={48} w={68} h={62} />
    <path d="M42 90h116v64H42z" fill="#eec66a" {...outline} />
    <circle cx="100" cy="122" r="22" fill={PLUM} {...outline} />
    <path d="M100 134v-24M89 120l11-11 11 11" fill="none" stroke={PAPER} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  </Scene>
);

const Ask = () => (
  <Scene bg={LILAC}>
    <Bubble x={40} y={36} mark />
    <Bubble x={84} y={94} />
    <Leaf x={42} y={164} r={-24} s={1.4} />
  </Scene>
);

const Deliver = () => (
  <Scene bg={CORAL}>
    <Sheet x={46} y={34} w={94} h={130} />
    <Bars x={66} y={146} s={1.1} />
    <circle cx="146" cy="136" r="24" fill={PLUM} {...outline} />
    <path d="M146 124v22M137 138l9 9 9-9" fill="none" stroke={PAPER} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  </Scene>
);

/* ---- features ---- */

const Table = () => (
  <Scene bg={MINT}>
    <rect x="38" y="48" width="124" height="104" rx="8" fill={PAPER} {...outline} />
    <path d="M38 74h124v-18q0-8-8-8H46q-8 0-8 8z" fill={PLUM} {...outline} />
    <path d="M38 100h124M38 126h124M80 74v78M122 74v78" fill="none" {...outline} strokeWidth={2} />
    <Tick x={158} y={146} fill={CORAL} />
  </Scene>
);

const Insight = () => (
  <Scene bg={GOLD}>
    <rect x="34" y="40" width="122" height="108" rx="8" fill={PAPER} {...outline} />
    <Bars x={52} y={132} s={1.5} />
    <Magnifier x={140} y={82} />
  </Scene>
);

const Boards = () => (
  <Scene bg={SKY}>
    <rect x="30" y="38" width="140" height="112" rx="10" fill={LINE} />
    <rect x="39" y="47" width="58" height="46" rx="4" fill={PAPER} />
    <rect x="103" y="47" width="58" height="46" rx="4" fill={PAPER} />
    <rect x="39" y="99" width="122" height="42" rx="4" fill={PAPER} />
    <Bars x={47} y={88} s={0.85} />
    <circle cx="132" cy="70" r="16" fill={GOLD} {...outline} />
    <path d="M132 70V54a16 16 0 0 1 14 24z" fill={CORAL} {...outline} />
    <path d="M48 132l24-18 22 10 28-20 30 8" fill="none" stroke={PLUM} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </Scene>
);

const Team = () => (
  <Scene bg={LILAC}>
    {[
      [58, CORAL],
      [142, GOLD],
      [100, PLUM],
    ].map(([x, c]) => (
      <g key={x} transform={`translate(${x} ${x === 100 ? 100 : 86})`}>
        <circle r="19" fill="#d99e73" {...outline} />
        <path d="M-30 66c2-30 14-42 30-42s28 12 30 42z" fill={String(c)} {...outline} />
      </g>
    ))}
  </Scene>
);

/* ---- assistant ---- */

const Propose = () => (
  <Scene bg={LILAC}>
    <path d="M100 30v18" fill="none" {...outline} strokeWidth={4} />
    <circle cx="100" cy="28" r="7" fill={CORAL} {...outline} />
    <rect x="52" y="48" width="96" height="74" rx="18" fill={PAPER} {...outline} />
    <circle cx="80" cy="80" r="9" fill={PLUM} />
    <circle cx="120" cy="80" r="9" fill={PLUM} />
    <path d="M82 102q18 11 36 0" fill="none" {...outline} />
    <rect x="44" y="130" width="112" height="34" rx="8" fill={LINE} />
    <path d="M58 142l8 6-8 6M76 154h22M108 147h34" fill="none" stroke={SKY} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </Scene>
);

const Verify = () => (
  <Scene bg={MINT}>
    <path d="M100 30l58 20v40c0 40-28 60-58 74-30-14-58-34-58-74V50z" fill={PLUM} {...outline} />
    <path d="M74 96l19 19 35-39" fill="none" stroke={PAPER} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
  </Scene>
);

/* ---- metrics ---- */

const Activation = () => (
  <Scene bg={CORAL}>
    <path d="M100 30c26 18 34 50 26 92H74c-8-42 0-74 26-92z" fill={PAPER} {...outline} />
    <circle cx="100" cy="74" r="13" fill={SKY} {...outline} />
    <path d="M74 96l-24 36 26-8zM126 96l24 36-26-8z" fill={PLUM} {...outline} />
    <path d="M84 126q16 40 32 0z" fill={GOLD} {...outline} />
  </Scene>
);

const Accuracy = () => (
  <Scene bg={SKY}>
    <circle cx="96" cy="96" r="60" fill={PAPER} {...outline} />
    <circle cx="96" cy="96" r="39" fill={CORAL} {...outline} />
    <circle cx="96" cy="96" r="19" fill={PAPER} {...outline} />
    <path d="M96 96l56-56M140 36l4 18 18 4 10-12-18-4-4-18z" fill={GOLD} {...outline} />
  </Scene>
);

const Scorecard = () => (
  <Scene bg={MINT}>
    <Sheet x={48} y={34} w={104} h={130} />
    {[92, 116, 140].map((y) => (
      <path key={y} d={`M62 ${y}h44`} fill="none" {...outline} strokeWidth={4} />
    ))}
    <Tick x={132} y={92} />
    <Tick x={132} y={120} />
    <Tick x={132} y={148} fill={GOLD} />
  </Scene>
);

/* ---- content ---- */

export interface Card {
  id: string;
  title: string;
  Art: () => React.JSX.Element;
  alt: string;
  text?: string;
  role?: string;
  headline?: string;
  ordered?: boolean;
  items?: string[];
  facts?: [term: string, detail: string][];
}

const SECTIONS: Partial<Record<CaseSectionKey, Card[]>> = {
  audience: [
    {
      id: "analyst", title: "Business & Operations Analyst", role: "Primary User", Art: Analyst, alt: "Illustration of a woman holding a chart",
      text: "Business users who work with spreadsheets and need to answer questions, identify trends and prepare reports.",
      facts: [["Primary goal", "Get reliable business insights without depending on SQL for every question."], ["Key pain point", "Manual analysis takes time, while generic AI tools can produce numbers that are difficult to verify."]],
    },
    {
      id: "owner", title: "Team Lead & Report Owner", role: "Secondary User", Art: Owner, alt: "Illustration of a man holding a finished report",
      text: "Professionals responsible for recurring business reviews, performance reporting and stakeholder presentations.",
      facts: [["Primary goal", "Turn verified analysis into reusable reports and dashboards."], ["Key pain point", "Repeated reporting work and inconsistent numbers across documents."]],
    },
    {
      id: "reviewer", title: "Data Reviewer", role: "Reviewer", Art: Reviewer, alt: "Illustration of a woman with glasses and a magnifying glass",
      text: "Data-literate users who review AI-generated analysis before it is used for business decisions.",
      facts: [["Primary goal", "Check the correctness and reliability of AI-generated answers."], ["Key pain point", "Difficulty identifying unsupported claims or understanding how an AI reached its conclusion."]],
    },
  ],
  flow: [
    { id: "analyst", title: "Analyst Experience", Art: Upload, alt: "Illustration of a file being uploaded into a folder", ordered: true, items: ["Upload a dataset", "Review the detected schema", "Explore data quality", "Ask a business question", "Inspect the generated SQL and results", "Save the analysis", "Add findings to dashboards or reports"] },
    { id: "owner", title: "Report Owner Experience", Art: Deliver, alt: "Illustration of a report ready to download", ordered: true, items: ["Open saved analyses", "Create a report", "Add charts, tables and KPIs", "Generate an AI-assisted summary", "Review and edit report content", "Export as PDF or PowerPoint"] },
    { id: "reviewer", title: "Reviewer Experience", Art: Ask, alt: "Illustration of a question and its answer", ordered: true, items: ["Open a completed analysis", "Inspect the answer and supporting evidence", "Review correctness", "Submit a quality rating and feedback", "Track evaluation results"] },
  ],
  features: [
    { id: "data", title: "Data Management", Art: Table, alt: "Illustration of a checked data table", items: ["CSV, Excel and JSON uploads", "Multiple-sheet Excel import", "Automatic column-type detection", "Schema review and configuration", "Dataset profiling and quality scoring", "Data preview and anomaly detection"] },
    { id: "analysis", title: "AI-Powered Analysis", Art: Insight, alt: "Illustration of a chart under a magnifying glass", items: ["Natural-language business queries", "AI-generated SQL", "Follow-up conversations with context", "Multi-table analysis through defined data models", "Evidence-backed insights", "Suggested charts and follow-up questions", "Multi-step AI Analyst investigations"] },
    { id: "reports", title: "Reporting & Visualisation", Art: Boards, alt: "Illustration of a dashboard of charts", items: ["Interactive charts and tables", "Saved analyses", "Dashboard creation", "KPI and report components", "AI-assisted report summaries", "PDF and PowerPoint exports", "Report sharing and scheduled delivery"] },
    { id: "team", title: "Workspace & Security", Art: Team, alt: "Illustration of a small team", items: ["User authentication", "Workspace-level data isolation", "Role-based access control", "Private reports", "Secure session management", "Read-only AI query execution"] },
  ],
  assistant: [
    {
      id: "analysis", title: "Natural-Language Analysis", Art: Propose, alt: "Illustration of a friendly robot writing a query", ordered: true,
      text: "Example: “Which product category generated the highest revenue last month?” The database supplies the numbers, not the language model.",
      items: ["The user submits a business question.", "A planner identifies the analysis type, metrics, dimensions and time requirements.", "The language model proposes a SQL query.", "The backend validates the SQL using an Abstract Syntax Tree (AST).", "The query executes against the selected dataset in a read-only environment.", "Results are processed into summaries, charts and evidence-backed insights."],
    },
    {
      id: "trust", title: "Trust & Reliability", Art: Verify, alt: "Illustration of a shield with a tick",
      text: "AI proposes. The backend verifies. The user decides.",
      items: ["Only approved read-only SQL queries can execute.", "SQL is validated before execution.", "Queries are restricted to the selected dataset or approved data model.", "Execution has time, row and result-size limits.", "Numerical claims are checked against executed results.", "Ambiguous or unsupported questions can return clarification instead of guessed answers.", "Workspace permissions are enforced outside the language model.", "Sensitive-looking sample values are redacted before being sent to the AI provider."],
    },
  ],
  metrics: [
    { id: "north-star", title: "North Star Metric", Art: Accuracy, alt: "Illustration of an arrow in a target", headline: "Weekly Successful Analyses", text: "A successful analysis is one where a user receives a completed, relevant answer backed by validated query results." },
    { id: "supporting", title: "Supporting Metrics", Art: Activation, alt: "Illustration of a rocket taking off", items: ["Dataset upload-to-first-analysis conversion", "Analysis completion rate", "Time to first successful analysis", "Repeat analysis rate", "Dashboard and report creation rate", "Report export rate"] },
    { id: "quality", title: "AI Quality Evaluation", Art: Scorecard, alt: "Illustration of a scorecard with ticks", items: ["SQL validation and execution success", "Factual correctness", "Evidence groundedness", "Question relevance", "Answer completeness", "Human reviewer agreement"] },
  ],
};

const TINTS = ["#efecf8", "#faf0d8", "#e6f2ea", "#e7f1f7"];
const COLUMNS: Record<number, string> = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "sm:grid-cols-2" };

export function SoulyCards({ section }: { section: CaseSectionKey }) {
  const cards = SECTIONS[section];
  if (!cards) return null;
  return <CardGrid cards={cards} prefix={`souly-${section}`} accent={PLUM} tints={TINTS} />;
}

export function CardGrid({ cards, prefix, accent, tints }: { cards: Card[]; prefix: string; accent: string; tints: string[] }) {
  return (
    <ul className={`mt-3 grid gap-3 ${COLUMNS[cards.length]}`}>
      {cards.map(({ id, title, Art, alt, text, items, facts, role, headline, ordered }, i) => (
        <li key={id} className="flex flex-col items-center rounded-2xl border border-black/10 p-3 text-[#2b2723] shadow-sm" style={{ background: tints[i] }}>
          <Portrait id={`${prefix}-${id}`} alt={alt} Art={Art} className="h-28 w-28" />
          <h3 className="mt-3 text-center font-sans text-sm font-bold leading-tight">{title}</h3>
          {role && <p className="mt-1 rounded-full px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest text-white" style={{ background: accent }}>{role}</p>}
          {headline && <p className="mt-2 text-center font-serif text-xl font-bold leading-tight">{headline}</p>}
          {text && <p className="mt-2 text-center font-serif text-[13px] leading-snug">{text}</p>}
          {facts && (
            <dl className="mt-3 flex w-full flex-col gap-2 border-t border-black/15 pt-2">
              {facts.map(([term, detail]) => (
                <div key={term}>
                  <dt className="font-mono text-[9px] font-bold uppercase tracking-widest" style={{ color: accent }}>{term}</dt>
                  <dd className="mt-0.5 font-serif text-[13px] leading-snug">{detail}</dd>
                </div>
              ))}
            </dl>
          )}
          {items && (
            <ul className="mt-2 flex w-full flex-col gap-1.5 border-t border-black/15 pt-2">
              {items.map((item, n) => (
                <li key={item} className="flex gap-2 font-serif text-[13px] leading-snug">
                  {ordered ? (
                    <span aria-hidden className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full font-mono text-[9px] font-bold text-white" style={{ background: accent }}>{n + 1}</span>
                  ) : (
                    <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: accent }} />
                  )}
                  {item}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}
