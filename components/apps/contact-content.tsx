import { ContactForm } from "@/components/apps/contact-form";
import { PROFILE } from "@/lib/profile";

const EMOJI: Record<string, string> = { Email: "✉️", LinkedIn: "🔗", GitHub: "💻" };

export function ContactContent() {
  return (
    <div data-contact className="flex h-full flex-col gap-3 overflow-y-auto">
      <header>
        <p className="font-mono text-[11px] uppercase tracking-wide text-muted">
          Get in Touch
        </p>
        <h2 className="font-serif text-xl font-medium text-foreground">Contact</h2>
      </header>

      {PROFILE.contact.length > 0 ? (
        <ul className="flex flex-col gap-1 font-mono text-xs sm:gap-2">
          {PROFILE.contact.map((c) => (
            <li key={c.href} className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span className="w-24 shrink-0 uppercase tracking-widest text-muted">
                <span aria-hidden className="mr-1.5">{EMOJI[c.label]}</span>
                {c.label}
              </span>
              <span aria-hidden className="text-subtle">:</span>
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="tap min-w-0 break-all font-bold text-accent underline hover:no-underline"
              >
                {c.text ?? c.href.replace(/^(mailto:|tel:|https?:\/\/)/, "")}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="font-serif text-[15px] leading-relaxed text-foreground/85">
          Contact details are being added.
        </p>
      )}
      <ContactForm />
    </div>
  );
}
