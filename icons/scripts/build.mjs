// Regenerates the topic icons from src/icons.mjs.
//   node scripts/build.mjs          -> svg/*.svg (no dependencies)
//   node scripts/build.mjs --png    -> also png/*.png at 512px (needs playwright)
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICONS, iconSVG } from "../src/icons.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = (p, data) => { mkdirSync(dirname(join(root, p)), { recursive: true }); writeFileSync(join(root, p), data); console.log("wrote", p); };

for (const n of Object.keys(ICONS)) out(`svg/${n}.svg`, iconSVG(n) + "\n");

if (process.argv.includes("--png")) {
  const { chromium } = await import("playwright");
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const page = await browser.newPage({ viewport: { width: 512, height: 512 } });
  for (const n of Object.keys(ICONS)) {
    await page.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block}</style>${iconSVG(n, 512)}`);
    out(`png/${n}.png`, await page.screenshot({ omitBackground: true }));
  }
  await browser.close();
}
