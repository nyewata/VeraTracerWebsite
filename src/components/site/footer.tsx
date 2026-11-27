"use client";

import Link from "next/link";
import { VeraLogo } from "./vera-logo";
import { TRADEMARK_LINE } from "@/lib/site";
import { useT } from "@/components/i18n/locale-provider";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";

export type Footnote = { id: string; children: React.ReactNode };

export function Footer({ footnotes }: { footnotes?: Footnote[] }) {
  const t = useT();

  // Labels come from the dictionary; hrefs never do.
  const columns = [
    {
      title: t.footer.product,
      links: [
        { href: "/desktop", label: t.footer.veraTracerDesktop },
        { href: "/pricing", label: t.nav.pricing },
        { href: "/platform", label: t.footer.signIn },
        { href: "/docs/app/hosted-runs", label: t.footer.cloudRuns },
        { href: "/#connectors", label: t.footer.connectors },
      ],
    },
    {
      title: t.footer.learn,
      links: [
        { href: "/docs", label: t.footer.documentation },
        { href: "/docs/script/first-script", label: t.footer.gettingStarted },
        { href: "/docs/script/recipes", label: t.footer.workedExample },
        { href: "/vs/notebooks", label: t.footer.vsNotebooks },
        { href: "/docs/script/guide/checkpoints", label: t.footer.checkpoints },
        { href: "/docs/script", label: t.footer.veraScript },
      ],
    },
    {
      title: t.footer.company,
      links: [
        { href: "/about", label: t.footer.about },
        { href: "/changelog", label: t.footer.changelog },
        { href: "/contact", label: t.footer.contact },
      ],
    },
    {
      title: t.footer.legal,
      links: [
        { href: "/security", label: t.footer.security },
        { href: "/privacy", label: t.footer.privacy },
        { href: "/terms", label: t.footer.terms },
      ],
    },
  ];

  return (
    <footer className="border-t border-brand-line bg-white py-14">
      <div className="mx-auto flex max-w-6xl flex-wrap items-start justify-between gap-10 px-5">
        <div>
          <VeraLogo className="text-base" />
          <p className="mt-3 max-w-[220px] text-[13px] text-brand-muted-2">
            {t.footer.tagline}
          </p>
        </div>

        <div className="flex flex-wrap gap-x-14 gap-y-8">
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="mb-3.5 font-mono text-[11px] uppercase tracking-[0.06em] text-brand-muted-2">
                {col.title}
              </h2>
              {col.links.map((link) => (
                <Link
                  key={col.title + link.label}
                  href={link.href}
                  className="block py-1 text-sm text-brand-muted transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>

      {footnotes && footnotes.length > 0 && (
        <section
          id="footnotes"
          aria-label={t.footer.notes}
          className="mx-auto mt-12 max-w-6xl scroll-mt-6 border-t border-brand-line px-5 pt-6"
        >
          <h2 className="mb-3 font-mono text-[11px] uppercase tracking-[0.06em] text-brand-muted-2">
            {t.footer.notes}
          </h2>
          <ol className="flex flex-col gap-2">
            {footnotes.map((note, i) => (
              <li
                key={note.id}
                id={note.id}
                className="flex scroll-mt-24 gap-2.5 text-[12.5px] leading-relaxed text-brand-muted-2"
              >
                <span className="shrink-0 font-mono text-brand-blue">
                  {i + 1}.
                </span>
                <span className="min-w-0">
                  {note.children}{" "}
                  <a
                    href={`#fnref-${i + 1}`}
                    aria-label={`${t.footer.backToReference} ${i + 1}`}
                    className="text-brand-blue transition-colors hover:text-brand-blue-hover"
                  >
                    ↩
                  </a>
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}

      <div
        className={`mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 text-[12.5px] text-brand-muted-2 ${
          footnotes && footnotes.length > 0
            ? "mt-8"
            : "mt-12 border-t border-brand-line pt-6"
        }`}
      >
        <span>© 2026 VeraTracer. {t.footer.rights}</span>

        {/* Trademark line and the switcher share the bottom right, switcher
            last so it is the final element in the footer. */}
        <div className="flex flex-wrap items-center gap-4">
          <span className="font-mono">{TRADEMARK_LINE}</span>
          <LanguageSwitcher />
        </div>
      </div>
    </footer>
  );
}
