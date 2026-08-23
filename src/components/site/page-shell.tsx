import { AmbientBackground } from "./ambient-background";
import { Footer, type Footnote } from "./footer";
import { Nav } from "./nav";

const links = [
  { href: "/platform", label: "Platform" },
  { href: "/desktop", label: "Desktop" },
  { href: "/docs", label: "Docs" },
];

/** Shell for the standalone content pages (About, Changelog, Contact). */
export function PageShell({
  eyebrow,
  title,
  lede,
  children,
  footnotes,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  children: React.ReactNode;
  footnotes?: Footnote[];
}) {
  return (
    <>
      <AmbientBackground />
      <div className="relative z-20">
        <Nav links={links} />
        <main className="mx-auto max-w-3xl px-5 pb-24 pt-10 md:pt-16">
          <header className="mb-12">
            <span className="mb-3.5 block font-mono text-xs uppercase tracking-[0.08em] text-brand-blue">
              {eyebrow}
            </span>
            <h1 className="mb-4 text-balance font-heading text-[clamp(32px,4vw,46px)] font-semibold leading-[1.08] tracking-tight">
              {title}
            </h1>
            <p className="text-pretty text-[18px] leading-relaxed text-brand-muted">
              {lede}
            </p>
          </header>
          <div className="docs-prose">{children}</div>
        </main>
        <Footer footnotes={footnotes} />
      </div>
    </>
  );
}
