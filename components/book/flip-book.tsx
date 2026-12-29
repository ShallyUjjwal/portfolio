"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import type { BookFace } from "./content";
import { paperSound } from "./sound";

/** Page size in design pixels; the whole book is scaled to fit the screen. */
const HEIGHT = 640;
const WIDE_PAGE = 460;
const NARROW_PAGE = 380;
/** A paper leaf is bent by chaining this many narrow strips. */
const STRIPS = 14;
const BOARD = "#2f3a33";

export interface FlipBookProps {
  faces: BookFace[];
  /** Cloth colour of the covers. */
  cloth?: string;
  back?: { href: string; label: string };
}

type Gesture = { x: number; y: number; time: number; forward: boolean; dragging: boolean; pointer: number };

function useMedia(query: string) {
  return useSyncExternalStore(
    (change) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", change);
      return () => list.removeEventListener("change", change);
    },
    () => window.matchMedia(query).matches,
    () => null,
  );
}

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/** One printed side: paper or cloth, with its own gutter shading. */
function Face({ face, side, interactive }: { face: BookFace | null; side: "left" | "right" | "single"; interactive?: boolean }) {
  const cloth = face?.kind === "cover" || face?.kind === "back";
  const gutter = side === "left" ? "to left" : "to right";
  const sheet = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = sheet.current;
    const content = el?.firstElementChild as HTMLElement | null | undefined;
    if (!el || !content || cloth) return;
    content.style.zoom = "1";
    // Two passes: zooming out widens the lines, so the page gets shorter again.
    let zoom = 1;
    for (let pass = 0; pass < 2 && el.scrollHeight > el.clientHeight + 1; pass++) {
      zoom = Math.max(0.74, zoom * (el.clientHeight / el.scrollHeight));
      content.style.zoom = String(zoom);
    }
  });

  return (
    <div
      className={`relative h-full w-full ${cloth ? "book-cloth" : "book-paper"}`}
      inert={!interactive}
    >
      <div ref={sheet} className={`h-full ${interactive ? "overflow-y-auto [scrollbar-width:thin]" : "overflow-hidden"} select-text`}>{face?.node}</div>
      {cloth ? (
        <span aria-hidden className="pointer-events-none absolute inset-4 rounded-sm border border-[#d8b77a]/60" />
      ) : (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: `linear-gradient(${gutter}, rgba(70,48,24,0.22), rgba(70,48,24,0.05) 7%, transparent 16%)` }}
        />
      )}
    </div>
  );
}

export function FlipBook(props: FlipBookProps) {
  const narrow = useMedia("(max-width: 760px)");
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  if (narrow === null) {
    return <p className="grid h-full place-items-center font-serif italic text-[#e9d5ab]">Opening the book…</p>;
  }
  return <Reader {...props} single={narrow} reduced={!!reduced} />;
}

function Reader({ faces: FACES, cloth, back: exit = { href: "/", label: "Desktop" }, single, reduced }: FlipBookProps & { single: boolean; reduced: boolean }) {
  const board = cloth ?? BOARD;
  const width = single ? NARROW_PAGE : WIDE_PAGE;
  const columns = single ? 1 : 2;
  const last = single ? FACES.length - 1 : FACES.length / 2;

  // The reading place is stored as a face index so it survives a rotation.
  const [faceAt, setFaceAt] = useState(0);
  const pos = single ? faceAt : Math.ceil(faceAt / 2);
  const setPos = useCallback((p: number) => setFaceAt(single ? p : Math.max(0, p * 2 - 1)), [single]);

  const [leaf, setLeaf] = useState<number | null>(null);
  const [scale, setScale] = useState(1);
  const [contents, setContents] = useState(false);
  const [sound, setSound] = useState(false);
  const [plain, setPlain] = useState(false);

  const stage = useRef<HTMLDivElement>(null);
  const book = useRef<HTMLDivElement>(null);
  const flyer = useRef<HTMLDivElement>(null);
  const strips = useRef<(HTMLDivElement | null)[]>([]);
  const shadows = useRef<(HTMLSpanElement | null)[]>([]);
  const turn = useRef({ k: -1, p: 0, dir: 1, frame: 0, busy: false, peek: false });
  const gesture = useRef<Gesture | null>(null);

  const rigid = !single && leaf !== null && (leaf === 0 || leaf === last - 1);
  const count = rigid ? 1 : STRIPS;

  /** Where the book sits: a closed book is centred on its one visible half. */
  const offset = useCallback((p: number) => (single ? 0 : p === 0 ? -25 : p === last ? 25 : 0), [single, last]);

  const apply = useCallback((p: number) => {
    const t = turn.current;
    t.p = p;
    const n = strips.current.filter(Boolean).length;
    if (!n) return;
    const theta = -180 * p;
    const bend = n === 1 ? 0 : t.dir * 34 * Math.sin(Math.PI * p);
    let total = 0;
    for (let i = 0; i < n; i++) {
      const el = strips.current[i];
      if (!el) continue;
      const angle = i === 0 ? (n === 1 ? theta : theta - bend) : (2 * bend) / (n - 1);
      total += angle;
      el.style.transform = `rotateY(${angle}deg)`;
      el.style.setProperty("--shade", String(0.34 * Math.abs(Math.sin((total * Math.PI) / 180))));
    }
    if (flyer.current) flyer.current.style.opacity = single ? String(clamp((1 - p) * 2)) : "1";
    const lift = Math.sin(Math.PI * p);
    if (shadows.current[0]) shadows.current[0].style.opacity = String(lift * p);
    if (shadows.current[1]) shadows.current[1].style.opacity = String(lift * (1 - p));
    if (book.current) {
      book.current.style.transform = `translateX(${offset(t.k) + (offset(t.k + 1) - offset(t.k)) * p}%)`;
    }
  }, [offset, single]);

  const settle = useCallback((end: 0 | 1) => {
    const t = turn.current;
    t.busy = false;
    t.peek = false;
    const k = t.k;
    t.k = -1;
    setPos(k + end);
    setLeaf(null);
  }, [setPos]);

  const tween = useCallback((to: number, duration: number, done?: () => void) => {
    const t = turn.current;
    cancelAnimationFrame(t.frame);
    const from = t.p;
    const began = performance.now();
    const step = (now: number) => {
      const raw = clamp((now - began) / duration);
      apply(from + (to - from) * ease(raw));
      if (raw < 1) t.frame = requestAnimationFrame(step);
      else done?.();
    };
    t.frame = requestAnimationFrame(step);
  }, [apply]);

  /** Put leaf k in the air, resting at progress p. */
  const pick = useCallback((k: number, p: number, dir: number) => {
    const t = turn.current;
    cancelAnimationFrame(t.frame);
    t.k = k;
    t.p = p;
    t.dir = dir;
    setLeaf(k);
  }, []);

  useLayoutEffect(() => {
    if (leaf !== null) apply(turn.current.p);
    else if (book.current) book.current.style.transform = `translateX(${offset(pos)}%)`;
  }, [leaf, pos, apply, offset]);

  useEffect(() => () => cancelAnimationFrame(turn.current.frame), []);

  const flip = useCallback((forward: boolean, from = pos) => {
    const t = turn.current;
    if (t.busy) return;
    const k = forward ? from : from - 1;
    if (k < 0 || k >= last) return;
    if (sound) paperSound();
    if (reduced) {
      t.peek = false;
      t.k = -1;
      setLeaf(null);
      setPos(forward ? k + 1 : k);
      return;
    }
    if (t.k !== k) pick(k, forward ? 0 : 1, forward ? 1 : -1);
    t.dir = forward ? 1 : -1;
    t.busy = true;
    t.peek = false;
    const cover = !single && (k === 0 || k === last - 1);
    const rest = forward ? 1 - t.p : t.p;
    // One frame so a freshly picked leaf is in the DOM before it moves.
    t.frame = requestAnimationFrame(() => tween(forward ? 1 : 0, (cover ? 1100 : 900) * Math.max(0.35, rest), () => settle(forward ? 1 : 0)));
  }, [pos, last, sound, reduced, setPos, pick, single, tween, settle]);

  const jump = (face: number) => {
    setContents(false);
    if (turn.current.busy) return;
    const target = single ? face : Math.ceil(face / 2);
    if (target === pos) return;
    const forward = target > pos;
    const from = forward ? target - 1 : target + 1;
    turn.current.k = -1;
    setLeaf(null);
    setPos(from);
    flip(forward, from);
  };

  // Scale the book to whatever space is left around the controls.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const fit = () => setScale(Math.min((el.clientWidth - 24) / (columns * width + 36), (el.clientHeight - 24) / (HEIGHT + 40), 1.25));
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, [columns, width, plain]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (plain) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") flip(true);
      else if (e.key === "ArrowLeft" || e.key === "PageUp") flip(false);
      else if (e.key === "Escape") setContents(false);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [flip, plain]);

  /** Which way a press at this point turns, and whether it is on a corner. */
  const locate = (x: number, y: number) => {
    const r = stage.current!.getBoundingClientRect();
    const dx = x - (r.left + r.width / 2);
    const dy = y - (r.top + r.height / 2);
    const half = (columns * width * scale) / 2;
    const shift = (offset(pos) / 100) * columns * width * scale;
    const local = dx - shift;
    const forward = pos === 0 ? true : pos === last ? false : single ? local > -half * 0.3 : local > 0;
    const corner = Math.abs(local) > half - 90 * scale && Math.abs(local) <= half && dy > (HEIGHT / 2 - 110) * scale && dy < (HEIGHT / 2) * scale;
    const edge = Math.abs(local) > half - 70 * scale;
    return { forward, corner: corner && (forward ? local > 0 || single : local < 0), edge };
  };

  const progressFor = (g: Gesture, x: number) => {
    const travel = width * scale * (single ? 1 : 1.5);
    return g.forward ? clamp((g.x - x) / travel) : 1 - clamp((x - g.x) / travel);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0 || turn.current.busy || (e.target as HTMLElement).closest("a,button")) return;
    gesture.current = { x: e.clientX, y: e.clientY, time: e.timeStamp, forward: locate(e.clientX, e.clientY).forward, dragging: false, pointer: e.pointerId };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const g = gesture.current;
    const t = turn.current;
    if (g && g.pointer === e.pointerId) {
      const dx = e.clientX - g.x;
      if (!g.dragging) {
        // A mouse drag in the middle of a page selects text; edges and touch turn.
        const grab = e.pointerType !== "mouse" || locate(g.x, g.y).edge;
        const k = g.forward ? pos : pos - 1;
        if (!grab || reduced || Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - g.y) || (g.forward ? dx > 0 : dx < 0) || k < 0 || k >= last) return;
        g.dragging = true;
        t.peek = false;
        window.getSelection()?.removeAllRanges();
        e.currentTarget.setPointerCapture(e.pointerId);
        if (t.k !== k) pick(k, g.forward ? 0 : 1, g.forward ? 1 : -1);
        t.dir = g.forward ? 1 : -1;
        cancelAnimationFrame(t.frame);
      }
      apply(progressFor(g, e.clientX));
      return;
    }
    if (e.pointerType !== "mouse" || reduced || t.busy) return;
    const at = locate(e.clientX, e.clientY);
    const k = at.forward ? pos : pos - 1;
    if (at.corner && !t.peek && k >= 0 && k < last) {
      t.peek = true;
      pick(k, at.forward ? 0 : 1, at.forward ? 1 : -1);
      t.frame = requestAnimationFrame(() => tween(at.forward ? 0.07 : 0.93, 260));
    } else if (!at.corner && t.peek) {
      unpeek();
    }
  };

  const unpeek = () => {
    const t = turn.current;
    if (!t.peek || t.busy) return;
    t.peek = false;
    const end = t.dir === 1 ? 0 : 1;
    tween(end, 220, () => settle(end));
  };

  const onPointerUp = (e: React.PointerEvent) => {
    const g = gesture.current;
    gesture.current = null;
    if (!g) return;
    const t = turn.current;
    if (g.dragging) {
      const travelled = g.forward ? t.p : 1 - t.p;
      const quick = Math.abs(e.clientX - g.x) / Math.max(1, e.timeStamp - g.time) > 0.5;
      const commit = travelled > 0.4 || (quick && travelled > 0.08);
      const end = commit === g.forward ? 1 : 0;
      if (commit && sound) paperSound();
      t.busy = true;
      tween(end, 420, () => settle(end));
      return;
    }
    const still = Math.hypot(e.clientX - g.x, e.clientY - g.y) < 6 && e.timeStamp - g.time < 600;
    if (still && !window.getSelection()?.toString()) flip(g.forward);
  };

  // What lies flat under the turning leaf, and what is printed on the leaf.
  const faceOn = (i: number) => FACES[i] ?? null;
  const at = leaf ?? pos;
  const left = single ? null : at > 0 ? faceOn(at * 2 - 1) : null;
  const right = single ? faceOn(leaf === null ? pos : leaf + 1) : leaf === null ? faceOn(pos * 2) : faceOn(leaf * 2 + 2);
  const front = leaf === null ? null : faceOn(single ? leaf : leaf * 2);
  const back = leaf === null || single ? null : faceOn(leaf * 2 + 1);

  const shown = single ? [pos] : [pos * 2 - 1, pos * 2].filter((i) => i >= 0 && i < FACES.length);
  const numbers = shown.filter((i) => FACES[i].kind === "page");
  const label = numbers.length
    ? `${numbers.length > 1 ? "Pages" : "Page"} ${numbers.join("–")} of ${FACES.length - 2}`
    : shown.includes(0) ? "Front cover" : "Back cover";

  const stripWidth = width / count;
  const strip = (i: number): React.ReactNode => (
    <div
      key={i}
      ref={(el) => { strips.current[i] = el; }}
      className="absolute top-0 h-full origin-left [transform-style:preserve-3d]"
      style={{ left: i === 0 ? 0 : stripWidth, width: stripWidth }}
    >
      {([front, back] as const).map((face, side) => (
        <div
          key={side}
          className="absolute inset-y-0 left-0 overflow-hidden [backface-visibility:hidden]"
          style={{ width: stripWidth + 0.6, transform: side ? "rotateY(180deg)" : undefined }}
        >
          <div className="absolute top-0 h-full" style={{ width, left: -(side ? count - 1 - i : i) * stripWidth }}>
            <Face face={face} side={single ? "single" : side ? "left" : "right"} />
          </div>
          <span aria-hidden className="absolute inset-0 bg-[#2a1a0a]" style={{ opacity: "var(--shade, 0)" }} />
        </div>
      ))}
      {i + 1 < count && strip(i + 1)}
    </div>
  );

  const hasLeft = !single && at > 0;
  const hasRight = single || (leaf === null ? pos < last : leaf < last - 1);
  const button = "rounded-full border border-[#d8b77a]/50 px-4 py-2 font-sans text-[11px] uppercase tracking-[0.18em] text-[#f1e2c0] transition-colors hover:bg-[#d8b77a]/15 focus-visible:outline-2 focus-visible:outline-[#d8b77a] disabled:opacity-30";

  return (
    <div className="flex h-full flex-col" style={cloth ? ({ "--cloth": cloth } as React.CSSProperties) : undefined}>
      <header className="flex shrink-0 flex-wrap items-center justify-between gap-2 px-3 pt-3">
        <Link href={exit.href} className={button}>← {exit.label}</Link>
        <div className="flex gap-2">
          <button type="button" className={button} aria-expanded={contents} onClick={() => setContents((v) => !v)} disabled={plain}>
            Contents
          </button>
          <button type="button" className={button} aria-pressed={sound} onClick={() => setSound((v) => !v)}>
            Sound {sound ? "on" : "off"}
          </button>
          <button type="button" className={button} aria-pressed={plain} onClick={() => { setContents(false); setPlain((v) => !v); }}>
            {plain ? "Book" : "Text view"}
          </button>
        </div>
      </header>

      {contents && (
        <nav aria-label="Table of contents" className="book-paper absolute right-3 top-16 z-20 max-h-[75%] w-64 overflow-y-auto rounded-sm p-4 shadow-2xl">
          <p className="mb-2 font-serif text-lg italic text-[#2b2723]">Contents</p>
          <ul>
            {FACES.map((f, i) => f.section ? (
              <li key={f.id}>
                <button type="button" onClick={() => jump(i)} className="flex w-full items-baseline gap-2 py-1.5 text-left font-sans text-[13px] text-[#48423b] hover:text-[#8a4b2a]">
                  <span className="max-w-[11rem] truncate">{f.section}</span>
                  <span aria-hidden className="flex-1 border-b border-dotted border-[#cdbb9e]" />
                  <span className="font-serif italic">{f.kind === "page" ? i : ""}</span>
                </button>
              </li>
            ) : null)}
          </ul>
        </nav>
      )}

      {plain ? (
        <div className="min-h-0 flex-1 overflow-y-auto p-3">
          <div className="mx-auto flex max-w-xl flex-col gap-4">
            {FACES.map((f) => (
              <section key={f.id} className={`rounded-sm ${f.kind === "page" ? "book-paper" : "book-cloth min-h-[520px]"}`}>{f.node}</section>
            ))}
          </div>
        </div>
      ) : (
        <div
          ref={stage}
          className="relative min-h-0 flex-1 touch-pan-y overflow-hidden"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onPointerLeave={unpeek}
        >
          <div
            className="absolute left-1/2 top-1/2"
            style={{ width: columns * width, height: HEIGHT, transform: `translate(-50%,-50%) scale(${scale})` }}
          >
            <div ref={book} className={`relative h-full w-full cursor-pointer ${leaf === null ? "transition-transform duration-500" : ""}`}>
              <div className={`relative h-full w-full [perspective:2600px] ${pos === 0 && leaf === null ? "book-float" : ""}`}>
                <span aria-hidden className="absolute -bottom-10 h-10 rounded-[50%] bg-black/60 blur-xl" style={{ left: hasLeft ? "2%" : "52%", right: hasRight || single ? "2%" : "52%" }} />
                {/* Hard boards, and the page block that shows the book's thickness. */}
                {hasLeft && (
                  <>
                    <span aria-hidden className="absolute -bottom-3 -left-3 -top-3 right-1/2 rounded-l-md" style={{ background: board, boxShadow: "inset 0 0 0 1px rgba(216,183,122,0.35)" }} />
                    <span aria-hidden className="book-edges absolute bottom-0 top-0 rounded-l-sm" style={{ right: "100%", width: 3 + Math.min(at, 8) }} />
                  </>
                )}
                {hasRight && (
                  <>
                    <span aria-hidden className="absolute -bottom-3 -right-3 -top-3 rounded-r-md" style={{ left: single ? -12 : "50%", background: board, boxShadow: "inset 0 0 0 1px rgba(216,183,122,0.35)" }} />
                    <span aria-hidden className="book-edges absolute bottom-0 top-0 rounded-r-sm" style={{ left: "100%", width: 3 + Math.min(last - at, 8) }} />
                  </>
                )}

                {!single && (
                  <div className="absolute inset-y-0 left-0 w-1/2">
                    {left && <Face face={left} side="left" interactive={leaf === null} />}
                    <span ref={(el) => { shadows.current[0] = el; }} aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/45 to-transparent opacity-0" />
                  </div>
                )}
                <div className="absolute inset-y-0 right-0" style={{ width }}>
                  {right && <Face face={right} side={single ? "single" : "right"} interactive={leaf === null} />}
                  <span ref={(el) => { shadows.current[1] = el; }} aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/45 to-transparent opacity-0" />
                </div>

                {leaf !== null && (
                  <div ref={flyer} aria-hidden className="pointer-events-none absolute top-0 h-full [transform-style:preserve-3d]" style={{ left: single ? 0 : width, width, transform: "translateZ(1px)" }}>
                    {strip(0)}
                  </div>
                )}

                {hasLeft && hasRight && (
                  <span aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgba(60,40,20,0.28),transparent)]" />
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {!plain && (
        <footer className="flex shrink-0 items-center justify-center gap-1.5 pb-3 sm:gap-4">
          <button type="button" className={button} onClick={() => flip(false)} disabled={pos === 0}>← Previous</button>
          <p aria-live="polite" className="min-w-20 text-center font-serif sm:min-w-32 text-[13px] italic text-[#f1e2c0]">{label}</p>
          <button type="button" className={button} onClick={() => flip(true)} disabled={pos === last}>Next →</button>
        </footer>
      )}
    </div>
  );
}
