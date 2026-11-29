import { random } from "./dom";

const CELL = 28;
const FRAMES = 14;
// How much of a pixel's turn comes from its distance to the origin. The rest is noise.
const WAVE = 0.65;

/**
 * Mask frames that reveal the page pixel by pixel, in a wave from (x, y) with some noise.
 * Each frame is an SVG of the pixels shown so far, so the pixels stay sharp at any size.
 */
export function pixelFrames(x: number, y: number) {
  const cols = Math.ceil(innerWidth / CELL);
  const rows = Math.ceil(innerHeight / CELL);
  const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const turn = Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => {
      const d = Math.hypot((c + 0.5) * CELL - x, (r + 0.5) * CELL - y) / far;
      return d * WAVE + random(0, 1 - WAVE);
    }),
  );

  return Array.from({ length: FRAMES + 1 }, (_, f) => {
    const until = f / FRAMES;
    let rects = "";
    turn.forEach((row, r) => {
      // One rectangle per run of shown pixels keeps each frame small.
      let start = -1;
      row.forEach((t, c) => {
        const shown = t <= until;
        if (shown && start < 0) start = c;
        if ((!shown || c === cols - 1) && start >= 0) {
          const end = shown ? c + 1 : c;
          rects += `<rect x="${start}" y="${r}" width="${end - start}" height="1"/>`;
          start = -1;
        }
      });
    });
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${cols} ${rows}" preserveAspectRatio="none" shape-rendering="crispEdges">${rects}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  });
}
