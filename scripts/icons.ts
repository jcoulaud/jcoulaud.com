// Makes the tab and home screen icons from assets/avatar.jpg, a square picture.
// The tab icons are rounded squares. The home screen icon stays square, because iOS rounds it
// itself and fills clear corners with black.
import { readFileSync, writeFileSync } from "node:fs";
import { launch } from "./browser";

const source = "data:image/jpeg;base64," + readFileSync("assets/avatar.jpg").toString("base64");
const icons = [
  { file: "public/favicon-32.png", size: 32, round: true },
  { file: "public/favicon-64.png", size: 64, round: true },
  { file: "public/apple-touch-icon.png", size: 180, round: false },
];

const browser = await launch();
const page = await browser.newPage();
for (const icon of icons) {
  const png = await page.evaluate(
    async ({ source, size, round }) => {
      const img = new Image();
      img.src = source;
      await img.decode();
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = size;
      const g = canvas.getContext("2d")!;
      g.imageSmoothingQuality = "high";
      if (round) {
        g.beginPath();
        g.roundRect(0, 0, size, size, size * 0.22);
        g.clip();
      }
      g.drawImage(img, 0, 0, size, size);
      return canvas.toDataURL("image/png");
    },
    { source, size: icon.size, round: icon.round },
  );
  writeFileSync(icon.file, Buffer.from(png.split(",")[1]!, "base64"));
  console.log(icon.file);
}
await browser.close();
