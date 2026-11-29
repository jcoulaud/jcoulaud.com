import { $$, storage, transition } from "./dom";

type View = "index" | "list";

/**
 * Index or list. The script in the head restores the saved view before the first paint.
 * Each name morphs from one layout to the other with a view transition.
 */
export function views() {
  const root = document.documentElement;
  const buttons = $$<HTMLButtonElement>("[data-set-view]");
  const names = $$(".name");
  const current = (): View => (root.dataset.view === "list" ? "list" : "index");

  const apply = (view: View) => {
    if (view === "list") root.dataset.view = view;
    else delete root.dataset.view;
    for (const b of buttons) b.setAttribute("aria-pressed", String(b.dataset.setView === view));
  };
  apply(current());

  const set = (view: View) => {
    if (view === current()) return;
    storage.set("view", view);
    // Names get a transition name only during the switch: named elements slow down every other transition.
    names.forEach((el, i) => (el.style.viewTransitionName = `name-${i}`));
    const clear = () => names.forEach((el) => (el.style.viewTransitionName = ""));
    const t = transition(() => apply(view));
    if (t) t.finished.finally(clear);
    else clear();
  };

  for (const b of buttons) b.addEventListener("click", () => set(b.dataset.setView === "list" ? "list" : "index"));
}
