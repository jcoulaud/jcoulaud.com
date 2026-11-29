const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=/<>";

/**
 * Splits the text of an element into one span per letter and returns a function that scrambles them.
 * The letters cycle through random glyphs and settle back one by one, from left to right.
 */
export function scrambler(el: HTMLElement) {
  const letters = [...(el.textContent ?? "")].map((char) => {
    const span = document.createElement("span");
    span.textContent = char;
    return { span, char };
  });
  el.replaceChildren(...letters.map((l) => l.span));

  let run = 0;
  return () => {
    const id = ++run;
    const start = performance.now();
    const tick = (now: number) => {
      // A newer scramble took over.
      if (id !== run) return;
      let busy = false;
      letters.forEach(({ span, char }, i) => {
        if (char === " " || now - start > 120 + i * 28) span.textContent = char;
        else {
          span.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)]!;
          busy = true;
        }
      });
      if (busy) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
}
