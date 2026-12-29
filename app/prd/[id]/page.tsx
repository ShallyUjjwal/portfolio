import type { Metadata } from "next";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import { FlipBook } from "@/components/book/flip-book";
import { prdFaces } from "@/components/prd/faces";
import { CASE_STUDIES } from "@/lib/case-studies";
import { paginate, parseMarkdown } from "@/lib/prd/markdown";

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.filter((c) => c.prd).map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const study = CASE_STUDIES.find((c) => c.id === id && c.prd);
  if (!study) return {};
  return { title: `${study.title} PRD`, description: `Product requirements document for ${study.title}: ${study.kicker}.` };
}

export default async function PrdPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const study = CASE_STUDIES.find((c) => c.id === id && c.prd);
  if (!study) notFound();

  const source = await readFile(path.join(process.cwd(), "content", "prd", `${study.id}.md`), "utf8");

  return (
    <main className="book-table fixed inset-0 overflow-hidden">
      <h2 className="sr-only">{study.title} product requirements document</h2>
      <FlipBook
        faces={prdFaces(paginate(parseMarkdown(source), 1100), study.title, study.kicker)}
        cloth={study.cover.bg}
        back={{ href: study.page ?? "/work", label: study.page ? study.title : "Case studies" }}
      />
    </main>
  );
}
