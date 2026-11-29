// Generates public/sitemap.xml and public/robots.txt from src/app/data/site.config.json.
// Runs automatically before `npm run build` (npm "prebuild" hook).
// Override the site URL at build time with SITE_URL=https://your-domain.com npm run build
import { readFileSync, writeFileSync } from 'node:fs';

const config = JSON.parse(readFileSync(new URL('../src/app/data/site.config.json', import.meta.url), 'utf8'));
const siteUrl = (process.env.SITE_URL || config.siteUrl).replace(/\/$/, '');
const today = new Date().toISOString().slice(0, 10);

const urls = config.routes
  .map((route) => {
    const priority = route === '/' ? '1.0' : route.split('/').length > 2 ? '0.7' : '0.8';
    return `  <url>\n    <loc>${siteUrl}${route === '/' ? '/' : route}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
  })
  .join('\n');

writeFileSync(
  new URL('../public/sitemap.xml', import.meta.url),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
writeFileSync(
  new URL('../public/robots.txt', import.meta.url),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
);
console.log(`[seo] sitemap.xml + robots.txt generated for ${siteUrl}`);
