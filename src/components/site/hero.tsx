"use client";

import { ArrowRight } from "lucide-react";
import { CheckpointTimeline, GutterTrack } from "./checkpoint-timeline";
import { AppleIcon } from "./os-icons";
import { LAUNCH_DATE_LONG, LAUNCH_DATE_SHORT } from "@/lib/launch";
import { TiltCard } from "./tilt-card";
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
            <span className="block animate-rise-in" style={rise(24, 0.1)}>
              Run the analysis.
            </span>
            <span
              className="block animate-rise-in bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #3B82F6 0%, #286CFF 45%, #635BFF 85%, #4F46E5 100%)",
                ...rise(24, 0.22),
              }}
            >
              Rewind the mistake.
            </span>
          </h1>

          <p
            style={rise(16, 0.36, 0.6)}
            className="mb-9 max-w-[480px] animate-rise-in text-pretty text-lg leading-relaxed text-brand-muted"
          >
            VeraTracer Desktop analyzes at full speed and checkpoints every step
            automatically — so you can branch into a new approach, compare
            results side by side, and rewind the moment a hypothesis doesn&apos;t
            hold. Nothing you&apos;ve computed is ever thrown away.
          </p>

          <div
            style={rise(16, 0.48, 0.6)}
            className="mb-7 flex animate-rise-in flex-wrap gap-3.5"
          >
            <a
              href="#notify"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-br from-brand-blue to-brand-indigo px-6 py-3.5 text-[15px] font-medium text-white shadow-[0_8px_30px_rgba(40,108,255,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_40px_rgba(40,108,255,0.42)]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <AppleIcon className="relative size-[18px]" />
              <span className="relative">Download for Mac</span>
              <span className="relative rounded-full bg-white/20 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em]">
                {LAUNCH_DATE_SHORT}
              </span>
              <ArrowRight className="relative size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#checkpoints"
              className="inline-flex items-center gap-2 rounded-xl border border-brand-line bg-white/60 px-6 py-3.5 text-[15px] font-medium text-foreground transition-colors hover:border-brand-blue/40 hover:bg-white"
            >
              See how checkpoints work
            </a>
          </div>

          <p
            style={rise(0, 0.6, 0.6)}
            className="animate-rise-in font-mono text-[13px] text-brand-muted-2"
          >
            {`Launching ${LAUNCH_DATE_LONG} on macOS · Windows and Linux to follow`}
          </p>
        </div>

        <div
          style={rise(20, 0.3, 0.8, 0.94)}
          className="relative animate-rise-in"
        >
          {/* An unblurred gradient halo: `blur-3xl` here cost a ~43MB offscreen
              buffer at mobile DPR to produce what is, behind an opaque card,
              only a soft edge glow. */}
          <div
            aria-hidden
            className="absolute -inset-10 -z-10 rounded-[40px]"
            style={{
              background:
                "radial-gradient(65% 65% at 28% 22%, rgba(40,108,255,0.16), rgba(99,91,255,0.09) 48%, transparent 76%)",
            }}
          />
          <TiltCard className="group relative overflow-hidden rounded-2xl border border-brand-line bg-white shadow-[0_30px_70px_rgba(11,31,63,0.12)]">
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
          </TiltCard>
        </div>
      </div>
    </header>
  );
}
