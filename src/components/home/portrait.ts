// The portrait occupies a fixed region of the illustration's virtual stage.
export function portrait(
  canvas: HTMLCanvasElement,
  signal: AbortSignal,
  reduced: boolean,
) {
  const context = canvas.getContext("2d");
  if (!context) return;
  // Decode only requested frames. Keep a small cache on memory-constrained devices.
  const frames = new Map<number, HTMLImageElement>();
  let position = 20;
  let target = position;
  let drawn = -1;
  let raf = 0;

  function load(index: number) {
    if (frames.has(index)) return;
    const image = new Image();
    if (frames.size >= 12) {
      for (const oldest of frames.keys()) {
        if (oldest === drawn) continue;
        frames.delete(oldest);
        break;
      }
    }
    frames.set(index, image);
    image.onload = () => {
      if (!signal.aborted && (index === Math.round(position) || drawn < 0))
        paint(index);
    };
    image.src = canvas.dataset.turn + String(index).padStart(2, "0") + ".webp";
  }

  function paint(index: number) {
    const image = frames.get(index);
    if (!context || !image?.naturalWidth || drawn === index) return;
    drawn = index;
    const ratio = canvas.width / 1812;
    const width = 993.14 * ratio;
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(
      image,
      398.52 * ratio,
      277.16 * ratio,
      width,
      739 * ratio,
    );
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.round(
      Math.max(
        canvas.clientWidth * (innerWidth <= 900 ? 1.1 : 1.28),
        innerWidth <= 900 ? rect.height * 1.79 : 0,
      ) * Math.min(devicePixelRatio, 2),
    );
    canvas.height = Math.round(canvas.width / 1.79);
    const previous = drawn;
    drawn = -1;
    if (previous >= 0 && !frames.has(previous)) load(previous);
    paint(previous);
  }
  resize();
  load(20);
  window.addEventListener("resize", resize, { signal });
  if (reduced || !matchMedia("(pointer:fine)").matches) return;

  function turn() {
    position += (target - position) * 0.15;
    const frame = Math.round(position);
    load(frame);
    paint(frame);
    raf = Math.abs(position - target) > 0.05 ? requestAnimationFrame(turn) : 0;
  }
  window.addEventListener(
    "pointermove",
    (event) => {
      if (scrollY > innerHeight || event.pointerType !== "mouse") return;
      const x = Math.min(1, Math.max(-1, (event.clientX / innerWidth) * 2 - 1));
      target = Math.round(20 + x * (x < 0 ? 20 : 35));
      canvas.style.transform = "translateX(" + x * 5 + "px)";
      if (!raf) raf = requestAnimationFrame(turn);
    },
    { signal },
  );
  signal.addEventListener("abort", () => cancelAnimationFrame(raf));
}
