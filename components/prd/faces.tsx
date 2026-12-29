import { Fragment, type ReactNode } from "react";
import type { BookFace } from "@/components/book/content";
import type { Block } from "@/lib/prd/markdown";

/** Inline Markdown: bold, italic, code and links. Only web links are clickable. */
function inline(text: string): ReactNode {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\)|\*[^*\s][^*]*\*)/).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{inline(part.slice(2, -2))}</strong>;
    if (part.startsWith("`")) return <code key={i} className="rounded bg-black/5 px-1 font-mono text-[0.85em]">{part.slice(1, -1)}</code>;
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      return /^https?:\/\//.test(link[2]) ? (
        <a key={i} href={link[2]} target="_blank" rel="noreferrer" className="text-[#1d4ed8] underline">{link[1]}</a>
      ) : (
        <Fragment key={i}>{link[1]}</Fragment>
      );
    }
    if (part.length > 2 && part.startsWith("*") && part.endsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  });
}

function BlockView({ block: b }: { block: Block }) {
  if (b.type === "heading") {
    return b.level <= 2 ? (
      <h2 className="border-b-2 border-[#8a6a4a]/50 pb-1 font-display text-xl font-black leading-tight">{inline(b.text)}</h2>
    ) : (
      <h3 className="font-serif text-[16px] font-bold leading-snug">{inline(b.text)}</h3>
    );
  }
  if (b.type === "para") return <p>{inline(b.text)}</p>;
  if (b.type === "quote") return <blockquote className="border-l-4 border-[#d9a441] bg-[#fff0a8]/50 px-3 py-2 italic">{inline(b.text)}</blockquote>;
  if (b.type === "code") return <pre className="overflow-x-auto bg-black/5 p-2 font-mono text-[11px] leading-snug whitespace-pre-wrap">{b.text}</pre>;
  if (b.type === "list") {
    const List = b.ordered ? "ol" : "ul";
    return (
      <List className={`flex flex-col gap-1 pl-5 ${b.ordered ? "list-decimal" : "list-disc"}`}>
        {b.items.map((item, i) => <li key={i}>{inline(item)}</li>)}
      </List>
    );
  }
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-[12px] leading-snug">
        <thead>
          <tr>{b.head.map((c, i) => <th key={i} className="border border-[#8a6a4a]/60 bg-[#eadcc0] px-1.5 py-1 text-left">{inline(c)}</th>)}</tr>
        </thead>
        <tbody>
          {b.rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j} className="border border-[#8a6a4a]/40 px-1.5 py-1 align-top">{inline(c)}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const isSection = (b: Block) => b.type === "heading" && b.level <= 2;
const plainText = (text: string) => text.replace(/[*`]/g, "");

/** Cover, one face per PRD page, and a back cover. */
export function prdFaces(pages: Block[][], title: string, kicker: string): BookFace[] {
  const cover: BookFace = {
    id: "cover",
    kind: "cover",
    section: "Cover",
    node: (
      <div className="flex h-full flex-col items-center justify-center gap-6 px-10 text-center text-[#f6ead0]">
        <p className="font-sans text-[10px] uppercase tracking-[0.4em]">{kicker}</p>
        <span aria-hidden className="block h-px w-14 bg-[#d8b77a]" />
        <h1 className="font-serif text-[48px] font-medium leading-none">{title}</h1>
        <p className="font-serif text-[17px] italic">Product Requirements Document</p>
        <span aria-hidden className="block h-px w-14 bg-[#d8b77a]" />
        <p className="font-sans text-[9px] uppercase tracking-[0.3em] opacity-80">Click to open</p>
      </div>
    ),
  };

  const body: BookFace[] = pages.map((blocks, i) => {
    const heading = blocks.find(isSection);
    return {
      id: "p" + i,
      kind: "page",
      section: heading?.type === "heading" ? plainText(heading.text) : undefined,
      node: (
        <div className="flex min-h-full flex-col gap-3 px-6 pb-5 pt-7 font-serif text-[13.5px] leading-relaxed text-[#2b2723] [overflow-wrap:anywhere] min-[761px]:px-9 max-[760px]:[&_table]:text-[11px] max-[760px]:[&_td]:px-1 max-[760px]:[&_th]:px-1">
          {blocks.map((b, j) => <BlockView key={j} block={b} />)}
          <p className="mt-auto pt-3 text-center text-[11px] italic text-[#8a6a4a]">{i + 1}</p>
        </div>
      ),
    };
  });

  // A spread needs two sides per leaf, so pad to an even number of faces.
  if (body.length % 2) body.push({ id: "end", kind: "page", node: null });

  const back: BookFace = {
    id: "back",
    kind: "back",
    node: (
      <div className="flex h-full flex-col items-center justify-center gap-4 px-10 text-center text-[#f6ead0]">
        <span aria-hidden className="block h-px w-14 bg-[#d8b77a]" />
        <p className="font-serif text-[22px] italic">{title}</p>
        <span aria-hidden className="block h-px w-14 bg-[#d8b77a]" />
      </div>
    ),
  };

  return [cover, ...body, back];
}
