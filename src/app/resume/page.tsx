"use client";

import { siteConfig } from "@/data/siteConfig";
import { projects } from "@/data/projects";

export default function Resume() {
  return <article id="hero" className="wrap policy resume">
    <h1>{siteConfig.name}</h1>
    <p>Independent web designer &amp; developer</p>
    <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
    <h2>Practice</h2>
    <p>Website strategy, interaction design, prototyping, front-end development and ongoing care for independent teams.</p>
    <h2>Selected concept projects</h2>
    {projects.map(p => <div className="resume-row" key={p.id}><strong>{p.name}</strong><span>{p.service} · {p.platform}</span></div>)}
    <button className="pill dark" onClick={() => window.print()}>Print or save as PDF</button>
  </article>;
}
