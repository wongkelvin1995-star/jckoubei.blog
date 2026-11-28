import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const MANIFEST_PATH = path.resolve(process.cwd(), 'data/url-hashes.json');
const SITE_ORIGIN = 'https://jckoubei.blog';
const HOST = 'jckoubei.blog';
const NOINDEX_PATHS = new Set(['/search/', '/account/', '/404/']);

const args = process.argv.slice(2);
const shouldSubmit = args.includes('--submit');

function walkIndexable(dir, base = '') {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkIndexable(full, `${base}/${entry.name}`));
    } else if (entry.name === 'index.html') {
      const route = base === '' ? '/' : `${base}/`;
      if (!NOINDEX_PATHS.has(route)) {
        results.push({ route, file: full });
      }
    }
  }
  return results;
}

const currentHashes = {};
for (const p of walkIndexable(DIST_DIR)) {
  const content = fs.readFileSync(p.file, 'utf-8');
  currentHashes[`${SITE_ORIGIN}${p.route}`] = crypto.createHash('sha256').update(content).digest('hex');
}

const prevHashes = fs.existsSync(MANIFEST_PATH)
  ? JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf-8'))
  : {};

const added = [];
const modified = [];
const deleted = [];

for (const [url, hash] of Object.entries(currentHashes)) {
  if (!prevHashes[url]) {
    added.push(url);
  } else if (prevHashes[url] !== hash) {
    modified.push(url);
  }
}

for (const url of Object.keys(prevHashes)) {
  if (!currentHashes[url]) {
    deleted.push(url);
  }
}

const changedUrls = [...added, ...modified, ...deleted];
console.log(`IndexNow diff: +${added.length} added, ~${modified.length} modified, -${deleted.length} deleted.`);

if (changedUrls.length === 0) {
  console.log('No URL changes detected. Skipping IndexNow submission.');
  process.exit(0);
}

if (!shouldSubmit) {
  console.log('[DRY-RUN] Use --submit with INDEXNOW_KEY env var after production deployment to submit:');
  console.log(changedUrls.slice(0, 10));
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(currentHashes, null, 2), 'utf-8');
  process.exit(0);
}

const key = process.env.INDEXNOW_KEY;
if (!key) {
  console.error('Missing INDEXNOW_KEY environment variable. Aborting live submission.');
  process.exit(1);
}

const batches = [];
for (let i = 0; i < changedUrls.length; i += 10000) {
  batches.push(changedUrls.slice(i, i + 10000));
}

for (const urlList of batches) {
  const payload = {
    host: HOST,
    key,
    keyLocation: `${SITE_ORIGIN}/${key}.txt`,
    urlList,
  };

  let attempt = 0;
  while (attempt < 3) {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    });
    const text = await res.text();
    console.log(`IndexNow HTTP ${res.status}: ${text || 'OK'}`);
    if (res.status === 429) {
      attempt++;
      await new Promise((r) => setTimeout(r, 2000 * attempt));
      continue;
    }
    if (!res.ok) {
      process.exit(1);
    }
    break;
  }
}

fs.writeFileSync(MANIFEST_PATH, JSON.stringify(currentHashes, null, 2), 'utf-8');
