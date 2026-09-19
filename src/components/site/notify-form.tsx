"use client";

import { useActionState } from "react";
import { Check, Loader2 } from "lucide-react";
import { subscribeToLaunch, type NotifyState } from "@/app/actions/notify";

const initialState: NotifyState = { status: "idle" };

/**
 * Email capture for the launch announcement. Submits to the
 * `subscribeToLaunch` Server Action, which writes to the `NotifySignup` table
 * in Neon.
 *
 * `useActionState` drives the whole thing, so the form keeps working without
 * client JS: the browser posts it natively and re-renders with the result.
 * That is also why the input is uncontrolled — there is no React state for a
 * no-JS submission to miss.
 */
export function NotifyForm({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [state, formAction, pending] = useActionState(
    subscribeToLaunch,
    initialState,
  );

  const dark = tone === "dark";

  if (state.status === "ok") {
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
        <span>Thanks — we&apos;ll email {state.email} when it ships.</span>
      </div>
    );
  }

  return (
    <div className="w-full">
      <form action={formAction} className="flex w-full flex-col gap-2.5 sm:flex-row">
        <label htmlFor="notify-email" className="sr-only">
          Email address
        </label>
        <input
          id="notify-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          maxLength={254}
          defaultValue={state.status === "error" ? "" : undefined}
          aria-invalid={state.status === "error"}
          aria-describedby={
            state.status === "error" ? "notify-error" : undefined
          }
          placeholder="you@company.com"
          className={`min-w-0 flex-1 rounded-xl border px-4 py-3 text-[15px] outline-none transition-colors ${
            dark
              ? "border-white/25 bg-white/10 text-white placeholder:text-white/50 focus:border-white/60"
              : "border-brand-line bg-white text-foreground placeholder:text-brand-muted-2 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15"
          }`}
        />
        <button
          type="submit"
          disabled={pending}
          className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-3 text-[15px] font-medium transition-all disabled:opacity-70 ${
            dark
              ? "bg-white text-brand-blue hover:-translate-y-px"
              : "bg-gradient-to-br from-brand-blue to-brand-indigo text-white shadow-[0_6px_20px_rgba(40,108,255,0.28)] hover:-translate-y-px hover:shadow-[0_10px_28px_rgba(40,108,255,0.38)]"
          }`}
        >
          {pending && <Loader2 className="size-4 animate-spin" />}
          Notify me
        </button>
      </form>

      {state.status === "error" && (
        <p
          id="notify-error"
          role="alert"
          className={`mt-2.5 text-left text-sm ${
            dark ? "text-white/90" : "text-[#b42318]"
          }`}
        >
          {state.message}
        </p>
      )}
    </div>
  );
}
