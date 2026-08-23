import Link from "next/link";
import { AmbientBackground } from "@/components/site/ambient-background";
import { CursorGlow } from "@/components/site/cursor-glow";
import { Footer } from "@/components/site/footer";
import { Nav } from "@/components/site/nav";
import { PlatformCta } from "@/components/site/platform-cta";
import { PlatformHero } from "@/components/site/platform-hero";
import { PlatformSurfaces } from "@/components/site/platform-surfaces";
import { VeraScriptSection } from "@/components/site/verascript-section";
import { LAUNCH_DATE_LONG } from "@/lib/launch";

const links = [
  { href: "/platform", label: "Platform" },
  { href: "/desktop", label: "Desktop" },
  { href: "/docs", label: "Docs" },
];

const footnotes = [
  {
    id: "fn-1",
    children: (
      <>
        Cloud runs are in development and not yet generally available.
        VeraTracer Desktop runs entirely on your own machine and launches{" "}
        {LAUNCH_DATE_LONG} —{" "}
        <Link
          href="/desktop"
          className="text-brand-blue underline underline-offset-2"
        >
          see the desktop app
        </Link>
        .
      </>
    ),
  },
];

export default function Home() {
  return (
    <>
      <AmbientBackground />
      <CursorGlow />
      <div className="relative z-20">
        <Nav links={links} />
        <main>
          <PlatformHero />
          <PlatformSurfaces />
          <VeraScriptSection />
          <PlatformCta />
        </main>
        <Footer footnotes={footnotes} />
      </div>
    </>
  );
}
