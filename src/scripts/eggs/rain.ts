import { $$, random } from "../dom";
import { toast } from "./toast";

const DROPS = 48;

/** Rains the project icons, and my face, from the top of the window. */
export function rain() {
  const icons = [...new Set($$("[data-icon]").map((el) => el.dataset.icon!)), "/favicon-64.png"];
  const drops = Array.from({ length: DROPS }, async (_, i) => {
    const size = random(28, 72);
    const img = document.createElement("img");
    img.src = icons[i % icons.length]!;
    img.alt = "";
    img.className = "drop";
    img.style.width = img.style.height = `${size}px`;
    img.style.left = `${random(0, innerWidth - size)}px`;
    document.body.append(img);
    const fall = img.animate(
      [
        { transform: `translate(0, ${-size - 20}px) rotate(0deg)` },
        { transform: `translate(${random(-80, 80)}px, ${innerHeight + 20}px) rotate(${random(-360, 360)}deg)` },
      ],
      {
        duration: random(1600, 3600),
        delay: random(0, 1400),
        easing: "cubic-bezier(0.4, 0, 0.9, 0.6)",
        fill: "backwards",
      },
    );
    await fall.finished;
    img.remove();
  });
  const hide = toast("You found it. The icons of my projects are raining on you.");
  Promise.all(drops).then(hide);
}
