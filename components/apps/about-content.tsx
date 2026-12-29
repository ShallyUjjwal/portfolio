import { PROFILE } from "@/lib/profile";

const FIELDS: { key: string; value: string }[] = [
  { key: "NAME", value: PROFILE.name },
  { key: "ROLE", value: PROFILE.role },
  { key: "LOCATION", value: PROFILE.location },
  { key: "PREVIOUSLY", value: PROFILE.previous },
].filter((f) => f.value);

function Dot() {
  return <span aria-hidden className="text-accent">■</span>;
}

export function AboutContent() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
          <Dot /> Welcome to my workspace
        </p>
        <h1 className="mt-3 font-display text-4xl font-black leading-[0.95] tracking-tight text-foreground">
          {PROFILE.headline}
        </h1>
        <p className="mt-2 font-serif text-xl italic text-foreground/85">{PROFILE.tagline}</p>
        {PROFILE.bio && (
          <p className="mt-4 max-w-md font-serif text-[15px] leading-relaxed text-foreground/90">
            {PROFILE.bio}
          </p>
        )}
        {PROFILE.focus.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {PROFILE.focus.map((f) => (
              <li
                key={f}
                className="bevel-raised bg-background-secondary px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-foreground"
              >
                {f}
              </li>
            ))}
          </ul>
        )}


        <dl className="mt-6 flex flex-col gap-2 border-t-2 border-border pt-4 font-mono text-xs">
          {FIELDS.map((f) => (
            <div key={f.key} className="flex items-baseline gap-2">
              <dt className="w-24 shrink-0 uppercase tracking-widest text-muted">{f.key}</dt>
              <span aria-hidden className="text-subtle">:</span>
              <dd className="font-bold text-foreground">{f.value}</dd>
            </div>
          ))}
          {PROFILE.interests.length > 0 && (
            <div className="flex items-baseline gap-2">
              <dt className="w-24 shrink-0 uppercase tracking-widest text-muted">INTERESTS</dt>
              <span aria-hidden className="text-subtle">:</span>
              <dd className="text-foreground">{PROFILE.interests.join(" · ")}</dd>
            </div>
          )}
        </dl>
      </div>

      {PROFILE.availability && (
        <div className="mt-3 border-t-2 border-border pt-3 font-mono text-[11px]">
          <span className="flex items-center gap-1.5 font-bold tracking-wide text-foreground">
            <span aria-hidden className="inline-block h-1.5 w-1.5 bg-status-positive" />
            {PROFILE.availability}
          </span>
        </div>
      )}
    </div>
  );
}
