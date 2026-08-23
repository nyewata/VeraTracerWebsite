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

          <div className="flex flex-col justify-center border-t border-brand-line bg-brand-bg-2 px-8 py-10 md:border-l md:border-t-0">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.07em] text-brand-muted-2">
                Run log
              </span>
              <span className="font-mono text-[10.5px] text-brand-muted-2">
                0.32s total
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              {lines.map((line, i) => (
                <motion.div
                  key={line.path}
                  className="flex items-center gap-3 rounded-lg border border-brand-line bg-white px-3 py-2 font-mono text-[12.5px]"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: i * 0.14 }}
                >
                  <motion.span
                    className="flex size-4 shrink-0 items-center justify-center rounded-full bg-[#047857]/12 text-[9px] text-[#047857]"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{
                      delay: i * 0.14 + 0.2,
                      type: "spring",
                      stiffness: 400,
                      damping: 15,
                    }}
                  >
                    ✓
                  </motion.span>
                  <span className="min-w-0 flex-1 truncate text-foreground">
                    {line.path}
                  </span>
                  <span className="shrink-0 tabular-nums text-brand-muted-2">
                    {line.t}
                  </span>
                </motion.div>
              ))}
            </div>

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
