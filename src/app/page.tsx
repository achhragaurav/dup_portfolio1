import Link from "next/link";
import { ArrowRight, ArrowDown, ArrowUpRight } from "lucide-react";
import { platforms } from "@/data/platforms";
import { Media } from "@/components/Media";
import { siteConfig } from "@/data/siteConfig";
import { Availability, Burst } from "@/components/Shared";
import { Sculpture } from "@/components/ServiceIndexHero";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactBand, ProjectStack, ServicePicker } from "@/components/Editorial";
import { RevealTitle } from "@/components/PageMotion";

export default function Home() {
  const first = siteConfig.name.split(" ")[0];
  return (
    <>
      <section className="home-cover" id="hero">
        <div className="cover-poster">
          <h1 aria-label={siteConfig.name}>{first.split("").map((letter,i) =>
            <span aria-hidden key={i} style={{ animationDelay: `${.12 + i * .07}s` }}>{letter}</span>)}</h1>
          <Sculpture />
          <div className="cover-actions">
            <p className="eyebrow"><Burst /> Web &amp; UI/UX designer</p>
            <a className="pill" href="#works">View my work <ArrowDown /></a>
            <Link href="/contact" className="text-link">Get in touch <ArrowUpRight /></Link>
          </div>
        </div>
        <aside className="cover-aside">
          <div>
            <p>Hi, I’m <em>{first}.</em> I design and build websites for studios, founders and independent brands.</p>
            <ul className="mono"><li>Web design</li><li>Creative development</li><li>Digital products</li></ul>
          </div>
          <div className="cover-card">
            <span className="mono">Independent designer</span>
            <strong>{siteConfig.name}</strong>
            <Link href="/about" className="pill dark">More about me <ArrowRight /></Link>
            <Availability />
          </div>
        </aside>
      </section>
      <section className="wrap statement" data-reveal>
        <RevealTitle id="intro" text="Before your first conversation, someone has already met your website." />
        <div className="platform-strip">
          {platforms.map(p => <Link key={p.id} href="/services#platforms">{p.name} <ArrowUpRight size={14} /></Link>)}
        </div>
        <div className="three-up">
          <div><h3>What I do</h3><p>I turn a rough idea into a working website, from the first content outline to the last mobile interaction.</p></div>
          <div><h3>Who I work with</h3><p>Small teams with a point of view, from architecture studios to online shops and healthcare practices.</p></div>
          <div><h3>What you get</h3><p>A responsive site, editable content and a walkthrough so your team can take it from there.</p></div>
        </div>
      </section>
      <ProjectStack />
      <ServicePicker />
      <ProcessTimeline />
      <section className="wrap home-about" data-reveal>
        <div className="portrait-panel"><Media slot="hero" /></div>
        <div><RevealTitle id="profile" text={`I’m ${first}. I like the part where a sketch becomes something you can use.`} />
        <p>I work across strategy, interface design and development. I stay involved after launch to see how the site works for the people who use it.</p>
        <Link className="pill dark" href="/about">About me <ArrowUpRight /></Link></div>
      </section>
      <section className="wrap profile-summary" data-reveal>
        <RevealTitle id="experience" text="My résumé" />
        <div className="profile-grid">
          <div><span className="mono">Independent designer &amp; developer</span><h3>{siteConfig.name}</h3>
            <Link href="/resume" className="pill">View résumé <ArrowUpRight /></Link></div>
          <dl>
            <div><dt>Practice</dt><dd>Web design, UI/UX and creative development</dd></div>
            <div><dt>Selected sectors</dt><dd>Architecture, creative services, audio and healthcare</dd></div>
            <div><dt>Tools</dt><dd>Figma, Astro, Next.js, Framer and Shopify</dd></div>
          </dl>
        </div>
      </section>
      <FaqAccordion />
      <ContactBand />
    </>
  );
}
