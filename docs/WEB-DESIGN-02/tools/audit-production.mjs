// Read-only production audit for WEB-DESIGN-02.
import fs from 'node:fs';
import path from 'node:path';
import {
  launchChrome, connect, closeChrome, setViewport, navigate, screenshot, evalJs, sleep,
} from './cdp.mjs';

const OUT = 'D:\\zhongsai-worktrees\\web-design-02\\docs\\WEB-DESIGN-02';
const SHOTS = path.join(OUT, 'screenshots', 'prod-baseline');
const EVID = path.join(OUT, 'evidence');
fs.mkdirSync(SHOTS, { recursive: true });
fs.mkdirSync(EVID, { recursive: true });
const BASE = 'https://zhongsai-steelstructure.com';

const inspect = `(() => {
  const q = (s, root = document) => root.querySelector(s);
  const qa = (s, root = document) => [...root.querySelectorAll(s)];
  const rect = (el) => { if (!el) return null; const r = el.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y + scrollY), w: Math.round(r.width), h: Math.round(r.height), top: Math.round(r.top), bottom: Math.round(r.bottom) }; };
  const visible = (el) => { if (!el) return false; const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0; };
  const sectionInfo = (el, i) => {
    const h = q('h1, h2, h3', el);
    return {
      i, id: el.id || '', cls: (el.className || '').toString().slice(0, 80),
      label: el.getAttribute('data-screen-label') || el.getAttribute('aria-label') || '',
      heading: h ? (h.textContent || '').trim().replace(/\\s+/g, ' ').slice(0, 90) : '',
      rect: rect(el), bg: getComputedStyle(el).backgroundColor,
      links: qa('a', el).length,
    };
  };
  const main = q('main');
  const sections = qa('main > section, body > main > section, main > div > section').map(sectionInfo);
  const links = qa('a').map(a => ({ text: (a.textContent || '').trim().replace(/\\s+/g, ' ').slice(0, 70), href: a.getAttribute('href'), target: a.getAttribute('target'), rel: a.getAttribute('rel'), source: a.getAttribute('data-configurator-source') || '', quote: a.hasAttribute('data-quote-link') }));
  const cfgLinks = links.filter(l => (l.href || '').includes('design.zhongsai-steelstructure.com'));
  const forms = qa('form').map(f => ({ id: f.id, cls: (f.className || '').toString().slice(0, 60), action: f.getAttribute('action'), method: f.getAttribute('method'), fields: qa('input, select, textarea', f).map(x => x.name || x.id || x.type).filter(Boolean), rect: rect(f) }));
  const floating = qa('aside, [class*="float"], [class*="contact-dock"], [class*="mobile-cta"]').filter(visible).map(el => ({ tag: el.tagName, cls: (el.className || '').toString().slice(0, 80), text: (el.textContent || '').trim().replace(/\\s+/g, ' ').slice(0, 60), rect: rect(el) }));
  const meta = {
    title: document.title,
    description: q('meta[name="description"]')?.content || '',
    robots: q('meta[name="robots"]')?.content || '',
    canonical: q('link[rel="canonical"]')?.href || '',
    hreflang: qa('link[rel="alternate"][hreflang]').map(l => ({ hreflang: l.hreflang, href: l.href })),
    h1: qa('h1').map(h => (h.textContent || '').trim().replace(/\\s+/g, ' ')),
    h2: qa('h2').map(h => (h.textContent || '').trim().replace(/\\s+/g, ' ')).slice(0, 30),
    ogTitle: q('meta[property="og:title"]')?.content || '',
    jsonLdTypes: qa('script[type="application/ld+json"]').flatMap(s => { try { const d = JSON.parse(s.textContent); const arr = Array.isArray(d) ? d : [d]; return arr.flatMap(x => Array.isArray(x['@graph']) ? x['@graph'].map(g => g['@type']) : [x['@type']]); } catch { return ['INVALID']; } }),
    gtm: !!q('script[src*="googletagmanager.com/gtm.js"]'),
    gtmId: qa('script, noscript').map(x => x.getAttribute('src') || x.innerHTML || '').join(' ').match(/GTM-[A-Z0-9]+/)?.[0] || '',
    gaMeasurement: (window.__GA_BUILD__ && window.__GA_BUILD__.measurementId) || '',
    gaAllowed: window.__GA4_ALLOWED__ === true,
    dataLayerLen: Array.isArray(window.dataLayer) ? window.dataLayer.length : 0,
  };
  return {
    url: location.href, path: location.pathname, lang: document.documentElement.lang,
    viewport: { w: innerWidth, h: innerHeight },
    scroll: { w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight, overflowX: document.documentElement.scrollWidth - innerWidth },
    sectionCount: sections.length, sections,
    cfgLinks, forms,
    floating,
    meta,
    nav: qa('header a').map(a => ({ text: (a.textContent || '').trim().replace(/\\s+/g, ' ').slice(0, 40), href: a.getAttribute('href') })).slice(0, 20),
    images: { total: qa('img').length, broken: qa('img').filter(i => i.complete && i.naturalWidth === 0).map(i => i.getAttribute('src')), designTool: qa('img').filter(i => (i.getAttribute('src') || '').includes('/images/design-tool/')).map(i => ({ src: i.getAttribute('src'), alt: i.alt, complete: i.complete, naturalWidth: i.naturalWidth, loading: i.loading })) },
  };
})()`;

const results = [];
const chrome = await launchChrome({ port: 9402, width: 1440, height: 900, profileName: 'wd02-prod-audit' });
try {
  const cdp = await connect(chrome.port);
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');

  const homeMatrix = [
    { lang: 'zh', width: 1440, height: 900, mobile: false },
    { lang: 'en', width: 1440, height: 900, mobile: false },
    { lang: 'zh', width: 390, height: 844, mobile: true },
    { lang: 'en', width: 390, height: 844, mobile: true },
  ];
  for (const item of homeMatrix) {
    await setViewport(cdp, { width: item.width, height: item.height, mobile: item.mobile });
    await navigate(cdp, `${BASE}/${item.lang}/`, { waitMs: 1400 });
    await evalJs(cdp, `(() => { const root = document.querySelector('#configurator'); if (root) root.scrollIntoView({block:'start'}); return true; })()`);
    await sleep(700);
    await evalJs(cdp, `window.scrollTo(0,0); true`);
    await sleep(500);
    const info = await evalJs(cdp, inspect);
    info.key = `home-${item.lang}-${item.width}`;
    results.push(info);
    const prefix = `prod-${item.lang}-home-${item.width}`;
    await screenshot(cdp, path.join(SHOTS, `${prefix}-hero.jpg`));
    const cfgRect = await evalJs(cdp, `(() => { const el = document.querySelector('#configurator'); if (!el) return null; const r = el.getBoundingClientRect(); return { x: 0, y: Math.round(r.top + scrollY), width: Math.round(r.width), height: Math.round(r.height) }; })()`);
    if (cfgRect) {
      await screenshot(cdp, path.join(SHOTS, `${prefix}-configurator.jpg`), { clip: { ...cfgRect, y: cfgRect.y } });
    }
    if (item.mobile) {
      await screenshot(cdp, path.join(SHOTS, `${prefix}-full.jpg`), { fullPage: true });
    }
  }

  const pages = [
    ['zh', '/zh/configurator/', 'landing-configurator'],
    ['en', '/en/configurator/', 'landing-configurator'],
    ['zh', '/zh/steel-workshop/', 'workshop'],
    ['en', '/en/steel-workshop/', 'workshop'],
    ['zh', '/zh/steel-warehouse/', 'warehouse'],
    ['en', '/en/steel-warehouse/', 'warehouse'],
    ['zh', '/zh/contact/', 'contact'],
    ['en', '/en/contact/', 'contact'],
    ['zh', '/zh/project-planning/', 'planning'],
    ['en', '/en/project-planning/', 'planning'],
    ['zh', '/zh/engineering-design/', 'engineering'],
    ['en', '/en/engineering-design/', 'engineering'],
    ['zh', '/zh/steel-structure-quote/', 'quote'],
    ['en', '/en/steel-structure-quote/', 'quote'],
    ['zh', '/zh/manufacturing-quality/', 'manufacturing'],
    ['en', '/en/manufacturing-quality/', 'manufacturing'],
    ['zh', '/zh/projects/', 'projects'],
    ['en', '/en/projects/', 'projects'],
  ];
  for (const [lang, urlPath, label] of pages) {
    await setViewport(cdp, { width: 1440, height: 900, mobile: false });
    await navigate(cdp, `${BASE}${urlPath}`, { waitMs: 900 });
    const info = await evalJs(cdp, inspect);
    info.key = `${label}-${lang}`;
    results.push(info);
    if (label === 'landing-configurator') {
      await screenshot(cdp, path.join(SHOTS, `prod-${lang}-configurator-page.jpg`), { fullPage: true });
    }
  }
  await cdp.close();
  fs.writeFileSync(path.join(EVID, 'production-audit.json'), JSON.stringify({ fetchedAt: new Date().toISOString(), base: BASE, pages: results }, null, 2));
  for (const r of results) {
    console.log(`\n== ${r.key} ${r.url} | ${r.viewport.w}x${r.viewport.h} | overflowX=${r.scroll.overflowX} | H=${r.scroll.h}`);
    console.log(`sections: ${r.sections.map((s) => `${s.i}:${s.heading.slice(0, 28)}(${s.rect.h}px)`).join(' | ')}`);
    console.log(`config links=${r.cfgLinks.length}: ${r.cfgLinks.map(l => `${l.source}:${l.text.slice(0, 24)}`).join(' || ')}`);
    console.log(`forms=${r.forms.length} floating=${r.floating.map(f => `${f.cls}:${f.rect.w}x${f.rect.h}@${f.rect.top}`).join(',')} title=${r.meta.title.slice(0, 60)} robots=${r.meta.robots}`);
  }
} finally {
  await closeChrome(chrome);
}