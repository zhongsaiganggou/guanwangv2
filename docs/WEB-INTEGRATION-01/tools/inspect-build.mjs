// WEB-INTEGRATION-01 built-output audit (read-only over dist/)
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve('dist');
const htmlFiles = [];
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (e.name === 'index.html') htmlFiles.push(f); } };
walk(root);
const relOf = (f) => path.relative(root, f).replace(/\\/g, '/');
const out = { generatedAt: new Date().toISOString(), totalPages: htmlFiles.length, promo: { counts: {}, pages: {}, violations: [] }, cert: {}, hreflang: {}, links: {}, home: {}, schema: {} };

// 1. promo tiers
const tierPages = { A: [], B: [], C: [], D: [], none: [] };
for (const f of htmlFiles) {
  const h = fs.readFileSync(f, 'utf8'); const rel = relOf(f);
  const promos = [...h.matchAll(/data-design-tool-promo="([^"]+)"[\s\S]{0,400}?data-design-tool-tier="([^"]+)"/g)].map(m => m[2]);
  const hasInline = /data-design-tool-inline/.test(h);
  const hasAny = /data-design-tool-promo|data-design-tool-inline/.test(h);
  let tier = 'none';
  if (promos.includes('A')) tier = 'A'; else if (promos.includes('B')) tier = 'B'; else if (hasInline) tier = 'C'; else if (/(^|\/)(en|zh)\/blog\//.test(rel) || /(en|zh)\/(contact|steel-structure-quote)\//.test(rel)) tier = 'D';
  if (tier === 'D' && hasAny) out.promo.violations.push({ page: rel, reason: 'D page still contains promo/inline marker' });
  if (hasAny && tier === 'none') out.promo.violations.push({ page: rel, reason: 'promo marker on non-classified page' });
  tierPages[tier].push(rel);
}
for (const k of Object.keys(tierPages)) { out.promo.counts[k] = tierPages[k].length; out.promo.pages[k] = tierPages[k].sort(); }
out.promo.staticExpectations = {
  A: ['en/engineering-design/index.html','zh/engineering-design/index.html','en/project-planning/index.html','zh/project-planning/index.html','en/steel-warehouse/index.html','zh/steel-warehouse/index.html','en/steel-workshop/index.html','zh/steel-workshop/index.html'].map(p => ({ page: p, ok: tierPages.A.includes(p) })),
  B: ['en/commercial-public-steel-buildings/index.html','zh/commercial-public-steel-buildings/index.html','en/steel-mining-factory/index.html','zh/steel-mining-factory/index.html','en/markets/malaysia/index.html','zh/markets/malaysia/index.html','en/special-custom-steel-structures/index.html','zh/special-custom-steel-structures/index.html'].map(p => ({ page: p, ok: tierPages.B.includes(p) })),
  C: ['en/projects/index.html','zh/projects/index.html'].map(p => ({ page: p, ok: tierPages.C.includes(p) })),
  D_none: ['en/contact/index.html','zh/contact/index.html','en/steel-structure-quote/index.html','zh/steel-structure-quote/index.html'].map(p => ({ page: p, ok: (tierPages.D.includes(p) || tierPages.none.includes(p)) && !/data-design-tool-(promo|inline)/.test(fs.readFileSync(path.join(root,p),'utf8')) })),
};

// 2. cert claims audit
const banned = ['EXC1', 'EXC3', 'CSA CWB', 'Donghong', '东弘'];
out.cert.bannedHits = {};
for (const term of banned) out.cert.bannedHits[term] = [];
for (const f of htmlFiles) { const h = fs.readFileSync(f, 'utf8'); const rel = relOf(f); for (const term of banned) if (h.includes(term)) out.cert.bannedHits[term].push(rel); }
const certPages = ['en/about/index.html','zh/about/index.html','en/manufacturing-quality/index.html','zh/manufacturing-quality/index.html','en/engineering-design/index.html','zh/engineering-design/index.html','en/project-planning/index.html','zh/project-planning/index.html','en/steel-structure-quote/index.html','zh/steel-structure-quote/index.html','en/markets/uae/index.html','zh/markets/uae/index.html'];
out.cert.factCheck = certPages.map(p => { const h = fs.readFileSync(path.join(root,p),'utf8'); const txt = h.replace(/<script[\s\S]*?<\/script>/g,'').replace(/<style[\s\S]*?<\/style>/g,'').replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' '); return { page: p, hasPeakkong: /PEAKKONG/i.test(txt), hasCfsTrading: /CFS TRADING/i.test(txt), hasEn1090No: txt.includes('1381-CPR-902'), hasIsoNo: txt.includes('24/1028-3834'), hasCidbNo: txt.includes('IBS231/039'), holderDisclaimer: /非深圳市中赛钢结构进出口有限公司自身证书|非中赛自身证书|not certificates held by ZhongSai|held by (the )?named third-party|not held by ZhongSai|not ZhongSai itself|are not certificates issued to Shenzhen ZhongSai|are held by the third-party certificate holders named above/i.test(txt), excHits: (txt.match(/EXC[13]/g) || []).length }; });

// 3. hreflang
const hlPages = ['en/blog/how-to-choose-steel-structure-supplier/index.html','zh/blog/gangjiegou-gongchang-xuanze-zhinan/index.html','en/blog/steel-workshop-cost-factory-building-price/index.html','zh/blog/gangjiegou-changfang-zaojia-zhinan/index.html'];
out.hreflang = hlPages.map(p => { const h = fs.readFileSync(path.join(root,p),'utf8'); return { page: p, alternates: [...h.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(m => ({ lang: m[1], href: m[2] })), canonical: h.match(/<link rel="canonical" href="([^"]+)"/)?.[1], langSwitch: h.match(/class="lang-switch"[^>]*href="([^"]+)"|href="([^"]+)"[^>]*class="lang-switch"/)?.slice(1).filter(Boolean)[0] || null }; });

// 4. internal links & fixed targets
out.links.fixed = [
  ['en/blog/steel-structure-installation-process-guide/index.html','/en/blog/how-steel-structures-packed-loaded-export/'],
  ['zh/blog/steel-structure-installation-process-guide/index.html','/zh/blog/how-steel-structures-packed-loaded-export/'],
  ['en/blog/steel-structure-installation-process-guide/index.html','/en/export-delivery/shipments/'],
  ['zh/blog/steel-structure-installation-process-guide/index.html','/zh/export-delivery/shipments/'],
  ['en/blog/steel-structure-eave-height-clear-height-planning/index.html','/en/configurator/'],
  ['zh/blog/steel-structure-eave-height-clear-height-planning/index.html','/zh/configurator/'],
].map(([page, href]) => ({ page, href, present: fs.readFileSync(path.join(root,page),'utf8').includes(`href="${href}"`) }));
const missing = new Map(); let anchorCount = 0;
const exists = (u) => { let p = decodeURIComponent(u.split('#')[0].split('?')[0]); if (!p.startsWith('/')) return true; if (/^\/(api|cdn-cgi|_astro|functions)\//.test(p) || /\.(png|jpe?g|webp|avif|svg|gif|ico|css|js|mjs|json|xml|txt|pdf|zip|mp4|webm)$/i.test(p)) return true; const base = path.join(root, p); if (p.endsWith('/')) return fs.existsSync(path.join(base, 'index.html')); return fs.existsSync(base) || fs.existsSync(path.join(base, 'index.html')); };
for (const f of htmlFiles) { const h = fs.readFileSync(f, 'utf8'); const rel = relOf(f); for (const m of h.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) { const href = m[1].replace(/&amp;/g, '&'); if (!href.startsWith('/') || href.startsWith('//')) continue; anchorCount++; if (!exists(href)) { if (!missing.has(href)) missing.set(href, []); const arr = missing.get(href); if (arr.length < 4) arr.push(rel); } } }
out.links.internalAnchorCount = anchorCount; out.links.missingCount = missing.size; out.links.missing = [...missing.entries()].map(([href, pages]) => ({ href, samplePages: pages }));

// 5. homepage hero & showcase lazy
for (const lang of ['en','zh']) { const h = fs.readFileSync(path.join(root,`${lang}/index.html`),'utf8');
  out.home[lang] = { hasHeroPicture: /<picture[^>]*class="hero-bg"/.test(h), heroAvifSources: (h.match(/images\/optimized\/hero-v3\/hero-\d+\.avif/g)||[]).length, preloadAvif: /rel="preload"[^>]*as="image"[^>]*type="image\/avif"|type="image\/avif"[^>]*imagesrcset/.test(h), imagesrcset: (h.match(/imagesrcset=/g)||[]).length, showcaseDataSrcset: (h.match(/data-srcset="/g)||[]).length, showcaseDataSrc: (h.match(/data-src="/g)||[]).length, transparentPlaceholder: (h.match(/data:image\/gif/g)||[]).length, firstFrameLoaded: (h.match(/data-dt-loaded="true"/g)||[]).length }; }

// 6. about FAQ schema (source file regenerated by generate-faq-schema during build; Preview build suppresses JSON-LD via isPreview)
const faqData = JSON.parse(fs.readFileSync('src/data/faq-schema.json','utf8'));
for (const pathKey of ['/en/about/','/zh/about/']) { const qa = faqData[pathKey] || []; const a = qa.map(x => x.answer).join(' '); out.schema[pathKey] = { present: qa.length > 0, count: qa.length, mentionsPeakkong: /PEAKKONG/i.test(a), mentionsNotOwn: /并非深圳市中赛钢结构进出口有限公司自身证书|not certificates issued to Shenzhen ZhongSai|not certificates held by ZhongSai/i.test(a), excHits: ((a.match(/EXC[13]/g)) || []).length }; }
out.preview = {};
for (const lang of ['en','zh']) { const h = fs.readFileSync(path.join(root, `${lang}/index.html`), 'utf8'); out.preview[lang] = { gtmPresent: /googletagmanager\.com\/gtm\.js/.test(h), ga4MeasurementPresent: /G-KHMJM1QRCT/.test(h), noindex: /<meta name="robots" content="noindex/.test(h) }; }
out.cert.exc1Whitelist = out.cert.bannedHits.EXC1.filter(p => /\/blog\/steel-structure-(fabrication-tolerances-guide|ndt-testing|welding-quality-control-guide)\//.test(p));

fs.writeFileSync('docs/WEB-INTEGRATION-01/evidence/build-inspect-integration.json', JSON.stringify(out, null, 2));
console.log(JSON.stringify({ totalPages: out.totalPages, promoCounts: out.promo.counts, promoViolations: out.promo.violations, staticOk: Object.fromEntries(Object.entries(out.promo.staticExpectations).map(([k,v]) => [k, v.every(x => x.ok)])), banned: Object.fromEntries(Object.entries(out.cert.bannedHits).map(([k,v]) => [k, v.length])), certFacts: out.cert.factCheck, hreflang: out.hreflang, fixedLinks: out.links.fixed, internalAnchorCount: out.links.internalAnchorCount, missingCount: out.links.missingCount, missingSample: out.links.missing.slice(0, 15), home: out.home, schema: out.schema, preview: out.preview, exc1Whitelist: out.cert.exc1Whitelist }, null, 2));
