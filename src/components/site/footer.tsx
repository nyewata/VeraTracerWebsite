import Image from "next/image";

const productLinks = [
  { href: "#speed", label: "Speed" },
  { href: "#checkpoints", label: "Checkpoints" },
  { href: "#interface", label: "Interface" },
];
const getItLinks = [
  { href: "#download", label: "Mac" },
  { href: "#download", label: "Windows" },
  { href: "#download", label: "Linux" },
];
const companyLinks = [
  { href: "#", label: "About" },
  { href: "#", label: "Changelog" },
  { href: "#", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-brand-line py-14">
      <div className="mx-auto flex max-w-6xl flex-wrap items-start justify-between gap-10 px-5">
        <div>
          <div className="flex items-center gap-2.5 font-heading text-base font-semibold">
            <Image src="/vera-mark.png" alt="VeraDesktop mark" width={22} height={25} className="h-[22px] w-auto" />
            VeraDesktop
          </div>
          <p className="mt-3 max-w-[220px] text-[13px] text-brand-muted-2">
            Analysis you can rewind.
          </p>
        </div>

        <div className="flex flex-wrap gap-16">
          <FooterCol title="Product" links={productLinks} />
          <FooterCol title="Get it" links={getItLinks} />
          <FooterCol title="Company" links={companyLinks} />
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-wrap justify-between gap-2.5 border-t border-brand-line px-5 pt-6 text-[12.5px] text-brand-muted-2">
        <span>© 2026 VeraDesktop. All rights reserved.</span>
        <span className="font-mono">VERA® is a registered trademark.</span>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h5 className="mb-3.5 font-mono text-[11px] uppercase tracking-[0.06em] text-brand-muted-2">
        {title}
      </h5>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          className="block py-1 text-sm text-brand-muted transition-colors hover:text-foreground"
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}
