// Checks every internal link and asset reference in dist/ points at a real file.
// Run after `npm run build`. Exits 1 on any broken link. External links are not fetched.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = 'dist';
const files = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html')) files.push(p);
  }
})(root);

const broken = [];
for (const file of files) {
  const html = readFileSync(file, 'utf8');
  for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|#|data:)/.test(url)) continue;
    const path = decodeURI(url.split('#')[0].split('?')[0]);
    if (!path) continue;
    const target = join(root, path);
    const ok = existsSync(target) && statSync(target).isFile()
      || existsSync(join(target, 'index.html'))
      || existsSync(target + '.html');
    if (!ok) broken.push(`${file}: ${url}`);
  }
  // In-page anchors
  for (const [, id] of html.matchAll(/href="\/?#([^"]+)"/g)) {
    const page = html.includes(`href="/#${id}"`) ? readFileSync(join(root, 'index.html'), 'utf8') : html;
    if (!page.includes(`id="${id}"`)) broken.push(`${file}: #${id}`);
  }
}
if (broken.length) {
  console.error(`Broken links (${broken.length}):\n` + [...new Set(broken)].join('\n'));
  process.exit(1);
}
console.log(`Link check passed: ${files.length} pages.`);
