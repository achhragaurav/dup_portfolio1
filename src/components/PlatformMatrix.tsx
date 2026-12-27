"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CodeXml } from "lucide-react";
import { type Filter, type PlatformId, filters, filterPlatforms } from "@/data/platforms";
import { numberLabel } from "@/data/services";
import { useInquiry } from "./InquiryModal";
import { Burst, StartButton } from "./Shared";
import { RevealTitle } from "./PageMotion";

function PlatformMark({ id }: { id: PlatformId }) {
  const marks = {
    framer: <path d="M6 0h24v12zM6 12h12l12 12H18v12L6 24Z"/>,
    "wix-studio": <text x="0" y="25" fontSize="17" fontWeight="800" letterSpacing="-1.6">WiX</text>,
    astro: <path d="M3 29 12 3q.6-2 3-2h6q2.4 0 3 2l9 26c-3-2-6-3-10-4l-5-16-5 16q-6 1-10 4ZM11 28q6 2 14 0c-1 5-6 4-7 8-1-4-7-3-7-8Z"/>,
    wordpress: <><circle cx="18" cy="18" r="16" stroke="currentColor" fill="none" strokeWidth="2"/><text x="4.4" y="27" fontSize="29" fontFamily="Georgia,serif">W</text></>,
    shopify: <><path d="M5 10 26 5l5 4 3 26-32-4Z"/><path d="M11 12Q12 2 17 2t5 10m-7 0q0-9 5-9 4 0 5 9" stroke="currentColor" strokeWidth="1.8" fill="none"/><text x="10" y="28" fontStyle="italic" fill="var(--paper)" fontSize="20" fontWeight="700">S</text></>,
    "custom-code": null,
    "next-js": <><circle cx="18" cy="18" r="17"/><path d="M11 25V10l19 23m-6-23v12" stroke="var(--paper)" strokeWidth="2" fill="none"/></>,
  };
  return id === "custom-code" ? <CodeXml size={36} strokeWidth={1.8} aria-hidden /> :
    <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden fill="currentColor">{marks[id]}</svg>;
}

export function PlatformMatrix() {
  const [selected, setSelected] = useState<Filter>("All");
  const { openInquiry } = useInquiry();
  const reduce = useReducedMotion();
  const visible = filterPlatforms(selected);
  return (
    <section id="platforms" className="wrap major" aria-labelledby="platform-title">
      <div className="section-head">
        <div>
          <p className="eyebrow"><Burst className="burst" />Platforms</p>
          <RevealTitle id="platform-title" text="The right platform." italic />
        </div>
        <p>Who edits your site? What do you sell? Those answers shape the tools I recommend.</p>
      </div>
      <div className="filters flex flex-wrap items-center justify-between gap-4">
        <div className="filter-buttons flex flex-wrap" role="group" aria-label="Filter by project type">
          {filters.map(({ name, count }) => (
            <button key={name} aria-pressed={selected === name} onClick={() => setSelected(name)}>
              {selected === name && (
                <motion.span className="selected-filter" layoutId={reduce ? undefined : "category"}
                  transition={{ type: "spring", damping: 33, stiffness: 410 }} />
              )}
              {name}<span className="filter-count mono">{numberLabel(count)}</span>
            </button>
          ))}
        </div>
        <span className="result-count mono" role="status" aria-atomic>
          {numberLabel(visible.length)} {visible.length === 1 ? "platform" : "platforms"}
        </span>
      </div>
      <div className="platform-grid grid">
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map(({ id, name, description }) => (
            <motion.button className="platform-card" key={id} layout={reduce ? false : "position"}
              onClick={() => openInquiry({ platform: id })} aria-haspopup="dialog"
              aria-label={`Ask about ${name}`} aria-describedby={`description-${id}`}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduce ? 0 : -6 }}
              transition={{ duration: reduce ? 0 : 0.24 }}>
              <span className="flex items-start justify-between">
                <PlatformMark id={id} /><ArrowUpRight className="card-arrow" size={21} aria-hidden />
              </span>
              <span className="card-title">{name}</span>
              <span id={`description-${id}`}>{description}</span>
            </motion.button>
          ))}
          {selected === "All" && (
            <motion.div key="help" className="platform-help flex flex-col items-start justify-between"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.2 }}>
              <h3>Need a hand choosing?</h3>
              <StartButton label="Talk it over" />
            </motion.div>
          )}
        </AnimatePresence>
        {!visible.length && (
          <div role="status" className="col-span-full py-10">
            <p>No platforms match this filter.</p>
            <button className="text-link" onClick={() => setSelected("All")}>Show all platforms</button>
          </div>
        )}
      </div>
    </section>
  );
}
