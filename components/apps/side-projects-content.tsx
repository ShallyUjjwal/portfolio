import { SIDE_PROJECTS } from "@/lib/side-projects";

export function SideProjectsContent() {
  return (
    <div className="flex h-full flex-col gap-4 overflow-y-auto">
      <header>
        <p className="font-mono text-[11px] uppercase tracking-wide text-muted">Smaller builds and practice</p>
        <h2 className="font-serif text-xl font-medium text-foreground">Side Projects</h2>
      </header>

      {SIDE_PROJECTS.map(({ group, items }) => (
        <section key={group} aria-label={group} className="flex flex-col gap-2">
          <h3 className="border-b-2 border-border pb-1 font-mono text-xs font-bold uppercase tracking-widest text-foreground">
            {group}
          </h3>
          <ul className="grid gap-2 sm:grid-cols-2">
            {items.map((p) => (
              <li key={p.name} className="bevel-raised flex flex-col gap-1.5 bg-background-secondary p-3">
                <h4 className="font-serif text-[15px] font-semibold text-foreground">{p.name}</h4>
                <p className="font-serif text-[13px] leading-snug text-foreground/85">{p.about}</p>
                <p className="font-mono text-[11px] text-muted">{p.tools.join(" · ")}</p>
                <div className="mt-auto flex flex-wrap gap-x-3">
                  {p.repos.map((repo, i) => (
                    <a
                      key={repo}
                      href={`https://github.com/ShallyUjjwal/${repo}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tap py-1 font-mono text-[11px] font-bold text-accent underline hover:no-underline"
                    >
                      {p.repos.length > 1 ? `Code ${i + 1}` : "Code on GitHub"} ↗
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
