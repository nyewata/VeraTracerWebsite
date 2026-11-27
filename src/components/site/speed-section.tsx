"use client";

import { Check } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./reveal";

const lines = [
  { t: "00.04s", path: "load cohort_churn.csv" },
  { t: "00.11s", path: "join billing_events on account" },
  { t: "00.09s", path: "filter status == \"active\"" },
  { t: "00.06s", path: "summarize by region, plan" },
  { t: "00.02s", path: "checkpoint saved · cleaned_v2" },
];

const features = [
  "Vectorized execution across all cores",
  "Incremental re-run — only changed steps recompute",
  "Streams results as they're ready, not after",
];

export function SpeedSection() {
  return (
    <section id="speed" className="py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mb-16 max-w-xl">
          <h2 className="mb-4 text-balance font-heading text-[clamp(28px,3.4vw,40px)] font-semibold leading-[1.15]">
            Built for the moment you&apos;d normally wait
          </h2>
          <p className="text-pretty text-[17px] leading-relaxed text-brand-muted">
            VeraTracer Desktop&apos;s engine is written to keep pace with how you actually
            think — run a transform, see it applied, run the next one. No
            spinner between the idea and the result.
          </p>
        </Reveal>

        <div className="grid overflow-hidden rounded-2xl border border-brand-line bg-brand-surface md:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="flex min-w-0 flex-col justify-center p-6 sm:p-10 md:p-12">
            <h3 className="mb-3.5 font-heading text-2xl font-semibold">
              Full speed, full history
            </h3>
            <p className="mb-6 leading-relaxed text-brand-muted">
              Every run streams through a columnar engine on all your cores.
              On a laptop, five million rows load in about a second and a
              half, and a join across them finishes in about two.
            </p>
            <Stagger className="flex flex-col gap-2.5">
              {features.map((f) => (
                <StaggerItem
                  key={f}
                  className="flex items-center gap-2.5 font-mono text-[13px] text-brand-muted"
                >
                  <span className="text-brand-blue" aria-hidden>→</span>
                  {f}
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>

          <div className="flex min-w-0 flex-col justify-center border-t border-brand-line bg-brand-bg-2 px-4 py-8 sm:px-8 sm:py-10 md:border-l md:border-t-0">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.07em] text-brand-muted-2">
                Run log
              </span>
              <span className="font-mono text-[11px] text-brand-muted-2">
                0.32s total
              </span>
            </div>

            <Stagger className="flex flex-col gap-1.5">
              {lines.map((line) => (
                <div
                  key={line.path}
                  className="reveal flex items-center gap-3 rounded-lg border border-brand-line bg-white px-3 py-2 font-mono text-[12.5px] [--rise-x:-10px] [--rise-y:0px]"
                >
                  <span className="pop-in flex size-4 shrink-0 items-center justify-center rounded-full bg-[#047857]/12 text-[#047857]">
                    <Check className="size-2.5" strokeWidth={3} aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1 truncate text-foreground">
                    {line.path}
                  </span>
                  <span className="shrink-0 tabular-nums text-brand-muted-2">
                    {line.t}
                  </span>
                </div>
              ))}
            </Stagger>

            <div className="mt-4 flex items-center gap-2 font-mono text-[11px] text-brand-muted-2">
              <span className="inline-block size-1.5 rounded-full bg-[#047857]" />
              5 checkpoints saved · nothing recomputed
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
