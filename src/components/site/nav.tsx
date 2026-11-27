"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { VeraLogo } from "./vera-logo";
import { useT } from "@/components/i18n/locale-provider";

export type NavLink = { href: string; labelKey?: keyof ReturnType<typeof useT>["nav"]; label?: string };

/**
 * The primary nav, shared by every page so it cannot drift per route.
 * Entries carry a dictionary key rather than a literal, so they translate.
 */
export const siteLinks: NavLink[] = [
  // The home page is the platform overview; /platform itself is the sign-in entry.
  { href: "/", labelKey: "platform" },
  { href: "/desktop", labelKey: "desktop" },
  { href: "/pricing", labelKey: "pricing" },
  { href: "/docs", labelKey: "docs" },
];

export function Nav({
  links,
  cta,
  suffix,
}: {
  links: NavLink[];
  cta?: NavLink;
  suffix?: string;
}) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const labelOf = (l: NavLink) => l.label ?? (l.labelKey ? t.nav[l.labelKey] : "");
  const action: NavLink = cta ?? { href: "/desktop", labelKey: "getDesktop" };

  return (
    <nav className="relative z-50">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="text-lg">
          <VeraLogo suffix={suffix} markClassName="h-[26px]" />
        </Link>

        <div className="hidden items-center gap-9 text-sm text-brand-muted md:flex">
          {links.map((link) => (
            <Link
              key={link.href + link.label}
              href={link.href}
              className="group relative transition-colors hover:text-foreground"
            >
              {labelOf(link)}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-brand-blue transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        <Link
          href={action.href}
          className="group hidden items-center gap-2 rounded-lg bg-brand-blue-strong px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-brand-blue-hover md:inline-flex"
        >
          <span className="relative">{labelOf(action)}</span>
          <ArrowRight className="relative size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-foreground hover:bg-brand-surface-2"
              aria-label={t.nav.openMenu}
            >
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="top"
            className="border-brand-line bg-white text-foreground [&>button]:hidden"
          >
            <SheetHeader className="flex-row items-center justify-between space-y-0 border-b border-brand-line pb-4">
              <SheetTitle className="text-base">
                <VeraLogo suffix={suffix} />
              </SheetTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setOpen(false)}
                aria-label={t.nav.closeMenu}
              >
                <X className="size-5" />
              </Button>
            </SheetHeader>
            <div className="flex flex-col gap-1 px-1 py-4">
              {links.map((link) => (
                <Link
                  key={link.href + link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base text-brand-muted transition-colors hover:bg-brand-surface-2 hover:text-foreground"
                >
                  {labelOf(link)}
                </Link>
              ))}
              <Link
                href={action.href}
                onClick={() => setOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-blue-strong px-5 py-3 text-sm font-medium text-white"
              >
                {labelOf(action)}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
