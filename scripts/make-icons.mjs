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

// The share image uses the site's own font, read from node_modules so it renders the same everywhere.
const geist = readFileSync('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2').toString('base64');
const og = `
<style>@font-face { font-family: Geist; src: url(data:font/woff2;base64,${geist}) format('woff2'); font-weight: 100 900; }</style>
<div style="width:1200px;height:630px;box-sizing:border-box;padding:84px 96px;background:#0b0b0a;color:#f2f0ea;
  font-family:Geist,system-ui,sans-serif;display:flex;flex-direction:column;justify-content:space-between">
  <div style="font:500 22px ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase;color:#8f8b82">favet.net</div>
  <div>
    <div style="font-size:112px;font-weight:600;letter-spacing:-.05em;line-height:.95">${site.hello}<br><span style="color:#6e6b64">${site.tagline}</span></div>
    <div style="font-size:30px;color:#a19e95;margin-top:36px;max-width:960px;line-height:1.35">${site.intro}</div>
  </div>
</div>`;
writeFileSync('public/og.png', await shot(og, 1200, 630));
await browser.close();
console.log('icons written');
