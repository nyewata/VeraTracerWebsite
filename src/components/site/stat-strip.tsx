"use client";

import { AnimatedCounter } from "./animated-counter";
import { Stagger, StaggerItem } from "./reveal";

const stats = [
  { value: 0.4, suffix: "s", decimals: 1, label: "median query, 40M rows" },
  { value: null, display: "∞", label: "checkpoints per project" },
  { value: 0, label: "results lost to a bad rewrite" },
  { value: 1, label: "click to branch or rewind" },
] as const;

export function StatStrip() {
  return (
    <div className="relative z-10 border-y border-brand-line bg-brand-bg-2/60 backdrop-blur-sm">
      <Stagger className="mx-auto flex max-w-6xl flex-wrap justify-between gap-6 px-5 py-7">
        {stats.map((stat) => (
          <StaggerItem
            key={stat.label}
            className="flex items-baseline gap-2 font-mono text-sm text-brand-muted"
          >
            <b className="text-xl font-semibold text-foreground">
              {stat.value === null ? (
                stat.display
              ) : (
                <AnimatedCounter
                  value={stat.value}
                  suffix={"suffix" in stat ? stat.suffix ?? "" : ""}
                  decimals={"decimals" in stat ? stat.decimals ?? 0 : 0}
                />
              )}
            </b>
            {stat.label}
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}
