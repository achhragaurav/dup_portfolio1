import type Lenis from "lenis";

export const clamp = (fraction: number) => Math.max(0, Math.min(1, fraction));
const easeIn = (x: number) => x * 2 ** (10 * (x - 1)) + x ** 6 * (1 - x);
export const easeOut = (x: number) => 1 - easeIn(1 - x);
const easeBoth = (x: number) =>
  x < 0.5 ? easeIn(2 * x) / 2 : 1 - easeIn(2 - 2 * x) / 2;
const visitKey = "home-intro-seen";

function visited() {
  try {
    return sessionStorage.getItem(visitKey) === "1";
  } catch {
    return false;
  }
}

export function playIntro(signal: AbortSignal, lenis: Lenis | undefined) {
  const hero = document.querySelector<HTMLElement>(".ahw")!;
  document.querySelector(".ldr")?.removeAttribute("data-cover");
  const reveal = () => {
    if (!signal.aborted) hero.classList.add("is-in");
  };
  if (!lenis || visited() || location.hash || scrollY > 0) {
    document.fonts.ready.then(() => requestAnimationFrame(reveal));
    return;
  }

  const root = document.documentElement;
  const main = document.querySelector("main")!;
  const loader = document.querySelector<HTMLElement>(".ldr")!;
  const word = loader.querySelector<HTMLElement>(".ldr-word")!;
  const letters = Array.from(word.querySelectorAll("span"));
  const label = loader.querySelector("b")!;
  const counter = loader.querySelector<HTMLElement>(".ldr-n")!;
  const line = loader.querySelector<HTMLElement>(".ldr-bar i")!;
  const fading = loader.querySelectorAll<HTMLElement>(".ldr-top,.ldr-bar");
  let started = 0,
    previous = 0;
  let progress = 0,
    exit = 0,
    frame = 0,
    wordStart = 0;
  let stage = 0,
    changed = 0,
    scramble = 0;
  const labels = ["DESIGN", "BUILD", "LAUNCH", "GROW"];
  root.classList.add("ld");
  lenis.stop();
  const preload = Array.from(main.querySelectorAll("img"))
    .filter(
      (img) =>
        img.loading !== "lazy" &&
        img.offsetWidth &&
        img.getBoundingClientRect().top < innerHeight * 1.2,
    )
    .slice(0, 8);
  let ready = 0;
  const assets = [
    document.fonts.ready,
    ...preload.map((img) => (img.complete ? Promise.resolve() : img.decode())),
  ];
  for (const asset of assets)
    asset.then(
      () => ready++,
      () => ready++,
    );
  document.fonts
    .load('100 100px "Inter Variable"')
    .then(() => {
      wordStart = performance.now();
    })
    .catch(() => {});

  function tick() {
    // A frame timestamp can precede the actual paint by a long task. Start
    // the cover exit from the instant the READY state is written.
    const now = performance.now();
    if (!started) {
      started = now;
      previous = now - 16.7;
      if (wordStart) wordStart = now;
    }
    const elapsed = now - started;
    if (!wordStart && elapsed >= 600) wordStart = now;
    if (wordStart) word.classList.add("ok");
    if (!exit) {
      const limit =
        elapsed >= 1100
          ? 1
          : Math.min(ready / assets.length, clamp(elapsed / 650));
      progress += (limit - progress) * (1 - 0.8 ** clampFrames(now - previous));
      if (limit === 1 && progress > 0.99) progress = 1;
      counter.textContent = String(Math.round(progress * 100)).padStart(3, "0");
      line.style.transform = "scaleX(" + progress + ")";
      if (now - changed > 420) {
        changed = now;
        stage = (stage + 1) % labels.length;
        scramble = 0;
      }
      const count = Math.floor((now - changed) / 30);
      if (count > scramble && scramble < labels[stage].length) {
        scramble = count;
        label.textContent = Array.from(labels[stage], (char, i) =>
          i < count
            ? char
            : String.fromCharCode(65 + Math.floor(Math.random() * 26)),
        ).join("");
      }
      if (progress === 1) {
        exit = now;
        label.textContent = "READY";
        try {
          sessionStorage.setItem(visitKey, "1");
        } catch {
          /* Private browsing can disable storage. */
        }
      }
    }
    previous = now;
    const t = exit ? now - exit : 0;
    letters.forEach((letter, i) => {
      const weight = clamp(progress * (letters.length + 1.5) - i);
      letter.style.fontWeight = String(100 + 20 * Math.round(weight * 23));
      const rise = wordStart
        ? easeOut(clamp((now - wordStart - i * 40) / 850))
        : 0;
      const fade = clamp((t - i * 25) / 450) ** 4;
      letter.style.transform =
        "translateY(" + (105 * (1 - rise) - 30 * fade) + "%)";
      letter.style.opacity = String(1 - fade);
    });
    if (exit) {
      fading.forEach(
        (el) => (el.style.opacity = String((1 - clamp(t / 300)) ** 2)),
      );
      const lift = easeBoth(clamp((t - 200) / 850));
      loader.style.transform = "translateY(" + -100 * lift + "%)";
      loader.style.clipPath =
        "inset(0 round 0 0 " + 48 * lift + "px " + 48 * lift + "px)";
      main.style.transform =
        "translateY(" +
        innerHeight * 0.12 * (1 - easeOut(clamp((t - 400) / 850))) +
        "px)";
      if (t >= 200) reveal();
      if (t >= 1050) root.classList.remove("ld");
      if (t >= 1250) {
        main.style.removeProperty("transform");
        if (!document.body.classList.contains("menu-open")) lenis?.start();
        return;
      }
    }
    frame = requestAnimationFrame(tick);
  }
  frame = requestAnimationFrame(tick);
  signal.addEventListener("abort", () => {
    cancelAnimationFrame(frame);
    root.classList.remove("ld");
    main.style.removeProperty("transform");
  });
}

function clampFrames(milliseconds: number) {
  return Math.max(0, Math.min(30, milliseconds / 16.7));
}
