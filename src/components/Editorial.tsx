import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { RevealTitle } from "./PageMotion";
import { Media } from "./Media";
import { services, numberLabel } from "@/data/services";
import { projects } from "@/data/projects";

export function ContactBand() {
  return (
    <section className="wrap contact-band" data-reveal>
      <div><RevealTitle id="contact-title" text="Have a project in mind?" />
      <Link className="pill" href="/contact">Start a project <ArrowUpRight /></Link>
      <a className="text-link" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></div>
      <div className="portrait-panel"><Media slot="hero" /></div>
    </section>
  );
}

export function ProjectStack() {
  return (
    <section className="wrap stack-section" id="works">
      <div className="section-head">
        <RevealTitle id="selection" text="Selected work" />
        <Link href="/works" className="text-link">All work <ArrowUpRight /></Link>
      </div>
      <div className="work-stack">
        {projects.map((p, i) => (
          <article key={p.id} className="work-slide" data-reveal>
            <div className="slide-copy">
              <div className="mono flex justify-between"><span>{numberLabel(i+1)} / {numberLabel(projects.length)}</span>{p.platform}</div>
              <div>
                <h3>{p.name}</h3>
                <p className="mono">{p.sector}</p>
                <p className="summary">{p.summary}</p>
                <div className="tags"><span>{p.service}</span><span>{p.platform}</span></div>
              </div>
              <Link href={`/works/${p.id}`} className="pill dark" aria-label={`View ${p.name} case study`}>View case study <ArrowRight /></Link>
            </div>
            <div className="project-art" style={{ background: p.color }}><Media slot={p.id} /></div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ServicePicker() {
  return (
    <section className="wrap home-services major" data-reveal>
      <RevealTitle id="offerings" text="Five ways I can help" />
      <div className="service-picker">
        {services.map(({ id, name, description, preview }, i) => (
          <Link key={id} href={`/services#${id}`}>
            <span className="mono">{numberLabel(i+1)}</span><strong>{name}</strong>
            <span className="picker-description">{description}</span><ArrowUpRight />
            <span className="picker-art" aria-hidden><Media slot={preview.id} /><small className="mono">{numberLabel(i+1)} / {numberLabel(services.length)}</small></span>
          </Link>
        ))}
      </div>
    </section>
  );
}
