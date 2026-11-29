import { $, storage, transition } from "./dom";
import { pixelFrames } from "./pixels";

type Theme = "light" | "dark";

const DURATION = 700;

/**
 * The switch in the top bar. The script in the head sets the first theme before paint,
 * from the saved choice or the system. Without a saved choice, the page follows system changes.
 * The new theme appears pixel by pixel, in a wave from the switch.
 */
export function theme() {
  const root = document.documentElement;
  const button = $("[data-theme-toggle]");
  const system = matchMedia("(prefers-color-scheme: dark)");
  const current = (): Theme => (root.dataset.theme === "dark" ? "dark" : "light");

  const apply = (next: Theme) => {
    root.dataset.theme = next;
    button.setAttribute("aria-label", `Switch to the ${next === "dark" ? "light" : "dark"} theme`);
  };
  apply(current());

  button.addEventListener("click", () => {
    const next = current() === "dark" ? "light" : "dark";
    storage.set("theme", next);
    const box = button.getBoundingClientRect();
    const frames = pixelFrames(box.left + box.width / 2, box.top + box.height / 2);
    const t = transition(() => apply(next), "pixels");
    t?.ready.then(() =>
      root.animate(
        { maskImage: frames },
        { duration: DURATION, easing: "linear", fill: "both", pseudoElement: "::view-transition-new(root)" },
      ),
    );
  });

  system.addEventListener("change", (e) => {
    if (!storage.get("theme")) apply(e.matches ? "dark" : "light");
  });
}
