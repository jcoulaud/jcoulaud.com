import { $$ } from "./dom";

/** J and K move the focus to the next and previous project, like in a mail app. */
export function navigation() {
  addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || (e.key !== "j" && e.key !== "k")) return;
    const links = $$("a.item");
    const at = links.indexOf(document.activeElement as HTMLElement);
    const next = links[e.key === "j" ? Math.min(at + 1, links.length - 1) : Math.max(at - 1, 0)];
    if (!next) return;
    e.preventDefault();
    next.focus({ preventScroll: true });
    // "auto" follows the stylesheet: smooth, unless the visitor asked for less motion.
    next.scrollIntoView({ block: "center" });
  });
}
