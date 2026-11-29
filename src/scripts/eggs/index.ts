// The small games hidden in the page:
// - Point at or click my name in the top bar: its letters scramble.
// - Click my name five times quickly, or shake the phone: gravity pulls the names down. See gravity.ts.
// - Type the Konami code, or press and hold my name on a phone: the project icons rain. See rain.ts.
// - The browser console gives a hint.
import { $, reducedMotion } from "../dom";
import { gravityOn, startGravity, stopGravity } from "./gravity";
import { rain } from "./rain";
import { scrambler } from "./scramble";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];
const CLICKS = 5;
const CLICK_WINDOW = 1600;
const HOLD = 600;
const SHAKES = 3;
const SHAKE_WINDOW = 800;
// In m/s², without gravity. A firm shake passes it, walking with the phone does not.
const SHAKE_FORCE = 18;

export function eggs() {
  if (reducedMotion) return;
  console.log(
    "%cHi, I'm Julien.%c\nYou opened the console, so here is a hint: ↑ ↑ ↓ ↓ ← → ← → B A",
    "font: 600 16px system-ui",
    "font: 12px ui-monospace, monospace",
  );

  const who = $<HTMLAnchorElement>("[data-who]");
  const scramble = scrambler($("[data-who-name]", who));
  who.addEventListener("pointerenter", scramble);

  const clicks = recent(CLICK_WINDOW);
  let suppressClick = false;
  who.addEventListener("click", (e) => {
    // The click that ends a long press does nothing else.
    if (suppressClick) {
      suppressClick = false;
      return e.preventDefault();
    }
    scramble();
    $(".face", who).animate([{ transform: "rotate(0)" }, { transform: "rotate(360deg)" }], {
      duration: 600,
      easing: "cubic-bezier(0.5, 1.6, 0.4, 1)",
    });
    if (gravityOn()) {
      clicks.clear();
      return stopGravity();
    }
    const count = clicks.add();
    // A second quick click means play, not "back to the top": the moment to ask iOS for the motion sensor.
    if (count === 2) askForMotion();
    if (count >= CLICKS) {
      clicks.clear();
      // The click also scrolls back to the top. Gravity measures the names once they rest.
      afterScroll().then(startGravity);
    }
  });

  if (matchMedia("(pointer: coarse)").matches) {
    onLongPress(who, () => {
      suppressClick = true;
      rain();
    });
    onShake(startGravity);
  }

  let typed: string[] = [];
  addEventListener("keydown", (e) => {
    typed = [...typed, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-KONAMI.length);
    if (typed.join() === KONAMI.join()) {
      typed = [];
      rain();
    }
  });
}

/** Counts the events of the last `span` milliseconds. */
function recent(span: number) {
  let times: number[] = [];
  return {
    add() {
      const now = performance.now();
      times = [...times.filter((t) => now - t < span), now];
      return times.length;
    },
    clear() {
      times = [];
    },
  };
}

/** iOS reports motion only after the visitor allows it, and can ask only during a tap. */
function askForMotion() {
  const motion = DeviceMotionEvent as unknown as { requestPermission?: () => Promise<string> };
  motion.requestPermission?.().catch(() => {});
}

/** Calls `action` when the element is pressed and held, without the system's text or link menu. */
function onLongPress(el: HTMLElement, action: () => void) {
  let timer = 0;
  el.addEventListener("pointerdown", () => (timer = window.setTimeout(action, HOLD)));
  for (const type of ["pointerup", "pointercancel", "pointerleave"])
    el.addEventListener(type, () => clearTimeout(timer));
  el.addEventListener("contextmenu", (e) => e.preventDefault());
}

/** Calls `action` after a few firm jolts in a short time. */
function onShake(action: () => void) {
  const shakes = recent(SHAKE_WINDOW);
  addEventListener("devicemotion", (e) => {
    const a = e.acceleration;
    if (!a || gravityOn() || Math.hypot(a.x ?? 0, a.y ?? 0, a.z ?? 0) < SHAKE_FORCE) return;
    if (shakes.add() >= SHAKES) {
      shakes.clear();
      action();
    }
  });
}

/** Resolves once the page has not scrolled for a moment. Safari has no `scrollend` event yet. */
function afterScroll(quiet = 120) {
  return new Promise<void>((resolve) => {
    let timer = 0;
    const done = () => {
      removeEventListener("scroll", wait);
      resolve();
    };
    const wait = () => {
      clearTimeout(timer);
      timer = window.setTimeout(done, quiet);
    };
    addEventListener("scroll", wait, { passive: true });
    wait();
  });
}
