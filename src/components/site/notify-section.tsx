"use client";

import { CalendarDays } from "lucide-react";
import { Reveal } from "./reveal";
import { NotifyForm } from "./notify-form";
import { LAUNCH_DATE_LONG } from "@/lib/launch";

export function NotifySection() {
  return (
    <section id="notify" className="scroll-mt-6 bg-brand-bg-2 py-20 md:py-24">
      <div className="mx-auto max-w-2xl px-5 text-center">
        <Reveal>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-blue/25 bg-brand-blue/8 px-3 py-1.5 font-mono text-xs text-brand-blue">
            <CalendarDays className="size-3.5" />
            {LAUNCH_DATE_LONG}
          </span>
          <h2 className="mb-3 text-balance font-heading text-[clamp(24px,2.8vw,32px)] font-semibold leading-[1.2]">
            Be there on launch day
          </h2>
          <p className="mx-auto mb-8 max-w-md text-pretty leading-relaxed text-brand-muted">
            Leave your email and we&apos;ll send you the download link the
            moment VeraTracer Desktop is available — nothing else.
          </p>
          <div className="mx-auto max-w-md">
            <NotifyForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
