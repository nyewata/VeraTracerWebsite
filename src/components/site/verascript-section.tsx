"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./reveal";

type Seg = { kind: "cm" | "kw" | "fn" | "str" | "plain"; text: string };

const code: Seg[][] = [
  [{ kind: "cm", text: "// Retention report: active customers only." }],
  [{ kind: "plain", text: "" }],
  [
    { kind: "kw", text: "let" },
    { kind: "plain", text: " raw = " },
    { kind: "fn", text: "load.csv" },
    { kind: "plain", text: "(" },
    { kind: "str", text: '"data/customers.csv"' },
    { kind: "plain", text: ")" },
  ],
  [
    { kind: "kw", text: "let" },
    { kind: "plain", text: " active = " },
    { kind: "fn", text: "filter" },
    { kind: "plain", text: "(raw, status, " },
    { kind: "str", text: '"active"' },
    { kind: "plain", text: ")" },
  ],
  [
    { kind: "kw", text: "let" },
    { kind: "plain", text: " report = " },
    { kind: "fn", text: "select" },
    { kind: "plain", text: "(active, [id, name, region])" },
  ],
  [
    { kind: "fn", text: "export.csv" },
    { kind: "plain", text: "(report, " },
    { kind: "str", text: '"data/active-customers.csv"' },
    { kind: "plain", text: ")" },
  ],
];

const codeColor: Record<Seg["kind"], string> = {
  cm: "text-brand-muted-2",
  kw: "text-[#315da8]",
  fn: "text-[#12376f] font-medium",
  str: "text-[#285287]",
  plain: "text-foreground",
};

const points = [
  {
    title: "Every named step is a checkpoint",
    body: "VeraTracer reads your script and turns each step into a restore point. You never write checkpoint bookkeeping by hand.",
  },
  {
    title: "Re-run only the range you changed",
    body: "Pick a start and end checkpoint in the gutter. Everything outside that range keeps its computed state.",
  },
  {
    title: "Same script, anywhere it runs",
    body: "A workflow behaves the same on your laptop as it does on hosted infrastructure — the checkpoints travel with it.",
  },
];

export function VeraScriptSection() {
  return (
    <section id="language" className="scroll-mt-6 bg-white pb-14 pt-24 md:pb-16 md:pt-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-5 md:grid-cols-2 md:gap-16">
        <Reveal>
          <span className="mb-3.5 block font-mono text-xs uppercase tracking-[0.08em] text-brand-blue">
            VeraScript
          </span>
          <h2 className="mb-4 text-balance font-heading text-[clamp(28px,3.4vw,40px)] font-semibold leading-[1.15]">
            A workflow you can read out loud
          </h2>
          <p className="mb-8 text-pretty text-[17px] leading-relaxed text-brand-muted">
            VeraScript keeps one idea per line. Load something, narrow it,
            shape it, send it somewhere. There is no orchestration layer to
            learn before you can move data.
          </p>

          <Stagger className="mb-8 flex flex-col gap-5">
            {points.map((p) => (
              <StaggerItem key={p.title}>
                <h3 className="mb-1 font-heading text-[15px] font-semibold">
                  {p.title}
                </h3>
                <p className="text-pretty text-sm leading-relaxed text-brand-muted">
                  {p.body}
                </p>
              </StaggerItem>
            ))}
          </Stagger>

          <Link
            href="/docs/verascript"
            className="group inline-flex items-center gap-2 text-sm font-medium text-brand-blue"
          >
            Read the VeraScript reference
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="overflow-hidden rounded-2xl border border-brand-line bg-white shadow-[0_20px_50px_rgba(11,31,63,0.08)]">
            <div className="flex items-center gap-2 border-b border-brand-line bg-brand-bg-2 px-4 py-3">
              <span className="size-2.5 rounded-full bg-[#ec6a5e]" />
              <span className="size-2.5 rounded-full bg-[#f4bf4f]" />
              <span className="size-2.5 rounded-full bg-[#61c454]" />
              <span className="ml-2.5 font-mono text-xs text-brand-muted">
                analysis.verascript
              </span>
            </div>
            <div className="overflow-x-auto p-6">
              <div className="min-w-[320px] font-mono text-[13px] leading-[2]">
                {code.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                    className="flex gap-4"
                  >
                    <span className="w-4 shrink-0 select-none text-right text-[11px] text-brand-muted-2">
                      {i + 1}
                    </span>
                    <span className="whitespace-pre">
                      {line.map((seg, j) => (
                        <span key={j} className={codeColor[seg.kind]}>
                          {seg.text}
                        </span>
                      ))}
                      {line.length === 0 && " "}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
