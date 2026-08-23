import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { ContactForm } from "@/components/site/contact-form";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — VeraTracer",
  description:
    "How to reach the VeraTracer team about questions, bugs, feature requests and security disclosures.",
};

const channels = [
  {
    label: "General",
    email: CONTACT_EMAIL.general,
    body: "Questions about the product, pricing or the roadmap.",
  },
  {
    label: "Support",
    email: CONTACT_EMAIL.support,
    body: "Something broken, or behaving differently from the docs.",
  },
  {
    label: "Security",
    email: CONTACT_EMAIL.security,
    body: "Vulnerability reports. Please do not open these publicly.",
  },
];

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="Contact"
      title="Get in touch"
      lede="Bug reports and “this should work and doesn't” messages are the most useful thing you can send us. There is no ticket queue to get lost in — a person reads these."
    >
      <div className="not-prose mb-12 grid gap-3 sm:grid-cols-3">
        {channels.map((c) => (
          <div
            key={c.label}
            className="rounded-xl border border-brand-line bg-white p-5"
          >
            <h2 className="!mt-0 !mb-1.5 font-mono text-[11px] uppercase tracking-[0.07em] text-brand-muted-2">
              {c.label}
            </h2>
            <a
              href={`mailto:${c.email}`}
              className="mb-2 block break-all text-[14px] font-medium text-brand-blue underline underline-offset-2"
            >
              {c.email}
            </a>
            <p className="text-[13.5px] leading-relaxed text-brand-muted">
              {c.body}
            </p>
          </div>
        ))}
      </div>

      <h2>Send a message</h2>
      <p>
        If you would rather not open your mail client, use the form below. Tell
        us what you were doing and what you expected instead — that is usually
        enough to reproduce a problem.
      </p>
      <div className="not-prose mb-12 mt-6">
        <ContactForm />
      </div>

      <h2>Before you write about a bug</h2>
      <p>
        Two things make a report much faster to act on:
      </p>
      <ul>
        <li>
          <strong>The script.</strong> The VeraScript statements you ran, or
          the smallest version that still misbehaves.
        </li>
        <li>
          <strong>What the inspector showed.</strong> Row and column counts at
          the checkpoint that went wrong often identify the problem on their
          own.
        </li>
      </ul>
      <p>
        It may also be worth checking the{" "}
        <Link href="/changelog">changelog</Link> — some gaps are known and
        listed there, including the things we are not building yet.
      </p>
    </PageShell>
  );
}
