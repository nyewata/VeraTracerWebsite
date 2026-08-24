"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Loader2 } from "lucide-react";

type Status = "idle" | "pending" | "done";

/**
 * Front end only. There is no accounts backend yet, so nothing is transmitted
 * and no account is created — the values stay in component state. To wire it
 * up, POST from `handleSubmit` and keep the pending/done states as they are.
 */
export function SignupForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [email, setEmail] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "pending") return;
    setStatus("pending");
    // TODO: POST to the accounts service once hosted runs ship.
    window.setTimeout(() => setStatus("done"), 700);
  }

  if (status === "done") {
    return (
      <div role="status" className="text-center">
        <span className="mx-auto mb-3 flex size-10 items-center justify-center rounded-full bg-brand-blue text-white">
          <Check className="size-5" strokeWidth={2.5} />
        </span>
        <p className="mb-1 font-heading text-[15.5px] font-semibold text-foreground">
          You&apos;re on the list
        </p>
        <p className="text-[13.5px] leading-relaxed text-brand-muted">
          Accounts aren&apos;t open yet — sign-up isn&apos;t connected to a
          backend. We&apos;ll be in touch at{" "}
          <span className="font-medium text-foreground">
            {email || "your address"}
          </span>{" "}
          when hosted runs are ready.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-2.5">
        <button
          type="button"
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg border border-brand-line bg-white px-4 py-2.5 text-sm font-medium transition-colors hover:bg-brand-surface-2"
        >
          <GoogleGlyph />
          Sign up with Google
        </button>
        <button
          type="button"
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg border border-brand-line bg-white px-4 py-2.5 text-sm font-medium transition-colors hover:bg-brand-surface-2"
        >
          <GithubGlyph />
          Sign up with GitHub
        </button>
      </div>

      <div className="my-5 flex items-center gap-3">
        <span className="h-px flex-1 bg-brand-line" />
        <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-brand-muted-2">
          or
        </span>
        <span className="h-px flex-1 bg-brand-line" />
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label
            htmlFor="signup-name"
            className="mb-1.5 block text-[13px] font-medium text-foreground"
          >
            Name
          </label>
          <input
            id="signup-name"
            name="name"
            required
            autoComplete="name"
            className="w-full rounded-lg border border-brand-line bg-white px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-brand-muted-2 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15"
          />
        </div>

        <div>
          <label
            htmlFor="signup-email"
            className="mb-1.5 block text-[13px] font-medium text-foreground"
          >
            Work email
          </label>
          <input
            id="signup-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-lg border border-brand-line bg-white px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-brand-muted-2 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15"
          />
        </div>

        <button
          type="submit"
          disabled={status === "pending"}
          className="group mt-1 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-brand-blue to-brand-indigo px-4 py-2.5 text-sm font-medium text-white shadow-[0_6px_20px_rgba(40,108,255,0.28)] transition-all hover:-translate-y-px hover:shadow-[0_10px_28px_rgba(40,108,255,0.38)] disabled:translate-y-0 disabled:opacity-70"
        >
          {status === "pending" ? (
            <>
              <Loader2 className="size-4 animate-spin" /> Creating account…
            </>
          ) : (
            <>
              Create account
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>

        <p className="text-center text-[11.5px] leading-relaxed text-brand-muted-2">
          By continuing you agree to the{" "}
          <Link href="/terms" className="underline underline-offset-2">
            terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="underline underline-offset-2">
            privacy policy
          </Link>
          .
        </p>
      </form>
    </>
  );
}

function GoogleGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-[17px]">
      <path fill="#4285F4" d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.46a5.52 5.52 0 0 1-2.4 3.62v3.01h3.88c2.27-2.09 3.58-5.17 3.58-8.82Z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.08 7.94-2.91l-3.88-3.01c-1.08.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.28v3.11A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.29 14.28a7.2 7.2 0 0 1 0-4.56V6.61H1.28a12 12 0 0 0 0 10.78l4.01-3.11Z" />
      <path fill="#EA4335" d="M12 4.77c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l4.01 3.11C6.23 6.88 8.88 4.77 12 4.77Z" />
    </svg>
  );
}

function GithubGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-[17px]">
      <path d="M12 .5a12 12 0 0 0-3.79 23.4c.6.1.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.31-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.58A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}
