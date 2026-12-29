import Link from "next/link";
import { StandalonePage } from "@/components/apps/standalone-page";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <StandalonePage>
      <p className="font-mono text-[11px] uppercase tracking-widest text-muted">Error 404</p>
      <h1 className="mt-1 font-display text-2xl font-black uppercase text-foreground">File not found</h1>
      <p className="mt-2 font-serif text-[15px] text-foreground/85">
        That page isn&apos;t on this desktop. The <Link href="/work" className="font-bold underline">case studies</Link> are a good place to start.
      </p>
    </StandalonePage>
  );
}
