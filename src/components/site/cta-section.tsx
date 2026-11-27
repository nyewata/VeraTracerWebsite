"use client";

import { ArrowRight } from "lucide-react";
import { Reveal } from "./reveal";
import { AppleIcon, LinuxIcon, WindowsIcon } from "./os-icons";
import { LAUNCH_DATE_LONG, LAUNCH_DATE_SHORT } from "@/lib/launch";

export function CtaSection() {
  return (
    <section id="download" className="py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="rounded-2xl bg-brand-blue-strong px-6 py-16 text-center md:px-14 md:py-20">

            <h2 className="mx-auto mb-4 max-w-xl text-balance font-heading text-[clamp(26px,3vw,36px)] font-semibold text-white">
              Start analyzing. Never lose a step.
            </h2>
            <p className="mx-auto mb-9 max-w-md text-pretty text-white/90">
              VeraTracer Desktop launches {LAUNCH_DATE_LONG} — free to try,
              full checkpoint history included, no account required.
            </p>
            <div className="flex flex-wrap justify-center gap-3.5">
              <a
                href="#notify"
                className="group inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-[15px] font-medium text-brand-blue-strong shadow-[0_1px_2px_rgba(11,31,63,0.14)] transition-colors duration-200 hover:bg-brand-blue-soft"
              >
                <AppleIcon className="relative size-[18px]" />
                <span className="relative">Get notified for Mac</span>
                <span className="relative rounded-full bg-brand-blue/12 px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.04em]">
                  {LAUNCH_DATE_SHORT}
                </span>
                <ArrowRight className="relative size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <span className="inline-flex items-center gap-2.5 rounded-lg border border-white/30 px-6 py-3.5 text-[15px] font-medium text-white/85">
                <WindowsIcon className="size-[17px]" />
                Windows
                <span className="rounded-full bg-white/15 px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.04em]">
                  Soon
                </span>
              </span>
              <span className="inline-flex items-center gap-2.5 rounded-lg border border-white/30 px-6 py-3.5 text-[15px] font-medium text-white/85">
                <LinuxIcon className="size-[18px]" />
                Linux
                <span className="rounded-full bg-white/15 px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.04em]">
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
