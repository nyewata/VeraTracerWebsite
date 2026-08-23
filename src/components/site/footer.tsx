import Link from "next/link";
import { VeraLogo } from "./vera-logo";
import { TRADEMARK_LINE } from "@/lib/site";

const columns = [
  {
    title: "Platform",
    links: [
      { href: "/desktop", label: "VeraTracer Desktop" },
      { href: "/platform", label: "Sign in" },
      { href: "/docs/hosted-runs", label: "Cloud runs" },
      { href: "/#connectors", label: "Connectors" },
    ],
  },
  {
    title: "Learn",
    links: [
      { href: "/docs", label: "Documentation" },
      { href: "/docs/getting-started", label: "Getting started" },
      { href: "/docs/checkpoints", label: "Checkpoints" },
      { href: "/docs/verascript", label: "VeraScript" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/changelog", label: "Changelog" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export type Footnote = { id: string; children: React.ReactNode };

export function Footer({ footnotes }: { footnotes?: Footnote[] }) {
  return (
    <footer className="border-t border-brand-line bg-white py-14">
      <div className="mx-auto flex max-w-6xl flex-wrap items-start justify-between gap-10 px-5">
        <div>
          <VeraLogo className="text-base" />
          <p className="mt-3 max-w-[220px] text-[13px] text-brand-muted-2">
            Analysis you can rewind.
          </p>
        </div>

        <div className="flex flex-wrap gap-16">
          {columns.map((col) => (
            <div key={col.title}>
              <h5 className="mb-3.5 font-mono text-[11px] uppercase tracking-[0.06em] text-brand-muted-2">
                {col.title}
              </h5>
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
          aria-label="Footnotes"
          className="mx-auto mt-12 max-w-6xl scroll-mt-6 border-t border-brand-line px-5 pt-6"
        >
          <h2 className="mb-3 font-mono text-[11px] uppercase tracking-[0.06em] text-brand-muted-2">
            Notes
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
                    aria-label={`Back to reference ${i + 1}`}
                    className="text-brand-blue transition-colors hover:text-brand-indigo"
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
        className={`mx-auto flex max-w-6xl flex-wrap justify-between gap-2.5 px-5 text-[12.5px] text-brand-muted-2 ${
          footnotes && footnotes.length > 0
            ? "mt-8"
            : "mt-12 border-t border-brand-line pt-6"
        }`}
      >
        <span>© 2026 VeraTracer. All rights reserved.</span>
        <span className="font-mono">{TRADEMARK_LINE}</span>
      </div>
    </footer>
  );
}
