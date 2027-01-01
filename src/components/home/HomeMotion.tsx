"use client";

import Lenis from "lenis";
import { useLayoutEffect } from "react";
import { portrait } from "./portrait";
import { playIntro, clamp, easeOut } from "./intro";
import { footerMotion } from "./footerMotion";
import { controls } from "./controls";

const get = (selector: string) =>
  document.querySelector<HTMLElement>(selector)!;
const all = (selector: string) =>
  Array.from(document.querySelectorAll<HTMLElement>(selector));

function layout() {
  const hero = get(".ah-hero");
  const panel = get(".ah-panel");
  const name = get(".ah-name");
  const compact = innerWidth <= 900;
  const pad = parseFloat(getComputedStyle(get(".ah-logo")).left);
  const top = compact ? 84 : pad + 92;
  // Measure the loaded variable font so short desktop screens and narrow
  // tablets can constrain the title by height as well as by available width.
  const box = get(".ah-stagebox");
  const gap = parseFloat(getComputedStyle(panel).right) || 12;
  const available = compact
    ? box.clientWidth
    : hero.clientWidth - panel.offsetWidth - 2 * gap - 0.6 * pad;
  const maxHeight = compact
    ? box.clientHeight * 0.26
    : Math.min(hero.clientHeight / 2, hero.clientHeight - top - 230);
  name.style.fontSize = "100px";
  const sample = name.getBoundingClientRect();
  name.style.fontSize =
    100 *
      Math.min(
        (available - 2 * pad) / sample.width,
        maxHeight / sample.height,
      ) +
    "px";
  name.style.top = top + "px";
  name.style.left = pad + "px";
  const opening = get("[data-tag-o]"),
    closing = get("[data-tag-c]");
  const rect = name.getBoundingClientRect(),
    stage = box.getBoundingClientRect();
  opening.style.left = pad + "px";
  opening.style.top = top - 17 + "px";
  closing.style.left = rect.right - stage.left - 34 + "px";
  closing.style.top = rect.bottom - stage.top + 9 + "px";
}

function scrolling(signal: AbortSignal, reduced: boolean) {
  const header = get(".hd");
  const hero = get(".ah-hero");
  const footer = get(".ft");
  const inside = get(".ft-in");
  const cards = all(".wkc").map((card) => ({
    card,
    layer: card.querySelector<HTMLElement>(".wkc-in")!,
    dim: card.querySelector<HTMLElement>(".wkc-dim")!,
  }));
  const update = () => {
    const foot = footer.getBoundingClientRect();
    const past = hero.getBoundingClientRect().bottom < 90;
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
    document.body.classList.toggle("over-ft", foot.top < 96);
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
    { rootMargin: "0px 0px -8%" },
  );
  all(".rv,.ln,.h2").forEach((element) => {
    if (reduced) element.classList.add("in");
    else reveal.observe(element);
  });
  const steps = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach(({ target }, index) => {
          steps.unobserve(target);
          target.animate(
            Array.from({ length: 61 }, (_, i) => {
              const remaining = 1 - easeOut(i / 60);
              return {
                opacity: 1 - remaining,
                transform: "translateY(" + 40 * remaining + "px)",
              };
            }),
            { duration: 1100, delay: 80 * index, fill: "backwards" },
          );
          target.classList.add("in");
        });
    },
    { rootMargin: "0px 0px -12%" },
  );
  if (!reduced) all(".b2").forEach((card) => steps.observe(card));
  signal.addEventListener("abort", () => {
    reveal.disconnect();
    steps.disconnect();
  });
}

export function HomeMotion() {
  useLayoutEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduced
      ? undefined
      : new Lenis({
          autoRaf: true,
          anchors: true,
          lerp: 0.1,
          wheelMultiplier: 0.95,
        });
    document.documentElement.classList.add("home-ready");
    const month = new Date().toLocaleString("en-US", { month: "long" });
    all("[data-availability]").forEach((el) => {
      el.textContent = month;
    });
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
    footerMotion(signal, reduced);
    playIntro(signal, lenis);
    return () => {
      controller.abort();
      lenis?.destroy();
      document.body.classList.remove("menu-open", "over-ft", "ah-past");
      document.documentElement.classList.remove("home-ready", "has-cur");
    };
  }, []);
  return null;
}
