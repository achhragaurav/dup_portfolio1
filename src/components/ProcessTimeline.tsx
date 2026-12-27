"use client";

import { motion, useReducedMotion } from "framer-motion";
import { numberLabel } from "@/data/services";
import { Burst } from "./Shared";
import { RevealTitle } from "./PageMotion";

const steps = [
  ["Discover", "We meet to define the audience, goals and scope. I turn our notes into a sitemap and a fixed quote."],
  ["Design", "I sketch the key screens, then share a clickable prototype so you can try the flow and leave feedback."],
  ["Build", "I build the approved layouts, connect your content and integrations, and test across devices."],
  ["Launch & grow", "We run a final check and go live. I walk you through updates and plan any follow-up support."],
];

export function ProcessTimeline() {
  const reduce = useReducedMotion();
  return (
    <section id="process" className="wrap major" aria-labelledby="process-title">
      <div className="section-head">
        <div>
          <p className="eyebrow"><Burst className="burst" />Process</p>
          <RevealTitle id="process-title" text="From idea to launch." italic />
        </div>
        <p>A typical project takes four weeks. Depending on scope, we can move from kickoff to launch in <span className="whitespace-nowrap tabular-nums">2–6 weeks.</span></p>
      </div>
      <motion.ol className="timeline grid" initial={reduce ? false : "rest"}
        whileInView="show" viewport={{ once: true, amount: "some" }}
        variants={{ show: { transition: { staggerChildren: reduce ? 0 : 0.135 } } }}>
        {steps.map(([name, text], i) => (
          <motion.li key={name} variants={{
            rest: { opacity: 0, y: 32 },
            show: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.69, ease: [0.2, 0.75, 0.2, 1] } },
          }}>
            <div className="mono tabular-nums"><span>{numberLabel(i + 1)}</span> / Week {i + 1}</div>
            <h3>{name}</h3>
            <p>{text}</p>
          </motion.li>
        ))}
      </motion.ol>
    </section>
  );
}
