import { CERTIFICATES, EDUCATION, EXPERIENCE, PROFILE } from "@/lib/profile";
import { PhoneReveal } from "@/components/apps/phone-reveal";
import { SKILL_GROUPS } from "@/lib/skills";

function H({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="border-b-2 border-border pb-1 font-mono text-[11px] font-bold uppercase tracking-widest text-foreground">
      {children}
    </h3>
  );
}

export function ResumeContent() {
  return (
    <div className="flex h-full flex-col gap-4 overflow-y-auto">
      <header>
        <p className="font-mono text-[11px] uppercase tracking-wide text-muted">resume</p>
        <h2 className="font-serif text-xl font-medium text-foreground">{PROFILE.name}</h2>
        {PROFILE.contact
          .filter((c) => c.href.startsWith("mailto:"))
          .map((c) => (
            <a key={c.href} href={c.href} className="tap w-fit py-1 font-mono text-[12px] text-foreground underline [overflow-wrap:anywhere]">
              {c.href.slice("mailto:".length)}
            </a>
          ))}
        {/* Appears once PROFILE.phone is filled in. */}
        <ul className="font-mono text-[12px]"><PhoneReveal /></ul>
      </header>

      {PROFILE.resumeUrl && (
        <a
          href={PROFILE.resumeUrl}
          download
          className="bevel-raised active:bevel-pressed w-fit bg-background-secondary px-3 py-1.5 font-mono text-xs uppercase tracking-wide text-foreground hover:bg-elevated"
        >
          Download PDF
        </a>
      )}

      <section className="flex flex-col gap-3">
        <H>Experience</H>
        {EXPERIENCE.map((e) => (
          <div key={e.title}>
            <p className="font-serif text-[15px] font-semibold text-foreground">{e.title}</p>
            <p className="font-mono text-[11px] uppercase tracking-wide text-muted">
              {e.org} · {e.period}
            </p>
            <ul className="mt-1.5 list-disc pl-5 font-serif text-[14px] leading-relaxed text-foreground/90">
              {e.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-2">
        <H>Education</H>
        {EDUCATION.map((e) => (
          <p key={e.degree} className="font-serif text-[14px] text-foreground/90">
            <span className="font-semibold">{e.degree}</span> — {e.school} · CGPA {e.cgpa}
          </p>
        ))}
      </section>

      <section className="flex flex-col gap-2">
        <H>Core skills</H>
        {SKILL_GROUPS.map((k) => (
          <p key={k.name} className="font-serif text-[14px] leading-relaxed text-foreground/90">
            <span className="font-semibold">{k.name}:</span> {k.skills.join(", ")}
          </p>
        ))}
      </section>

      <section className="flex flex-col gap-1">
        <H>Certificates</H>
        {CERTIFICATES.map((c) => (
          <p key={c} className="font-serif text-[14px] text-foreground/90">{c}</p>
        ))}
      </section>
    </div>
  );
}
