"use client";

import { ArrowRight } from "lucide-react";
import { Reveal } from "./reveal";

export function CtaSection() {
  return (
    <section id="download" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl px-6 py-16 text-center md:px-14 md:py-20">
            <div
              aria-hidden
              className="absolute inset-0 -z-10"
              style={{
                background:
                  "linear-gradient(160deg, #286CFF 0%, #4F46E5 60%, #0B1F3F 130%)",
              }}
            />
            <div
              aria-hidden
              className="absolute -inset-1/2 -z-10 animate-drift-slow"
              style={{
                background:
                  "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.16), transparent 55%)",
              }}
            />

            <h2 className="mx-auto mb-4 max-w-xl text-balance font-heading text-[clamp(26px,3vw,36px)] font-semibold text-white">
              Start analyzing. Never lose a step.
            </h2>
            <p className="mx-auto mb-9 max-w-md text-white/75">
              VeraDesktop is free to try — full checkpoint history included,
              no account required.
            </p>
            <div className="flex flex-wrap justify-center gap-3.5">
              <a
                href="#"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-white px-6 py-3.5 text-[15px] font-medium text-brand-blue shadow-[0_8px_30px_rgba(11,31,63,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_40px_rgba(11,31,63,0.3)]"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-brand-blue/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative">Download for Mac</span>
                <ArrowRight className="relative size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 text-[15px] font-medium text-white transition-colors hover:border-white/60 hover:bg-white/10"
              >
                Windows
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 text-[15px] font-medium text-white transition-colors hover:border-white/60 hover:bg-white/10"
              >
                Linux
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
