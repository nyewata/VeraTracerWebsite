"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;
const ROW_H = 42;

export type TimelineStep = {
  label: string;
  line: string;
  muted?: boolean;
};

export function CheckpointTimeline({
  title,
  steps,
  activeIndex,
  delay = 0,
}: {
  title: string;
  steps: TimelineStep[];
  activeIndex: number;
  delay?: number;
}) {
  return (
    <div className="w-full">
      <div className="flex items-baseline justify-between px-5 pb-4 pt-5">
        <span className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.09em] text-brand-muted">
          {title}
        </span>
        <span className="font-mono text-[11.5px] text-brand-muted-2">
          {steps.length}
        </span>
      </div>

      <div className="relative pb-3">
        {/* one continuous rail behind the nodes, so segments can never disconnect */}
        <motion.span
          aria-hidden
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay, ease: EASE }}
          className="absolute w-[2px] origin-top bg-brand-blue/55"
          style={{
            left: 20 + 7,
            top: ROW_H / 2,
            height: (steps.length - 1) * ROW_H,
          }}
        />

        {steps.map((step, i) => {
          const isActive = i === activeIndex;

          return (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: delay + i * 0.09, ease: EASE }}
              className={`relative flex items-center gap-4 px-5 ${
                isActive ? "bg-brand-blue/7" : ""
              }`}
              style={{ height: ROW_H }}
            >
              <span className="relative z-10 flex w-3.5 shrink-0 justify-center">
                <span
                  className={`flex size-3.5 items-center justify-center rounded-full border-2 bg-white transition-colors ${
                    isActive ? "border-brand-blue" : "border-brand-blue/55"
                  }`}
                >
                  <span
                    className={`size-1.5 rounded-full ${
                      isActive ? "bg-brand-blue" : "bg-brand-blue/75"
                    }`}
                  />
                </span>
              </span>

              <span
                className={`flex-1 truncate text-[14.5px] ${
                  isActive
                    ? "font-medium text-foreground"
                    : step.muted
                      ? "text-brand-muted-2"
                      : "text-brand-muted"
                }`}
              >
                {step.label}
              </span>

              <span className="shrink-0 font-mono text-[12.5px] text-brand-muted-2">
                {step.line}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export function GutterTrack({
  lines,
  start,
  end,
}: {
  lines: number;
  start: number;
  end: number;
}) {
  const rowH = 28;
  return (
    <div className="relative flex w-11 shrink-0 flex-col items-center rounded-xl bg-brand-bg-2 py-3">
      <motion.span
        aria-hidden
        initial={{ scaleY: 0, opacity: 0 }}
        whileInView={{ scaleY: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: 0.25, ease: EASE }}
        className="absolute left-1/2 w-[26px] origin-top -translate-x-1/2 rounded-full bg-brand-blue"
        style={{
          top: 12 + (start - 1) * rowH,
          height: (end - start + 1) * rowH,
        }}
      />

      {Array.from({ length: lines }, (_, i) => {
        const n = i + 1;
        const inRange = n >= start && n <= end;
        return (
          <span
            key={n}
            className="relative z-10 flex w-full items-center justify-center"
            style={{ height: rowH }}
          >
            <span
              className={`font-mono text-[12px] ${
                inRange ? "font-semibold text-white" : "text-brand-muted-2"
              }`}
            >
              {n}
            </span>
          </span>
        );
      })}

      {[start, end].map((n, idx) => (
        <motion.span
          key={n}
          aria-hidden
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{
            delay: 0.6 + idx * 0.1,
            type: "spring",
            stiffness: 420,
            damping: 18,
          }}
          className="absolute left-1/2 z-20 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3.5px] border-brand-blue bg-white"
          style={{
            top: idx === 0 ? 12 + (start - 1) * rowH : 12 + end * rowH,
          }}
        />
      ))}
    </div>
  );
}
