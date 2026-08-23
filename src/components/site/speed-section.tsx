"use client";

import { motion } from "framer-motion";
import { Reveal, Stagger, StaggerItem } from "./reveal";

const lines = [
  { t: "00.04s", path: "import cohort_churn.csv" },
  { t: "00.11s", path: "join → billing_events" },
  { t: "00.09s", path: "filter status = 'active'" },
  { t: "00.06s", path: "group_by(region, plan)" },
  { t: "00.02s", path: "checkpoint saved · cleaned_v2" },
];

const features = [
  "Vectorized execution across all cores",
  "Incremental re-run — only changed steps recompute",
  "Streams results as they're ready, not after",
];

export function SpeedSection() {
  return (
    <section id="speed" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mb-16 max-w-xl">
          <span className="mb-3.5 block font-mono text-xs uppercase tracking-[0.08em] text-brand-blue">
            Speed
          </span>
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
          <Reveal className="flex flex-col justify-center p-10 md:p-12">
            <h3 className="mb-3.5 font-heading text-2xl font-semibold">
              Full speed, full history
            </h3>
            <p className="mb-6 leading-relaxed text-brand-muted">
              Every run executes against an in-memory columnar engine, so
              even multi-join queries over tens of millions of rows return
              before you&apos;ve moved your hand to the next key.
            </p>
            <Stagger className="flex flex-col gap-2.5">
              {features.map((f) => (
                <StaggerItem
                  key={f}
                  className="flex items-center gap-2.5 font-mono text-[13px] text-brand-muted"
                >
                  <span className="text-brand-blue">→</span>
                  {f}
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>

          <div className="flex flex-col justify-center border-t border-[#24344a] bg-[#111b28] px-8 py-10 md:border-l md:border-t-0">
            <div className="flex flex-col gap-3.5 font-mono text-[13px]">
              {lines.map((line, i) => (
                <motion.div
                  key={line.path}
                  className="flex items-center gap-3.5 text-[#5c7291]"
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: i * 0.18 }}
                >
                  <span className="min-w-16 text-[#5c7291]">{line.t}</span>
                  <motion.span
                    className="text-[#5b9bf8]"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: i * 0.18 + 0.25, type: "spring", stiffness: 400, damping: 15 }}
                  >
                    ✓
                  </motion.span>
                  <span className="text-[#dce6f2]">{line.path}</span>
                </motion.div>
              ))}
              <motion.span
                className="ml-[76px] inline-block h-4 w-1.5 bg-[#5b9bf8] animate-caret"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: lines.length * 0.18 + 0.4 }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
