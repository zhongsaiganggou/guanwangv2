#!/usr/bin/env node
/**
 * IndexNow ping for ZhongSai (Bing / Yandex / Seznam).
 *
 * Why: Bing picks up new articles through sitemap crawling, which can take
 * days. IndexNow tells the index "these URLs changed" right after a deploy.
 * Bing's index also feeds Copilot-style answers, so this is a GEO play, not
 * just a Bing-traffic play.
 *
 * Key file: public/<key>.txt must be reachable at https://host/<key>.txt
 * and contain exactly the key. Missing/mismatched key => 403, silently no-op.
 *
 * Usage (after a successful deploy):
 *   npm run indexnow -- https://zhongsai-steelstructure.com/en/blog/new-post/
 *   npm run indexnow -- --sitemap        # submit every URL in dist/sitemap*.xml
 *   npm run indexnow -- --sitemap --dry  # print, do not call the API
 *
 * Failure policy: warn and exit 0. A ping must never fail a publish pipeline.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const HOST = 'zhongsai-steelstructure.com';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

/** Find the 32-hex key file in public/ (its filename IS the key). */
function findKey() {
  const dir = join(ROOT, 'public');
  const hit = readdirSync(dir).find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
  if (!hit) throw new Error('no public/<32-hex>.txt IndexNow key file found');
  const key = hit.replace(/\.txt$/, '');
  const content = readFileSync(join(dir, hit), 'utf8').trim();
  if (content !== key) throw new Error(`${hit} does not contain its own filename as key`);
  return key;
}

/** Collect absolute URLs from the built sitemap(s). */
function urlsFromSitemap() {
  const dist = join(ROOT, 'dist');
  const files = readdirSync(dist).filter((f) => /^sitemap.*\.xml$/.test(f));
  if (!files.length) throw new Error('no sitemap*.xml in dist/ — run the build first');
  const urls = new Set();
  for (const f of files) {
    const xml = readFileSync(join(dist, f), 'utf8');
    for (const m of xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) urls.add(m[1]);
  }
  return [...urls];
}

async function main() {
  const args = process.argv.slice(2);
  const dry = args.includes('--dry');
  const fromSitemap = args.includes('--sitemap');
  const explicit = args.filter((a) => !a.startsWith('--'));

  const key = findKey();
  const urls = fromSitemap ? urlsFromSitemap() : explicit;
  if (!urls.length) {
    console.warn('[indexnow] nothing to submit; pass URLs or --sitemap');
    return;
  }
  if (urls.length > 10000) {
    console.warn('[indexnow] >10000 URLs, submitting the first 10000 only');
  }

  const body = {
    host: HOST,
    key,
    keyLocation: `https://${HOST}/${key}.txt`,
    urlList: urls.slice(0, 10000),
  };

  if (dry) {
    console.log('[indexnow] dry run, payload:');
    console.log(JSON.stringify(body, null, 2));
    return;
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(body),
    });
    // 200 = accepted, 202 = accepted but key pending validation.
    console.log(`[indexnow] ${res.status} ${res.statusText} — ${body.urlList.length} URL(s)`);
    if (res.status >= 400) {
      console.warn('[indexnow] rejected; check that the key file is live at the keyLocation above');
    }
  } catch (err) {
    console.warn(`[indexnow] ping failed (non-blocking): ${err.message}`);
  }
}

main().catch((err) => {
  console.warn(`[indexnow] skipped (non-blocking): ${err.message}`);
});