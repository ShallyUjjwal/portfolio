"use client";

import { useState, type FormEvent } from "react";
import { PROFILE } from "@/lib/profile";

const FIELD = "w-full border-2 border-border bg-white px-2 py-1.5 font-mono text-[13px] text-[#231b2e]";

/**
 * With PROFILE.formKey set, the message is sent from the page through Web3Forms.
 * Without it, a ready-written message opens in Gmail or the visitor's email app.
 */
export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "opened" | "failed">("idle");
  const email = PROFILE.contact.find((c) => c.href.startsWith("mailto:"))?.href;
  if (!email && !PROFILE.formKey) return null;

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data.botcheck) return;

    if (!PROFILE.formKey) {
      const to = email!.slice("mailto:".length);
      const subject = encodeURIComponent(`Portfolio message from ${data.name}`);
      const body = encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email}`);
      // Gmail opens in a tab, so it works where no email app is set up.
      const app = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "app";
      if (app) window.open(`mailto:${to}?subject=${subject}&body=${body}`, "_self");
      else window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`, "_blank", "noopener");
      setStatus("opened");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, access_key: PROFILE.formKey, subject: `Portfolio message from ${data.name}` }),
      });
      if (!(await response.json()).success) throw new Error("not sent");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <form onSubmit={send} className="flex flex-col gap-2 border-t-2 border-border pt-2">
      <h3 className="font-mono text-[11px] font-bold uppercase tracking-widest text-foreground">Send me a message</h3>
      <div className="grid gap-2 sm:grid-cols-2">
        <input name="name" required autoComplete="name" aria-label="Your name" placeholder="Your name" className={FIELD} />
        <input name="email" type="email" required autoComplete="email" aria-label="Your email" placeholder="Your email" className={FIELD} />
      </div>
      <textarea name="message" required rows={3} aria-label="Message" placeholder="Message" className={FIELD} />
      {/* Hidden from people; only bots fill it in. */}
      <input name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      {/* Stays in view if the window is too short for the whole form. */}
      <div className="sticky bottom-0 flex flex-wrap items-center gap-x-3 gap-y-1 bg-surface py-1">
        <button type="submit" disabled={status === "sending"} className="tap bevel-raised active:bevel-pressed w-fit bg-background-secondary px-3 py-1.5 font-mono text-xs font-bold uppercase text-foreground hover:bg-elevated">
          {status === "sending" ? "Sending…" : PROFILE.formKey ? "Send message" : "Send with Gmail"}
        </button>
        {!PROFILE.formKey && (
          <button type="submit" value="app" className="tap font-mono text-[11px] text-foreground underline">
            Use another email app
          </button>
        )}
      </div>
      <p aria-live="polite" className="font-mono text-[12px] text-foreground empty:hidden">
        {status === "sent" && "Thanks, your message has been sent."}
        {status === "opened" && "Your message is ready in your email. Press send there to finish."}
        {status === "failed" && "That didn't go through. Please email me using the address above."}
      </p>
    </form>
  );
}
