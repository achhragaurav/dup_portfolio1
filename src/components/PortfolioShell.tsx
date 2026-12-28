"use client";

import { MotionConfig, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowUp } from "lucide-react";
import { InquiryProvider } from "./InquiryModal";
import { usePathname } from "next/navigation";
import { PageMotion } from "./PageMotion";

function ScrollTools() {
  const { scrollYProgress, scrollY } = useScroll();
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    document.documentElement.toggleAttribute("data-scrolled", window.scrollY > 2);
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

export function PortfolioShell({ children, header, footer }: {
  children: ReactNode;
  header: ReactNode;
  footer: ReactNode;
}) {
  const path = usePathname();
  if (path === "/") return children;
  return (
    <MotionConfig reducedMotion="user">
      <InquiryProvider key={path}>
        <PageMotion />
        <a href="#main" className="skip">Skip to content</a>
        {header}
        <main id="main" tabIndex={-1}>{children}</main>
        {footer}
        <ScrollTools />
      </InquiryProvider>
    </MotionConfig>
  );
}
