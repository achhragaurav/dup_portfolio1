import { PortfolioShell } from "@/components/PortfolioShell";
import { Header } from "@/components/Header";
import { ServiceIndexHero } from "@/components/ServiceIndexHero";
import { ServiceShowcaseList } from "@/components/ServiceShowcaseList";
import { PlatformMatrix } from "@/components/PlatformMatrix";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <PortfolioShell>
      <a href="#services" className="skip">Skip to content</a>
      <Header />
      <main>
        <section id="services" aria-labelledby="hero-heading" tabIndex={-1}>
          <ServiceIndexHero />
          <ServiceShowcaseList />
        </section>
        <PlatformMatrix />
        <ProcessTimeline />
        <FaqAccordion />
      </main>
      <Footer />
    </PortfolioShell>
  );
}
