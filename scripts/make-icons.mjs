// Regenerates public/og.png, public/apple-touch-icon.png and public/favicon.ico.
// Run: node scripts/make-icons.mjs  (needs Playwright with Chromium installed)
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { readFileSync, writeFileSync } from 'node:fs';

const svg = readFileSync('public/favicon.svg', 'utf8');
const site = JSON.parse(readFileSync('src/data/site.json', 'utf8'));
const browser = await chromium.launch();
const page = await browser.newPage();

async function shot(html, w, h) {
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(`<html><body style="margin:0">${html}</body></html>`);
  return page.screenshot({ type: 'png', omitBackground: true });
}

const svgAt = (n) => svg.replace('<svg ', `<svg width="${n}" height="${n}" `);
writeFileSync('public/apple-touch-icon.png', await shot(svgAt(180), 180, 180));

// favicon.ico holding a single 32x32 PNG
const png32 = await shot(svgAt(32), 32, 32);
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6); header.writeUInt8(32, 7); header.writeUInt8(0, 8); header.writeUInt8(0, 9);
header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12);
header.writeUInt32LE(png32.length, 14); header.writeUInt32LE(22, 18);
writeFileSync('public/favicon.ico', Buffer.concat([header, png32]));

const og = `
<div style="width:1200px;height:630px;box-sizing:border-box;padding:80px 90px;background:#fbfaf7;color:#1b1a17;
  font-family:Georgia,serif;display:flex;flex-direction:column;justify-content:space-between">
  <div style="font:600 22px system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#6b675f">favet.net</div>
  <div>
    <div style="font-size:96px;font-weight:600;letter-spacing:-.02em;line-height:1">Justin Favet<span style="color:#c2410c">.</span></div>
    <div style="font-size:38px;color:#4a4740;margin-top:28px;max-width:900px;line-height:1.3">Business grad who builds the tools he wishes existed. ${site.location}.</div>
  </div>
</div>`;
writeFileSync('public/og.png', await shot(og, 1200, 630));
await browser.close();
console.log('icons written');
