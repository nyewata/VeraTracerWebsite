"use client";

import { ArrowRight } from "lucide-react";
import { Reveal } from "./reveal";
import { AppleIcon, LinuxIcon, WindowsIcon } from "./os-icons";
import { LAUNCH_DATE_LONG, LAUNCH_DATE_SHORT } from "@/lib/launch";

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
            <p className="mx-auto mb-9 max-w-md text-pretty text-white/75">
              VeraTracer Desktop launches {LAUNCH_DATE_LONG} — free to try,
              full checkpoint history included, no account required.
            </p>
            <div className="flex flex-wrap justify-center gap-3.5">
              <a
                href="#notify"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-white px-6 py-3.5 text-[15px] font-medium text-brand-blue shadow-[0_8px_30px_rgba(11,31,63,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_40px_rgba(11,31,63,0.3)]"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-brand-blue/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <AppleIcon className="relative size-[18px]" />
                <span className="relative">Download for Mac</span>
                <span className="relative rounded-full bg-brand-blue/12 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em]">
                  {LAUNCH_DATE_SHORT}
                </span>
                <ArrowRight className="relative size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <span className="inline-flex items-center gap-2.5 rounded-xl border border-white/25 px-6 py-3.5 text-[15px] font-medium text-white/70">
                <WindowsIcon className="size-[17px]" />
                Windows
                <span className="rounded-full bg-white/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em]">
                  Soon
                </span>
              </span>
              <span className="inline-flex items-center gap-2.5 rounded-xl border border-white/25 px-6 py-3.5 text-[15px] font-medium text-white/70">
                <LinuxIcon className="size-[18px]" />
                Linux
                <span className="rounded-full bg-white/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em]">
                  Soon
                </span>
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
