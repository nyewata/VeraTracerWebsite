"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GitGraph } from "./git-graph";
import { ReversingWord } from "./reversing-word";

const EASE = [0.16, 1, 0.3, 1] as const;

export function PlatformHero() {
  return (
    <header className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28">
      <div className="relative z-10 mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-6 text-balance font-heading text-[clamp(36px,4.6vw,58px)] font-semibold leading-[1.06] tracking-tight">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05, ease: EASE }}
            >
              Every step of your analysis,
            </motion.span>
            <motion.span
              className="block bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #3B82F6 0%, #286CFF 45%, #635BFF 85%, #4F46E5 100%)",
              }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: EASE }}
            >
              kept, branchable, <ReversingWord word="reversible" />.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: EASE }}
            className="mx-auto mb-9 max-w-xl text-pretty text-lg leading-relaxed text-brand-muted"
          >
            VeraTracer is a checkpoint-based platform for data work. Write
            workflows in VeraScript, run them on your machine or in the cloud
            <a
              href="#fn-1"
              id="fnref-1"
              aria-describedby="footnotes"
              className="align-super text-[0.62em] font-semibold text-brand-blue transition-colors hover:text-brand-indigo"
            >
              1
            </a>
            , and return to any point in the run without recomputing the rest.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.44, ease: EASE }}
            className="flex flex-wrap justify-center gap-3.5"
          >
            <Link
              href="/desktop"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-br from-brand-blue to-brand-indigo px-6 py-3.5 text-[15px] font-medium text-white shadow-[0_8px_30px_rgba(40,108,255,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_40px_rgba(40,108,255,0.42)]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative">Explore VeraTracer Desktop</span>
              <ArrowRight className="relative size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/docs"
              className="inline-flex items-center gap-2 rounded-xl border border-brand-line bg-white px-6 py-3.5 text-[15px] font-medium text-foreground transition-colors hover:border-brand-blue/40 hover:bg-brand-surface-2"
            >
              Read the docs
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
          className="relative mx-auto mt-16 max-w-3xl"
        >
          <div
            aria-hidden
            className="absolute -inset-8 -z-10 rounded-[44px] bg-gradient-to-br from-brand-blue/12 via-brand-indigo/8 to-transparent blur-3xl"
          />
          <div className="overflow-hidden rounded-2xl border border-brand-line bg-white shadow-[0_24px_60px_rgba(11,31,63,0.10)]">
            <div className="flex items-center justify-between border-b border-brand-line px-5 py-3.5">
              <span className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.09em] text-brand-muted">
                analysis.verascript · checkpoint graph
              </span>
              <span className="font-mono text-[11.5px] text-brand-muted-2">
                4 branches · 11 checkpoints
              </span>
            </div>
            <div className="overflow-x-auto py-3">
              <div className="min-w-[520px]">
                <GitGraph />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
