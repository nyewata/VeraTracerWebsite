"use client";

import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { Reveal } from "./reveal";

export function PlatformCta() {
  return (
    <section className="pb-24 pt-2 md:pb-28 md:pt-4">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="rounded-2xl bg-brand-blue-strong px-6 py-16 text-center md:px-14 md:py-20">

            <h2 className="mx-auto mb-4 max-w-xl text-balance font-heading text-[clamp(26px,3vw,36px)] font-semibold text-white">
              Start with the desktop app. Grow into the platform.
            </h2>
            <p className="mx-auto mb-9 max-w-md text-pretty text-white/90">
              VeraTracer Desktop is free to try, with full checkpoint history
              and no account required.
            </p>
            <div className="flex flex-wrap justify-center gap-3.5">
              <Link
                href="/desktop"
                className="group inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-[15px] font-medium text-brand-blue-strong shadow-[0_1px_2px_rgba(11,31,63,0.14)] transition-colors duration-200 hover:bg-brand-blue-soft"
              >
                <span className="relative">Get VeraTracer Desktop</span>
                <ArrowRight className="relative size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/docs"
                className="inline-flex items-center gap-2.5 rounded-lg border border-white/30 px-6 py-3.5 text-[15px] font-medium text-white transition-colors hover:border-white/60 hover:bg-white/10"
              >
                <BookOpen className="size-[18px]" />
                Documentation
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
