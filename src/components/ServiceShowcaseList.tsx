"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef, useSyncExternalStore } from "react";
import { ArrowUpRight, Clock3, Layers2 } from "lucide-react";
import { services, numberLabel, type ServiceId } from "@/data/services";
import { platforms } from "@/data/platforms";
import { useInquiry } from "./InquiryModal";
import { Media } from "./Media";
import { RevealTitle } from "./PageMotion";

type Service = (typeof services)[number];

const pinnedQuery = "(min-width: 901px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)";
function subscribeToLayout(update: () => void) {
  const query = window.matchMedia(pinnedQuery);
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
}

function ServiceBlock({ item, order, pinned, active }: {
  item: Service; order: number; pinned: boolean; active: boolean;
}) {
  const article = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: article, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-3.6%", "3.6%"]);
  const { preview } = item;
  const project = (
    <figure className="project" data-active={active} aria-hidden={pinned && !active}>
      <div className="project-mask relative overflow-hidden">
        <motion.div className="project-img" style={reduce ? {} : { y }}>
          <Media slot={preview.id} />
        </motion.div>
      </div>
      <figcaption className="flex items-center justify-between gap-4">
        <span>{pinned && <span className="mono">{numberLabel(order)} / {numberLabel(services.length)} · </span>}{preview.name}</span>
        <span>{preview.sector}</span>
      </figcaption>
    </figure>
  );
  const { openInquiry } = useInquiry();
  const tools = [
    "tools" in item ? item.tools : null,
    ...item.platforms.map(id => platforms.find(platform => platform.id === id)?.name),
  ].filter(Boolean);
  return (
    <>
    {pinned && project}
    <article ref={article} id={item.id} className="service-block" tabIndex={-1}
      style={pinned ? { gridRow: order } : undefined} aria-labelledby={item.id + "-heading"}>
      {!pinned && project}
      <div className="service-info">
        <div className="mono counter">
          <span>{numberLabel(order)}</span> / {numberLabel(services.length)}
        </div>
        <RevealTitle id={item.id + "-heading"} text={item.name} />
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
    </article>
    </>
  );
}

export function ServiceShowcaseList({ active }: { active: ServiceId }) {
  const pinned = useSyncExternalStore(subscribeToLayout, () => window.matchMedia(pinnedQuery).matches, () => false);
  return (
    <div className="wrap showcases" data-pinned={pinned}
      style={pinned ? { gridTemplateRows: `repeat(${services.length}, auto)` } : undefined}>
      {services.map((item, i) => (
        <ServiceBlock key={item.id} item={item} order={i + 1} pinned={pinned} active={active === item.id} />
      ))}
    </div>
  );
}
