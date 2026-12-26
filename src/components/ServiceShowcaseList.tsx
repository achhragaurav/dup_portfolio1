"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Clock3, Layers2 } from "lucide-react";
import { services, numberLabel } from "@/data/services";
import { platforms } from "@/data/platforms";
import { useInquiry } from "./InquiryModal";
import { Media } from "./Media";

type Service = (typeof services)[number];

function ProjectFrame({ preview }: { preview: Service["preview"] }) {
  const frame = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-3.6%", "3.6%"]);
  return (
    <figure className="project">
      <div ref={frame} className="project-mask relative overflow-hidden">
        <motion.div className="project-img" style={reduce ? {} : { y }}>
          <Media slot={preview.id} />
        </motion.div>
      </div>
      <figcaption className="flex items-center justify-between gap-4">
        <span>{preview.name}</span>
        <span>{preview.sector}</span>
      </figcaption>
    </figure>
  );
}

function ServiceBlock({ item, order }: { item: Service; order: number }) {
  const reduce = useReducedMotion();
  const { openInquiry } = useInquiry();
  const tools = [
    "tools" in item ? item.tools : null,
    ...item.platforms.map(id => platforms.find(platform => platform.id === id)?.name),
  ].filter(Boolean);
  return (
    <article id={item.id} className="service-block" tabIndex={-1} aria-labelledby={item.id + "-heading"}>
      <div className="service-info">
        <div className="mono counter">
          <span>{numberLabel(order)}</span> / {numberLabel(services.length)}
        </div>
        <h2 className="section-title" id={item.id + "-heading"}>{item.name}</h2>
        <p className="service-copy">{item.description}</p>
        <dl className="attributes grid">
          <div>
            <dt className="flex items-center gap-2"><Clock3 size={15} aria-hidden />Timing</dt>
            <dd className="tabular-nums">{item.timing}</dd>
          </div>
          <div>
            <dt className="flex items-center gap-2"><Layers2 size={15} aria-hidden />Tools &amp; platforms</dt>
            <dd>{item.platforms.length === platforms.length ? "All supported platforms" : tools.join(", ")}</dd>
          </div>
        </dl>
        <motion.ul className="deliverables grid" initial={reduce ? false : "rest"} whileInView="visible"
          viewport={{ once: true, amount: "some" }}
          variants={{ visible: { transition: { staggerChildren: reduce ? 0 : 0.065 } } }}>
          {item.deliverables.map(label => (
            <motion.li key={label}
              variants={{
                rest: { opacity: 0, y: 9 },
                visible: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.42 } },
              }}>
              {label}
            </motion.li>
          ))}
        </motion.ul>
        <button className="pill dark" aria-haspopup="dialog" onClick={() => openInquiry({ service: item.id })}>
          Ask about {item.name} <ArrowUpRight size={18} aria-hidden />
        </button>
      </div>
      <ProjectFrame preview={item.preview} />
    </article>
  );
}

export function ServiceShowcaseList() {
  return (
    <div className="wrap showcases">
      {services.map((item, i) => <ServiceBlock key={item.id} item={item} order={i + 1} />)}
    </div>
  );
}
