# zone-less

The portfolio of **Mohamed Alaa**, Angular Frontend Developer: <https://github.com/M00Alaa/zone-less>

> **zone-less**: Angular with no zone.js, change detection driven entirely by signals.
> Also a developer with no zones and no borders: remote, any country, available now.

## Stack

- **Angular 22.3**: standalone components, **zoneless** change detection (no `zone.js` in the bundle), Signals
  (`signal`, `computed`, `linkedSignal`, `input`), and the new control flow (`@if`, `@for`, `@switch`, `@let`).
- **SSR + full prerender** (`outputMode: "static"`): every route is static HTML at build time, so Vercel needs no
  server. Client hydration with event replay.
- Strict TypeScript, strict templates, and extended diagnostics treated as errors.
- No UI framework and no CSS framework: one hand-written SCSS design system (`src/styles.scss`).
- Self-hosted, subset **variable fonts** (Space Grotesk 18 KB, Manrope 22 KB, JetBrains Mono 5 KB), plus a 2 KB
  inline-SVG icon set that replaces the old 1.1 MB Material Symbols font.
- SEO: per-route title, description, canonical, Open Graph and Twitter tags, plus JSON-LD `Person`,
  `sitemap.xml`, `robots.txt`, a favicon set, a web manifest and a 1200×630 OG image.

### Motion (all GPU-friendly, no layout shift, all off under `prefers-reduced-motion`)

| Effect | Where |
|---|---|
| < 1 s first-visit "compile" intro that collapses into the hero. Skippable with any key or click, and only shown once (pure CSS, never blocks LCP). | `src/index.html`, `.boot` in `styles.scss` |
| Name "decrypt" reveal: an aria-hidden overlay, so the real text stays for SEO and screen readers | `shared/decrypt.ts` |
| 3D tilt + moving spotlight on project cards (mouse/trackpad only) | `shared/tilt.ts` |
| View Transitions between routes | `withViewTransitions()` in `app.config.ts` |
| Count-up of real stats on scroll | `shared/count-up.ts` |
| Cursor-reactive grid background + custom cursor ring (desktop only) | `layout/ambient.ts` |
| Scroll reveals (content is visible in the prerendered HTML; it is only hidden once JS is running and motion is allowed) | `shared/reveal.ts` |

## Run

```bash
npm ci
npm start               # dev server on http://localhost:4200
npm run build           # prerendered static site -> dist/zone-less/browser
npm run serve:static    # serve the production build locally on :4200
```

`npm run build` also runs:
- `prebuild`: `scripts/generate-seo-files.mjs` writes `public/sitemap.xml` and `public/robots.txt` from
  `src/app/data/site.config.json`. You can override the URL with `SITE_URL=https://your.domain npm run build`.
- `postbuild`: copies the prerendered 404 page to `404.html`, which Vercel serves for unknown URLs.

## Deploy on Vercel

`vercel.json` already pins everything, so importing the repo just works:

| Setting | Value |
|---|---|
| Framework preset | **Other** (`"framework": null`; the site is fully static) |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist/zone-less/browser` |
| Node.js version | 22.x or 24.x |

`vercel.json` also sets security headers and long-term caching for hashed JS/CSS and fonts.

**After the first deploy:** if the production URL is not `https://zone-less.vercel.app`, update `siteUrl` in
`src/app/data/site.config.json` **and** the two URLs in the JSON-LD block in `src/index.html`, then redeploy.

## Languages & themes

- **English (default) at `/`, Arabic at `/ar/...`.** Both languages are prerendered (20 static routes), each page
  ships `lang`/`dir`, a canonical URL and `hreflang` alternates (en, ar, x-default); `sitemap.xml` lists both.
  A route guard (`app.routes.ts`) sets the language before render; `core/i18n.service.ts` exposes `t()`, `ui()`
  and `link()`. Interface copy is in `src/app/data/ui.ts`, content in `profile.ts` as `{ en, ar }` values.
- **Arabic layout:** full RTL via logical CSS properties, IBM Plex Sans Arabic (self-hosted 400/600, loaded only
  when Arabic glyphs are present), mirrored arrows, Arabic glyphs in the decrypt effect.
- **Dark (default) / light** via `<html data-theme>`; tokens at the top of `styles.scss`. Toggle uses a circular
  View Transition where supported.
- **Persistence without flash:** the inline script in `index.html` reads `zl:theme` / `zl:lang` from localStorage
  before first paint, applies the theme, and redirects once if the saved language differs from the URL.
- `vercel.json` rewrites unknown `/ar/*` URLs to the Arabic 404 page.

## Contact form

The form (`src/app/pages/contact.ts`) POSTs JSON to **Web3Forms** (`contactForm` in `site.config.json`: endpoint,
public access key, subject). Messages arrive at mohamedalaa.ng@gmail.com. The key is public by design. A `botcheck`
honeypot filters bots; if the request fails the visitor gets the address plus a pre-filled mailto link.

## Content

All content is in **`src/app/data/profile.ts`**: the 9 projects (exactly as on the CV), the archive, experience,
skills, stats and the three case studies, in English and Arabic. Nothing is invented. Projects whose site is broken
keep their entry but get **no link**: TCSO (content API returns 406), Arbon (API down), Ad-Build (404), Toro
Logistics (TLS error / 500).

## Images

- Screenshots: `public/images/work/<name>-{640,1280,1920}.webp`, referenced by base path (`image` fields in
  `profile.ts`); the loader in `app.config.ts` adds the width. Portrait: `public/images/mohamed-alaa-{480,960}.webp`.
- Regenerate from the PNG sources (default `../zone-less-assets`): `python3 scripts/make-shots.py`.
- El-Eshaam is internal software: its case study shows confidential placeholders on purpose.

## TODO (Mohamed)

- [ ] Optional: a short quote from a manager or client, but only a real one.
- [ ] Optional: point the old `operative-os.vercel.app` to this site.

## Regenerating images

`scripts/make-images.mjs` renders `public/og-image.png` (from `scripts/og-image.html`) and the favicon PNGs (from
`public/favicon.svg`) with headless Chromium:

```bash
npm i -D playwright && npx playwright install chromium
node scripts/make-images.mjs
```

(`favicon.ico` was built from the 16/32/48 px renders.)
