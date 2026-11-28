import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const SITE_ORIGIN = 'https://jckoubei.blog';
const NOINDEX_PATHS = new Set(['/search/', '/account/', '/404/']);

function walkHtml(dir, base = '') {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtml(full, `${base}/${entry.name}`));
    } else if (entry.name === 'index.html') {
      const route = base === '' ? '/' : `${base}/`;
      results.push({ route, file: full });
    }
  }
  return results;
}

const pages = walkHtml(DIST_DIR).filter((p) => !NOINDEX_PATHS.has(p.route));
const routes = pages.map((p) => p.route).sort();

const urlsXml = routes
  .map((route) => {
    const loc = `${SITE_ORIGIN}${route}`;
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>2026-11-27</lastmod>\n  </url>`;
  })
  .join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`;

fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
fs.writeFileSync(
  path.join(process.cwd(), 'reports', 'routes-manifest.json'),
  JSON.stringify({ generatedAt: new Date().toISOString(), count: routes.length, routes }, null, 2),
  'utf-8'
);

console.log(`Generated dist/sitemap.xml with ${routes.length} indexable canonical URLs.`);
