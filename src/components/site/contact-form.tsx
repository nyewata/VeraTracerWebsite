"use client";

import { useState } from "react";
import { Check, Send } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/site";

type Status = "idle" | "done";

const topics = [
  "General question",
  "Bug report",
  "Feature request",
  "Security disclosure",
];

/**
 * There is no inbox behind this form yet, so sending opens the visitor's own
 * email app with the message already written — addressed to the mailbox for
 * the topic chosen — rather than accepting it and quietly discarding it.
 */
function mailboxFor(topic: string): string {
  if (topic === "Security disclosure") return CONTACT_EMAIL.security;
  if (topic === "Bug report") return CONTACT_EMAIL.support;
  return CONTACT_EMAIL.general;
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [mailbox, setMailbox] = useState<string>(CONTACT_EMAIL.general);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const field = (name: string) => String(form.get(name) ?? "").trim();
    const to = mailboxFor(field("topic"));
    const body = `${field("message")}\n\n— ${field("name")}${field("email") ? ` <${field("email")}>` : ""}`;
    setMailbox(to);
    setStatus("done");
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(field("topic"))}&body=${encodeURIComponent(body)}`;
  }

  if (status === "done") {
    return (
      <div
        role="status"
        className="rounded-xl border border-brand-blue/25 bg-brand-blue-soft p-6 text-center"
      >
        <span className="mx-auto mb-3 flex size-10 items-center justify-center rounded-full bg-brand-blue-strong text-white">
          <Check className="size-5" strokeWidth={2.5} />
        </span>
        <p className="mb-1 font-heading text-[15.5px] font-semibold text-foreground">
          Your email app should have opened
        </p>
        <p className="text-[13.5px] leading-relaxed text-brand-muted">
          Your message is written there, ready to send. If nothing opened, email{" "}
          <a href={`mailto:${mailbox}`} className="font-medium text-brand-blue-strong underline underline-offset-2">
            {mailbox}
          </a>
          .{" "}
          <button type="button" onClick={() => setStatus("idle")} className="font-medium text-brand-blue-strong underline underline-offset-2">
            Back to the form
          </button>
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-brand-line bg-white p-6 shadow-[0_1px_2px_rgba(11,31,63,0.04),0_8px_24px_rgba(11,31,63,0.06)]"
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
        className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-blue-strong px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-blue-hover disabled:opacity-70"
      >
        <Send className="size-4" />
        Write the email
      </button>
    </form>
  );
}
