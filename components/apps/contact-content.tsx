import { PROFILE } from "@/lib/profile";

export function ContactContent() {
  return (
    <div className="flex h-full flex-col gap-4">
      <header>
        <p className="font-mono text-[11px] uppercase tracking-wide text-muted">
          Get in Touch
        </p>
        <h2 className="font-serif text-xl font-medium text-foreground">Contact</h2>
      </header>

      {PROFILE.contact.length > 0 ? (
        <ul className="flex flex-col gap-2 font-mono text-xs">
          {PROFILE.contact.map((c) => (
            <li key={c.href} className="flex items-baseline gap-2">
              <span className="w-24 shrink-0 uppercase tracking-widest text-muted">
                {c.label}
              </span>
              <span aria-hidden className="text-subtle">:</span>
              <a
                href={c.href}
                target={c.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="font-bold text-accent underline hover:no-underline"
              >
                {c.href.replace(/^(mailto:|https?:\/\/)/, "")}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="font-serif text-[15px] leading-relaxed text-foreground/85">
          Contact details are being added.
        </p>
      )}
    </div>
  );
}
