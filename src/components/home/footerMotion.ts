import { clamp, easeOut } from "./intro";

export function footerMotion(signal: AbortSignal, reduced: boolean) {
  const word = document.querySelector<HTMLElement>(".ft-word")!;
  const wrap = word.parentElement!;
  const letters = Array.from(word.querySelectorAll<HTMLElement>(".fwc"));
  const interactive =
    !reduced && matchMedia("(hover:hover) and (pointer:fine)").matches;
  const set = (weight: number, index: number) =>
    letters[index].style.setProperty("--w", weight.toFixed(1));
  const reset = () => letters.forEach((_, i) => set(500, i));
  let advances: number[][] = [],
    centres: number[] = [],
    total = 0;
  let nearby = false;
  function measure() {
    if (signal.aborted) return;
    reset();
    word.style.setProperty("--fw", "100px");
    const width =
      wrap.clientWidth - 2 * parseFloat(getComputedStyle(wrap).paddingLeft);
    word.style.setProperty("--fw", (100 * width) / word.scrollWidth + "px");
    if (!interactive || !nearby) return;
    // Measure all glyphs together at each weight to avoid layout reads per glyph.
    advances = Array.from({ length: 17 }, (_, step) => {
      letters.forEach((_, i) => set(100 + 50 * step, i));
      return letters.map((el) => el.getBoundingClientRect().width);
    });
    reset();
    const bounds = word.getBoundingClientRect();
    total = bounds.width;
    centres = letters.map((el) => {
      const rect = el.getBoundingClientRect();
      return (rect.left + rect.width / 2 - bounds.left) / total;
    });
  }
  document.fonts.ready.then(measure);
  // The glyph width sweep forces layout. Keep it out of the page entrance.
  const prepare = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      nearby = true;
      prepare.disconnect();
      measure();
    },
    { rootMargin: "400px 0px" },
  );
  if (interactive) prepare.observe(word);
  signal.addEventListener("abort", () => prepare.disconnect());
  let resize = 0;
  window.addEventListener(
    "resize",
    () => {
      clearTimeout(resize);
      resize = window.setTimeout(measure, 150);
    },
    { signal },
  );
  signal.addEventListener("abort", () => clearTimeout(resize));
  if (reduced) return;
  const createLifts = () =>
    letters.map((letter, i) => {
      const lift = letter.firstElementChild!.animate(
        Array.from({ length: 81 }, (_, j) => ({
          transform: "translateY(" + 108 * (1 - easeOut(j / 80)) + "%)",
        })),
        { duration: 1300, delay: 70 * i, fill: "both" },
      );
      lift.pause();
      return lift;
    });
  let lifts: Animation[] = [];
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !lifts.length) lifts = createLifts();
      if (entry.isIntersecting)
        lifts.forEach((a) => {
          a.playbackRate = 1;
          a.play();
        });
      else if (entry.boundingClientRect.top > 0)
        lifts.forEach((a) => {
          if (Number(a.currentTime) > 0) a.reverse();
        });
    },
    { rootMargin: "0px 0px -5%" },
  );
  observer.observe(word);
  signal.addEventListener("abort", () => {
    observer.disconnect();
    lifts.forEach((a) => a.cancel());
  });
  if (!interactive) return;

  let strength = 0,
    x = 0.5,
    goal = 0.5,
    until = 0,
    frame = 0;
  function tick(now: number) {
    strength += ((now < until ? 400 : 0) - strength) * 0.09;
    x += (goal - x) * 0.12;
    if (strength < 0.5 && now >= until) {
      reset();
      frame = 0;
      return;
    }
    if (advances.length) {
      const emphasis = centres.map((c) =>
        Math.exp(-0.5 * ((c - x) / 0.16) ** 2),
      );
      // Solve for the common weight offset that keeps the word's width fixed.
      let low = -800,
        high = 1000;
      const weights = emphasis.map(() => 500);
      for (let pass = 0; pass < 20; pass++) {
        const base = (low + high) / 2;
        let width = 0;
        emphasis.forEach((factor, i) => {
          const value =
            clamp((base + factor * strength * 2.2 - 100) / 800) * 16;
          const step = Math.min(15, Math.floor(value));
          weights[i] = 100 + 50 * value;
          width +=
            advances[step][i] +
            (advances[step + 1][i] - advances[step][i]) * (value - step);
        });
        if (width > total) high = base;
        else low = base;
      }
      weights.forEach(set);
    }
    frame = requestAnimationFrame(tick);
  }
  word.addEventListener(
    "pointermove",
    (e) => {
      const rect = word.getBoundingClientRect();
      goal = clamp((e.clientX - rect.left) / rect.width);
      until = performance.now() + 1600;
      if (!frame) frame = requestAnimationFrame(tick);
    },
    { signal },
  );
  word.addEventListener(
    "pointerleave",
    () => {
      until = 0;
    },
    { signal },
  );
  signal.addEventListener("abort", () => cancelAnimationFrame(frame));
}
