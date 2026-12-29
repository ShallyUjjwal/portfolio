import Link from "next/link";
import { AssistantCards, FeatureCards, JourneyCards, MetricCards, Personas } from "@/components/apps/personas";
import { AnalysisCards } from "@/components/apps/analysis-cards";
import { EldercareCards } from "@/components/apps/eldercare-cards";
import { FreebuffCards } from "@/components/apps/freebuff-cards";
import { SoulyCards } from "@/components/apps/souly-cards";
import { Sticker } from "@/components/apps/sticker";
import { Illustration } from "@/components/os/illustrations";
import { CASE_STUDIES } from "@/lib/case-studies";
import { ANALYSIS_COPY, ANALYSIS_HEADINGS, type AnalysisId } from "@/lib/case-content/analysis";
import { ALL_SECTIONS, getSections, PROJECT_CASE_CONTENT } from "@/lib/case-study-sections";
import { isProjectThemeId, type ProjectThemeId } from "@/lib/project-themes";

const BUTTON =
  "tap bevel-raised active:bevel-pressed bg-background-secondary px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wide text-foreground hover:bg-elevated";

function Panel({ id, title, themeId, color, children }: {
  id?: string;
  title: string;
  themeId: ProjectThemeId | AnalysisId;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} data-cs-reveal className="bevel-raised scroll-mt-3 bg-background-secondary p-[3px] shadow-[4px_4px_0_rgba(0,0,0,0.35)]">
      <div className="flex items-center gap-1.5 px-1.5 py-[3px] text-white" style={{ background: color }}>
        <Illustration name={themeId} className="h-4 w-4 shrink-0" />
        <h2 className="truncate font-sans text-[12px] font-bold">{title}</h2>
      </div>
      <div className="bg-surface p-3 sm:p-4">{children}</div>
    </section>
  );
}

/** Blank lines split paragraphs; a block of "- " lines becomes a list. */
function Body({ text, color }: { text: string; color: string }) {
  return (
    <div className="flex flex-col gap-2.5 font-serif text-[13px] leading-relaxed text-foreground/90 sm:text-[14px]">
      {text.split(/\n\s*\n/).map((block, i) => {
        const lines = block.trim().split("\n");
        if (lines[0].startsWith("### ")) {
          return (
            <h3 key={i} className="mt-1 font-sans text-[13px] font-bold sm:text-sm" style={{ color }}>
              {lines[0].slice(4)}
            </h3>
          );
        }
        const numbered = /^\d+\. /.test(lines[0]);
        if (!numbered && !lines[0].startsWith("- ")) return <p key={i}>{lines.join(" ")}</p>;
        const List = numbered ? "ol" : "ul";
        return (
          <List key={i} className={numbered ? "flex list-decimal flex-col gap-1.5 pl-5" : "flex flex-col gap-2"}>
            {lines.map((line) => {
              const item = line.replace(/^(- |\d+\. )/, "");
              // "Label: detail" reads faster with the label set in bold.
              const [, label, rest] = /^([^:.?"]{3,60}:)( .+)$/.exec(item) ?? [];
              return (
                <li key={line} className={numbered ? undefined : "border-l-[6px] bg-well px-3 py-2"} style={{ borderColor: color }}>
                  {label ? <><strong>{label}</strong>{rest}</> : item}
                </li>
              );
            })}
          </List>
        );
      })}
    </div>
  );
}

/**
 * A project page in the project's own colour: sticker sidebars either side of
 * a column of desktop windows.
 */
export function ProjectEnvironment({ themeId }: { themeId: ProjectThemeId | AnalysisId }) {
  const study = CASE_STUDIES.find((c) => c.id === themeId)!;
  const built = isProjectThemeId(themeId);
  const copy = built ? PROJECT_CASE_CONTENT[themeId].copy : ANALYSIS_COPY[themeId];
  const headings = built ? undefined : ANALYSIS_HEADINGS[themeId];
  const sections = built
    ? getSections(themeId)
    : ALL_SECTIONS.filter((s) => ANALYSIS_COPY[themeId][s.key]).map((s) => {
        const own = headings?.[s.key];
        return own ? { ...s, label: own[0], navLabel: own[1] } : s;
      });
  const others = CASE_STUDIES.filter((c) => c.id !== themeId && c.page);
  const { bg, ink, accent } = study.cover;

  const toolsSticker = (
    <Sticker tilt={2}>
      <p className="text-base font-bold leading-none" style={{ fontFamily: "var(--font-hand)" }}>
        {built ? "Built with" : "Methods"}
      </p>
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {study.tags.map((t, i) => (
          <li
            key={t}
            className="rounded-full border-2 border-[#2b1d18] px-2 py-0.5 font-mono text-[9px] font-bold uppercase"
            style={{ background: i % 2 ? accent : bg, color: i % 2 ? "#1d1410" : ink, rotate: `${i % 2 ? 3 : -3}deg` }}
          >
            {t}
          </li>
        ))}
      </ul>
    </Sticker>
  );
  const statusSticker = (
    <Sticker tilt={-3} bg="#fff0a8">
      <p className="font-mono text-[9px] uppercase tracking-widest">Status</p>
      <p className="mt-1 text-sm font-bold leading-tight" style={{ fontFamily: "var(--font-hand)" }}>
        {study.evidence}
      </p>
    </Sticker>
  );

  return (
    <div
      className="min-h-full w-full"
      style={{
        // What shows underneath when a sticker corner lifts.
        ["--page" as string]: bg,
      }}
    >
      <article className="mx-auto grid w-full max-w-[90rem] items-start gap-6 px-4 py-6 lg:grid-cols-[11rem_minmax(0,1fr)_12rem]">
        {/* Left stickers: contents and tools */}
        <aside className="flex flex-col gap-6 lg:sticky lg:top-0 lg:-m-3 lg:max-h-[100cqh] lg:overflow-y-auto lg:p-3 lg:[scrollbar-width:none]!">
          <div className="hidden flex-col gap-6 lg:flex">
          <Sticker tilt={-2} bg={accent} color="#1d1410">
            <p className="text-base font-bold leading-none" style={{ fontFamily: "var(--font-hand)" }}>
              Inside
            </p>
            <nav aria-label="Page sections" className="mt-2 flex flex-col gap-1.5">
              {sections.map((s) => (
                <a key={s.key} href={`#cs-${s.key}`} className={BUTTON}>
                  {s.navLabel && (built || headings?.[s.key]) ? s.navLabel : s.label}
                </a>
              ))}
            </nav>
          </Sticker>
          </div>
          <div className="hidden lg:block">{toolsSticker}</div>
          <div className="hidden flex-col gap-6 lg:flex">
          <Sticker tilt={3} bg={bg} color={ink} className="mx-auto flex h-28 w-28 flex-col items-center justify-center sticker-round text-center">
            <span className="font-mono text-[9px] uppercase tracking-widest">Case file</span>
            <span className="font-display text-xs font-black uppercase">{study.kind}</span>
          </Sticker>
          </div>
        </aside>

        {/* Centre: the windows. First on phones, so the title leads. */}
        <div className="order-first flex min-w-0 flex-col gap-5 lg:order-none">
          <Panel title={`${study.title} — Description`} themeId={themeId} color={bg}>
            <h1 className="font-display text-2xl font-black uppercase leading-none tracking-tight [overflow-wrap:anywhere] sm:text-4xl" style={{ color: bg }}>
              {study.title}
            </h1>
            <p className="mt-1 font-serif text-[15px] italic text-foreground/85 sm:text-lg">{study.kicker}</p>
            <p className="mt-3 font-serif text-[13.5px] leading-relaxed text-foreground sm:text-[15px]">{study.summary}</p>
            {(study.prd || study.deck || study.walkthrough || study.live || study.links) && (
              <div className="mt-4 flex flex-wrap gap-2">
                {study.prd && (
                  <Link href={`/prd/${study.id}`} className={BUTTON}>
                    {built ? "Product Requirements Document" : "Open the PRD book"}
                  </Link>
                )}
                {study.deck && (
                  <a href={study.deck} target="_blank" rel="noreferrer" className={BUTTON}>
                    {themeId === "niva" ? "Product Strategy & PRD Deck" : "Slide deck (PDF)"} ↗
                  </a>
                )}
                {study.walkthrough && (
                  <a href={study.walkthrough} target="_blank" rel="noreferrer" className={BUTTON}>
                    AI Assistant Walkthrough (PDF) ↗
                  </a>
                )}
                {study.links?.map(([label, href]) => (
                  <a key={href} href={href} target="_blank" rel="noreferrer" className={BUTTON}>
                    {label} ↗
                  </a>
                ))}
                {study.live && (
                  <a href={study.live} target="_blank" rel="noreferrer" className={BUTTON}>
                    Live demo ↗
                  </a>
                )}
              </div>
            )}
          </Panel>

          <div className="flex flex-col gap-5 lg:hidden">
            {toolsSticker}
            {statusSticker}
          </div>

          {sections.map((s) => (
            <Panel key={s.key} id={`cs-${s.key}`} title={s.label} themeId={themeId} color={bg}>
              {themeId === "souly" && (s.key === "audience" || s.key === "flow" || s.key === "features") && <SoulyCards section={s.key} />}
              {themeId === "eldercare" && (s.key === "audience" || s.key === "flow" || s.key === "features") && <EldercareCards section={s.key} />}
              {themeId === "niva" && s.key === "audience" && <Personas />}
              {themeId === "niva" && s.key === "flow" && <JourneyCards />}
              {themeId === "niva" && s.key === "features" && <FeatureCards />}
              {copy?.[s.key] ? (
                <Body text={copy[s.key] ?? ""} color={bg} />
              ) : (
                <p className="font-serif italic text-muted">Not written yet.</p>
              )}
              {themeId === "freebuff" && <FreebuffCards section={s.key} />}
              {(themeId === "swiggy" || themeId === "duolingo" || themeId === "ugly" || themeId === "languagetest") && <AnalysisCards id={themeId} section={s.key} />}
              {themeId === "niva" && s.key === "assistant" && <AssistantCards />}
              {themeId === "niva" && s.key === "metrics" && <MetricCards />}
              {themeId === "souly" && (s.key === "assistant" || s.key === "metrics") && <SoulyCards section={s.key} />}
              {themeId === "eldercare" && (s.key === "assistant" || s.key === "metrics") && <EldercareCards section={s.key} />}
            </Panel>
          ))}
        </div>

        {/* Right stickers: picture, status, demo, other projects */}
        <aside className="flex flex-col gap-6 lg:sticky lg:top-0 lg:-m-3 lg:max-h-[100cqh] lg:overflow-y-auto lg:p-3 lg:[scrollbar-width:none]!">
          <div className="hidden flex-col gap-6 lg:flex">
          <Sticker tilt={3}>
            <Illustration name={study.id} className="mx-auto h-28 w-28" />
            <p className="mt-1 text-center text-base font-bold leading-none" style={{ fontFamily: "var(--font-hand)" }}>
              {study.title}
            </p>
          </Sticker>
          </div>
          <div className="hidden lg:block">{statusSticker}</div>
          <div className="grid grid-cols-2 gap-3 lg:flex lg:flex-col lg:gap-6">
          {others.map((o, i) => (
            <Link key={o.id} href={o.page ?? "/work"} className="block">
              <Sticker tilt={i % 2 ? 2 : -2} bg={o.cover.bg} color={o.cover.ink} className="flex h-full items-center gap-1.5 !p-2 lg:gap-2 lg:!p-3">
                <Illustration name={o.id} className="h-7 w-7 shrink-0 lg:h-10 lg:w-10" />
                <span className="min-w-0 font-display text-[10px] font-black uppercase [overflow-wrap:anywhere] lg:text-[11px]">{o.title}</span>
              </Sticker>
            </Link>
          ))}
          </div>
          <Link href="/work" className={`${BUTTON} text-center`}>
            All case studies
          </Link>
        </aside>
      </article>
    </div>
  );
}
