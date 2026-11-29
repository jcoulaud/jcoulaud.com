// Renders public/og.png, the 1200 by 630 image that X and LinkedIn show for a shared link.
// It lists the first names of the index. Run `bun run og` after the top of the list changes.
import { readFileSync } from "node:fs";
import { launch } from "./browser";
import { ordered, projects } from "../src/data/projects";

const font = (pkg: string, file: string) =>
  "data:font/woff2;base64," + readFileSync(`node_modules/@fontsource-variable/${pkg}/files/${file}`).toString("base64");

const names = ordered.slice(0, 6).map((p) => p.name);
const html = `<!doctype html><html><head><style>
@font-face { font-family: G; src: url(${font("geist", "geist-latin-wght-normal.woff2")}); font-weight: 100 900; }
@font-face { font-family: M; src: url(${font("geist-mono", "geist-mono-latin-wght-normal.woff2")}); font-weight: 100 900; }
body { margin: 0; width: 1200px; height: 630px; background: #ecebe6; color: #121211; font-family: G; overflow: hidden; position: relative; }
.bar { position: absolute; top: 40px; left: 56px; right: 56px; display: flex; justify-content: space-between; font: 450 18px M; letter-spacing: .02em; text-transform: uppercase; }
.bar span:last-child { color: #8b8880; }
ol { position: absolute; left: 50px; top: 110px; margin: 0; padding: 0; list-style: none; }
li { font-weight: 600; font-size: 112px; line-height: .94; letter-spacing: -.055em; white-space: nowrap; }
</style></head><body>
<div class="bar"><span>Julien Coulaud</span><span>Side projects (${projects.length})</span></div>
<ol>${names.map((n, i) => `<li style="opacity:${Math.max(0.12, 1 - i * 0.2)}">${n}</li>`).join("")}</ol>
</body></html>`;

const browser = await launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: "public/og.png" });
await browser.close();
console.log("public/og.png");
