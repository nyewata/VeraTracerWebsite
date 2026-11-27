import { Footer, type Footnote } from "./footer";
import { Nav, siteLinks } from "./nav";

/** Shell for the standalone content pages (About, Changelog, Contact). */
export function PageShell({
  title,
  lede,
  children,
  footnotes,
}: {
  title: string;
  lede: string;
  children: React.ReactNode;
  footnotes?: Footnote[];
}) {
  return (
    <>
      <div className="relative z-20">
        <Nav links={siteLinks} />
        <main className="mx-auto max-w-3xl px-5 pb-24 pt-10 md:pt-16">
          <header className="mb-12">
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
