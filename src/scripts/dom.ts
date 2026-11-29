/** True when the visitor asked the system for less motion. Effects then jump to their end state. */
export const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The first element that matches. The page always has it, so a missing one is a bug worth an error. */
export function $<T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T {
  const el = root.querySelector<T>(selector);
  if (!el) throw new Error(`Missing element: ${selector}`);
  return el;
}

export function $$<T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T[] {
  return [...root.querySelectorAll<T>(selector)];
}

/** localStorage that fails quietly: private windows and blocked storage throw on access. */
export const storage = {
  get(key: string) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // The choice then lasts for this visit only.
    }
  },
};

/** Runs a DOM change inside a view transition when the browser has them and motion is welcome. */
export function transition(change: () => void, className?: string) {
  if (reducedMotion || !document.startViewTransition) return change();
  const root = document.documentElement;
  if (className) root.classList.add(className);
  const t = document.startViewTransition(change);
  if (className) t.finished.finally(() => root.classList.remove(className));
  return t;
}

export const random = (min: number, max: number) => min + Math.random() * (max - min);
