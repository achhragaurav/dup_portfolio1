import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Archive } from "@/components/Archive";
import { ContactBand } from "@/components/Editorial";
import { siteConfig } from "@/data/siteConfig";
import { projects } from "@/data/projects";

export const metadata = { title: "Works — " + siteConfig.name };

export default function Works() {
  return <>
    <section className="wrap page-lead archive-lead" id="hero">
      <h1>Work<sup className="mono">({projects.length})</sup></h1>
      <div><p>Selected websites, stores and digital products. Explore the brief, design choices and build behind each project.</p>
        <Link href="/contact" className="text-link">Talk about your project <ArrowUpRight /></Link>
      </div>
    </section>
    <Archive />
    <ContactBand />
  </>;
}
