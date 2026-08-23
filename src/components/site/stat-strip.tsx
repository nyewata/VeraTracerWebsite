"use client";

import { Stagger, StaggerItem } from "./reveal";

/**
 * Facts about how the product works, not performance claims. The previous
 * numbers ("0.4s median query, 40M rows") were invented — there are no
 * published benchmarks to stand behind, and a pre-launch site is the worst
 * place to put a figure nobody can check.
 */
const stats = [
  {
    value: "Every",
    label: "step is a checkpoint",
    detail: "discovered from your script, not declared",
  },
  {
    value: "1",
    label: "click to rewind",
    detail: "state is restored, not replayed",
  },
  {
    value: "0",
    label: "accounts required",
    detail: "runs entirely on your machine",
  },
];

export function StatStrip() {
  return (
    <div className="relative z-10 border-y border-brand-line bg-brand-bg-2/60">
      <Stagger className="mx-auto grid max-w-6xl grid-cols-2 gap-x-8 gap-y-7 px-5 py-9 md:grid-cols-3">
        {stats.map((stat) => (
          <StaggerItem key={stat.label}>
            <div className="flex items-baseline gap-1.5">
              <span className="font-heading text-[26px] font-semibold leading-none text-foreground">
                {stat.value}
              </span>
              <span className="text-[15px] font-medium text-foreground">
                {stat.label}
              </span>
            </div>
            <p className="mt-1.5 font-mono text-[11.5px] leading-relaxed text-brand-muted-2">
              {stat.detail}
            </p>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}
