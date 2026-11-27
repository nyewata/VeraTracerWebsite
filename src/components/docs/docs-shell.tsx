"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight, Menu, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { VeraLogo } from "@/components/site/vera-logo";
import { TRADEMARK_LINE } from "@/lib/site";
import type { SearchEntry } from "@/lib/docs-search-match";
import { areaOf, orderOf, trailOf, type DocsArea } from "./docs-nav-helpers";
import { DocsSidebar } from "./docs-sidebar";
import { DocsToc } from "./docs-toc";
import { SearchDialog } from "./search-dialog";

export function DocsShell({ areas, index, children }: { areas: DocsArea[]; index: SearchEntry[]; children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const area = areaOf(areas, pathname);
  const trail = trailOf(areas, pathname);

  const order = area ? orderOf(area) : [];
  const at = order.findIndex((link) => link.href === pathname);
  const prev = at > 0 ? order[at - 1] : null;
  const next = at >= 0 && at < order.length - 1 ? order[at + 1] : null;

  // ⌘K / Ctrl+K anywhere, and "/" when not typing, open search.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const typing = event.target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName);
      if ((event.key === "k" && (event.metaKey || event.ctrlKey)) || (event.key === "/" && !typing)) {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <header className="sticky top-0 z-40 border-b border-brand-line bg-white">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-6 px-5">
          <Link href="/docs" className="shrink-0 text-[15px]">
            <VeraLogo suffix="Docs" markClassName="h-[22px]" />
          </Link>

          <nav aria-label="Documentation areas" className="docs-areas hidden md:flex">
            {areas.map((each) => (
              <Link key={each.id} href={each.href} aria-current={area?.id === each.id ? "true" : undefined}>
                {each.label}
              </Link>
            ))}
          </nav>

          <button type="button" className="docs-search-trigger ml-auto" onClick={() => setSearchOpen(true)} aria-label="Search the documentation">
            <Search className="size-4" aria-hidden />
            <span className="hidden sm:inline">Search docs</span>
            <kbd className="hidden sm:inline">⌘K</kbd>
          </button>

          <Link href="/desktop" className="hidden text-sm text-brand-muted transition-colors hover:text-foreground lg:block">
            VeraTracer Desktop
          </Link>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open documentation menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] overflow-y-auto border-brand-line bg-white [&>button]:hidden">
              <SheetHeader className="flex-row items-center justify-between space-y-0 border-b border-brand-line pb-4">
                <SheetTitle className="text-[15px]">
                  <VeraLogo suffix="Docs" />
                </SheetTitle>
                <Button variant="ghost" size="icon" onClick={() => setMenuOpen(false)} aria-label="Close documentation menu">
                  <X className="size-5" />
                </Button>
              </SheetHeader>
              <nav aria-label="Documentation areas" className="docs-areas mx-4 mt-4 flex">
                {areas.map((each) => (
                  <Link key={each.id} href={each.href} onClick={() => setMenuOpen(false)} aria-current={area?.id === each.id ? "true" : undefined}>
                    {each.label}
                  </Link>
                ))}
              </nav>
              <div className="px-4 py-4">{area ? <DocsSidebar area={area} onNavigate={() => setMenuOpen(false)} /> : null}</div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[1400px] flex-1 px-5">
        {area ? (
          <aside className="hidden w-64 shrink-0 border-r border-brand-line lg:block">
            <div className="sticky top-16 max-h-[calc(100vh-4rem)] overflow-y-auto py-6 pr-4">
              <DocsSidebar area={area} />
            </div>
          </aside>
        ) : null}

        <main className="min-w-0 flex-1 py-10 lg:px-12 lg:py-12">
          <div className="mx-auto flex max-w-[1040px] gap-12">
            <div className="min-w-0 flex-1">
              {trail.length > 1 ? (
                <nav aria-label="Breadcrumb" className="docs-trail">
                  <ol>
                    {trail.map((crumb, index) => (
                      <li key={crumb.href + index}>
                        {index > 0 ? <ChevronRight className="size-3" aria-hidden /> : null}
                        <Link href={crumb.href}>{crumb.label}</Link>
                      </li>
                    ))}
                  </ol>
                </nav>
              ) : null}
              <article className="docs-prose max-w-[72ch]">{children}</article>

              {prev || next ? (
                <div className="docs-pager max-w-[72ch]">
                  {prev ? (
                    <Link href={prev.href} className="prev">
                      <ArrowLeft className="size-4" aria-hidden />
                      <span>
                        <span className="label">Previous</span>
                        <span className={prev.code ? "title code" : "title"}>{prev.label}</span>
                      </span>
                    </Link>
                  ) : (
                    <span />
                  )}
                  {next ? (
                    <Link href={next.href} className="next">
                      <span>
                        <span className="label">Next</span>
                        <span className={next.code ? "title code" : "title"}>{next.label}</span>
                      </span>
                      <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  ) : null}
                </div>
              ) : null}
            </div>
            <aside className="hidden w-52 shrink-0 xl:block">
              <div className="sticky top-28">
                <DocsToc />
              </div>
            </aside>
          </div>
        </main>
      </div>

      <footer className="border-t border-brand-line py-8">
        <div className="mx-auto flex max-w-[1400px] flex-wrap justify-between gap-3 px-5 text-[12.5px] text-brand-muted-2">
          <span>© 2026 VeraTracer. All rights reserved.</span>
          <span className="font-mono">{TRADEMARK_LINE}</span>
        </div>
      </footer>

      {searchOpen ? <SearchDialog index={index} onClose={() => setSearchOpen(false)} /> : null}
    </div>
  );
}
