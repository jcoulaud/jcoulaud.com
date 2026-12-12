import { $, $$, reducedMotion } from "./dom";

const ITEM = ".item";
const GAP = 40;
const EDGE = 12;
const TOP = 60;

/**
 * The card shows the project screenshot or its icon on a gradient.
 * With a mouse it trails the pointer and sits beside the name that has keyboard focus.
 * Touch links use the browser’s native single tap.
 */
export function preview() {
  if (!matchMedia("(any-hover: hover)").matches) return;
  follow(createCard());
  $("[data-sections]").addEventListener("pointerenter", preload, { once: true });
}

function preload() {
  for (const el of $$("[data-shot]")) new Image().src = el.dataset.shot!;
}

/** The project row an event happened in, if any. */
function itemOf(target: EventTarget | null) {
  return target instanceof Element ? target.closest<HTMLElement>(ITEM) : null;
}

// Full rows are links. Hover only the name so the card stays out of the way while reading.
function hoveredItem(target: EventTarget | null) {
  return target instanceof Element && target.matches(".name") ? itemOf(target) : null;
}

type Card = ReturnType<typeof createCard>;

function createCard() {
  const box = $("[data-peek]");
  const frame = $("[data-peek-frame]");
  let current: HTMLElement | null = null;

  const show = (item: HTMLElement) => {
    if (item === current) return;
    current?.removeAttribute("data-picked");
    current = item;
    item.setAttribute("data-picked", "");
    frame.replaceChildren(art(item));
    box.classList.add("on");
  };

  const hide = () => {
    current?.removeAttribute("data-picked");
    current = null;
    box.classList.remove("on");
  };

  return { box, show, hide, current: () => current };
}

/** The picture in the card. Built from nodes, not HTML strings, so data never becomes markup. */
function art(item: HTMLElement) {
  const { shot, icon, tint } = item.dataset;
  if (shot) return image(shot);
  const tile = document.createElement("div");
  tile.className = "tile";
  tile.style.background = `linear-gradient(150deg, ${tint})`;
  if (icon) tile.append(image(icon));
  else {
    const letter = document.createElement("span");
    letter.textContent = item.querySelector(".name")?.textContent?.[0] ?? "";
    tile.append(letter);
  }
  return tile;
}

function image(src: string) {
  const img = document.createElement("img");
  img.src = src;
  img.alt = "";
  return img;
}

/** Mouse and keyboard: the card moves on a spring toward its target and leans with its speed. */
function follow({ box, show, hide, current }: Card) {
  let x = 0;
  let y = 0;
  let tx = 0;
  let ty = 0;
  let vx = 0;
  let running = false;
  // Where the pointer was last, to find the name under it after a scroll.
  let px: number | null = null;
  let py = 0;
  // True while the keyboard, not the pointer, placed the card.
  let keyboard = false;

  // The card's size changes only with the project and the window, so it is measured then, not on every move.
  let w = 0;
  let h = 0;
  const measure = () => {
    w = box.offsetWidth;
    h = box.offsetHeight;
  };

  const open = (item: HTMLElement) => {
    if (item === current()) return;
    show(item);
    measure();
  };

  const clampY = (centre: number) => Math.min(Math.max(centre - h / 2, TOP), innerHeight - h - EDGE);

  const step = () => {
    const k = reducedMotion ? 1 : 0.16;
    const dx = (tx - x) * k;
    x += dx;
    y += (ty - y) * k;
    vx = vx * 0.8 + dx * 0.2;
    const tilt = reducedMotion ? 0 : Math.max(-8, Math.min(8, vx * 0.35));
    box.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt}deg)`;
    // Stop once the card is at rest. The next move starts the loop again.
    running = Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(vx) > 0.2;
    if (running) requestAnimationFrame(step);
  };

  const moveTo = (jump: boolean) => {
    if (jump) {
      x = tx;
      y = ty;
    }
    if (!running) {
      running = true;
      requestAnimationFrame(step);
    }
  };

  const besidePointer = (cx: number, cy: number) => {
    const next = cx + GAP + w > innerWidth - EDGE ? cx - w - GAP : cx + GAP;
    tx = Math.max(EDGE, Math.min(next, innerWidth - w - EDGE));
    ty = clampY(cy);
  };

  const besideName = (item: HTMLElement) => {
    const name = $(".name", item).getBoundingClientRect();
    tx = Math.min(name.right + GAP * 3, innerWidth - w - EDGE);
    ty = clampY(name.top + name.height / 2);
  };

  const clearPointer = () => {
    px = null;
    hide();
  };

  const track = (target: EventTarget | null) => {
    if (px === null) return;
    const item = hoveredItem(target);
    if (!item) return hide();
    const wasHidden = !current();
    open(item);
    besidePointer(px, py);
    moveTo(wasHidden);
  };

  addEventListener("resize", clearPointer);
  document.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    keyboard = false;
    px = e.clientX;
    py = e.clientY;
    track(e.target);
  });
  document.documentElement.addEventListener("pointerleave", clearPointer);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") clearPointer();
  });
  document.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch" || !itemOf(e.target)) clearPointer();
  });

  document.addEventListener("focusin", (e) => {
    const item = itemOf(e.target);
    if (!item?.matches(":focus-visible")) return;
    keyboard = true;
    const wasHidden = !current();
    open(item);
    besideName(item);
    moveTo(wasHidden);
  });
  document.addEventListener("focusout", (e) => {
    if (keyboard && itemOf(e.target)) hide();
  });

  addEventListener(
    "scroll",
    () => {
      // A gap can hide the card while the pointer stays still over the scrolling page.
      if (!keyboard) {
        if (px !== null) track(document.elementFromPoint(px, py));
        return;
      }
      const item = current();
      if (!item) return;
      besideName(item);
      moveTo(false);
    },
    { passive: true },
  );
}
