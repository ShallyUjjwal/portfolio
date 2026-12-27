import type { Metadata } from "next";
import { FACES } from "@/components/book/content";
import { FlipBook } from "@/components/book/flip-book";

export const metadata: Metadata = {
  title: "Shally Ujjwal — Portfolio",
  description: "Product and AI product portfolio, presented as a book.",
};

export default function BookPage() {
  return (
    <main className="book-table fixed inset-0 overflow-hidden">
      <FlipBook faces={FACES} />
      <noscript>
        <div className="absolute inset-0 overflow-y-auto p-4">
          {FACES.map((f) => (
            <section key={f.id} className={`mx-auto mb-4 max-w-xl ${f.kind === "page" ? "book-paper" : "book-cloth min-h-[520px]"}`}>
              {f.node}
            </section>
          ))}
        </div>
      </noscript>
    </main>
  );
}
