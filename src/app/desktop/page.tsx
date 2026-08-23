import type { Metadata } from "next";
import { AmbientBackground } from "@/components/site/ambient-background";
import { CheckpointsSection } from "@/components/site/checkpoints-section";
import { CtaSection } from "@/components/site/cta-section";
import { CursorGlow } from "@/components/site/cursor-glow";
import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { InterfaceSection } from "@/components/site/interface-section";
import { Nav } from "@/components/site/nav";
import { NotifySection } from "@/components/site/notify-section";
import { SpeedSection } from "@/components/site/speed-section";
import { StatStrip } from "@/components/site/stat-strip";

export const metadata: Metadata = {
  title: "VeraTracer Desktop",
  description:
    "VeraTracer Desktop analyzes at full speed and checkpoints every step automatically — branch into a new approach, compare results side by side, and rewind the moment a hypothesis doesn't hold.",
};

const links = [
  // { href: "#speed", label: "Speed" },
  // { href: "#checkpoints", label: "Checkpoints" },
  { href: "/docs/interface", label: "Interface" },
  { href: "/docs", label: "Docs" },
];

export default function DesktopPage() {
  return (
    <>
      <AmbientBackground />
      <CursorGlow />
      <div className="relative z-20">
        <Nav
          links={links}
          suffix="Desktop"
          cta={{ href: "#download", label: "Download" }}
        />
        <main>
          <Hero />
          <StatStrip />
          <SpeedSection />
          <CheckpointsSection />
          <InterfaceSection />
          <CtaSection />
          <NotifySection />
        </main>
        <Footer />
      </div>
    </>
  );
}
