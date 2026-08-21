"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const links = [
  { href: "#speed", label: "Speed" },
  { href: "#checkpoints", label: "Checkpoints" },
  { href: "#interface", label: "Interface" },
  { href: "#download", label: "Download" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      className="relative z-50"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
        <a
          href="#"
          className="flex items-center gap-2.5 font-heading text-lg font-semibold"
        >
          <Image
            src="/vera-mark.png"
            alt="VeraDesktop mark"
            width={26}
            height={29}
            className="h-[26px] w-auto"
            priority
          />
          VeraDesktop
        </a>

        <div className="hidden items-center gap-9 text-sm text-brand-muted md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative transition-colors hover:text-foreground"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-brand-blue transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <a
          href="#download"
          className="group relative hidden items-center gap-2 overflow-hidden rounded-full bg-white px-5 py-2.5 text-sm font-medium text-brand-blue shadow-[0_4px_16px_rgba(11,31,63,0.10)] ring-1 ring-brand-line transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(11,31,63,0.14)] md:inline-flex"
        >
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-brand-blue/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          <span className="relative">Get VeraDesktop</span>
          <ArrowRight className="relative size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </a>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-foreground hover:bg-brand-surface-2"
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="top"
            className="border-brand-line bg-white text-foreground [&>button]:hidden"
          >
            <SheetHeader className="flex-row items-center justify-between space-y-0 border-b border-brand-line pb-4">
              <SheetTitle className="flex items-center gap-2 font-heading text-base">
                <Image
                  src="/vera-mark.png"
                  alt=""
                  width={22}
                  height={25}
                  className="h-[22px] w-auto"
                />
                VeraDesktop
              </SheetTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
              >
                <X className="size-5" />
              </Button>
            </SheetHeader>
            <div className="flex flex-col gap-1 px-1 py-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base text-brand-muted transition-colors hover:bg-brand-surface-2 hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#download"
                onClick={() => setOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-brand-blue px-5 py-3 text-sm font-medium text-white"
              >
                Get VeraDesktop
                <ArrowRight className="size-4" />
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </motion.nav>
  );
}
