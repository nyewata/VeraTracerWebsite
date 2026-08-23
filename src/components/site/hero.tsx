"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CheckpointTimeline, GutterTrack } from "./checkpoint-timeline";
import { AppleIcon } from "./os-icons";
import { LAUNCH_DATE_LONG, LAUNCH_DATE_SHORT } from "@/lib/launch";
import { TiltCard } from "./tilt-card";

const heroSteps = [
  { label: "Load data as raw", line: "L4" },
  { label: "Filter rows as active", line: "L5" },
  { label: "Select fields as report", line: "L6" },
  { label: "Export report", line: "L7" },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <header className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32">
      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-5 md:grid-cols-[1.05fr_0.95fr] md:gap-12">
        <div>
          <h1 className="mb-6 font-heading text-[clamp(36px,4.5vw,56px)] font-semibold leading-[1.06] tracking-tight">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            >
              Run the analysis.
            </motion.span>
            <motion.span
              className="block bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #3B82F6 0%, #286CFF 45%, #635BFF 85%, #4F46E5 100%)",
              }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22, ease: EASE }}
            >
              Rewind the mistake.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36, ease: EASE }}
            className="mb-9 max-w-[480px] text-pretty text-lg leading-relaxed text-brand-muted"
          >
            VeraTracer Desktop analyzes at full speed and checkpoints every step
            automatically — so you can branch into a new approach, compare
            results side by side, and rewind the moment a hypothesis doesn&apos;t
            hold. Nothing you&apos;ve computed is ever thrown away.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.48, ease: EASE }}
            className="mb-7 flex flex-wrap gap-3.5"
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
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="font-mono text-[13px] text-brand-muted-2"
          >
            {`Launching ${LAUNCH_DATE_LONG} on macOS · Windows and Linux to follow`}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
          className="relative"
        >
          <div
            aria-hidden
            className="absolute -inset-10 -z-10 rounded-[40px] bg-gradient-to-br from-brand-blue/14 via-brand-indigo/8 to-transparent blur-3xl"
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
                  delay={0.3}
                />
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </header>
  );
}
