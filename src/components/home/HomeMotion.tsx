"use client";

import Lenis from "lenis";
import { useLayoutEffect } from "react";
import { portrait } from "./portrait";
import { controls } from "./controls";

const get = (selector: string) =>
  document.querySelector<HTMLElement>(selector)!;
const all = (selector: string) =>
  Array.from(document.querySelectorAll<HTMLElement>(selector));
const clamp = (value: number) => Math.min(1, Math.max(0, value));

function layout() {
  const hero = get(".ah-hero");
  const panel = get(".ah-panel");
  const name = get(".ah-name");
  const compact = innerWidth <= 900;
  const pad = parseFloat(getComputedStyle(get(".ah-logo")).left);
  const top = compact ? 84 : pad + 92;
  // Fit the six display glyphs between the measured gutters and the profile panel.
  const width = compact
    ? Math.min(
        hero.clientWidth - pad * 2,
        get(".ah-stagebox").clientHeight * 0.838,
      )
    : panel.offsetLeft - 2.9472 * pad;
  name.style.cssText =
    "left:" + pad + "px;top:" + top + "px;font-size:" + width / 2.4486 + "px";
  get("[data-tag-o]").style.cssText =
    "left:" + pad + "px;top:" + (top - 17) + "px";
  get("[data-tag-c]").style.cssText =
    "left:" +
    (pad + name.offsetWidth - 34) +
    "px;top:" +
    (top + name.offsetHeight + 9) +
    "px";
  const word = get(".ft-word");
  const gutter = parseFloat(getComputedStyle(get(".ft .wrap")).paddingLeft);
  word.style.setProperty(
    "--fw",
    (Math.min(innerWidth, 1760) - 2 * gutter) * 0.398405 + "px",
  );
}

function playIntro(signal: AbortSignal, reduced: boolean) {
  const hero = get(".ahw");
  const root = document.documentElement;
  if (reduced || scrollY || location.hash) {
    hero.classList.add("is-in");
    return;
  }
  root.classList.add("ld");
  const counter = get(".ldr-n");
  const label = get(".ldr-w b");
  const line = get(".ldr-bar i");
  const loader = get(".ldr");
  get(".ldr-word").classList.add("ok");
  const animations = all(".ldr-word span").map((letter, index) =>
    letter.animate(
      [
        { transform: "translateY(105%)", fontWeight: 100 },
        { transform: "translateY(0)", fontWeight: 560, offset: 0.42 },
        {
          transform: "translateY(0)",
          fontWeight: 560,
          offset: 0.68,
          opacity: 1,
        },
        { transform: "translateY(-30%)", fontWeight: 560, opacity: 0 },
      ],
      {
        duration: 1260,
        delay: index * 38,
        fill: "both",
        easing: "cubic-bezier(.35,0,.15,1)",
      },
    ),
  );
  const start = performance.now();
  let frame = requestAnimationFrame(function count(now) {
    const elapsed = now - start;
    const done = 1 - Math.pow(1 - clamp(elapsed / 870), 3);
    counter.textContent = String(Math.round(100 * done)).padStart(3, "0");
    line.style.transform = "scaleX(" + done + ")";
    label.textContent =
      done < 0.62 ? "DESIGN" : done < 0.99 ? "BUILD" : "READY";
    if (elapsed < 920) frame = requestAnimationFrame(count);
    else {
      hero.classList.add("is-in");
      const slide = loader.animate(
        [{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }],
        {
          duration: 830,
          easing: "cubic-bezier(.87,0,.13,1)",
          fill: "forwards",
        },
      );
      animations.push(slide);
      slide.onfinish = () => root.classList.remove("ld");
    }
  });
  signal.addEventListener("abort", () => {
    cancelAnimationFrame(frame);
    animations.forEach((a) => a.cancel());
    root.classList.remove("ld");
  });
}

function scrolling(signal: AbortSignal, reduced: boolean) {
  const header = get(".hd");
  const hero = get(".ahw");
  const footer = get(".ft");
  const inside = get(".ft-in");
  const cards = all(".wkc").map((card) => ({
    card,
    layer: card.querySelector<HTMLElement>(".wkc-in")!,
    dim: card.querySelector<HTMLElement>(".wkc-dim")!,
  }));
  const update = () => {
    const foot = footer.getBoundingClientRect();
    const past = hero.getBoundingClientRect().bottom < 95;
    const stack = innerWidth > 1000 && !reduced;
    const amounts = cards.map((_, i) => {
      const next = cards[i + 1]?.card;
      return stack && next
        ? clamp(
            (innerHeight - next.getBoundingClientRect().top) /
              (innerHeight - 96),
          )
        : 0;
    });
    header.classList.toggle("solid", scrollY > 24);
    document.body.classList.toggle("ah-past", past);
    document.body.classList.toggle("over-ft", foot.top < 90);
    cards.forEach(({ layer, dim }, i) => {
      layer.style.transform = "scale(" + (1 - 0.07 * amounts[i]) + ")";
      dim.style.opacity = String(0.55 * amounts[i]);
    });
    if (!reduced)
      inside.style.transform =
        "translateY(" +
        -28 * clamp((foot.bottom - innerHeight) / foot.height) +
        "%)";
  };
  update();
  window.addEventListener("scroll", update, { passive: true, signal });
  window.addEventListener("resize", update, { signal });
  const reveal = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("in");
        reveal.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -6%" },
  );
  all(".rv,.ln,.bento2,.ft-word").forEach((element) => {
    if (reduced) element.classList.add("in");
    else reveal.observe(element);
  });
  signal.addEventListener("abort", () => reveal.disconnect());
}

export function HomeMotion() {
  useLayoutEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduced
      ? undefined
      : new Lenis({ autoRaf: true, anchors: true, lerp: 0.1 });
    document.documentElement.classList.add("home-ready");
    layout();
    window.addEventListener("resize", layout, { signal });
    document.fonts.ready.then(() => {
      if (!signal.aborted) layout();
    });
    portrait(
      document.querySelector<HTMLCanvasElement>(".ah-cut")!,
      signal,
      reduced,
    );
    scrolling(signal, reduced);
    controls(signal, reduced, lenis);
    playIntro(signal, reduced);
    return () => {
      controller.abort();
      lenis?.destroy();
      document.body.classList.remove("menu-open", "over-ft", "ah-past");
      document.documentElement.classList.remove("home-ready", "has-cur");
    };
  }, []);
  return null;
}
