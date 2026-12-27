import Link from "next/link";
import { AppIcon, Illustration } from "@/components/os/illustrations";
import { CASE_STUDIES } from "@/lib/case-studies";
import { getSections, PROJECT_CASE_CONTENT } from "@/lib/case-study-sections";
import type { ProjectThemeId } from "@/lib/project-themes";

const BUTTON =
  "bevel-raised active:bevel-pressed bg-background-secondary px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wide text-foreground hover:bg-elevated";

/** A taped-on sticker: slightly tilted, straightens on hover. */
function Sticker({ tilt = 0, bg = "#fff6e6", color = "#2b1d18", className = "", children }: {
  tilt?: number;
  bg?: string;
  color?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      data-cs-reveal
      className={`relative border-2 border-[#2b1d18] p-3 shadow-[4px_4px_0_rgba(0,0,0,0.35)] transition-transform hover:!rotate-0 motion-reduce:transform-none ${className}`}
      style={{ background: bg, color, rotate: `${tilt}deg` }}
    >
      <span aria-hidden className="absolute -top-2.5 left-1/2 h-4 w-14 -translate-x-1/2 -rotate-3 border border-black/10 bg-[#f5e7b2]/80" />
      {children}
    </div>
  );
}

const INK = "#2b1d18";
const HAND = { fontFamily: "var(--font-hand)" };

/** Small die-cut decorations. Purely ornamental. */
function Doodle({ shape, color, className }: { shape: "star" | "heart" | "bolt" | "flower" | "smile"; color: string; className: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={`drop-shadow-[2px_3px_0_rgba(0,0,0,0.3)] ${className}`} fill={color} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      {shape === "star" && <path d="M24 4l6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2z" />}
      {shape === "heart" && <path d="M24 42C10 32 5 24 5 16c0-10 14-13 19-3 5-10 19-7 19 3 0 8-5 16-19 26z" />}
      {shape === "bolt" && <path d="M27 3L8 27h13l-3 18 22-27H26z" />}
      {shape === "flower" && (
        <>
          <path d="M24 4c8 0 8 11 4 13 4-4 16-3 16 7s-12 9-16 6c5 3 6 14-4 14s-9-11-4-14c-4 3-16 4-16-6s12-11 16-7c-4-2-4-13 4-13z" />
          <circle cx="24" cy="24" r="6" fill="#fff6e6" />
        </>
      )}
      {shape === "smile" && (
        <>
          <circle cx="24" cy="24" r="20" />
          <path d="M17 19h.1M31 19h.1" strokeWidth="5" />
          <path d="M15 29q9 9 18 0" fill="none" />
        </>
      )}
    </svg>
  );
}

function Panel({ id, title, themeId, color, children }: {
  id?: string;
  title: string;
  themeId: ProjectThemeId;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} data-cs-reveal className="bevel-raised scroll-mt-3 bg-background-secondary p-[3px] shadow-[4px_4px_0_rgba(0,0,0,0.35)]">
      <div className="flex items-center gap-1.5 px-1.5 py-[3px] text-white" style={{ background: color }}>
        <AppIcon id={`project-${themeId}`} className="h-4 w-4 shrink-0" />
        <h2 className="truncate font-sans text-[12px] font-bold">{title}</h2>
      </div>
      <div className="bg-surface p-4 sm:p-5">{children}</div>
    </section>
  );
}

/** Blank lines split paragraphs; a block of "- " lines becomes a list. */
function Body({ text, color }: { text: string; color: string }) {
  return (
    <div className="flex flex-col gap-3 font-serif text-[16px] leading-relaxed text-foreground/90">
      {text.split(/\n\s*\n/).map((block, i) =>
        block.trim().startsWith("- ") ? (
          <ul key={i} className="flex flex-col gap-2">
            {block.trim().split("\n").map((line) => (
              <li key={line} className="border-l-[6px] bg-well px-3 py-2" style={{ borderColor: color }}>
                {line.replace(/^- /, "")}
              </li>
            ))}
          </ul>
        ) : (
          <p key={i}>{block.trim()}</p>
        ),
      )}
    </div>
  );
}

/**
 * A project page in the project's own colour: sticker sidebars either side of
 * a column of desktop windows.
 */
export function ProjectEnvironment({ themeId }: { themeId: ProjectThemeId }) {
  const study = CASE_STUDIES.find((c) => c.id === themeId)!;
  const sections = getSections(themeId);
  const copy = PROJECT_CASE_CONTENT[themeId].copy;
  const others = CASE_STUDIES.filter((c) => c.id !== themeId && c.page);
  const { bg, ink, accent } = study.cover;

  return (
    <div
      className="min-h-full w-full"
      style={{
        backgroundColor: bg,
        backgroundImage: "radial-gradient(rgba(255,255,255,0.18) 1.5px, transparent 1.5px)",
        backgroundSize: "18px 18px",
      }}
    >
      <article className="mx-auto grid w-full max-w-6xl items-start gap-6 px-4 py-6 lg:grid-cols-[11rem_minmax(0,1fr)_12rem]">
        {/* Left stickers: contents and tools */}
        <aside className="flex flex-col gap-6">
          <Sticker tilt={-2} bg={accent} color="#1d1410">
            <p className="text-2xl font-bold leading-none" style={{ fontFamily: "var(--font-hand)" }}>
              Inside
            </p>
            <nav aria-label="Page sections" className="mt-2 flex flex-col gap-1.5">
              {sections.map((s) => (
                <a key={s.key} href={`#cs-${s.key}`} className={BUTTON}>
                  {s.label}
                </a>
              ))}
            </nav>
          </Sticker>
          <Sticker tilt={2}>
            <p className="text-2xl font-bold leading-none" style={{ fontFamily: "var(--font-hand)" }}>
              Built with
            </p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {study.tags.map((t, i) => (
                <li
                  key={t}
                  className="rounded-full border-2 border-[#2b1d18] px-2 py-0.5 font-mono text-[10px] font-bold uppercase"
                  style={{ background: i % 2 ? accent : bg, color: i % 2 ? "#1d1410" : ink, rotate: `${i % 2 ? 3 : -3}deg` }}
                >
                  {t}
                </li>
              ))}
            </ul>
          </Sticker>
          {study.prd && (
            <Link href={`/prd/${study.id}`} className="block">
              <Sticker tilt={-4} bg="#fbf5e6" className="text-center">
                <svg viewBox="0 0 64 44" aria-hidden className="mx-auto h-14 w-20" stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
                  <path d="M3 7c11-5 21-4 29 3 8-7 18-8 29-3v32c-11-4-21-3-29 3-8-6-18-7-29-3z" fill="#fff6e6" />
                  <path d="M32 10v32M9 15h16M9 22h16M9 29h12M39 15h16M39 22h16M39 29h12" fill="none" />
                </svg>
                <p className="mt-1 text-2xl font-bold leading-none" style={HAND}>Read the PRD</p>
              </Sticker>
            </Link>
          )}
          <Sticker tilt={3} bg={bg} color={ink} className="mx-auto flex h-28 w-28 flex-col items-center justify-center !rounded-full text-center">
            <span className="font-mono text-[9px] uppercase tracking-widest">Case file</span>
            <span className="font-display text-base font-black uppercase">{study.kind}</span>
          </Sticker>
          <div aria-hidden className="flex items-center justify-around">
            <Doodle shape="star" color="#ffd23f" className="h-12 w-12 -rotate-12" />
            <Doodle shape="smile" color={accent} className="h-14 w-14 rotate-6" />
          </div>
        </aside>

        {/* Centre: the windows */}
        <div className="flex min-w-0 flex-col gap-5">
          <Panel title={`${study.title} — Description`} themeId={themeId} color={bg}>
            <h1 className="font-display text-5xl font-black uppercase leading-none tracking-tight" style={{ color: bg }}>
              {study.title}
            </h1>
            <p className="mt-1 font-serif text-xl italic text-foreground/85">{study.kicker}</p>
            <p className="mt-4 font-serif text-[17px] leading-relaxed text-foreground">{study.summary}</p>
            {study.prd && (
              <Link href={`/prd/${study.id}`} className={`${BUTTON} mt-4 inline-block`}>
                Open the PRD book
              </Link>
            )}
          </Panel>

          {sections.map((s) => (
            <Panel key={s.key} id={`cs-${s.key}`} title={s.label} themeId={themeId} color={bg}>
              {copy?.[s.key] ? (
                <Body text={copy[s.key] ?? ""} color={bg} />
              ) : (
                <p className="font-serif italic text-muted">Not written yet.</p>
              )}
            </Panel>
          ))}
        </div>

        {/* Right stickers: picture, status, demo, other projects */}
        <aside className="flex flex-col gap-6">
          <div aria-hidden className="-mb-3 flex items-center justify-between">
            <Doodle shape="flower" color="#ff8fb8" className="h-12 w-12 rotate-12" />
            <Doodle shape="bolt" color="#ffd23f" className="h-12 w-12 -rotate-6" />
          </div>
          <Sticker tilt={3}>
            <Illustration name={study.id} className="mx-auto h-28 w-28" />
            <p className="mt-1 text-center text-2xl font-bold leading-none" style={{ fontFamily: "var(--font-hand)" }}>
              {study.title}
            </p>
          </Sticker>
          <Sticker tilt={-3} bg="#fff0a8">
            <p className="font-mono text-[10px] uppercase tracking-widest">Status</p>
            <p className="mt-1 text-xl font-bold leading-tight" style={{ fontFamily: "var(--font-hand)" }}>
              {study.evidence}
            </p>
          </Sticker>
          {study.deck && (
            <a href={study.deck} target="_blank" rel="noreferrer" className={`${BUTTON} text-center`}>
              {study.deck.endsWith(".pptx") ? "Slide deck (PPT)" : "Slide deck (PDF)"} ↗
            </a>
          )}
          {study.live && (
            <a href={study.live} target="_blank" rel="noreferrer" className={`${BUTTON} text-center`}>
              Live demo ↗
            </a>
          )}
          {others.map((o, i) => (
            <Link key={o.id} href={o.page ?? "/work"} className="block">
              <Sticker tilt={i % 2 ? 2 : -2} bg={o.cover.bg} color={o.cover.ink} className="flex items-center gap-2">
                <Illustration name={o.id} className="h-10 w-10 shrink-0" />
                <span className="font-display text-sm font-black uppercase">{o.title}</span>
              </Sticker>
            </Link>
          ))}
          <Link href="/work" className={`${BUTTON} text-center`}>
            All case studies
          </Link>
          <Sticker tilt={-3} bg={accent} color="#1d1410" className="text-center">
            <p className="text-2xl font-bold leading-none" style={HAND}>Made by Shally</p>
          </Sticker>
          <div aria-hidden className="flex items-center justify-around">
            <Doodle shape="heart" color="#ef6f5e" className="h-12 w-12 -rotate-12" />
            <Doodle shape="star" color="#fff6e6" className="h-9 w-9 rotate-12" />
          </div>
        </aside>
      </article>
    </div>
  );
}
