"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { VeraLogo } from "@/components/site/vera-logo";
import { DocsSidebar } from "./docs-sidebar";
import { docsOrder } from "./docs-nav";
import { TRADEMARK_LINE } from "@/lib/site";

export function DocsShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const index = docsOrder.findIndex((l) => l.href === pathname);
  const prev = index > 0 ? docsOrder[index - 1] : null;
  const next =
    index >= 0 && index < docsOrder.length - 1 ? docsOrder[index + 1] : null;

  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* The frosted header is desktop-only. `backdrop-filter` on a sticky
          element re-samples and re-blurs whatever is behind it on every scroll
          frame, which is exactly the work iOS Safari struggles with — and the
          docs pages are the ones people scroll most. Behind this header the
          page is plain white anyway, so on mobile a solid bar is visually
          near-identical for none of the cost. */}
      <header className="sticky top-0 z-40 border-b border-brand-line bg-white md:bg-white/85 md:backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link href="/" className="text-[15px]">
            <VeraLogo suffix="Docs" markClassName="h-[22px]" />
          </Link>

          <div className="flex items-center gap-6">
            <Link
              href="/desktop"
              className="hidden text-sm text-brand-muted transition-colors hover:text-foreground sm:block"
            >
              Desktop
            </Link>
            <Link
              href="/pricing"
              className="hidden text-sm text-brand-muted transition-colors hover:text-foreground sm:block"
            >
              Pricing
            </Link>
            <Link
              href="/platform"
              className="hidden text-sm text-brand-muted transition-colors hover:text-foreground sm:block"
            >
              Platform
            </Link>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden"
                  aria-label="Open documentation menu"
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="left"
                className="w-[280px] border-brand-line bg-white [&>button]:hidden"
              >
                <SheetHeader className="flex-row items-center justify-between space-y-0 border-b border-brand-line pb-4">
                  <SheetTitle className="text-[15px]">
                    <VeraLogo suffix="Docs" />
                  </SheetTitle>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setOpen(false)}
                    aria-label="Close documentation menu"
                  >
                    <X className="size-5" />
                  </Button>
                </SheetHeader>
                <div className="px-1 py-5">
                  <DocsSidebar onNavigate={() => setOpen(false)} />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-6xl flex-1 gap-12 px-5">
        <aside className="hidden w-56 shrink-0 py-10 lg:block">
          <div className="sticky top-28">
            <DocsSidebar />
          </div>
        </aside>

        <main className="min-w-0 flex-1 py-10 lg:py-14">
          <article className="docs-prose max-w-2xl">{children}</article>

          {(prev || next) && (
            <div className="mt-16 flex max-w-2xl flex-wrap items-stretch justify-between gap-4 border-t border-brand-line pt-8">
              {prev ? (
                <Link
                  href={prev.href}
                  className="group flex flex-1 items-center gap-3 rounded-xl border border-brand-line px-4 py-3 transition-colors hover:border-brand-blue/40 hover:bg-brand-surface-2"
                >
                  <ArrowLeft className="size-4 shrink-0 text-brand-muted-2 transition-transform group-hover:-translate-x-0.5" />
                  <span className="min-w-0">
                    <span className="block font-mono text-[10.5px] uppercase tracking-[0.07em] text-brand-muted-2">
                      Previous
                    </span>
                    <span className="block truncate text-sm font-medium">
                      {prev.label}
                    </span>
                  </span>
                </Link>
              ) : (
                <span className="flex-1" />
              )}
              {next && (
                <Link
                  href={next.href}
                  className="group flex flex-1 items-center justify-end gap-3 rounded-xl border border-brand-line px-4 py-3 text-right transition-colors hover:border-brand-blue/40 hover:bg-brand-surface-2"
                >
                  <span className="min-w-0">
                    <span className="block font-mono text-[10.5px] uppercase tracking-[0.07em] text-brand-muted-2">
                      Next
                    </span>
                    <span className="block truncate text-sm font-medium">
                      {next.label}
                    </span>
                  </span>
                  <ArrowRight className="size-4 shrink-0 text-brand-muted-2 transition-transform group-hover:translate-x-0.5" />
                </Link>
              )}
            </div>
          )}
        </main>
      </div>

      <footer className="border-t border-brand-line py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-5 text-[12.5px] text-brand-muted-2">
          <span>© 2026 VeraTracer. All rights reserved.</span>
          <span className="font-mono">{TRADEMARK_LINE}</span>
        </div>
      </footer>
    </div>
  );
}
