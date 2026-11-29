import { $$, random } from "../dom";
import { toast } from "./toast";

let stop: (() => void) | null = null;
let starting = false;

export const gravityOn = () => stop !== null || starting;

/**
 * Turns the names on screen into physical bodies. They fall, collide and pile up at the bottom of the window.
 * Drag a name to throw it, double-click to shake the pile. Matter.js loads only when gravity starts.
 */
export async function startGravity() {
  if (gravityOn()) return;
  starting = true;
  let Matter: typeof import("matter-js");
  try {
    Matter = await import("matter-js");
  } catch {
    // Offline, or the chunk is gone after a deploy: try again on the next attempt.
    return;
  } finally {
    starting = false;
  }
  const { Engine, Bodies, Body, Composite, Events, Mouse, MouseConstraint } = Matter;

  const onScreen = $$(".item").filter((el) => {
    const r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < innerHeight;
  });

  const engine = Engine.create({ gravity: { y: 1.4 } });
  const items = onScreen.map((el) => {
    const r = el.getBoundingClientRect();
    // The box is a little shorter than the line, so the names stack as close as they sit on the page.
    const body = Bodies.rectangle(r.left + r.width / 2, r.top + r.height / 2, r.width, r.height * 0.82, {
      restitution: 0.25,
      friction: 0.6,
      frictionAir: 0.012,
      chamfer: { radius: 6 },
    });
    // A pop upward with a random spin, so the names scatter before they land instead of falling as one block.
    Body.setAngle(body, random(-0.15, 0.15));
    Body.setVelocity(body, { x: random(-6, 6), y: random(-14, -6) });
    Body.setAngularVelocity(body, random(-0.06, 0.06));
    return { el, body, origin: { ...body.position } };
  });

  const w = innerWidth;
  const h = innerHeight;
  const wall = { isStatic: true };
  Composite.add(engine.world, [
    ...items.map((i) => i.body),
    Bodies.rectangle(w / 2, h + 50, w * 3, 100, wall),
    Bodies.rectangle(-50, h / 2, 100, h * 4, wall),
    Bodies.rectangle(w + 50, h / 2, 100, h * 4, wall),
  ]);

  // A clear layer over the names, under the top bar, takes the pointer so a name can be grabbed.
  const layer = document.createElement("div");
  layer.className = "gravity";
  document.body.append(layer);
  const grab = MouseConstraint.create(engine, {
    mouse: Mouse.create(layer),
    constraint: { stiffness: 0.2, damping: 0.1 },
  });
  Composite.add(engine.world, grab);
  Events.on(grab, "startdrag", () => layer.classList.add("grabbing"));
  Events.on(grab, "enddrag", () => layer.classList.remove("grabbing"));

  layer.addEventListener("dblclick", (e) => {
    for (const { body } of items) {
      const push = 0.06 * body.mass;
      Body.applyForce(body, body.position, { x: Math.sign(body.position.x - e.clientX) * push * 0.4, y: -push });
      Body.setAngularVelocity(body, random(-0.1, 0.1));
    }
  });

  const root = document.documentElement;
  const overflow = root.style.overflow;
  root.style.overflow = "hidden";

  let frame = 0;
  let last = performance.now();
  const step = (now: number) => {
    Engine.update(engine, Math.min(32, now - last));
    last = now;
    for (const { el, body, origin } of items) {
      el.style.transform = `translate(${body.position.x - origin.x}px, ${body.position.y - origin.y}px) rotate(${body.angle}rad)`;
    }
    frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);

  const hide = toast("Gravity is on. Drag the names, double-click to shake them, click my name to stop.");

  stop = () => {
    hide();
    cancelAnimationFrame(frame);
    layer.remove();
    Engine.clear(engine);
    root.style.overflow = overflow;
    // Each name springs back to its place.
    for (const { el } of items) {
      const from = el.style.transform;
      el.style.transform = "";
      el.animate([{ transform: from }, { transform: "none" }], {
        duration: 800,
        easing: "cubic-bezier(0.5, 1.4, 0.4, 1)",
      });
    }
  };
}

export function stopGravity() {
  stop?.();
  stop = null;
}
