import type Lenis from "lenis";

const get = (selector: string) =>
  document.querySelector<HTMLElement>(selector)!;
const all = (selector: string) =>
  Array.from(document.querySelectorAll<HTMLElement>(selector));

export function controls(signal: AbortSignal, reduced: boolean, lenis?: Lenis) {
  const menu = get(".mnav");
  const burger = get(".burger");
  const heroButton = get(".ah-menu");
  const group = get(".mn-g");
  const groupButton = get(".mn-g button");
  const dropdown = get(".dd");
  const toggle = get(".dd button");
  let collapseTimer = 0;
  signal.addEventListener("abort", () => clearTimeout(collapseTimer));
  let returnFocus = heroButton;
  const expand = (open: boolean) => {
    group.classList.toggle("on", open);
    groupButton.setAttribute("aria-expanded", String(open));
    get(".mn-sub").inert = !open;
  };
  expand(false);
  function mobile(open: boolean) {
    clearTimeout(collapseTimer);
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
      collapseTimer = window.setTimeout(() => expand(false), 720);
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
        event.stopPropagation();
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
      if (
        index < 0 ||
        !["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)
      )
        return;
      if (event.key === "Home" || event.key === "End") {
        event.preventDefault();
        items[event.key === "Home" ? 0 : items.length - 1].focus();
        return;
      }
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
      if (e.pointerType === "mouse") {
        clearTimeout(timer);
        timer = window.setTimeout(() => show(true), 90);
      }
    },
    { signal },
  );
  dropdown.addEventListener(
    "pointerleave",
    (event) => {
      if (event.pointerType !== "mouse") return;
      clearTimeout(timer);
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
        if (dropdown.classList.contains("open") && dropdown.contains(event.target as Node)) {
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
    if (i === 0) highlight();
    option.addEventListener("pointerenter", highlight, { signal });
    option.addEventListener("focus", highlight, { signal });
  });

  const rows = all(".ix-r");
  const slides = all(".dock img");
  const bar = get(".ix-hl");
  let activeRow: HTMLElement | null = null;
  rows.forEach((row, i) => {
    const hover = () => {
      rows.forEach((el) => el.classList.toggle("act", row === el));
      bar.style.transition = activeRow
        ? "transform .55s var(--home-expo), height .55s var(--home-expo), opacity .35s ease-out"
        : "opacity .35s ease-out";
      activeRow = row;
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
    row.addEventListener(
      "pointerenter",
      () => {
        if (innerWidth > 900) hover();
      },
      { signal },
    );
    row.addEventListener("focus", hover, { signal });
  });
  window.addEventListener(
    "resize",
    () => {
      if (activeRow) {
        bar.style.height = activeRow.offsetHeight + "px";
        bar.style.transform = "translateY(" + activeRow.offsetTop + "px)";
      }
    },
    { signal },
  );
  for (const event of ["pointerleave", "focusout"])
    get(".ix").addEventListener(
      event,
      () => {
        activeRow = null;
        bar.style.transition = "opacity .4s ease-out";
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
      if (lenis) lenis.scrollTo(0, { duration: 1.6 });
      else scrollTo(0, 0);
    },
    { signal },
  );
  if (reduced || !matchMedia("(hover:hover) and (pointer:fine)").matches)
    return;
  const cursor = get(".cur");
  const cursorText = get(".cur span");
  document.documentElement.classList.add("has-cur");
  let x = innerWidth / 2,
    y = innerHeight / 2,
    goalX = 0,
    goalY = 0,
    frame = 0;
  function follow() {
    const fraction = 0.28;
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
      if (Math.hypot(x - lastX, y - lastY) < 110) return;
      const img = photos[count++ % photos.length];
      img.style.zIndex = String(count);
      img.style.left = x + "px";
      img.style.top = y + "px";
      img.getAnimations().forEach((animation) => animation.cancel());
      const angle = " rotate(" + (Math.random() * 16 - 8) + "deg)";
      const centre = "translate(-50%,-50%)" + angle;
      img.animate(
        [
          {
            opacity: 1,
            transform: centre + " scale(.6)",
            easing: getComputedStyle(img)
              .getPropertyValue("--home-expo")
              .trim(),
          },
          { opacity: 1, transform: centre + " scale(1)", offset: 0.4 },
          {
            opacity: 1,
            transform: centre + " scale(1)",
            offset: 0.44,
            easing: "cubic-bezier(.333,0,.667,0)",
          },
          {
            opacity: 0,
            transform:
              "translate(-50%,calc(-50% + 40px))" + angle + " scale(.85)",
          },
        ],
        1250,
      );
      lastX = x;
      lastY = y;
    },
    { signal },
  );
}
