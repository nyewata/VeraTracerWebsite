"use client";

import Link from "next/link";
import { ArrowUpRight, Cloud, Database, Monitor, Code2 } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./reveal";
import { LAUNCH_DATE_LONG } from "@/lib/launch";

const surfaces = [
  {
    id: "desktop",
    icon: Monitor,
    eyebrow: "Desktop",
    title: "VeraTracer Desktop",
    body: "A native workspace for writing, inspecting and running VeraScript. Checkpoint gutter, branch history, results, profile tables and console in one window.",
    href: "/desktop",
    cta: "Explore Desktop",
    status: `macOS ${LAUNCH_DATE_LONG} · Windows and Linux to follow`,
  },
  {
    id: "verascript",
    icon: Code2,
    eyebrow: "Language",
    title: "VeraScript",
    body: "A small, readable language for data workflows. Each statement is a step, and every step you name becomes a checkpoint you can return to.",
    href: "/docs/verascript",
    cta: "Read the reference",
    status: "load.csv · filter · select · export.csv",
  },
  {
    id: "cloud",
    icon: Cloud,
    eyebrow: "Cloud",
    title: "Hosted runs",
    body: "Push a workflow off your laptop and run it on shared infrastructure — same script, same checkpoints, without tying up your machine.",
    href: "/docs/hosted-runs",
    cta: "See how runs work",
    status: "In development",
  },
  {
    id: "connectors",
    icon: Database,
    eyebrow: "Connectors",
    title: "Data sources",
    body: "Read from local files, object storage and databases through one connection model, so a workflow does not change when its source does.",
    href: "/docs",
    cta: "Browse connectors",
    status: "In development",
  },
];

export function PlatformSurfaces() {
  return (
    <section id="platform" className="bg-brand-bg-2 py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mb-14 max-w-xl">
          <span className="mb-3.5 block font-mono text-xs uppercase tracking-[0.08em] text-brand-blue">
            Platform
          </span>
          <h2 className="mb-4 text-balance font-heading text-[clamp(28px,3.4vw,40px)] font-semibold leading-[1.15]">
            More than a desktop app
          </h2>
          <p className="text-pretty text-[17px] leading-relaxed text-brand-muted">
            VeraTracer is the language, the runtime and the surfaces around
            them. The desktop app is where most people start — it is not where
            the platform ends.
          </p>
        </Reveal>

        <Stagger className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {surfaces.map(({ id, icon: Icon, eyebrow, title, body, href, cta, status }) => (
            <StaggerItem key={id}>
              <Link
                href={href}
                id={id}
                className="group flex h-full scroll-mt-6 flex-col rounded-2xl border border-brand-line bg-white p-8 shadow-[0_10px_36px_rgba(11,31,63,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-blue/30 hover:shadow-[0_16px_44px_rgba(11,31,63,0.09)]"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-brand-blue to-brand-indigo transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="size-5 text-white" strokeWidth={2.25} />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-brand-muted-2">
                    {eyebrow}
                  </span>
                </div>

                <h3 className="mb-2.5 font-heading text-xl font-semibold">
                  {title}
                </h3>
                <p className="mb-6 text-pretty text-[15px] leading-relaxed text-brand-muted">
                  {body}
                </p>

                <div className="mt-auto flex items-end justify-between gap-4">
                  <span className="font-mono text-[11.5px] text-brand-muted-2">
                    {status}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand-blue">
                    {cta}
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
