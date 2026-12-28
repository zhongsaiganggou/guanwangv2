// WEB-DESIGN-02 public Preview verification (HTTP layer, no auth)
// Usage: node docs/WEB-DESIGN-02/tools/preview-verify.mjs --preview=https://xxx.zhongsai-website-v2.pages.dev
import fs from 'node:fs';

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, '').split('=')));
const PREVIEW = (args.preview || '').replace(/\/$/, '');
const PROD = 'https://zhongsai-steelstructure.com';
if (!PREVIEW) { console.error('missing --preview'); process.exit(2); }

const paths = [
  '/zh/', '/en/', '/zh/configurator/', '/en/configurator/',
  '/en/steel-workshop/', '/en/steel-warehouse/', '/zh/steel-workshop/', '/zh/steel-warehouse/',
  '/zh/contact/', '/en/contact/',
  '/zh/blog/steel-structure-installation-process-guide/', '/en/blog/steel-structure-installation-process-guide/',
  '/zh/commercial-public-steel-buildings/', '/en/commercial-public-steel-buildings/',
  '/zh/markets/malaysia/', '/en/markets/malaysia/',
  '/zh/projects/', '/en/projects/',
  '/robots.txt', '/sitemap-index.xml',
];

function pick(html, re) { const m = html.match(re); return m ? m[1].trim() : null; }
function all(html, re) { return [...html.matchAll(re)].map((m) => m[1]); }

async function timedFetch(url, opts = {}, ms = 20000) {
  let timer;
  const ctrl = new AbortController();
  timer = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, { ...opts, signal: ctrl.signal });
    const text = await Promise.race([res.text(), new Promise((_, rej) => setTimeout(() => rej(new Error('body timeout')), ms))]);
    return { res, text };
  } finally { clearTimeout(timer); }
}

async function inspect(base, p) {
  const url = base + p;
  const t0 = Date.now();
  let res, text;
  try { ({ res, text } = await timedFetch(url, { redirect: 'manual', headers: { 'cache-control': 'no-cache' } })); }
  catch (e) { console.error('ERR', p, String(e)); return { url, error: String(e), status: 0 }; }
  const ms = Date.now() - t0;
  console.error('OK', base === PROD ? 'prod' : 'preview', p, res.status, ms + 'ms');
  const ct = res.headers.get('content-type') || '';
  const out = {
    url, status: res.status, ms, bytes: text.length, contentType: ct,
    xRobotsTag: res.headers.get('x-robots-tag'),
    location: res.headers.get('location'),
  };
  if (!ct.includes('html')) { out.bodyStart = text.slice(0, 300).replace(/\s+/g, ' '); return out; }
  const html = text;
  out.title = pick(html, /<title>([\s\S]*?)<\/title>/i);
  out.description = pick(html, /<meta\s+name="description"\s+content="([^"]*)"/i) || pick(html, /<meta\s+content="([^"]*)"\s+name="description"/i);
  out.metaRobots = pick(html, /<meta\s+name="robots"\s+content="([^"]*)"/i) || pick(html, /<meta\s+name="robots"[^>]*content='([^']*)'/i);
  out.canonical = pick(html, /<link\s+rel="canonical"\s+href="([^"]*)"/i) || pick(html, /<link\s+href="([^"]*)"\s+rel="canonical"/i);
  out.hreflangs = all(html, /<link\s+rel="alternate"\s+hreflang="([^"]*)"/gi).length || (html.match(/hreflang=/g) || []).length;
  out.h1Count = (html.match(/<h1[\s>]/gi) || []).length;
  out.jsonLdTypes = all(html, /"@type"\s*:\s*"([^"]+)"/g);
  out.hasGTMLiteral = /googletagmanager|GTM-KTPL3HPN|G-KHMJM1QRCT|google-analytics\.com|gtag\(/i.test(html);
  out.gtmMatches = (html.match(/googletagmanager|GTM-KTPL3HPN|G-KHMJM1QRCT|google-analytics\.com|gtag\(/gi) || []).slice(0, 8);
  out.designLinks = all(html, /href="(https:\/\/design\.zhongsai-steelstructure\.com[^"]*)"/g);
  out.designLinkCount = out.designLinks.length;
  out.designLinksWithLang = out.designLinks.filter((u) => /\?lang=(zh|en)$/.test(u)).length;
  out.designLinksBadParams = out.designLinks.filter((u) => /[?&](?!lang=)/.test(u) || !/\?lang=(zh|en)$/.test(u));
  out.designLinkSources = [...new Set(all(html, /data-configurator-source="([^"]+)"/g))];
  out.formCount = (html.match(/<form[\s>]/gi) || []).length;
  out.turnstileSiteKeys = [...new Set([...html.matchAll(/0x[A-Za-z0-9_-]{20,}|1x0{10,}[A-Za-z0-9]*/g)].map((m) => m[0]))];
  out.v2Images = [...new Set(all(html, /\/images\/design-tool\/v2\/(?:exterior|frame|xray)-(?:640|1000|1600)\.(?:avif|webp)/g))].length;
  out.legacyDesignToolImages = (html.match(/\/images\/design-tool\/(?!v2\/)/g) || []).length;
  out.containsFreeOnlineTool = /免费在线设计|Free Online Tool|免费开始设计/i.test(html);
  out.containsRiskWords = /own factory|world-class|leading supplier|No\.1|cheapest/i.test(html);
  return out;
}

const report = { verifiedAt: new Date().toISOString(), preview: PREVIEW, prod: PROD, previewPages: {}, prodPages: {}, assets: {}, summary: {} };
for (const p of paths) report.previewPages[p] = await inspect(PREVIEW, p);
for (const p of ['/zh/', '/en/', '/zh/configurator/', '/en/configurator/']) report.prodPages[p] = await inspect(PROD, p);

// Asset availability on Preview
const assetList = [];
for (const mode of ['exterior', 'frame', 'xray']) for (const w of [640, 1000, 1600]) for (const ext of ['avif', 'webp']) assetList.push(`/images/design-tool/v2/${mode}-${w}.${ext}`);
report.assets.results = {};
for (const a of assetList) {
  try { const { res: r } = await timedFetch(PREVIEW + a, { method: 'GET', headers: { range: 'bytes=0-63' } }, 20000); report.assets.results[a] = { status: r.status, ct: r.headers.get('content-type'), len: r.headers.get('content-length'), cache: r.headers.get('cache-control') }; }
  catch (e) { console.error('ERR asset', a, String(e)); report.assets.results[a] = { status: 0, error: String(e) }; }
}

const htmlPages = Object.entries(report.previewPages).filter(([p, v]) => !p.endsWith('.txt') && !p.endsWith('.xml'));
const ok200 = htmlPages.filter(([, v]) => v.status === 200).length;
const noindexHeader = htmlPages.filter(([, v]) => /noindex/i.test(v.xRobotsTag || '')).length;
const metaNoindex = htmlPages.filter(([, v]) => /noindex/i.test(v.metaRobots || '')).length;
const gtmLeaks = htmlPages.filter(([, v]) => v.hasGTMLiteral).map(([p]) => p);
const bad = htmlPages.filter(([, v]) => v.status !== 200 || !/noindex/i.test(v.xRobotsTag || '')).map(([p, v]) => ({ p, status: v.status, xRobotsTag: v.xRobotsTag }));
const assetBad = Object.entries(report.assets.results).filter(([, v]) => ![200, 206].includes(v.status)).map(([a]) => a);
report.summary = {
  htmlPagesChecked: htmlPages.length, ok200, noindexHeader, metaNoindex,
  gtmLeaks, badPages: bad, assetCount: assetList.length, assetBad,
  allDesignLinksLang: htmlPages.every(([, v]) => v.designLinks.length === 0 || v.designLinks.length === v.designLinksWithLang),
  designLinksBadParams: htmlPages.flatMap(([p, v]) => v.designLinksBadParams.map((u) => ({ p, u }))),
  prodStillOldHero: { zh: report.prodPages['/zh/'].title, en: report.prodPages['/en/'].title, configTitleZh: report.prodPages['/zh/configurator/'].title, configTitleEn: report.prodPages['/en/configurator/'].title, zhHasGTM: report.prodPages['/zh/'].hasGTMLiteral },
};
fs.writeFileSync('docs/WEB-DESIGN-02/evidence/preview-verify.json', JSON.stringify(report, null, 2));
console.log(JSON.stringify(report.summary, null, 2));