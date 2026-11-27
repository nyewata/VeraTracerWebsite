"use client";

import { ArrowRight } from "lucide-react";
import { CheckpointTimeline, GutterTrack } from "./checkpoint-timeline";
import { AppleIcon } from "./os-icons";
import { LAUNCH_DATE_LONG, LAUNCH_DATE_SHORT } from "@/lib/launch";
import { rise } from "@/lib/rise";

const heroSteps = [
  { label: "Load data as raw", line: "L4" },
  { label: "Filter rows as active", line: "L5" },
  { label: "Select fields as report", line: "L6" },
  { label: "Export report", line: "L7" },
];


export function Hero() {
  return (
    <header className="relative overflow-hidden pt-16 md:pt-24">
      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-5 md:grid-cols-[1.05fr_0.95fr] md:gap-12">
        <div>
          <h1 className="mb-6 font-heading text-[clamp(36px,4.5vw,56px)] font-semibold leading-[1.06] tracking-tight">
            <span className="block">Run the analysis.</span>
            <span className="block text-brand-blue">Rewind the mistake.</span>
          </h1>

          <p className="mb-9 max-w-[480px] text-pretty text-lg leading-relaxed text-brand-muted"
          >
            VeraTracer Desktop analyzes at full speed and checkpoints every step
            automatically — so you can branch into a new approach, compare
            results side by side, and rewind the moment a hypothesis doesn&apos;t
            hold. Nothing you&apos;ve computed is ever thrown away.
          </p>

          <div className="mb-7 flex flex-wrap gap-3.5">
            <a
              href="#notify"
              className="group inline-flex items-center gap-2 rounded-lg bg-brand-blue-strong px-6 py-3.5 text-[15px] font-medium text-white shadow-[0_1px_2px_rgba(11,31,63,0.14)] transition-colors duration-200 hover:bg-brand-blue-hover"
            >
              <AppleIcon className="relative size-[18px]" />
              <span className="relative">Get notified for Mac</span>
              <span className="relative rounded-full bg-white/20 px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.04em]">
                {LAUNCH_DATE_SHORT}
              </span>
              <ArrowRight className="relative size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#checkpoints"
              className="inline-flex items-center gap-2 rounded-lg border border-brand-line bg-white px-6 py-3.5 text-[15px] font-medium text-foreground transition-colors hover:border-brand-blue/40 hover:bg-white"
            >
              See how checkpoints work
            </a>
          </div>

          <p className="font-mono text-[13px] text-brand-muted-2">
            {`Launching ${LAUNCH_DATE_LONG} on macOS · Windows and Linux to follow`}
          </p>
        </div>

        <div
          style={rise(20, 0.3, 0.8, 0.94)}
          className="relative animate-rise-in"
        >
          <div className="relative overflow-hidden rounded-xl border border-brand-line bg-white shadow-[0_2px_4px_rgba(11,31,63,0.04),0_16px_40px_rgba(11,31,63,0.08)]">
            <div className="flex items-center gap-2 border-b border-brand-line bg-brand-bg-2 px-4 py-3">
              <span className="size-2.5 rounded-full bg-[#ec6a5e]" />
              <span className="size-2.5 rounded-full bg-[#f4bf4f]" />
              <span className="size-2.5 rounded-full bg-[#61c454]" />
              <span className="ml-2.5 font-mono text-xs text-brand-muted">
                analysis.verascript
              </span>
            </div>
            <div className="flex items-start gap-3 p-4">
              <GutterTrack lines={8} start={4} end={7} />
              <div className="min-w-0 flex-1">
                <CheckpointTimeline
                  title="analysis.verascript timeline"
                  steps={heroSteps}
                  activeIndex={3}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
