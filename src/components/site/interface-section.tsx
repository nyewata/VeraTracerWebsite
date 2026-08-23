"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./reveal";
import { TableMode } from "./table-mode";

const callouts = [
  {
    title: "Checkpoint gutter",
    body: "Drag the endpoints to pick exactly which range of your script re-runs.",
  },
  {
    title: "Checkpoint metadata",
    body: "Rows, columns, duration, and the delta against the previous checkpoint.",
  },
  {
    title: "Results, profile, console",
    body: "Every panel reads from the checkpoint you have selected — nothing goes stale.",
  },
];

export function InterfaceSection() {
  return (
    <section id="interface" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mb-14 max-w-xl">
          <span className="mb-3.5 block font-mono text-xs uppercase tracking-[0.08em] text-brand-blue">
            Interface
          </span>
          <h2 className="mb-4 text-balance font-heading text-[clamp(28px,3.4vw,40px)] font-semibold leading-[1.15]">
            An interface that stays out of your way
          </h2>
          <p className="text-pretty text-[17px] leading-relaxed text-brand-muted">
            Editor, checkpoint history, and live results share one window —
            so switching between writing a transform and reading its output
            never breaks your focus.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative">
            <Image
              src="/app-screenshot.png"
              alt="VeraTracer Desktop showing the explorer, VeraScript editor with a checkpoint range selected in the gutter, and the checkpoint metadata inspector"
              width={2560}
              height={1600}
              priority={false}
              className="w-full rounded-xl border border-brand-line"
              sizes="(max-width: 768px) 100vw, 1100px"
            />
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {callouts.map((c, i) => (
            <Reveal key={c.title} delay={0.1 + i * 0.08}>
              <h4 className="mb-2 font-heading text-base font-semibold">
                {c.title}
              </h4>
              <p className="text-pretty text-sm leading-relaxed text-brand-muted">
                {c.body}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-16">
            <h3 className="mb-2 font-heading text-xl font-semibold">
              Table mode: command it, don&apos;t type it
            </h3>
            <p className="mb-6 max-w-xl text-pretty text-[15px] leading-relaxed text-brand-muted">
              Build a workflow from the results table and VeraTracer writes the
              VeraScript for you. The file stays the source of truth, so
              anything you click can still be edited by hand afterwards.
            </p>
            <TableMode />
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <Link
            href="/docs/interface"
            className="group mt-10 inline-flex items-center gap-2 text-sm font-medium text-brand-blue"
          >
            Take the full interface tour
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
