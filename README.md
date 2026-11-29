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

## Contact form endpoint

The form lives in `src/app/pages/contact.ts`.

- **No endpoint (default):** submitting opens the visitor's email app with a pre-filled draft to
  mohamedalaa.ng@gmail.com (mailto fallback). Nothing is sent automatically.
- **With an endpoint:** set `contactFormEndpoint` in `src/app/data/site.config.json`, for example with Formspree:
  1. Create a free form at <https://formspree.io> using mohamedalaa.ng@gmail.com.
  2. Copy the endpoint, e.g. `https://formspree.io/f/abcdwxyz`.
  3. Put it in `site.config.json` → `"contactFormEndpoint": "https://formspree.io/f/abcdwxyz"`, then rebuild.

  The form POSTs JSON (`name`, `email`, `company`, `message`, `_subject`) with `Accept: application/json`. Any
  Formspree-compatible service (Getform, Basin, FormSubmit…) works. A `_gotcha` honeypot field filters bots.

## Content

All content is in **`src/app/data/profile.ts`**: the 9 projects (exactly as on the CV), the archive, experience,
skills, stats and the three case studies. Everything comes from the CV and the previous portfolio. Nothing is
invented. The old Ad-Build demo link (adbuild-fe.vercel.app) returns 404, so it is listed in the archive as
"Demo offline" without a link.

## TODO (Mohamed)

- [ ] **Real screenshots**: case-study frames (`/work/vult`, `/work/mawhoob`, `/work/el-eshaam`; four each) and the
      project cards still show generated placeholders. Look for `TODO(screenshot)` in the code. Export WebP around
      1600 px wide and anonymise El-Eshaam data.
- [ ] **Photo**: the About page has a placeholder slot (`TODO(photo)` in `pages/about.ts`). Add a real photo to
      `public/images/mohamed-alaa.webp` (600×750, under 80 KB).
- [ ] **Form endpoint**: create a Formspree form and set `contactFormEndpoint` (see above).
- [ ] **Domain / URL**: confirm the final Vercel URL and update `siteUrl` + JSON-LD (see Deploy).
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
