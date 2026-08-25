import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GitGraph } from "./git-graph";
import { ReversingWord } from "./reversing-word";
import { rise } from "@/lib/rise";

export function PlatformHero() {
  return (
    <header className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28">
      <div className="relative z-10 mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-6 text-balance font-heading text-[clamp(36px,4.6vw,58px)] font-semibold leading-[1.06] tracking-tight">
            <span className="block animate-rise-in" style={rise(24, 0.05)}>
              Every step of your analysis,
            </span>
            <span
              className="block animate-rise-in bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #3B82F6 0%, #286CFF 45%, #635BFF 85%, #4F46E5 100%)",
                ...rise(24, 0.18),
              }}
            >
              kept, branchable, <ReversingWord word="reversible" />.
            </span>
          </h1>

          <p
            style={rise(16, 0.32, 0.6)}
            className="mx-auto mb-9 max-w-xl animate-rise-in text-pretty text-lg leading-relaxed text-brand-muted"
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
          </p>

          <div
            style={rise(16, 0.44, 0.6)}
            className="flex animate-rise-in flex-wrap justify-center gap-3.5"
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
          </div>
        </div>

        <div
          style={rise(28, 0.5, 0.8)}
          className="relative mx-auto mt-16 max-w-3xl animate-rise-in"
        >
          {/* See hero.tsx: an unblurred halo, for the same mobile-rasterisation
              reason. */}
          <div
            aria-hidden
            className="absolute -inset-8 -z-10 rounded-[44px]"
            style={{
              background:
                "radial-gradient(65% 65% at 28% 22%, rgba(40,108,255,0.14), rgba(99,91,255,0.09) 48%, transparent 76%)",
            }}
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
        </div>
      </div>
    </header>
  );
}
