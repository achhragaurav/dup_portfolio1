"use client";

import Lenis from "lenis";
import { Fragment, useEffect } from "react";

export function RevealTitle({ id, text, italic = false }: {
  id: string; text: string; italic?: boolean;
}) {
  const words = text.split(" ");
  return (
    <h2 id={id} className="section-title" aria-label={text}>
      {words.map((word, i) => (
        <Fragment key={i}>
          {i !== 0 && " "}
          <span className="word-mask" aria-hidden>
            <span className="word" style={{ animationDelay: `${i * 78}ms` }}>
              {italic && i === words.length - 1 ? <em>{word}</em> : word}
            </span>
          </span>
        </Fragment>
      ))}
    </h2>
  );
}

function enableMotion() {
  const scroll = new Lenis({
    autoRaf: true,
    lerp: 0.095,
    syncTouch: false,
    prevent: (element) => element.tagName === "DIALOG",
  });

  // Keep native hash history and focus semantics while easing the jump.
  function navigate(event: MouseEvent) {
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey
      || event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || link.target || link.hasAttribute("download")) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    // A filter, browser focus scroll, or device rotation can move the viewport
    // between frames. Synchronize Lenis before computing the absolute offset.
    scroll.resize();
    const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const distance = target.getBoundingClientRect().top - padding - margin;
    const destination = window.scrollY + distance;
    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
    if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
    target.focus({ preventScroll: true });
    scroll.scrollTo(destination, {
      duration: Math.min(1.35, 0.65 + Math.abs(distance) / 4800),
      easing: t => 1 - Math.pow(1 - t, 4),
    });
  }
  document.addEventListener("click", navigate);

  const sections = document.querySelectorAll(
    "[data-reveal], .service-info, .section-head, .filters, .platform-grid, .timeline, .faq, .question, .footer-grid, .footer-mark, .showcases",
  );
  const observer = new IntersectionObserver(entries => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.setAttribute("data-arrived", "");
      observer.unobserve(target);
    }
  }, { rootMargin: "0px 0px -5% 0px" });
  sections.forEach(element => observer.observe(element));
  return () => {
    document.removeEventListener("click", navigate);
    scroll.destroy();
    observer.disconnect();
  };
}

export function PageMotion() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | undefined;
    function syncPreference() {
      stop?.();
      stop = media.matches ? undefined : enableMotion();
    }
    syncPreference();
    media.addEventListener("change", syncPreference);
    return () => {
      media.removeEventListener("change", syncPreference);
      stop?.();
    };
  }, []);

  return null;
}
