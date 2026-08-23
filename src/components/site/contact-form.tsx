"use client";

import { useState } from "react";
import { Check, Loader2, Send } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/site";

type Status = "idle" | "pending" | "done";

const topics = [
  "General question",
  "Bug report",
  "Feature request",
  "Security disclosure",
];

/**
 * Front end only. Nothing is transmitted — the message is held in component
 * state and discarded. To wire it up, POST the form values from
 * `handleSubmit` and keep the pending/done states as they are.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "pending") return;
    setStatus("pending");
    // TODO: POST the form values to the support inbox.
    window.setTimeout(() => setStatus("done"), 700);
  }

  if (status === "done") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-brand-blue/25 bg-brand-blue/8 p-6 text-center"
      >
        <span className="mx-auto mb-3 flex size-10 items-center justify-center rounded-full bg-brand-blue text-white">
          <Check className="size-5" strokeWidth={2.5} />
        </span>
        <p className="mb-1 font-heading text-[15.5px] font-semibold text-foreground">
          Message ready to send
        </p>
        <p className="text-[13.5px] leading-relaxed text-brand-muted">
          The contact form is not connected to an inbox yet. In the meantime,
          email us at{" "}
          <a
            href={`mailto:${CONTACT_EMAIL.general}`}
            className="font-medium text-brand-blue underline underline-offset-2"
          >
            {CONTACT_EMAIL.general}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-brand-line bg-white p-6 shadow-[0_10px_36px_rgba(11,31,63,0.05)]"
    >
      <div className="mb-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-[13px] font-medium text-foreground"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            required
            autoComplete="name"
            className="w-full rounded-lg border border-brand-line bg-white px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-brand-muted-2 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-[13px] font-medium text-foreground"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full rounded-lg border border-brand-line bg-white px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-brand-muted-2 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15"
          />
        </div>
      </div>

      <div className="mb-4">
        <label
          htmlFor="contact-topic"
          className="mb-1.5 block text-[13px] font-medium text-foreground"
        >
          Topic
        </label>
        <select
          id="contact-topic"
          name="topic"
          className="w-full rounded-lg border border-brand-line bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15"
        >
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>

      <div className="mb-5">
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-[13px] font-medium text-foreground"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          className="w-full resize-y rounded-lg border border-brand-line bg-white px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-brand-muted-2 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15"
        />
      </div>

      <button
        type="submit"
        disabled={status === "pending"}
        className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-brand-blue to-brand-indigo px-5 py-2.5 text-sm font-medium text-white shadow-[0_6px_20px_rgba(40,108,255,0.28)] transition-all hover:-translate-y-px hover:shadow-[0_10px_28px_rgba(40,108,255,0.38)] disabled:translate-y-0 disabled:opacity-70"
      >
        {status === "pending" ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <Send className="size-4" />
        )}
        Send message
      </button>
    </form>
  );
}
