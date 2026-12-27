"use client";

import Link from "next/link";
import { useState } from "react";
import { LayoutGrid, List, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { projects } from "@/data/projects";
import { Media } from "./Media";

const filters = ["All", ...new Set(projects.map(p => p.platform))];

export function Archive() {
  const [mode, setMode] = useState("Grid");
  const [filter, setFilter] = useState("All");
  const reduce = useReducedMotion();
  const items = projects.filter(p => filter === "All" || p.platform === filter);
  return <section className="wrap archive" aria-label="Project archive">
    <div className="archive-tools">
      <div role="group" aria-label="Filter by platform">
        {filters.map(name => <button key={name} onClick={() => setFilter(name)} aria-pressed={filter === name}>
          {name} <small>{name === "All" ? projects.length : projects.filter(p => p.platform === name).length}</small>
        </button>)}
      </div>
      <div role="group" aria-label="View">
        {["Grid", "Index"].map(name => <button key={name} onClick={() => setMode(name)} aria-pressed={mode === name}>
          {name === "Grid" ? <LayoutGrid size={15} /> : <List size={15} />}{name}
        </button>)}
      </div>
    </div>
    <p role="status" className="sr-only">{items.length} projects in {mode} view</p>
    <div className={mode === "Grid" ? "work-grid" : "work-index"}>
      <AnimatePresence initial={false} mode="popLayout">
        {items.map((p, i) => (
          <motion.article key={p.id} layout={reduce ? false : "position"}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : .45, ease: [.16,1,.3,1] }}>
            <Link href={`/works/${p.id}`} key={mode} style={{ animationDelay: `${i * .065}s` }}>
              <span className="project-art" style={{ background: p.color }}><Media slot={p.id} /></span>
              <h2>{p.name}</h2><span>{p.sector}</span><p>{p.summary}</p><span className="mono">{p.platform}</span><ArrowUpRight />
            </Link>
          </motion.article>
        ))}
      </AnimatePresence>
    </div>
  </section>;
}
