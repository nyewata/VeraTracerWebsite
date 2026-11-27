import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GitGraph } from "./git-graph";
import { rise } from "@/lib/rise";

export function PlatformHero() {
  return (
    <header className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28">
      <div className="relative z-10 mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-6 text-balance font-heading text-[clamp(36px,4.6vw,58px)] font-semibold leading-[1.06] tracking-tight">
            <span className="block">Every step of your analysis,</span>
            <span className="block text-brand-blue">kept, branchable, reversible.</span>
          </h1>

          <p className="mx-auto mb-9 max-w-xl text-pretty text-lg leading-relaxed text-brand-muted"
          >
            VeraTracer is a checkpoint-based platform for data work. Write
            workflows in VeraScript, run them on your machine or in the cloud
            <a
              href="#fn-1"
              id="fnref-1"
              aria-describedby="footnotes"
              className="align-super text-[0.62em] font-semibold text-brand-blue-strong transition-colors hover:text-brand-blue-hover"
            >
              1
            </a>
            , and return to any point in the run without recomputing the rest.
          </p>

          <div className="flex flex-wrap justify-center gap-3.5">
            <Link
              href="/desktop"
              className="group inline-flex items-center gap-2 rounded-lg bg-brand-blue-strong px-6 py-3.5 text-[15px] font-medium text-white shadow-[0_1px_2px_rgba(11,31,63,0.14)] transition-colors duration-200 hover:bg-brand-blue-hover"
            >
              <span className="relative">Explore VeraTracer Desktop</span>
              <ArrowRight className="relative size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/docs"
              className="inline-flex items-center gap-2 rounded-lg border border-brand-line bg-white px-6 py-3.5 text-[15px] font-medium text-foreground transition-colors hover:border-brand-blue/40 hover:bg-brand-surface-2"
            >
              Read the docs
            </Link>
          </div>
        </div>

        <div
          style={rise(28, 0.5, 0.8)}
          className="relative mx-auto mt-16 max-w-3xl animate-rise-in"
        >
          <div className="overflow-hidden rounded-xl border border-brand-line bg-white shadow-[0_2px_4px_rgba(11,31,63,0.04),0_16px_40px_rgba(11,31,63,0.08)]">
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
        </div>
      </div>
    </header>
  );
}
