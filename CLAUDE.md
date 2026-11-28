# favet.net

Justin Favet's personal site. Static Astro site, deployed to Cloudflare (a Worker serving static assets) from `main`.
Most upkeep is done by AI coding agents: keep changes small, keep content out of layout code, and run the checks.

## Who it's for and the voice

- Audience: future employers, clients and friends.
- Justin has a business degree from Oregon State and builds projects out of genuine interest. **Never describe him as a software engineer or developer.** Frame him as someone with a business background who builds real tools.
- Voice: first person, plain, warm, a little dry. Short sentences. No buzzwords ("passionate", "leveraging", "innovative"), no emoji.
- Photography is part of him but not the headline. A client-facing photo portfolio may come later.

## Where things live

| To change | Edit |
|---|---|
| Name, intro, about text, email, social links | `src/data/site.json` |
| A project | `src/content/projects/<slug>.md` (one file per project; slug = URL) |
| Photos | image in `src/assets/photos/`, entry in `src/data/photos.yaml` |
| Resume | `src/content/pages/resume.md` (+ PDF in `public/`) |
| Colors, fonts, spacing | design tokens at the top of `src/styles/global.css` |
| Page structure | `src/pages/`, shared shell in `src/layouts/Base.astro` |

The schemas for all content are in `src/content.config.ts`. The build fails if a required field is missing.

## Common tasks

**Add a project:** create `src/content/projects/<slug>.md`:

```md
---
title: Project Name
url: https://example.com        # optional
summary: One line, under ~90 characters, says what it does for the user.
order: 7                        # position in the numbered list
year: 2026                      # optional
tools: [Python, Home Assistant] # optional; only list what's actually used
cover: ./images/<slug>.png      # optional screenshot, relative to this file
coverAlt: What the screenshot shows
draft: false
---

Two or three sentences: the annoyance that started it, and what it does.

## What it does

- Three to five bullets
```

**Add photos:** export JPEGs about 2400px on the long edge into `src/assets/photos/`. Add one entry per photo to `src/data/photos.yaml` with an `id`, `src` (`../assets/photos/<file>`), and a real `alt` describing the image. Set `featured: true` on up to 8 for the home page strip. Astro resizes and converts them at build time; never commit pre-resized copies.

**Publish the resume:** fill in `src/content/pages/resume.md`, drop the PDF in `public/`, set `pdf:` and `draft: false`. The nav and footer link appear automatically.

## Rules

- Every image needs meaningful `alt` text (empty only if purely decorative).
- Keep the home page to: hero, numbered projects, photo strip (when photos exist), about. Don't add sections without asking Justin.
- Sections with no content hide themselves (photos, resume). Don't add "coming soon" placeholders.
- No analytics, trackers, cookie banners or third-party scripts. The footer promises this.
- No client-side JavaScript framework. Plain Astro components and CSS only.
- Check that every project `url` loads before linking it. Set `draft: true` on a project whose link is broken.
- `archive/` holds a snapshot of the old site. Don't edit or build it.

## Commands

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs dist/
npm run check      # type and content-schema check
npm run linkcheck  # after build: fails on any broken internal link
node scripts/make-icons.mjs  # regenerate favicon.ico, apple-touch-icon.png, og.png (needs Playwright)
```

Before finishing any change: `npm run check && npm run build && npm run linkcheck` must pass. CI runs the same, plus Lighthouse (accessibility and SEO must score at least 95).

## Deploy

- Hosted on Cloudflare as a Worker named `favet-net` that serves the static files in `dist/` (Workers Builds, connected to this repo). Config is `wrangler.jsonc`.
- Cloudflare runs `npx wrangler deploy` on every push to `main`; wrangler runs `npm run build` itself (the `build.command` in `wrangler.jsonc`) and uploads `dist/`.
- Pull request branches run `npx wrangler preview` instead, which posts a preview link on the PR. That command refuses to run without the `previews` block in `wrangler.jsonc`, so keep it (it can stay empty).
- Wrangler is pinned in `devDependencies`; Cloudflare uses that version. Upgrade it deliberately, then run `npx wrangler deploy --dry-run` to confirm the build and asset upload still work.
- Each commit gets a "Workers Builds: favet-net" GitHub check. It must pass before merging.
- **Never add `@astrojs/cloudflare` or any server adapter**, and never delete `wrangler.jsonc`. Without that file Cloudflare auto-configures the project as a server app, and the build breaks.
- The Worker `name` in `wrangler.jsonc` must stay `favet-net` (lowercase letters, digits and dashes only) to match the dashboard.
- Node version for Cloudflare builds comes from `.node-version`. Astro needs Node 22.23.4 or newer (Cloudflare preinstalls 22.23.4).
- Custom domains (`favet.net`, `www.favet.net`) are attached in the Cloudflare dashboard on the Worker's Domains tab, not in this repo. The `lux`, `cine` and `wordle` subdomains are separate services and must not be touched.
