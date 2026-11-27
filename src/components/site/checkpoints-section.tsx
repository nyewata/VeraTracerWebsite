"use client";

import { GitBranch, History, Save } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./reveal";
import { CheckpointDemo } from "./checkpoint-demo";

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
    <section id="checkpoints" className="bg-brand-bg-2 py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mb-14 max-w-xl">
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

        <Reveal>
          <CheckpointDemo />
        </Reveal>

        <Stagger className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-brand-line bg-brand-line md:grid-cols-3">
          {features.map(({ icon: Icon, title, body }) => (
            <StaggerItem key={title}>
              <div className="group h-full bg-white p-8 transition-colors duration-300 hover:bg-brand-surface-2">
                <div className="mb-4 flex text-brand-blue">
                  <Icon className="size-5" strokeWidth={1.75} />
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
