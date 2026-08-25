import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import { AmbientBackground } from "@/components/site/ambient-background";
import { Footer } from "@/components/site/footer";
import { Nav, siteLinks } from "@/components/site/nav";
import { Reveal } from "@/components/site/reveal";
import { LAUNCH_DATE_LONG } from "@/lib/launch";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing — VeraTracer",
  description:
    "VeraTracer Desktop is free. Pricing for hosted runs and connectors will be announced when those surfaces ship.",
};

const tiers = [
  {
    name: "Desktop",
    price: "Free",
    priceNote: `from ${LAUNCH_DATE_LONG}`,
    blurb:
      "The full checkpoint model, running entirely on your own machine. No account, no upload, no seat count.",
    features: [
      "Unlimited checkpoints and branches",
      "Instant rewind to any checkpoint",
      "Full VeraScript language",
      "Local CSV sources and exports",
      "macOS at launch; Windows and Linux to follow",
    ],
    cta: { label: "Get Desktop", href: "/desktop" },
    highlight: true,
    status: { label: "Coming soon", tone: "blue" as const },
  },
  {
    name: "Cloud",
    price: "To be announced",
    priceNote: "in development",
    blurb:
      "Push a run off your laptop onto shared infrastructure — same script, same checkpoints, without tying up your machine.",
    features: [
      "Hosted runs on shared infrastructure",
      "Checkpoints shared across a team",
      "Database and object-storage connectors",
      "Runs that outlive your session",
    ],
    cta: { label: "See how runs work", href: "/docs/hosted-runs" },
    status: { label: "In development", tone: "amber" as const },
  },
  {
    name: "Enterprise",
    price: "Talk to us",
    priceNote: "scoped per organisation",
    blurb:
      "For teams with procurement, security review or deployment requirements that need a conversation first.",
    features: [
      "Single sign-on",
      "Security and compliance review",
      "Deployment support",
      "Direct line to the team",
    ],
    cta: { label: "Contact us", href: "/contact" },
  },
];

type Cell = boolean | string;
const comparison: { label: string; desktop: Cell; cloud: Cell; enterprise: Cell }[] = [
  { label: "Checkpoints and branching", desktop: true, cloud: true, enterprise: true },
  { label: "VeraScript language", desktop: true, cloud: true, enterprise: true },
  { label: "Local CSV sources", desktop: true, cloud: true, enterprise: true },
  { label: "Runs on your machine", desktop: true, cloud: false, enterprise: true },
  { label: "Account required", desktop: false, cloud: true, enterprise: true },
  { label: "Hosted runs", desktop: false, cloud: true, enterprise: true },
  { label: "Shared checkpoint history", desktop: false, cloud: true, enterprise: true },
  { label: "Warehouse connectors", desktop: false, cloud: true, enterprise: true },
  { label: "Single sign-on", desktop: false, cloud: false, enterprise: true },
  { label: "Support", desktop: "Community", cloud: "Email", enterprise: "Direct" },
];

const faqs = [
  {
    q: "Is Desktop free forever, or free for now?",
    a: "It is free to use at launch, with the full checkpoint model and no account. We have not set a date or a condition on that changing, and if it ever does we will say so here rather than quietly.",
  },
  {
    q: "Why is there no price for Cloud?",
    a: "Because it has not been decided. Hosted runs are still in development and pricing is one of the open questions we list on the hosted runs page. Publishing a number we might change would be worse than publishing none.",
  },
  {
    q: "Do I need an account to use VeraTracer?",
    a: "Not for Desktop. It opens folders on your disk and runs locally, so there is nothing to sign in to. An account only becomes relevant once you want a run to happen somewhere other than your own machine.",
  },
  {
    q: "Where does my data go?",
    a: "For a local run, nowhere. The desktop app reads and writes files on your own disk and does not upload your data. Hosted runs will necessarily read from sources the server can reach — that difference is set out in the hosted runs documentation.",
  },
];

function CellMark({ value }: { value: Cell }) {
  if (typeof value === "string")
    return <span className="font-mono text-[12px] text-brand-muted">{value}</span>;
  return value ? (
    <Check className="mx-auto size-4 text-[#047857]" strokeWidth={2.5} />
  ) : (
    <Minus className="mx-auto size-4 text-brand-muted-2/60" strokeWidth={2} />
  );
}

export default function PricingPage() {
  return (
    <>
      <AmbientBackground />
      <div className="relative z-20">
        <Nav links={siteLinks} />

        <main className="mx-auto max-w-6xl px-5 pb-24 pt-10 md:pt-16">
          <Reveal className="mx-auto mb-14 max-w-2xl text-center">
            <span className="mb-3.5 block font-mono text-xs uppercase tracking-[0.08em] text-brand-blue">
              Pricing
            </span>
            <h1 className="mb-4 text-balance font-heading text-[clamp(32px,4vw,46px)] font-semibold leading-[1.08] tracking-tight">
              Free on your machine. Priced when it leaves it.
            </h1>
            <p className="text-pretty text-[18px] leading-relaxed text-brand-muted">
              VeraTracer Desktop is free and needs no account. Anything that
              runs on our infrastructure will be paid — we just have not set
              those numbers yet, and would rather leave them blank than guess.
            </p>
          </Reveal>

          <div
            data-stagger=""
            className="mb-16 grid grid-cols-1 gap-5 md:grid-cols-3"
          >
            {tiers.map((tier) => (
              <Reveal key={tier.name}>
                <div
                  className={`flex h-full flex-col rounded-2xl border bg-white p-7 ${
                    tier.highlight
                      ? "border-brand-blue/40 shadow-[0_14px_44px_rgba(40,108,255,0.12)]"
                      : "border-brand-line shadow-[0_10px_36px_rgba(11,31,63,0.05)]"
                  }`}
                >
                  <div className="mb-5 flex items-center justify-between">
                    <h2 className="font-heading text-lg font-semibold">
                      {tier.name}
                    </h2>
                    {tier.status && (
                      <span
                        className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] ${
                          tier.status.tone === "blue"
                            ? "border-brand-blue/25 bg-brand-blue/8 text-brand-blue"
                            : "border-[#C2410C]/25 bg-[#C2410C]/8 text-[#C2410C]"
                        }`}
                      >
                        {tier.status.label}
                      </span>
                    )}
                  </div>

                  <div className="mb-1">
                    <span className="font-heading text-[30px] font-semibold leading-none">
                      {tier.price}
                    </span>
                  </div>
                  <p className="mb-5 font-mono text-[11.5px] text-brand-muted-2">
                    {tier.priceNote}
                  </p>

                  <p className="mb-6 text-pretty text-[14.5px] leading-relaxed text-brand-muted">
                    {tier.blurb}
                  </p>

                  <ul className="mb-8 flex flex-col gap-2.5">
                    {tier.features.map((f) => (
                      <li key={f} className="flex gap-2.5 text-[14px] leading-relaxed">
                        <Check
                          className="mt-1 size-3.5 shrink-0 text-[#047857]"
                          strokeWidth={2.5}
                        />
                        <span className="text-brand-muted">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={tier.cta.href}
                    className={`group mt-auto inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-[15px] font-medium transition-all ${
                      tier.highlight
                        ? "bg-gradient-to-br from-brand-blue to-brand-indigo text-white shadow-[0_8px_24px_rgba(40,108,255,0.28)] hover:-translate-y-0.5"
                        : "border border-brand-line text-foreground hover:border-brand-blue/40 hover:bg-brand-surface-2"
                    }`}
                  >
                    {tier.cta.label}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <h2 className="mb-5 font-heading text-xl font-semibold">
              What each one includes
            </h2>
            <div className="mb-16 overflow-x-auto rounded-2xl border border-brand-line bg-white">
              <table className="w-full min-w-[560px] border-collapse text-[14px]">
                <thead>
                  <tr className="border-b border-brand-line">
                    <th className="px-5 py-3 text-left font-mono text-[10.5px] uppercase tracking-[0.07em] text-brand-muted-2">
                      Capability
                    </th>
                    {["Desktop", "Cloud", "Enterprise"].map((h) => (
                      <th
                        key={h}
                        className="px-5 py-3 text-center font-mono text-[10.5px] uppercase tracking-[0.07em] text-brand-muted-2"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row, i) => (
                    <tr
                      key={row.label}
                      className={i > 0 ? "border-t border-brand-line" : ""}
                    >
                      <td className="px-5 py-3 text-foreground">{row.label}</td>
                      <td className="px-5 py-3 text-center">
                        <CellMark value={row.desktop} />
                      </td>
                      <td className="px-5 py-3 text-center">
                        <CellMark value={row.cloud} />
                      </td>
                      <td className="px-5 py-3 text-center">
                        <CellMark value={row.enterprise} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal>
            <h2 className="mb-5 font-heading text-xl font-semibold">
              Questions
            </h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {faqs.map((f) => (
                <div
                  key={f.q}
                  className="rounded-2xl border border-brand-line bg-white p-6"
                >
                  <h3 className="mb-2 font-heading text-[15.5px] font-semibold">
                    {f.q}
                  </h3>
                  <p className="text-pretty text-[14px] leading-relaxed text-brand-muted">
                    {f.a}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <p className="mt-12 text-center text-[14px] text-brand-muted">
              Something here not answered?{" "}
              <a
                href={`mailto:${CONTACT_EMAIL.general}`}
                className="font-medium text-brand-blue underline underline-offset-2"
              >
                {CONTACT_EMAIL.general}
              </a>
            </p>
          </Reveal>
        </main>

        <Footer />
      </div>
    </>
  );
}
