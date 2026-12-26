"use client";

import { MotionConfig, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowUp } from "lucide-react";
import { InquiryProvider } from "./InquiryModal";

function ScrollTools() {
  const { scrollYProgress, scrollY } = useScroll();
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => {
      setPastHero(entry.boundingClientRect.bottom <= 0);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  // A sticky header border only appears once the page has scrolled.
  useMotionValueEvent(scrollY, "change", (y) => {
    if (y > 2 !== document.documentElement.hasAttribute("data-scrolled")) {
      document.documentElement.toggleAttribute("data-scrolled", y > 2);
    }
  });

  return (
    <>
      <motion.div className="progress" aria-hidden style={{ scaleX: scrollYProgress }} />
      <a href="#top" className="back-top" aria-label="Back to top"
        title="Back to top" aria-hidden={!pastHero} tabIndex={pastHero ? 0 : -1}
        data-shown={pastHero}>
        <ArrowUp aria-hidden size={21} />
      </a>
    </>
  );
}

export function PortfolioShell({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <InquiryProvider>
        {children}
        <ScrollTools />
      </InquiryProvider>
    </MotionConfig>
  );
}
