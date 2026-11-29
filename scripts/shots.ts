// Takes the screenshots for the hover previews, as public/shots/<slug>.jpg.
//
//   bun run shots              every project with a link, except archived ones
//   bun run shots Dinghy Gib   only these projects
import { errors } from "playwright";
import { projects, slug } from "../src/data/projects";
import { launch } from "./browser";

const INTRO_SETTLE_MS = 2500;

const only = process.argv.slice(2).map((n) => n.toLowerCase());
const targets = projects.filter((p) =>
  only.length ? only.includes(p.name.toLowerCase()) : p.url && p.status !== "discontinued",
);

const browser = await launch();
const context = await browser.newContext({
  viewport: { width: 1280, height: 800 },
  deviceScaleFactor: 0.75,
  colorScheme: "light",
});
for (const p of targets) {
  if (!p.url) {
    console.log(`skip ${p.name}: no link`);
    continue;
  }
  const page = await context.newPage();
  try {
    // Some sites never go quiet on the network. They are shot anyway once the time runs out.
    await page.goto(p.url, { waitUntil: "networkidle", timeout: 25_000 }).catch((error: unknown) => {
      if (!(error instanceof errors.TimeoutError)) throw error;
    });
    await page.waitForTimeout(INTRO_SETTLE_MS);
    await page.screenshot({ path: `public/shots/${slug(p)}.jpg`, type: "jpeg", quality: 72 });
    console.log(`ok   ${p.name}`);
  } catch (error) {
    console.log(`fail ${p.name}: ${error instanceof Error ? error.message : error}`);
  } finally {
    await page.close();
  }
}
await browser.close();
