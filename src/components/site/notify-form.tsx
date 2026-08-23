"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";

type Status = "idle" | "pending" | "done";

/**
 * Email capture for the launch announcement.
 *
 * There is no mailing backend yet, so nothing leaves the browser — the
 * address is held in component state and discarded. To wire it up, replace
 * the body of `handleSubmit` with a POST to the list provider and keep the
 * pending/done states as they are.
 */
export function NotifyForm({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [status, setStatus] = useState<Status>("idle");
  const [email, setEmail] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "pending") return;
    setStatus("pending");
    // TODO: POST { email } to the mailing list provider.
    window.setTimeout(() => setStatus("done"), 700);
  }

  const dark = tone === "dark";

  if (status === "done") {
    return (
      <div
        role="status"
        className={`flex items-center justify-center gap-2.5 rounded-xl border px-5 py-3.5 text-[15px] ${
          dark
            ? "border-white/25 bg-white/10 text-white"
            : "border-brand-blue/25 bg-brand-blue/8 text-brand-blue"
        }`}
      >
        <Check className="size-4 shrink-0" strokeWidth={2.5} />
        <span>
          Thanks — we&apos;ll email {email || "you"} when it ships.
        </span>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full flex-col gap-2.5 sm:flex-row"
    >
      <label htmlFor="notify-email" className="sr-only">
        Email address
      </label>
      <input
        id="notify-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@company.com"
        className={`min-w-0 flex-1 rounded-xl border px-4 py-3 text-[15px] outline-none transition-colors ${
          dark
            ? "border-white/25 bg-white/10 text-white placeholder:text-white/50 focus:border-white/60"
            : "border-brand-line bg-white text-foreground placeholder:text-brand-muted-2 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15"
        }`}
      />
      <button
        type="submit"
        disabled={status === "pending"}
        className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-3 text-[15px] font-medium transition-all disabled:opacity-70 ${
          dark
            ? "bg-white text-brand-blue hover:-translate-y-px"
            : "bg-gradient-to-br from-brand-blue to-brand-indigo text-white shadow-[0_6px_20px_rgba(40,108,255,0.28)] hover:-translate-y-px hover:shadow-[0_10px_28px_rgba(40,108,255,0.38)]"
        }`}
      >
        {status === "pending" && <Loader2 className="size-4 animate-spin" />}
        Notify me
      </button>
    </form>
  );
}
