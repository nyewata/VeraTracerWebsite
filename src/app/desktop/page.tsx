import type { Metadata } from "next";
import { CheckpointsSection } from "@/components/site/checkpoints-section";
import { CtaSection } from "@/components/site/cta-section";
import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { InterfaceSection } from "@/components/site/interface-section";
import { Nav, siteLinks } from "@/components/site/nav";
import { NotifySection } from "@/components/site/notify-section";
import { SpeedSection } from "@/components/site/speed-section";

export const metadata: Metadata = {
  title: "VeraTracer Desktop",
  description:
    "VeraTracer Desktop analyzes at full speed and checkpoints every step automatically — branch into a new approach, compare results side by side, and rewind the moment a hypothesis doesn't hold.",
};

export default function DesktopPage() {
  return (
    <>
      <div className="relative z-20">
        {/* The same menu as every page; until launch the action is the notify form. */}
        <Nav links={siteLinks} suffix="Desktop" cta={{ href: "#notify", labelKey: "notify" }} />
        <main>
          <Hero />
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
