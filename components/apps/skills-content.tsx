"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/gsap/reduced-motion";
import { SKILL_GROUPS } from "@/lib/skills";
import { useOSStore } from "@/lib/store/os-store";

const SKILLS = SKILL_GROUPS.flatMap((group) => group.skills.map((name) => ({ name, group: group.name, color: group.color })));
/** Room a name needs, in character widths. */
const cost = (i: number) => SKILLS[i].name.length + 3;

/** Every skill number, in a new random order. */
function shuffled() {
  const order = SKILLS.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

/** Skill numbers packed into lines that fit the window; each line fills its whole width. */
function wall(width: number, order: number[]) {
  const budget = Math.floor(width / 7.4);
  return order.reduce<number[][]>((lines, i) => {
    const last = lines.at(-1);
    if (last && [...last, i].reduce((n, j) => n + cost(j), 0) <= budget) last.push(i);
    else lines.push([i]);
    return lines;
  }, []);
}

/** Line numbers from the ground up, how many bricks of the top one have fallen, and whether the ground line is going. */
interface Pile {
  lines: number[];
  count: number;
  clearing: boolean;
}

const START: Pile = { lines: [0], count: 1, clearing: false };

/** One beat: the next brick falls, or a full window loses its bottom line. */
function step({ lines, count, clearing }: Pile, layout: number[][]): Pile {
  if (clearing) return { lines: lines.slice(1), count, clearing: false };
  const top = lines.at(-1)!;
  if (count < layout[top].length) return { lines, count: count + 1, clearing };
  if (lines.length === layout.length) return { lines, count, clearing: true };
  // The line that left the ground is the next to fall back in.
  return { lines: [...lines, (top + 1) % layout.length], count: 1, clearing };
}

export function SkillsContent() {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [pile, setPile] = useState(START);
  // Shuffled afresh each time the folder is opened.
  const [order] = useState(shuffled);
  const stageRef = useRef<HTMLDivElement>(null);
  const focused = useOSStore((s) => s.focusedWindowId === "skills");
  const closeWindow = useOSStore((s) => s.closeWindow);

  // The wall is laid out again whenever the window changes size.
  useEffect(() => {
    const stage = stageRef.current!;
    let width = 0;
    const observer = new ResizeObserver(() => {
      if (!stage.clientWidth) return;
      if (stage.clientWidth !== width) setPile(START);
      width = stage.clientWidth;
      setSize({ width, height: stage.clientHeight });
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Without motion, the finished wall stands still.
    if (!size.width || prefersReducedMotion()) return;
    const timer = window.setInterval(() => setPile((p) => step(p, wall(size.width, order))), 180);
    return () => window.clearInterval(timer);
  }, [size.width, order]);

  useEffect(() => {
    if (!focused) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeWindow("skills");
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [focused, closeWindow]);

  const layout = wall(size.width, order);
  const shownPile = prefersReducedMotion() ? { ...pile, lines: layout.map((_, i) => i), count: layout.at(-1)?.length ?? 0 } : pile;
  // One line of headroom for the falling brick.
  const row = size.height / (layout.length + 1);
  const falling = SKILLS[layout[shownPile.lines.at(-1)!]?.[shownPile.count - 1] ?? 0];

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#1d2350] font-mono text-white">
      {/* Which skill is falling */}
      <p className="flex shrink-0 items-center justify-center gap-2 border-b-[3px] border-[#231b2e] px-2 py-1.5 text-center text-[#1d1410]" style={{ background: falling.color }}>
        <span className="text-xs font-black uppercase sm:text-sm">{falling.name}</span>
        <span className="text-[9px] uppercase opacity-75">{falling.group}</span>
      </p>

      <div ref={stageRef} className="relative min-h-0 flex-1 overflow-hidden">
        {size.width > 0 && (
          <ul aria-label="Skills, falling one by one">
            {shownPile.lines.flatMap((line, level) => {
              const total = layout[line].reduce((n, i) => n + cost(i), 0);
              const shown = level === shownPile.lines.length - 1 ? shownPile.count : layout[line].length;
              return layout[line].slice(0, shown).map((i, at) => (
                <li
                  key={i}
                  className="px-brick absolute flex items-center justify-center overflow-hidden border-2 border-[#231b2e] px-1 text-center text-[10px] font-bold uppercase leading-tight text-[#1d1410] shadow-[inset_3px_3px_0_rgba(255,255,255,0.4),inset_-3px_-3px_0_rgba(0,0,0,0.25)]"
                  style={{
                    left: `${(layout[line].slice(0, at).reduce((n, j) => n + cost(j), 0) / total) * 100}%`,
                    width: `${(cost(i) / total) * 100}%`,
                    bottom: level * row,
                    height: row,
                    background: pile.clearing && level === 0 ? "#fff" : SKILLS[i].color,
                    ["--fall" as string]: `-${size.height}px`,
                  }}
                >
                  {SKILLS[i].name}
                </li>
              ));
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
