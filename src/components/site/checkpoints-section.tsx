"use client";

import { GitBranch, History, Save } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./reveal";
import { GitGraph } from "./git-graph";

const features = [
  {
    icon: Save,
    title: "Automatic checkpoints",
    body: "Every transform, filter, and join is saved as its own restore point — no manual “save version” step required.",
  },
  {
    icon: GitBranch,
    title: "Branch freely",
    body: "Try a second approach without touching the first. Compare both branches' results side by side before you commit.",
  },
  {
    icon: History,
    title: "Instant rewind",
    body: "Jump back to any checkpoint in one click. The engine restores state — it doesn't replay the whole pipeline.",
  },
];

export function CheckpointsSection() {
  return (
    <section id="checkpoints" className="bg-brand-bg-2 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mb-14 max-w-xl">
          <span className="mb-3.5 block font-mono text-xs uppercase tracking-[0.08em] text-brand-blue">
            Checkpoints
          </span>
          <h2 className="mb-4 text-balance font-heading text-[clamp(28px,3.4vw,40px)] font-semibold leading-[1.15]">
            Every run is a checkpoint you can return to
          </h2>
          <p className="text-pretty text-[17px] leading-relaxed text-brand-muted">
            Think of your analysis like a repository. VeraTracer Desktop saves state
            automatically as you work, lets you branch off to try a different
            approach, and rewinds instantly the moment a hypothesis doesn&apos;t
            hold — no re-running the whole pipeline from scratch.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="overflow-hidden rounded-2xl border border-brand-line bg-white shadow-[0_10px_40px_rgba(11,31,63,0.06)]">
            <div className="flex items-center justify-between border-b border-brand-line px-5 py-3.5">
              <span className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.09em] text-brand-muted">
                analysis.verascript · checkpoint graph
              </span>
              <span className="font-mono text-[11.5px] text-brand-muted-2">
                4 branches · 11 checkpoints
              </span>
            </div>
            <div className="overflow-x-auto py-3">
              <div className="min-w-[520px]">
                <GitGraph />
              </div>
            </div>
          </div>
        </Reveal>

        <Stagger className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-brand-line bg-brand-line md:grid-cols-3">
          {features.map(({ icon: Icon, title, body }) => (
            <StaggerItem key={title}>
              <div className="group h-full bg-white p-8 transition-colors duration-300 hover:bg-brand-surface-2">
                <div className="mb-5 flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-brand-blue to-brand-indigo transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <Icon className="size-5 text-white" strokeWidth={2.25} />
                </div>
                <h4 className="mb-2.5 font-heading text-base font-semibold">
                  {title}
                </h4>
                <p className="text-pretty text-sm leading-relaxed text-brand-muted">
                  {body}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
