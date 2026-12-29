"use client";

import Link from "next/link";
import { useState } from "react";
import { Illustration } from "@/components/os/illustrations";
import { CASE_STUDIES, type CaseKind, type CaseStudyCard } from "@/lib/case-studies";
import { cn } from "@/lib/utils/cn";

const FILTERS: ("All" | CaseKind)[] = ["All", "Build", "Analysis", "Strategy"];

const BUTTON =
  "tap bevel-raised active:bevel-pressed bg-background-secondary px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wide text-foreground hover:bg-elevated";

/** The CASE STUDIES folder: a filterable shelf of covers. */
export function WorkContent() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const cards = CASE_STUDIES.filter((c) => filter === "All" || c.kind === filter);

  return (
    <div className="flex h-full min-h-0 flex-col gap-3 p-2">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h2 className="font-display text-2xl font-black uppercase leading-none tracking-tight text-foreground">
          Case Studies
        </h2>
        <div role="group" aria-label="Filter case studies" className="flex gap-1">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={cn(BUTTON, filter === f && "bevel-pressed bg-well")}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <ul className="grid min-h-0 flex-1 auto-rows-min grid-cols-[repeat(auto-fill,minmax(14rem,1fr))] gap-3 overflow-y-auto overflow-x-hidden pb-1">
        {cards.map((c) => (
          <Card key={c.id} study={c} />
        ))}
      </ul>
    </div>
  );
}

function Card({ study: c }: { study: CaseStudyCard }) {
  return (
    // "Open case" stretches over the card; the other buttons sit above it.
    <li className="bevel-raised group relative flex flex-col bg-surface p-1">
      <div
        className="relative h-28 overflow-hidden"
        style={{ background: c.cover.bg, color: c.cover.ink }}
      >
        <span
          aria-hidden
          className="absolute -right-6 -top-8 h-32 w-32 rounded-full opacity-35"
          style={{ background: c.cover.accent }}
        />
        <Illustration
          name={c.id}
          className="absolute right-2 top-2 h-20 w-20 drop-shadow-[2px_3px_0_rgba(0,0,0,0.3)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transform-none"
        />
        <div className="absolute inset-x-2 bottom-2">
          <p className="font-mono text-[9px] uppercase tracking-widest opacity-90">{c.kind}</p>
          <h3 className="font-display text-xl font-black uppercase leading-tight tracking-tight drop-shadow-[1px_1px_0_rgba(0,0,0,0.45)]">
            {c.title}
          </h3>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-2">
        <p className="font-serif text-[14px] font-semibold leading-snug text-foreground">{c.kicker}</p>
        <p className="font-serif text-[13px] leading-snug text-foreground/80">{c.summary}</p>
        <p className="font-mono text-[9px] uppercase tracking-wide text-muted">{c.evidence}</p>
        <ul className="flex flex-wrap gap-1">
          {c.tags.map((t) => (
            <li key={t} className="border border-border bg-well px-1.5 py-0.5 font-mono text-[9px] uppercase text-foreground">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
          {c.page && (
            <Link href={c.page} className={cn(BUTTON, "after:absolute after:inset-0")}>
              Open case
            </Link>
          )}
          {c.prd && (
            <Link href={`/prd/${c.id}`} className={cn(BUTTON, "relative z-10")}>
              Read PRD
            </Link>
          )}
          {c.deck && (
            <a href={c.deck} target="_blank" rel="noreferrer" className={cn(BUTTON, "relative z-10")}>
              {"Read deck (PDF)"}
            </a>
          )}
          {c.live && (
            <a href={c.live} target="_blank" rel="noreferrer" className={cn(BUTTON, "relative z-10")}>
              Live demo ↗
            </a>
          )}
        </div>
      </div>
    </li>
  );
}
