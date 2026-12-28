import type Lenis from "lenis";

const get = (selector: string) =>
  document.querySelector<HTMLElement>(selector)!;
const all = (selector: string) =>
  Array.from(document.querySelectorAll<HTMLElement>(selector));

// Sampled at 1440px. Each row gives the pointer position and the six glyph
// weights. Lighter neighbours compensate as the focused letters expand.
const wordWeights = [
  [10, 900, 485, 331, 319, 318, 318],
  [180, 900, 669, 303, 249, 242, 241],
  [390, 692, 900, 510, 250, 175, 159],
  [590, 251, 817, 900, 528, 253, 118],
  [790, 100, 338, 872, 900, 617, 177],
  [940, 100, 140, 529, 892, 900, 391],
  [1080, 136, 149, 317, 666, 900, 783],
  [1250, 270, 272, 305, 453, 756, 900],
  [1380, 366, 366, 373, 420, 581, 900],
];

export function controls(signal: AbortSignal, reduced: boolean, lenis?: Lenis) {
  const menu = get(".mnav");
  const burger = get(".burger");
  const heroButton = get(".ah-menu");
  const group = get(".mn-g");
  const groupButton = get(".mn-g button");
  const dropdown = get(".dd");
  const toggle = get(".dd button");
  let returnFocus = heroButton;
  const expand = (open: boolean) => {
    group.classList.toggle("on", open);
    groupButton.setAttribute("aria-expanded", String(open));
    get(".mn-sub").inert = !open;
  };
  expand(false);
  function mobile(open: boolean) {
    menu.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    menu.setAttribute("aria-hidden", String(!open));
    menu.inert = !open;
    burger.setAttribute("aria-expanded", String(open));
    get(".burger span").textContent = open ? "Close" : "Menu";
    get("main").inert = open;
    menu.toggleAttribute("data-lenis-prevent", open);
    get(".ft").inert = open;
    if (open) {
      lenis?.stop();
      burger.focus({ preventScroll: true });
    } else {
      expand(false);
      lenis?.start();
      returnFocus.focus({ preventScroll: true });
    }
  }
  menu.inert = true;
  for (const button of [burger, heroButton])
    button.addEventListener(
      "click",
      () => {
        const open = !menu.classList.contains("open");
        if (open) returnFocus = button;
        mobile(open);
      },
      { signal },
    );
  groupButton.addEventListener(
    "click",
    () => expand(!group.classList.contains("on")),
    { signal },
  );
  menu.addEventListener(
    "click",
    (event) => {
      if ((event.target as Element).closest("a")) mobile(false);
    },
    { signal },
  );
  window.addEventListener(
    "resize",
    () => {
      if (innerWidth > 900 && menu.classList.contains("open")) mobile(false);
    },
    { signal },
  );

  let timer = 0;
  function show(open: boolean) {
    clearTimeout(timer);
    dropdown.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }
  toggle.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        show(true);
        get(".dd-list a").focus();
      }
    },
    { signal },
  );
  dropdown.addEventListener(
    "keydown",
    (event) => {
      const items = all(".dd-p a");
      const index = items.indexOf(event.target as HTMLElement);
      if (index < 0 || !["ArrowDown", "ArrowUp"].includes(event.key)) return;
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      items[(index + step + items.length) % items.length].focus();
    },
    { signal },
  );
  toggle.addEventListener(
    "click",
    () => show(!dropdown.classList.contains("open")),
    { signal },
  );
  dropdown.addEventListener(
    "pointerenter",
    (e) => {
      if (e.pointerType === "mouse") show(true);
    },
    { signal },
  );
  dropdown.addEventListener(
    "pointerleave",
    () => {
      timer = window.setTimeout(() => show(false), 180);
    },
    { signal },
  );
  for (const event of ["focusin", "pointerdown"])
    document.addEventListener(
      event,
      (e) => {
        if (!dropdown.contains(e.target as Node)) show(false);
      },
      { signal },
    );
  signal.addEventListener("abort", () => {
    clearTimeout(timer);
    document.querySelector("main")?.removeAttribute("inert");
  });
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape") {
        if (menu.classList.contains("open")) mobile(false);
        if (dropdown.classList.contains("open")) {
          show(false);
          toggle.focus();
        }
      }
    },
    { signal },
  );
  const previews = all(".dd-img img");
  const options = all(".dd-list a");
  options.forEach((option, i) => {
    function highlight() {
      options.forEach((link, index) =>
        link.classList.toggle("on", index === i),
      );
      previews.forEach((img, index) => img.classList.toggle("on", index === i));
    }
    option.addEventListener("pointerenter", highlight, { signal });
    option.addEventListener("focus", highlight, { signal });
  });

  const rows = all(".ix-r");
  const slides = all(".dock img");
  const bar = get(".ix-hl");
  rows.forEach((row, i) => {
    const hover = () => {
      rows.forEach((el) => el.classList.toggle("act", row === el));
      bar.style.height = row.offsetHeight + "px";
      bar.style.transform = "translateY(" + row.offsetTop + "px)";
      bar.style.opacity = "1";
      if (!slides[i].classList.contains("on")) {
        slides.forEach((el, index) => {
          el.classList.toggle("was", el.classList.contains("on"));
          el.classList.toggle("on", index === i);
        });
      }
      get("[data-dock-n]").textContent = "0" + (i + 1) + " / 05";
    };
    row.addEventListener("pointerenter", hover, { signal });
    row.addEventListener("focus", hover, { signal });
  });
  for (const event of ["pointerleave", "focusout"])
    get(".ix").addEventListener(
      event,
      () => {
        bar.style.opacity = "0";
        rows.forEach((row) => row.classList.remove("act"));
      },
      { signal },
    );

  const questions = all(".acc-b");
  questions.forEach((button) =>
    button.addEventListener(
      "click",
      () => {
        questions.forEach((item) => {
          const open =
            item === button && !item.parentElement!.classList.contains("open");
          item.parentElement!.classList.toggle("open", open);
          item.setAttribute("aria-expanded", String(open));
          item.nextElementSibling?.setAttribute("aria-hidden", String(!open));
        });
      },
      { signal },
    ),
  );
  const face = get(".cl-i");
  const email = get(".cl-t a");
  for (const event of ["pointerenter", "focus"])
    email.addEventListener(event, () => face.classList.add("is-grin"), {
      signal,
    });
  for (const event of ["pointerleave", "blur"])
    email.addEventListener(event, () => face.classList.remove("is-grin"), {
      signal,
    });
  get("[data-top]").addEventListener(
    "click",
    () => {
      if (lenis) lenis.scrollTo(0);
      else scrollTo(0, 0);
    },
    { signal },
  );
  if (reduced || !matchMedia("(hover:hover) and (pointer:fine)").matches)
    return;
  const cursor = get(".cur");
  const cursorText = get(".cur span");
  document.documentElement.classList.add("has-cur");
  let x = 0,
    y = 0,
    goalX = 0,
    goalY = 0,
    frame = 0,
    lastTime = 0;
  function follow(time: number) {
    const fraction = 1 - Math.exp(-(time - lastTime) / 72);
    lastTime = time;
    x += (goalX - x) * fraction;
    y += (goalY - y) * fraction;
    cursor.style.transform = "translate3d(" + x + "px," + y + "px,0)";
    frame =
      Math.hypot(goalX - x, goalY - y) > 0.02
        ? requestAnimationFrame(follow)
        : 0;
  }
  signal.addEventListener("abort", () => cancelAnimationFrame(frame));
  document.addEventListener(
    "pointerover",
    (event) => {
      const hovered = (event.target as Element).closest<HTMLElement>(
        "a,button,[data-cur]",
      );
      const label = hovered?.dataset.cur;
      cursor.classList.toggle("link", !!hovered && !label);
      cursor.classList.toggle("lab", !!label);
      if (cursorText.textContent !== (label || ""))
        cursorText.textContent = label || "";
    },
    { signal },
  );
  document.addEventListener(
    "pointermove",
    (event) => {
      goalX = event.clientX;
      goalY = event.clientY;
      cursor.classList.add("on");
      if (!frame) {
        lastTime = performance.now();
        frame = requestAnimationFrame(follow);
      }
    },
    { signal },
  );
  document.addEventListener(
    "pointerleave",
    () => cursor.classList.remove("on"),
    { signal },
  );
  const photos = all(".trail img");
  let lastX = 0,
    lastY = 0,
    count = 0;
  get(".intro").addEventListener(
    "pointermove",
    (event) => {
      const bounds = get(".trail").getBoundingClientRect();
      const x = event.clientX - bounds.left,
        y = event.clientY - bounds.top;
      if (Math.hypot(x - lastX, y - lastY) < 90) return;
      const img = photos[count++ % photos.length];
      img.style.zIndex = String(count);
      img.style.left = x + "px";
      img.style.top = y + "px";
      img.getAnimations().forEach((animation) => animation.cancel());
      img.animate(
        [
          { opacity: 0, transform: "translate(-50%,-50%) scale(.6)" },
          {
            opacity: 1,
            transform: "translate(-50%,-50%) scale(1)",
            offset: 0.23,
          },
          { opacity: 1, transform: "translate(-50%,-54%)", offset: 0.55 },
          { opacity: 0, transform: "translate(-50%,-85%) scale(.7)" },
        ],
        { duration: 1050 },
      );
      lastX = x;
      lastY = y;
    },
    { signal },
  );
  const letters = all(".fwc");
  const word = get(".ft-word");
  word.addEventListener(
    "pointermove",
    (event) => {
      const bounds = word.getBoundingClientRect();
      const position = Math.min(
        1380,
        Math.max(10, 7 + ((event.clientX - bounds.left) * 1377) / bounds.width),
      );
      const right = Math.max(
        1,
        wordWeights.findIndex((row) => row[0] >= position),
      );
      const a = wordWeights[right - 1],
        b = wordWeights[right];
      const fraction = (position - a[0]) / (b[0] - a[0]);
      letters.forEach((letter, index) => {
        const weight = a[index + 1] * (1 - fraction) + b[index + 1] * fraction;
        letter.style.setProperty("--w", weight.toFixed(1));
      });
    },
    { signal },
  );
  word.addEventListener(
    "pointerleave",
    () => letters.forEach((letter) => letter.style.removeProperty("--w")),
    { signal },
  );
}
