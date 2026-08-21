import { AmbientBackground } from "@/components/site/ambient-background";
import { CheckpointsSection } from "@/components/site/checkpoints-section";
import { CtaSection } from "@/components/site/cta-section";
import { CursorGlow } from "@/components/site/cursor-glow";
import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { InterfaceSection } from "@/components/site/interface-section";
import { Nav } from "@/components/site/nav";
import { SpeedSection } from "@/components/site/speed-section";
import { StatStrip } from "@/components/site/stat-strip";

export default function Home() {
  return (
    <>
      <AmbientBackground />
      <CursorGlow />
      <div className="relative z-20">
        <Nav />
        <main>
          <Hero />
          <StatStrip />
          <SpeedSection />
          <CheckpointsSection />
          <InterfaceSection />
          <CtaSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
