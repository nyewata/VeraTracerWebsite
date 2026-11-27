import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { VeraMark } from "@/components/site/vera-logo";
import { SignupForm } from "@/components/site/signup-form";
import { LAUNCH_DATE_LONG } from "@/lib/launch";

export const metadata: Metadata = {
  title: "Sign up — VeraTracer Platform",
  description:
    "Create a VeraTracer account for hosted runs, connectors and shared checkpoint history.",
  robots: { index: false, follow: false },
};

export default function SignupPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-brand-bg-2">

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-brand-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to veratracer.com
        </Link>
        <Link
          href="/login"
          className="text-sm text-brand-muted transition-colors hover:text-foreground"
        >
          Sign in
        </Link>
      </header>

      <main className="relative z-10 flex flex-1 items-start justify-center px-5 pb-20 pt-6 sm:items-center sm:pt-0">
        <div className="w-full max-w-[400px]">
          <div className="mb-8 text-center">
            <Link href="/" className="mb-5 inline-block">
              <VeraMark className="mx-auto h-11 w-auto text-brand-blue" />
            </Link>
            <h1 className="mb-2 font-heading text-[26px] font-semibold tracking-tight">
              Create your account
            </h1>
            <p className="text-pretty text-[15px] leading-relaxed text-brand-muted">
              For hosted runs, connectors and shared checkpoint history.
            </p>
          </div>

          <div className="rounded-xl border border-brand-line bg-white p-6 shadow-[0_1px_2px_rgba(11,31,63,0.04),0_8px_24px_rgba(11,31,63,0.06)] sm:p-7">
            <SignupForm />
          </div>

          <p className="mt-6 text-center text-[13.5px] text-brand-muted">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-brand-blue underline underline-offset-2"
            >
              Sign in
            </Link>
          </p>

          <div className="mt-8 rounded-xl border border-brand-line bg-white/60 px-4 py-3 text-center">
            <p className="text-[12.5px] leading-relaxed text-brand-muted-2">
              Hosted runs are in development, so accounts are not open yet.
              VeraTracer Desktop launches {LAUNCH_DATE_LONG}, runs entirely on
              your machine and needs no account —{" "}
              <Link
                href="/desktop"
                className="font-medium text-brand-blue underline underline-offset-2"
              >
                see the desktop app
              </Link>
              .
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
