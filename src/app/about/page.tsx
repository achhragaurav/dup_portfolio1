import Link from "next/link";
import { ContactBand } from "@/components/Editorial";
import { StartButton } from "@/components/Shared";
import { siteConfig } from "@/data/siteConfig";
import { platforms } from "@/data/platforms";
import { projects } from "@/data/projects";
import { Media } from "@/components/Media";
import { RevealTitle } from "@/components/PageMotion";

export const metadata = { title: "About — " + siteConfig.name };

export default function About() {
  return <>
    <section id="hero" className="wrap page-lead">
      <h1>I design websites<br />and write the code.</h1>
      <div><p>I’m {siteConfig.name}, an independent designer and developer. I work directly with your team from our first conversation through launch.</p><StartButton /></div>
    </section>
    <section className="wrap about-image" data-reveal>
      <div className="mono">{siteConfig.name}<br />Web &amp; UI/UX designer<br />Working worldwide<br /><br />{projects.length} selected projects<br />{platforms.length} platforms</div>
      <div className="project-art"><Media slot="forma" /></div>
    </section>
    <section className="wrap story" data-reveal>
      <RevealTitle id="collaboration" text="Working together" />
      <p>I start by asking what someone should be able to do on your site. We sketch that journey, try it in a working prototype, and refine it together before the full build.</p>
    </section>
    <section className="wrap values principles" data-reveal>
      <RevealTitle id="values" text="What guides my work" />
      <div className="three-up">
        <div><h3>Start with words</h3><p>I draft the headings before the layouts. A visitor should understand the offer even on a slow connection.</p></div>
        <div><h3>Design for a thumb</h3><p>I check the important paths on a phone, from finding a price to completing the longest form.</p></div>
        <div><h3>Keep it fast</h3><p>I check image weight, type loading and page responsiveness on real devices before launch.</p></div>
        <div><h3>Leave the keys</h3><p>We edit a real page together before handover, so you can publish the next update yourself.</p></div>
      </div>
    </section>
    <section className="wrap story" data-reveal><RevealTitle id="tools" text="Behind the work" />
      <div><p>I sketch in Figma, prototype in the browser and choose the platform around the people maintaining it.</p>
        <div className="tags">{platforms.map(p => <span key={p.id}>{p.name}</span>)}</div>
      </div>
    </section>
    <section className="wrap studio-gallery" aria-label="Project details">
      {projects.slice(0,3).map(p => <Link key={p.id} className="project-art" href={`/works/${p.id}`} data-reveal><Media slot={p.id} /></Link>)}
    </section>
    <ContactBand />
  </>;
}
