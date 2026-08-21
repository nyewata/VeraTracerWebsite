"use client";

import Image from "next/image";
import { Reveal } from "./reveal";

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
            <div
              aria-hidden
              className="absolute -inset-8 -z-10 rounded-[44px] bg-gradient-to-br from-brand-blue/10 via-brand-indigo/6 to-transparent blur-3xl"
            />
            <Image
              src="/app-screenshot.png"
              alt="VeraDesktop showing the explorer, VeraScript editor with a checkpoint range selected in the gutter, and the checkpoint metadata inspector"
              width={2784}
              height={1824}
              priority={false}
              className="w-full rounded-2xl"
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
      </div>
    </section>
  );
}
