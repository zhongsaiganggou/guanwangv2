// WEB-DESIGN-02 built-output inspection (read-only over dist/)
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('dist');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const strip = (s) => s.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

const out = { pages: {}, promoMatrix: {}, legacyStrings: {}, links: {} };
for (const lang of ['zh', 'en']) {
  const rel = `${lang}/configurator/index.html`;
  const h = read(rel);
  const ld = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => { try { return JSON.parse(m[1]); } catch (e) { return { parseError: String(e) }; } });
  const main = h.match(/<main[\s\S]*?<\/main>/)?.[0] || h;
  const text = strip(main);
  const links = [...h.matchAll(/href="(https:\/\/design\.zhongsai-steelstructure\.com[^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, '&'));
  const sources = [...h.matchAll(/data-configurator-source="([^"]+)"/g)].map((m) => m[1]);
  out.pages[rel] = {
    title: h.match(/<title>([^<]+)/)?.[1],
    description: h.match(/<meta name="description" content="([^"]+)/)?.[1],
    canonical: h.match(/<link rel="canonical" href="([^"]+)/)?.[1],
    hreflangs: [...h.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)/g)].map((m) => `${m[1]}=${m[2]}`),
    h1: h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]+>/g, '').trim(),
    h2: [...h.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => m[1].replace(/<[^>]+>/g, '').trim()),
    h3Count: (main.match(/<h3/g) || []).length,
    faqDetails: (main.match(/<details/g) || []).length,
    words: text.split(' ').filter((w) => w.length > 0).length,
    chars: text.length,
    ldTypes: ld.map((d) => d['@type'] || d.parseError),
    ld: ld.map((d) => ({ '@type': d['@type'], name: d.name, url: d.url, isAccessibleForFree: d.isAccessibleForFree, faqCount: d.mainEntity?.length, hasOfferCatalog: d.hasOfferCatalog })),
    designLinkCount: links.length,
    designLinkUnique: [...new Set(links)],
    sources: [...new Set(sources)],
    hasOldFreeClaim: /免费设计|免费在线|Free Online Tool|free online tool|免费开始/.test(text),
    hasNewVisual: /\/images\/design-tool\/v2\//.test(h),
    hasOldVisual: /\/images\/design-tool\/(?!v2\/)/.test(h),
  };
}

for (const lang of ['zh', 'en']) {
  const rel = `${lang}/index.html`;
  const h = read(rel);
  const main = h.match(/<main[\s\S]*?<\/main>/)?.[0] || h;
  const order = [...main.matchAll(/<(section|div)[^>]*(?:id|class)="([^"]*(?:hero|dt-showcase|design-tool|s2|s3)[^"]*)"/gi)].slice(0, 12).map((m) => m[2]);
  const heroIdx = main.indexOf('hero-paths');
  const showcaseIdx = main.indexOf('dt-showcase');
  const s2Idx = main.search(/data-section="s2"|id="s2"|class="[^"]*\bs2\b/i);
  out.pages[rel] = {
    title: h.match(/<title>([^<]+)/)?.[1],
    description: h.match(/<meta name="description" content="([^"]+)/)?.[1],
    orderSample: order,
    heroPaths: (main.match(/data-hero-path=/g) || []).length,
    heroDesignSource: /data-hero-path="design"[^>]*data-configurator-source="hero"|data-configurator-source="hero"[^>]*data-hero-path="design"/.test(main),
    heroQuotePath: /data-hero-path="quote"/.test(main),
    showcaseBeforeS2: showcaseIdx > -1 && (s2Idx === -1 || showcaseIdx < s2Idx),
    heroPathsBeforeShowcase: heroIdx > -1 && heroIdx < showcaseIdx,
    showcaseInstances: (main.match(/data-design-tool-showcase/g) || []).length,
    showcaseSources: [...new Set([...main.matchAll(/data-design-tool-showcase[\s\S]{0,400}?data-configurator-source="([^"]+)"/g)].map((m) => m[1]))],
    hasNewVisual: /\/images\/design-tool\/v2\//.test(main),
    oldVisualRefs: (main.match(/\/images\/design-tool\/(?!v2\/)[^"')]+/g) || []).slice(0, 6),
    hasConceptLabel: /概念性设计方案|Conceptual design concept|建筑方案示意|Conceptual massing visual/.test(main),
    hasLegacyFreeClaim: /免费开始设计|免费在线设计|Free Online Tool/.test(strip(main)),
  };
}

const legacyRe = /免费开始设计|免费在线设计|免费在线工具|Free Online Tool|free online design tool/gi;
const promoPages = new Set();
const promoContextCounts = {};
const promoPageList = [];
const promoPagesHtml = [];
const walk = (dir) => {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full);
    else if (ent.name === 'index.html') {
      const h = fs.readFileSync(full, 'utf8');
      const rel = path.relative(root, full).replace(/\\/g, '/');
      const ap = [...h.matchAll(/data-design-tool-promo="([^"]+)"/g)].map((m) => m[1]);
      if (ap.length) {
        promoPages.add(rel);
        for (const c of ap) promoContextCounts[c] = (promoContextCounts[c] || 0) + 1;
        promoPageList.push({ page: rel, contexts: [...new Set(ap)] });
        if (/design-tool\/v2\//.test(h)) promoPagesHtml.push(rel);
      }
      const m = h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').match(legacyRe);
      if (m) out.legacyStrings[rel] = [...new Set(m)];
    }
  }
};
walk(root);
out.promoMatrix.pagesWithPromo = promoPages.size;
out.promoMatrix.contextCounts = promoContextCounts;
out.promoMatrix.contexts = Object.keys(promoContextCounts).sort();
out.promoMatrix.pagesUsingV2Images = promoPagesHtml.length;
out.promoMatrix.pages = promoPageList.sort((a, b) => a.page.localeCompare(b.page));
fs.writeFileSync('docs/WEB-DESIGN-02/evidence/build-inspect.json', JSON.stringify(out, null, 2));
console.log(JSON.stringify({ pages: Object.fromEntries(Object.entries(out.pages).map(([k, v]) => [k, { title: v.title, h1: v.h1, words: v.words, chars: v.chars, ldTypes: v.ldTypes, faqDetails: v.faqDetails, heroPaths: v.heroPaths, heroPathsBeforeShowcase: v.heroPathsBeforeShowcase, showcaseBeforeS2: v.showcaseBeforeS2, showcaseSources: v.showcaseSources, designLinkCount: v.designLinkCount, designLinkUnique: v.designLinkUnique, sources: v.sources, hasOldFreeClaim: v.hasOldFreeClaim, hasLegacyFreeClaim: v.hasLegacyFreeClaim, hasNewVisual: v.hasNewVisual, hasOldVisual: v.hasOldVisual, oldVisualRefs: v.oldVisualRefs, hasConceptLabel: v.hasConceptLabel }])), promoMatrix: out.promoMatrix, legacyStringPages: Object.keys(out.legacyStrings).length, legacySample: Object.entries(out.legacyStrings).slice(0, 10) }, null, 2));