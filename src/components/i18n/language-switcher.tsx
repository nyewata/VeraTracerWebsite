"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Globe } from "lucide-react";
import { LOCALES, type Locale } from "@/lib/i18n";
import { useLocale } from "./locale-provider";

export function LanguageSwitcher() {
  const { locale, t, setLocale } = useLocale();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  // close on outside click or Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = LOCALES.find((l) => l.code === locale) ?? LOCALES[0];

  const choose = (code: Locale) => {
    setLocale(code);
    setOpen(false);
  };

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.language.change}
        className="inline-flex items-center gap-2 rounded-lg border border-brand-line bg-white px-3 py-1.5 text-[12.5px] text-brand-muted transition-colors hover:border-brand-blue/40 hover:text-foreground"
      >
        <Globe className="size-3.5" />
        <span>
          {current.label}{" "}
          <span className="text-brand-muted-2">({current.region})</span>
        </span>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t.language.label}
          // opens upward: the switcher is the last thing in the footer
          className="absolute bottom-full right-0 z-50 mb-2 w-[236px] overflow-hidden rounded-xl border border-brand-line bg-white py-1 shadow-[0_2px_4px_rgba(11,31,63,0.04),0_16px_40px_rgba(11,31,63,0.08)]"
        >
          {LOCALES.map((l) => {
            const active = l.code === locale;
            return (
              <li key={l.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => choose(l.code)}
                  lang={l.htmlLang}
                  className={`flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-[13px] transition-colors ${
                    active
                      ? "bg-brand-blue/8 text-brand-blue"
                      : "text-brand-muted hover:bg-brand-surface-2 hover:text-foreground"
                  }`}
                >
                  <span>
                    {l.label}{" "}
                    <span
                      className={active ? "text-brand-blue/70" : "text-brand-muted-2"}
                    >
                      ({l.region})
                    </span>
                  </span>
                  {active && <Check className="size-3.5 shrink-0" strokeWidth={2.5} />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
