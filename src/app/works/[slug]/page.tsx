import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { numberLabel } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";
import { Media } from "@/components/Media";
import { RevealTitle } from "@/components/PageMotion";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(p => ({ slug: p.id }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(p => p.id === slug);
  return { title: project?.name + " — " + siteConfig.name, description: project?.summary };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex(p => p.id === slug);
  if (index < 0) notFound();
  const p = projects[index];
  const next = projects[(index+1) % projects.length];
  return <article className="wrap case-study">
    <div id="hero" className="case-intro">
      <div className="flex justify-between items-center">
        <Link className="text-link" href="/works"><ArrowLeft />All work</Link>
        <span className="mono">{numberLabel(index+1)} / {numberLabel(projects.length)}</span>
      </div>
      <h1>{p.name}</h1>
      <div className="case-summary"><p>{p.summary}</p><span className="mono">{p.sector} · {p.platform}</span></div>
    </div>
    <div className="project-art feature" data-reveal style={{background:p.color}}><Media slot={p.id} /></div>
    <div className="case-meta">
      <span>{p.name}</span><span>{p.sector}</span><span>{p.platform}</span>
      <Link href={`/services#${p.serviceId}`}>{p.service} ↗</Link>
    </div>
    <section className="story" data-reveal>
      <RevealTitle id="brief" text="The brief" /><p>{p.brief}</p>
    </section>
    <section className="story" data-reveal>
      <RevealTitle id="approach" text="My approach" />
      <div><p>{p.approach}</p><div className="tags">{p.deliverables.map(label => <span key={label}>{label}</span>)}</div></div>
    </section>
    <section className="case-detail" data-reveal>
      <div className="project-art"><Media slot={p.id} /></div>
      <div><h2>{p.detail}</h2><p>{p.note}</p></div>
    </section>
    <Link href={`/works/${next.id}`} className="next-case" data-reveal>
      <div><span className="mono">Next project</span><h2>{next.name} <ArrowUpRight /></h2></div>
      <div className="project-art"><Media slot={next.id} /></div>
    </Link>
  </article>;
}
