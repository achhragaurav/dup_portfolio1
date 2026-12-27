"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowDownRight } from "lucide-react";
import { services, numberLabel, type ServiceId } from "@/data/services";
import { Burst, StartButton } from "./Shared";
import { Media } from "./Media";
import { ServiceShowcaseList } from "./ServiceShowcaseList";

function Sculpture() {
  const reduce = useReducedMotion();
  const dx = useMotionValue(0);
  const dy = useMotionValue(0);
  const x = useSpring(dx, { stiffness: 90, damping: 18 });
  const y = useSpring(dy, { stiffness: 90, damping: 18 });
  const tilt = useTransform(x, [-12, 12], [-2.4, 2.4]);
  const inverse = useTransform(x, n => -n * 0.8);

  function follow(event: PointerEvent<HTMLDivElement>) {
    if (reduce || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    dx.set(((event.clientX - rect.left) / rect.width - 0.5) * 24);
    dy.set(((event.clientY - rect.top) / rect.height - 0.5) * 18);
  }

  return (
    <div className="art" onPointerMove={follow} onPointerLeave={() => { dx.set(0); dy.set(0); }}>
      <svg viewBox="0 0 600 484" preserveAspectRatio="none" className="orbit" fill="none" aria-hidden>
        <path d="M29 391C-3 315 533 63 571 145" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <motion.div className="sculpture" style={reduce ? {} : { x, y, rotate: tilt }}>
        <Media slot="hero" />
      </motion.div>
      <svg viewBox="0 0 600 484" preserveAspectRatio="none" className="orbit" fill="none" aria-hidden>
        <path d="M29 391C67 473 603 221 571 145" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="76" cy="407" r="10" fill="var(--accent)" />
      </svg>
      <motion.svg viewBox="0 0 600 484" preserveAspectRatio="none" className="orbit" aria-hidden
        style={reduce ? {} : { x: inverse }} fill="currentColor">
        <g transform="translate(-24 -17)">
          <path d="M75 50Q78 88 112 92Q78 96 75 134Q71 96 38 92Q71 88 75 50Z"/>
          <path d="M118 27Q120 45 136 47Q120 49 118 67Q116 49 100 47Q116 45 118 27Z"/>
        </g>
        <path d="M497 338Q500 366 526 369Q500 372 497 400Q494 372 468 369Q494 366 497 338Z"/>
      </motion.svg>
    </div>
  );
}

function ServiceExplorer() {
  const [active, setActive] = useState<ServiceId | null>(null);
  const [compact, setCompact] = useState(false);
  const index = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = index.current;
    const header = document.querySelector("header");
    if (!nav || !header) return;
    const targets = services.map(service => document.getElementById(service.id));
    let frame = 0;
    function update() {
      frame = 0;
      const headerHeight = header!.offsetHeight;
      const stuck = nav!.getBoundingClientRect().bottom <= headerHeight + 63;
      setCompact(stuck);
      const line = (window.innerHeight + headerHeight + 60) / 2;
      const current = targets.findIndex(element => {
        if (!element) return false;
        const { top, bottom } = element.getBoundingClientRect();
        return top <= line && bottom > line;
      });
      const pastLast = targets.at(-1)!.getBoundingClientRect().bottom <= line;
      setActive(current >= 0 ? services[current].id : pastLast ? services.at(-1)!.id : null);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <>
    <nav ref={index} className="service-index" data-compact={compact} aria-label="Service index">
      <div className="index-items wrap">
        {services.map(({ id, name, timing }, i) => (
          <a key={id} href={`#${id}`} className="index-link"
            aria-current={active === id ? "location" : undefined}>
            <span className="index-id mono">{numberLabel(i + 1)}</span>
            <span className="index-title">{name}</span>
            <span className="index-timing tabular-nums">{timing}</span>
            <ArrowDownRight className="index-arrow" size={22} strokeWidth={1.65} aria-hidden />
          </a>
        ))}
      </div>
    </nav>
    <ServiceShowcaseList active={active ?? services[0].id} />
    </>
  );
}

export function ServiceIndexHero() {
  return (
    <>
      <div id="hero" className="wrap hero">
        <div className="hero-intro">
          <p className="eyebrow inline-flex items-center gap-3">
            <Burst className="burst" /> Services
          </p>
          <h1 id="hero-heading">
            <span>Design, code</span>
            <span>&amp; <em>beyond</em><b>.</b></span>
          </h1>
          <p className="intro-copy">
            I design and build websites and digital products, from the first sketch to ongoing support.
          </p>
          <div className="hero-actions flex items-center">
            <StartButton />
            <a href="#web-design" className="text-link inline-flex items-center gap-2">
              Explore services <ArrowDown size={17} aria-hidden />
            </a>
          </div>
        </div>
        <Sculpture />
      </div>
      <ServiceExplorer />
    </>
  );
}
