/** A small Markdown reader for the PRD files: blocks only, no raw HTML. */
export type Block =
  | { type: "heading"; level: number; text: string }
  | { type: "para"; text: string }
  | { type: "quote"; text: string }
  | { type: "code"; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

const cells = (line: string) =>
  line.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, "|"));

const LIST = /^\s*([-*+]|\d+\.)\s+/;
const STARTS = /^(#{1,6}\s|\s*```|\s*>|\s*\||\s*([-*+]|\d+\.)\s+|\s*---+\s*$)/;

export function parseMarkdown(source: string): Block[] {
  const lines = source.replace(/\r\n/g, "\n").replace(/<!--[\s\S]*?-->/g, "").split("\n");
  const blocks: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const heading = /^(#{1,6})\s+(.*)$/.exec(line);
    if (!line.trim() || /^\s*---+\s*$/.test(line)) {
      i++;
    } else if (heading) {
      blocks.push({ type: "heading", level: heading[1].length, text: heading[2] });
      i++;
    } else if (line.trim().startsWith("```")) {
      const body: string[] = [];
      for (i++; i < lines.length && !lines[i].trim().startsWith("```"); i++) body.push(lines[i]);
      i++;
      blocks.push({ type: "code", text: body.join("\n") });
    } else if (line.trim().startsWith("|")) {
      const rows: string[][] = [];
      for (; i < lines.length && lines[i].trim().startsWith("|"); i++) rows.push(cells(lines[i]));
      const body = rows.slice(1).filter((r) => !r.every((c) => /^:?-+:?$/.test(c)));
      blocks.push({ type: "table", head: rows[0], rows: body });
    } else if (line.trim().startsWith(">")) {
      const body: string[] = [];
      for (; i < lines.length && lines[i].trim().startsWith(">"); i++) body.push(lines[i].replace(/^\s*>\s?/, ""));
      blocks.push({ type: "quote", text: body.join(" ").trim() });
    } else if (LIST.test(line)) {
      const ordered = /^\s*\d+\./.test(line);
      const items: string[] = [];
      while (i < lines.length && lines[i].trim()) {
        if (LIST.test(lines[i])) items.push(lines[i].replace(LIST, ""));
        else if (/^\s+/.test(lines[i])) items[items.length - 1] += ` ${lines[i].trim()}`;
        else break;
        i++;
      }
      blocks.push({ type: "list", ordered, items });
    } else {
      const body = [line.trim()];
      for (i++; i < lines.length && lines[i].trim() && !STARTS.test(lines[i]); i++) body.push(lines[i].trim());
      blocks.push({ type: "para", text: body.join(" ") });
    }
  }
  return blocks;
}

const size = (b: Block) =>
  b.type === "table"
    ? b.rows.flat().join("").length + b.rows.length * 40
    : b.type === "list"
      ? b.items.join("").length + b.items.length * 30
      : b.text.length + (b.type === "heading" ? 80 : 40);

/** Cut long tables and lists so no single page gets enormous. */
function split(b: Block): Block[] {
  if (b.type === "table" && b.rows.length > 6) {
    return Array.from({ length: Math.ceil(b.rows.length / 6) }, (_, n) => ({ ...b, rows: b.rows.slice(n * 6, n * 6 + 6) }));
  }
  if (b.type === "list" && b.items.length > 9) {
    return Array.from({ length: Math.ceil(b.items.length / 9) }, (_, n) => ({ ...b, items: b.items.slice(n * 9, n * 9 + 9) }));
  }
  return [b];
}

export function paginate(blocks: Block[], budget = 1400): Block[][] {
  const pages: Block[][] = [];
  let page: Block[] = [];
  let used = 0;
  const turn = () => {
    if (page.length) pages.push(page);
    page = [];
    used = 0;
  };
  for (const block of blocks.flatMap(split)) {
    const major = block.type === "heading" && block.level <= 2;
    const onlyHeadings = page.every((b) => b.type === "heading");
    if (!onlyHeadings && ((major && used > budget * 0.45) || used + size(block) > budget)) turn();
    page.push(block);
    used += size(block);
  }
  turn();
  return pages;
}
