// Renders public/og.png, the 1200 by 630 image that X and LinkedIn show for a shared link.
// It shows the tagline. Run `bun run og` after the tagline changes.
import { readFileSync } from "node:fs";
import { launch } from "./browser";
import { tagline } from "../src/data/projects";

const file = (path: string, type: string) => `data:${type};base64,` + readFileSync(path).toString("base64");
const font = (pkg: string, name: string) =>
  file(`node_modules/@fontsource-variable/${pkg}/files/${name}`, "font/woff2");

// The first sentence in ink, the rest muted.
const [first, ...rest] = tagline.split(/(?<=\.) /);
const html = `<!doctype html><html><head><style>
@font-face { font-family: G; src: url(${font("geist", "geist-latin-wght-normal.woff2")}); font-weight: 100 900; }
@font-face { font-family: M; src: url(${font("geist-mono", "geist-mono-latin-wght-normal.woff2")}); font-weight: 100 900; }
body { margin: 0; width: 1200px; height: 630px; box-sizing: border-box; padding: 56px 64px 64px; background: #0f0f0e; color: #ecebe6; font-family: G; display: flex; flex-direction: column; justify-content: space-between; }
.bar { display: flex; justify-content: space-between; align-items: center; font: 450 30px M; letter-spacing: .02em; text-transform: uppercase; }
.who { display: flex; align-items: center; gap: 22px; }
.who img { width: 80px; height: 80px; border-radius: 50%; }
.bar span:last-child { color: #8f8c85; text-transform: none; }
p { margin: 0; font-weight: 600; font-size: 80px; line-height: 1; letter-spacing: -.045em; text-wrap: balance; }
p span { color: #8f8c85; }
</style></head><body>
<div class="bar"><span class="who"><img src="${file("assets/avatar.jpg", "image/jpeg")}" />Julien Coulaud</span><span>jcoulaud.com</span></div>
<p>${first} <span>${rest.join(" ")}</span></p>
</body></html>`;

const browser = await launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: "public/og.png" });
await browser.close();
console.log("public/og.png");
