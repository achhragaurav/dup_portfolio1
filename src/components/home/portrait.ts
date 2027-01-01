// Non-uniform pose spacing, in source frame units per 1% of the turn.
const poses = [
  0, 3.91, 5.74, 7.26, 8.5, 9.59, 10.55, 11.42, 12.26, 13.05, 13.79, 14.54,
  15.26, 15.96, 16.62, 17.27, 17.91, 18.53, 19.14, 19.71, 20.29, 20.87, 21.43,
  21.98, 22.52, 23.05, 23.59, 24.13, 24.67, 25.21, 25.72, 26.25, 26.77, 27.3,
  27.82, 28.34, 28.86, 29.36, 29.86, 30.35, 30.85, 31.34, 31.83, 32.31, 32.8,
  33.27, 33.75, 34.23, 34.72, 35.21, 35.69, 36.18, 36.65, 37.13, 37.62, 38.11,
  38.59, 39.07, 39.56, 40.04, 40.52, 41, 41.5, 42, 42.51, 43.02, 43.54, 44.07,
  44.61, 45.15, 45.7, 46.26, 46.82, 47.38, 47.94, 48.51, 49.08, 49.66, 50.23,
  50.82, 51.42, 52.03, 52.66, 53.29, 53.93, 54.61, 55.3, 56, 56.73, 57.47,
  58.22, 59.01, 59.82, 60.68, 61.58, 62.54, 63.53, 64.56, 65.6, 66.64, 69,
];
const neutral = 0.195;
const toPose = (x: number) =>
  x < 0.5 ? 2 * x * neutral : neutral + (x - 0.5) * 2 * (1 - neutral);
const unit = (n: number) => Math.max(0, Math.min(1, n));

export function portrait(
  canvas: HTMLCanvasElement,
  signal: AbortSignal,
  reduced: boolean,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const images: HTMLImageElement[] = [];
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  let current = neutral,
    target = neutral,
    raf = 0,
    last = "",
    shift = 0,
    desiredShift = 0;
  function draw(pose: number) {
    if (!ctx || signal.aborted) return;
    let before = Math.floor(pose),
      after = before + 1;
    while (before >= 0 && !images[before]?.naturalWidth) before--;
    while (after < 70 && !images[after]?.naturalWidth) after++;
    if (before < 0) before = after;
    if (before === 70) return;
    const mix =
      after > before && after < 70 ? (pose - before) / (after - before) : 0;
    const key =
      before + ":" + (mix > 0.01 ? after + "-" + Math.round(64 * mix) : "");
    if (key === last) return;
    last = key;
    ctx.clearRect(0, 0, 3600, 2010);
    ctx.drawImage(images[before], 792, 550.5, 1971.7, 1467.8);
    if (mix > 0.01) {
      ctx.globalAlpha = mix;
      ctx.drawImage(images[after], 792, 550.5, 1971.7, 1467.8);
      ctx.globalAlpha = 1;
    }
  }
  function pose() {
    const point = current * 100;
    const i = Math.min(99, Math.floor(point));
    return poses[i] + (poses[i + 1] - poses[i]) * (point - i);
  }
  function resize() {
    if (!ctx) return;
    const css = getComputedStyle(canvas);
    const fit = css.objectFit === "cover" ? Math.max : Math.min;
    const scale = Math.min(
      1,
      fit(canvas.clientWidth / 3600, canvas.clientHeight / 2010) *
        parseFloat(css.scale) *
        Math.min(devicePixelRatio, 2),
    );
    if (!scale) return;
    canvas.width = Math.round(3600 * scale);
    canvas.height = Math.round(2010 * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.imageSmoothingQuality = "high";
    last = "";
    draw(pose());
  }
  function load(index: number) {
    if (images[index] || signal.aborted) return;
    const frame = new Image();
    frame.decoding = "async";
    images[index] = frame;
    frame.onload = () => {
      if (!last || Math.abs(index - pose()) <= 1) draw(pose());
    };
    frame.src = canvas.dataset.turn + String(index).padStart(2, "0") + ".webp";
  }
  load(20);
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  signal.addEventListener("abort", () => {
    observer.disconnect();
    cancelAnimationFrame(raf);
  });
  if (reduced) return;
  function tick() {
    raf = 0;
    current += (target - current) * 0.09;
    shift += (desiredShift - shift) * 0.06;
    if (Math.abs(target - current) < 0.0005) current = target;
    canvas.style.transform =
      innerWidth > 900 ? "translateX(" + shift + "px)" : "";
    draw(pose());
    if (current !== target || Math.abs(shift - desiredShift) > 0.002)
      raf = requestAnimationFrame(tick);
  }
  function move(value: number) {
    target = value;
    if (!raf) raf = requestAnimationFrame(tick);
  }
  const preload = (step: number) => {
    for (let i = 0; i < 70; i += step) load(i);
    load(69);
  };
  if (fine) {
    const timer = window.setTimeout(() => preload(1), 2500);
    signal.addEventListener("abort", () => clearTimeout(timer));
    window.addEventListener("pointermove", () => preload(1), {
      once: true,
      signal,
    });
    window.addEventListener(
      "pointermove",
      (event) => {
        const x = unit(event.clientX / innerWidth);
        desiredShift = 10 * (x - 0.5);
        move(toPose(x));
      },
      { signal },
    );
    document.documentElement.addEventListener(
      "pointerleave",
      () => move(neutral),
      { signal },
    );
    return;
  }

  const stage = canvas.closest<HTMLElement>(".ah-hero")!;
  stage.style.touchAction = "pan-y";
  let drag: { x: number; y: number; origin: number } | null = null;
  let fraction = 0.5,
    used = false,
    returnTimer = 0,
    hintTimer = 0;
  stage.addEventListener(
    "pointerdown",
    (event) => {
      if (event.pointerType === "mouse") return;
      preload(2);
      drag = { x: event.clientX, y: event.clientY, origin: fraction };
    },
    { signal },
  );
  stage.addEventListener(
    "pointermove",
    (event) => {
      if (!drag) return;
      const dx = event.clientX - drag.x,
        dy = event.clientY - drag.y;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return;
      if (Math.abs(dy) >= Math.abs(dx)) {
        drag = null;
        return;
      }
      used = true;
      fraction = unit(drag.origin + dx / (stage.clientWidth * 0.7));
      move(toPose(fraction));
    },
    { signal },
  );
  for (const event of ["pointerup", "pointercancel"])
    stage.addEventListener(
      event,
      () => {
        drag = null;
      },
      { signal },
    );
  function hint() {
    preload(6);
    load(43);
    load(44);
    hintTimer = window.setTimeout(() => {
      if (used) return;
      move(toPose(0.78));
      returnTimer = window.setTimeout(() => {
        if (!used) move(neutral);
      }, 1300);
    }, 1600);
  }
  if (document.readyState === "complete") hint();
  else window.addEventListener("load", hint, { once: true, signal });
  signal.addEventListener("abort", () => {
    clearTimeout(hintTimer);
    clearTimeout(returnTimer);
  });
}
