import Link from "next/link";
import type { ReactNode } from "react";
import { CASE_STUDIES } from "@/lib/case-studies";
import { CERTIFICATES, EDUCATION, EXPERIENCE, PROFILE, SKILLS } from "@/lib/profile";

/**
 * The book's pages. Every fact here comes from Shally's resume and project
 * documents; anything not written down yet is left out rather than invented.
 */
export interface BookFace {
  id: string;
  /** Contents entry, set on the first page of a section. */
  section?: string;
  kind: "cover" | "page" | "back";
  node: ReactNode;
}

const A = "font-medium text-[#8a4b2a] underline decoration-[#c9a26b] underline-offset-2 hover:text-[#2b2723]";

/** Live demo, PRD, deck and project page, from the same data as the case folder. */
function Links({ id }: { id: string }) {
  const c = CASE_STUDIES.find((x) => x.id === id);
  if (!c) return null;
  const links = [
    c.live && { label: "Live demo", href: c.live },
    c.prd && { label: "Read the PRD", href: `/prd/${c.id}`, internal: true },
    c.deck && { label: c.deck.endsWith(".pptx") ? "Slide deck (PPT)" : "Slide deck (PDF)", href: c.deck },
    c.page && { label: "Project page", href: c.page, internal: true },
  ].filter((l) => !!l);
  return (
    <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 border-t border-[#cdbb9e] pt-3">
      {links.map((l) =>
        "internal" in l ? (
          <Link key={l.label} className={A} href={l.href}>{l.label}</Link>
        ) : (
          <a key={l.label} className={A} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
        ),
      )}
    </p>
  );
}

function Sheet({ kicker, title, children }: { kicker: string; title: string; children: ReactNode }) {
  return (
    <div className="flex min-h-full flex-col px-8 pb-7 pt-8 min-[761px]:px-10">
      <p className="font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-[#9a6b45]">{kicker}</p>
      <h2 className="mt-3 font-serif text-[31px] font-medium leading-[1.08] text-[#2b2723]">{title}</h2>
      <span aria-hidden className="mt-4 block h-px w-12 bg-[#9a6b45]" />
      <div className="mt-4 flex flex-col gap-3 font-sans text-[13px] leading-[1.6] text-[#48423b]">{children}</div>
    </div>
  );
}

function Sub({ children }: { children: ReactNode }) {
  return <h3 className="mt-1 font-serif text-[17px] font-semibold italic text-[#2b2723]">{children}</h3>;
}

function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="flex flex-col gap-1.5">
      {items.map((item, i) => (
        <li key={i} className="flex gap-2.5">
          <span aria-hidden className="mt-[9px] h-[3px] w-2.5 shrink-0 bg-[#b88a5a]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Quote({ children }: { children: ReactNode }) {
  return <p className="border-y border-[#cdbb9e] py-3 text-center font-serif text-[17px] italic leading-snug text-[#2b2723]">{children}</p>;
}

/** Three overlapping circles: people, technology, AI. */
function CoverArt() {
  return (
    <svg viewBox="0 0 200 170" className="w-52" fill="none" stroke="#d8b77a" aria-hidden>
      <circle cx="100" cy="62" r="48" strokeWidth="1.4" />
      <circle cx="70" cy="108" r="48" strokeWidth="1.4" />
      <circle cx="130" cy="108" r="48" strokeWidth="1.4" />
      <circle cx="100" cy="62" r="42" strokeWidth="0.5" />
      <circle cx="70" cy="108" r="42" strokeWidth="0.5" />
      <circle cx="130" cy="108" r="42" strokeWidth="0.5" />
      <path d="M100 82l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#d8b77a" stroke="none" />
      <g fill="#d8b77a" stroke="none" fontSize="8" letterSpacing="2.5" textAnchor="middle" fontFamily="var(--font-geist-sans)">
        <text x="100" y="42">PEOPLE</text>
        <text x="55" y="132">TECH</text>
        <text x="145" y="132">AI</text>
      </g>
    </svg>
  );
}

function Cover() {
  return (
    <div className="flex h-full flex-col items-center justify-between px-8 py-12 text-center text-[#e9d5ab]">
      <p className="font-sans text-[10px] uppercase tracking-[0.42em]">A portfolio</p>
      <CoverArt />
      <div>
        <h1 className="font-serif text-[44px] font-medium leading-none">{PROFILE.name}</h1>
        <p className="mt-4 font-sans text-[11px] uppercase tracking-[0.26em]">Aspiring Product Manager · AI Products</p>
        <span aria-hidden className="mx-auto mt-5 block h-px w-14 bg-[#d8b77a]" />
        <p className="mx-auto mt-5 max-w-[17rem] font-serif text-[15px] italic leading-snug">
          Building useful products at the intersection of people, technology and AI.
        </p>
      </div>
      <p className="font-sans text-[9px] uppercase tracking-[0.3em] opacity-80">Click to open</p>
    </div>
  );
}

function Back() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-10 text-center text-[#e9d5ab]">
      <span aria-hidden className="block h-px w-14 bg-[#d8b77a]" />
      <p className="font-serif text-[22px] italic">Thank you for reading.</p>
      <p className="font-sans text-[10px] uppercase tracking-[0.3em]">{PROFILE.name}</p>
      <span aria-hidden className="block h-px w-14 bg-[#d8b77a]" />
    </div>
  );
}

const job = EXPERIENCE[0];
const study = EXPERIENCE[1];
const page = (id: string, node: ReactNode, section?: string): BookFace => ({ id, kind: "page", node, section });

export const FACES: BookFace[] = [
  { id: "cover", kind: "cover", section: "Cover", node: <Cover /> },

  page("intro", (
    <Sheet kicker="Introduction" title="Hello, I’m Shally.">
      <p className="first-letter:float-left first-letter:mr-2 first-letter:font-serif first-letter:text-[52px] first-letter:leading-[0.85] first-letter:text-[#8a4b2a]">
        A data-driven technology professional moving into product management, with experience at Accenture in incident and
        performance reporting, an MCA degree and hands-on product development.
      </p>
      <p>I explore problems, build product concepts and experiment with AI-powered solutions.</p>
      <Sub>Where I have been</Sub>
      <List items={["Incident and performance reporting at Accenture", "Independent study in product, data and AI", "Projects built end to end: NIVA, Souly and ElderCare"]} />
    </Sheet>
  ), "Introduction"),

  page("philosophy", (
    <Sheet kicker="How I work" title="Say what is known, and what is assumed.">
      <p>My case studies mark the difference between what was observed, what was inferred and what is still a guess.</p>
      <Quote>“A clear ‘unavailable’ state is better than a fabricated answer.”</Quote>
      <List items={[
        "Start with the problem and the person who has it",
        "Rule out the easy causes before proposing a fix",
        "Change one thing at a time, and decide how to measure it",
      ]} />
    </Sheet>
  )),

  page("experience", (
    <Sheet kicker={`${job.org} · ${job.period}`} title="Incident & performance reporting">
      <Sub>Responsibilities</Sub>
      <List items={job.bullets} />
    </Sheet>
  ), "Experience"),

  page("education", (
    <Sheet kicker="Study" title="Education & practice">
      {EDUCATION.map((e) => (
        <p key={e.degree}>
          <strong className="text-[#2b2723]">{e.degree}</strong>
          <br />
          {e.school} · CGPA {e.cgpa}
        </p>
      ))}
      <Sub>{study.title}</Sub>
      <List items={study.bullets.slice(0, 2)} />
      <p><strong className="text-[#2b2723]">Certificate:</strong> {CERTIFICATES.join(", ")}</p>
    </Sheet>
  )),

  page("niva", (
    <Sheet kicker="Project · Live MVP" title="NIVA, a plant marketplace with an AI assistant">
      <p>A hyperlocal marketplace connecting apartment residents with approved nearby nurseries: browse stock, order and book garden services.</p>
      <Sub>The assistant</Sub>
      <p>It uses retrieval-augmented generation (RAG) to ground answers in retrieved information, and tool calling to act through the product.</p>
      <Sub>Built with</Sub>
      <p>React, Express and PostgreSQL.</p>
      <Links id="niva" />
    </Sheet>
  ), "NIVA"),

  page("niva-decisions", (
    <Sheet kicker="NIVA · Decisions" title="Trust on both sides of the market">
      <List items={[
        "NIVA sits between customers and nurseries as the intermediary",
        "Nurseries are approved by an admin before they sell",
        "Orders are priced on the server and split per vendor",
        "Cash on delivery first; online payment is future scope",
      ]} />
      <Sub>Security requirements in the PRD</Sub>
      <List items={["Hashed passwords and rate-limited login", "Sign-up cannot grant itself an admin role"]} />
      <Sub>Where it stands</Sub>
      <p>An audit of 35 MVP features found 9 working, 9 partial, 2 not working (including AI garden image generation) and 15 not yet verified. There is no usage data yet.</p>
    </Sheet>
  )),

  page("souly", (
    <Sheet kicker="Project · AI data analyst" title="Souly: answers you can check">
      <Sub>The problem</Sub>
      <p>Business users have data but not always the SQL or time to turn it into a defensible answer. Chatbots lower the barrier and add a risk: confident numbers never grounded in the data.</p>
      <Quote>How can an AI analyst be useful without asking the user to trust the model?</Quote>
      <Sub>Vision</Sub>
      <p>Ask, see the verified result, inspect the evidence, and turn it into something durable.</p>
    </Sheet>
  ), "Souly"),

  page("souly-flow", (
    <Sheet kicker="Souly · Workflow and roadmap" title="The AI proposes. It does not decide.">
      <Sub>Core loop</Sub>
      <ol className="flex flex-col gap-1">
        {["Question and plan", "Proposed SQL", "Independent validation", "Read-only execution", "Result, chart and evidence", "Dashboard, report or export"].map((s, i) => (
          <li key={s} className="flex items-baseline gap-3 border-b border-dotted border-[#cdbb9e] pb-1">
            <span className="w-4 font-serif italic text-[#9a6b45]">{i + 1}</span>
            {s}
          </li>
        ))}
      </ol>
      <Sub>Roadmap, next</Sub>
      <p>Close verification and operability gaps before adding features: full test run, deployment checks, health checks and error monitoring.</p>
      <Links id="souly" />
    </Sheet>
  )),

  page("eldercare", (
    <Sheet kicker="Project · Built and tested locally" title="ElderCare: one record of everyday care">
      <Sub>The problem</Sub>
      <p>Care is spread across phone calls, paper notes, chat threads and memory. A missed dose or visit is often discovered late, by accident.</p>
      <Quote>One calm record, three tailored views.</Quote>
      <List items={[
        <><strong>Family</strong> coordinates and verifies the work</>,
        <><strong>Senior</strong> sees today first, in large type</>,
        <><strong>Caregiver</strong> works through the visit</>,
      ]} />
    </Sheet>
  ), "ElderCare"),

  page("eldercare-build", (
    <Sheet kicker="ElderCare · Product decisions" title="Honest about its limits">
      <List items={[
        "SOS stays inside the app, and the screen says no one is called",
        "No clinical advice, diagnosis or payments",
        "The server decides who may see what",
      ]} />
      <Sub>Built with</Sub>
      <p>React, Express, Prisma, PostgreSQL and WebSocket.</p>
      <Sub>Evidence</Sub>
      <p>A local run in December 2026 passed 191 frontend, 112 database and HTTP, and 70 browser checks. It is not deployed, and no user research has been done.</p>
      <Links id="eldercare" />
    </Sheet>
  )),

  page("freebuff", (
    <Sheet kicker="Case study · Product teardown" title="Freebuff: what did the agent just change?">
      <p>An AI workspace I used daily for about three months. This is a one-user evaluation, not validated research.</p>
      <Sub>Observed</Sub>
      <List items={[
        "Agent changes apply with no review step and no undo",
        "Images, PDFs and slide files cannot be opened in the workspace",
        "Missing folder structure (since fixed by an update)",
      ]} />
      <Sub>Inferred cause</Sub>
      <p>The workspace appears built around generating, with review tools coming later.</p>
    </Sheet>
  ), "Freebuff teardown"),

  page("freebuff-priority", (
    <Sheet kicker="Freebuff · Proposals" title="Protect trust first">
      <Sub>1. Review and undo for agent changes</Sub>
      <p>High impact, medium to high effort. A wrong change currently costs trust and free quota.</p>
      <p className="text-[12.5px]"><em>Proposed measure:</em> share of tasks needing a full re-prompt after a wrong change.</p>
      <Sub>2. In-workspace file preview</Sub>
      <p>Medium impact, low to medium effort. The quick win.</p>
      <p className="text-[12.5px]"><em>Proposed measure:</em> share of file opens handled inside the product.</p>
      <p className="text-[12px] italic">Effort is my estimate without engineering input.</p>
      <Links id="freebuff" />
    </Sheet>
  )),

  page("swiggy", (
    <Sheet kicker="Practice case · Illustrative numbers" title="Swiggy: why did repeat orders fall?">
      <p>An 18% drop in repeat orders in Bengaluru over two months.</p>
      <List items={[
        "Regulars fell most (32%); new customers barely moved (5%)",
        "Delivery time rose from 32 to 41 minutes; 8 of those 9 minutes were partner assignment",
        "Active delivery partners fell 20%",
      ]} />
      <Sub>Working theory</Sub>
      <p>Fewer partners and thinner pay mean more rejections and later orders. A hypothesis, not a confirmed cause.</p>
      <Sub>Next step</Sub>
      <p>Pilot nearest-partner matching and distance-based pay against similar zones.</p>
      <Links id="swiggy" />
    </Sheet>
  ), "Swiggy RCA"),

  page("duolingo", (
    <Sheet kicker="Practice case · Illustrative numbers" title="Duolingo: why do new users drop out?">
      <p>Onboarding completion fell from 46% to 33% in four weeks.</p>
      <List items={[
        "No outage or competitor move; similar on iOS and Android",
        "A new first lesson finished at 51%, against 83% for the old one",
        "The biggest single drop was at the microphone request",
      ]} />
      <Sub>What I would do</Sub>
      <p>Make the microphone optional first, then shorten the lesson, testing one change per group.</p>
      <Sub>Watch</Sub>
      <p>First-lesson finish rate, with seven-day retention as a guardrail.</p>
      <Links id="duolingo" />
    </Sheet>
  ), "Duolingo RCA"),

  page("ugly", (
    <Sheet kicker="Conceptual strategy" title="UGLY: beauty, before beauty standards">
      <p>A 0-to-1 beauty brand: a good formula in a refillable metal object. Keep the case, buy only the refill.</p>
      <List items={[
        "First segment to test: women aged 22 to 35 in Indian cities",
        "Launch: a cushion compact and a lipstick, direct to consumer in a small batch",
        "Seven experiments before spending big",
      ]} />
      <Sub>What is still open</Sub>
      <p>No interviews or supplier quotes yet. Case cost could put the compact’s margin anywhere from 59% to 8%.</p>
      <Links id="ugly" />
    </Sheet>
  ), "UGLY"),

  page("thinking", (
    <Sheet kicker="Product thinking" title="Strategy, discovery and measurement">
      <Sub>Strategy</Sub>
      <p>UGLY, a conceptual beauty brand: launch small, test before spending, spread on evidence.</p>
      <Sub>Metrics and experimentation</Sub>
      <p>In a practice Duolingo case with illustrative numbers, I read an A/B test and found the biggest loss at the microphone request: make it optional, then change one thing at a time.</p>
      <Sub>User discovery</Sub>
      <p>Where research has not been run yet, I write it as a hypothesis with a test beside it.</p>
    </Sheet>
  ), "Product thinking"),

  page("technical", (
    <Sheet kicker="Product thinking" title="AI product and technical understanding">
      <Sub>AI product management</Sub>
      <List items={["Keep the model out of the source of truth", "Validate outputs independently of the prompt", "Show evidence, and say when something is unavailable"]} />
      {SKILLS.filter((k) => k.group !== "Professional").map((k) => (
        <p key={k.group} className="text-[12px] leading-[1.55]">
          <strong className="text-[#2b2723]">{k.group}.</strong> {k.items}
        </p>
      ))}
    </Sheet>
  )),

  page("contact", (
    <Sheet kicker="Contact" title="Let’s talk.">
      <p>I am looking to grow in product management and AI products.</p>
      <dl className="flex flex-col">
        {PROFILE.contact.map((c) => (
          <div key={c.href} className="flex justify-between gap-3 border-b border-[#cdbb9e] py-2.5">
            <dt className="font-serif italic">{c.label}</dt>
            <dd><a className={A} href={c.href} target="_blank" rel="noreferrer">{c.href.replace(/^(mailto:|https?:\/\/)/, "")}</a></dd>
          </div>
        ))}
        <div className="flex justify-between gap-3 border-b border-[#cdbb9e] py-2.5">
          <dt className="font-serif italic">Resume</dt>
          <dd>
            {PROFILE.resumeUrl ? (
              <a className={A} href={PROFILE.resumeUrl} download>Download PDF</a>
            ) : (
              <Link className={A} href="/resume">Read online</Link>
            )}
          </dd>
        </div>
      </dl>
    </Sheet>
  ), "Contact"),

  { id: "back", kind: "back", node: <Back /> },
];
