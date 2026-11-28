import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const KEYWORDS_CSV = path.resolve(process.cwd(), 'data/keywords-100.csv');
const SITE_ORIGIN = 'https://jckoubei.blog';
const NOINDEX_EXPECTED = new Set(['/search/', '/account/']);

function walkAllHtml(dir, base = '') {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkAllHtml(full, `${base}/${entry.name}`));
    } else if (entry.name === 'index.html') {
      const route = base === '' ? '/' : `${base}/`;
      results.push({ route, file: full });
    } else if (entry.name === '404.html') {
      results.push({ route: '/404.html', file: full });
    }
  }
  return results;
}

const pages = walkAllHtml(DIST_DIR);
const routeSet = new Set(pages.map((p) => p.route));

const errors = [];
const titles = new Map();
const descriptions = new Map();
const inboundLinks = new Map();

for (const p of pages) {
  const html = fs.readFileSync(p.file, 'utf-8');

  if (!html.includes('<html lang="zh-CN"')) {
    errors.push(`${p.route}: missing <html lang="zh-CN">`);
  }

  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  const title = titleMatch ? titleMatch[1].trim() : '';
  if (!title) {
    errors.push(`${p.route}: missing <title>`);
  }

  const descMatch = html.match(/<meta name="description" content="([^"]+)"/);
  const desc = descMatch ? descMatch[1].trim() : '';
  if (!desc) {
    errors.push(`${p.route}: missing meta description`);
  }

  const h1Matches = html.match(/<h1[\s>]/g) || [];
  if (h1Matches.length !== 1) {
    errors.push(`${p.route}: expected exactly 1 <h1>, found ${h1Matches.length}`);
  }

  if (p.route !== '/404.html') {
    const expectedCanonical = `${SITE_ORIGIN}${p.route}`;
    const canMatch = html.match(/<link rel="canonical" href="([^"]+)"/);
    if (!canMatch || canMatch[1] !== expectedCanonical) {
      errors.push(`${p.route}: canonical mismatch (got ${canMatch?.[1]}, expected ${expectedCanonical})`);
    }
  }

  const isNoindex = html.includes('name="robots" content="noindex');
  if (NOINDEX_EXPECTED.has(p.route) || p.route === '/404.html') {
    if (!isNoindex) {
      errors.push(`${p.route}: expected noindex directive`);
    }
  } else {
    if (isNoindex) {
      errors.push(`${p.route}: unexpected noindex directive on indexable page`);
    }
    if (titles.has(title)) {
      errors.push(`${p.route}: duplicate title with ${titles.get(title)} -> "${title}"`);
    }
    titles.set(title, p.route);

    if (descriptions.has(desc)) {
      errors.push(`${p.route}: duplicate description with ${descriptions.get(desc)}`);
    }
    descriptions.set(desc, p.route);
  }

  // Internal link check & affiliate rel="sponsored" check
  const hrefRegex = /href="([^"]+)"/g;
  let m;
  while ((m = hrefRegex.exec(html)) !== null) {
    const href = m[1];
    if (href.startsWith('/') && !href.startsWith('//')) {
      const cleanPath = href.split('#')[0].split('?')[0];
      if (
        cleanPath === '/favicon.svg' ||
        cleanPath === '/sitemap.xml' ||
        cleanPath.startsWith('/_astro/')
      ) {
        continue;
      }
      if (!routeSet.has(cleanPath)) {
        errors.push(`${p.route}: broken internal link -> ${href}`);
      } else {
        inboundLinks.set(cleanPath, (inboundLinks.get(cleanPath) || 0) + 1);
      }
    }
  }

  // Check affiliate links have rel="sponsored"
  const affAnchorRegex = /<a\b[^>]*href="https:\/\/[^"]*aff[^"]*"[^>]*>/gi;
  let am;
  while ((am = affAnchorRegex.exec(html)) !== null) {
    if (!am[0].includes('sponsored')) {
      errors.push(`${p.route}: affiliate link missing rel="sponsored" -> ${am[0]}`);
    }
  }
}

// Check orphan pages (excluding / and /404.html)
for (const p of pages) {
  if (p.route !== '/' && p.route !== '/404.html' && !inboundLinks.get(p.route)) {
    errors.push(`${p.route}: orphan page with 0 internal inbound links`);
  }
}

// Validate 100-keyword CSV mapping
const csvLines = fs.readFileSync(KEYWORDS_CSV, 'utf-8').trim().split(/\r?\n/).slice(1);
if (csvLines.length !== 100) {
  errors.push(`keywords-100.csv: expected 100 rows, found ${csvLines.length}`);
}
for (const line of csvLines) {
  const cols = line.split(',');
  const targetUrl = cols[3];
  if (!routeSet.has(targetUrl)) {
    errors.push(`keywords-100.csv: target URL ${targetUrl} does not exist in built dist/`);
  }
}

const report = {
  checkedAt: new Date().toISOString(),
  totalHtmlFiles: pages.length,
  indexablePages: titles.size,
  keywordsVerified: csvLines.length,
  errorCount: errors.length,
  errors,
};

fs.writeFileSync(path.resolve(process.cwd(), 'reports/seo-audit-report.json'), JSON.stringify(report, null, 2), 'utf-8');

if (errors.length > 0) {
  console.error('SEO Audit FAILED with errors:');
  errors.forEach((e) => console.error(' - ' + e));
  process.exit(1);
}

console.log(`SEO Audit PASSED: ${pages.length} HTML files, ${titles.size} indexable pages, ${csvLines.length} keywords, 0 errors.`);
