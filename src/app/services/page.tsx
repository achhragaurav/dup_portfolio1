import { ServiceIndexHero } from "@/components/ServiceIndexHero";
import { PlatformMatrix } from "@/components/PlatformMatrix";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactBand } from "@/components/Editorial";
import { siteConfig } from "@/data/siteConfig";

export const metadata = { title: "Services — " + siteConfig.name };

export default function Services() {
  return (
    <>
      <section id="services" aria-labelledby="hero-heading">
        <ServiceIndexHero />
      </section>
      <PlatformMatrix />
      <ProcessTimeline />
      <FaqAccordion />
      <ContactBand />
    </>
  );
}
