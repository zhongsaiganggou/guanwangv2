// WEB-DESIGN-02 real-browser QA (local Preview build or public Preview URL)
// Usage: node docs/WEB-DESIGN-02/tools/browser-qa.mjs --base=http://127.0.0.1:4321 --out=qa-local
import path from 'node:path';
import fs from 'node:fs';
import { launchChrome, connect, navigate, setViewport, screenshot, evalJs, closeChrome, sleep } from './cdp.mjs';

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, '').split('=')));
const BASE = (args.base || 'http://127.0.0.1:4321').replace(/\/$/, '');
const OUT = args.out || 'qa-local';
const isPreview = args.preview === '1' || OUT.startsWith('qa-preview');
const shotDir = `docs/WEB-DESIGN-02/screenshots/${OUT}`;
fs.mkdirSync(shotDir, { recursive: true });

const WIDTHS = [
  [1920, 1080], [1440, 900], [1024, 768], [768, 1024], [430, 932], [390, 844], [360, 800],
];
const PAGES = [
  { id: 'zh-home', path: '/zh/', kind: 'home' },
  { id: 'en-home', path: '/en/', kind: 'home' },
  { id: 'zh-config', path: '/zh/configurator/', kind: 'config' },
  { id: 'en-config', path: '/en/configurator/', kind: 'config' },
  { id: 'en-workshop', path: '/en/steel-workshop/', kind: 'promo' },
  { id: 'en-warehouse', path: '/en/steel-warehouse/', kind: 'promo' },
  { id: 'zh-contact', path: '/zh/contact/', kind: 'promo' },
  { id: 'en-blog', path: '/en/blog/steel-structure-installation-process-guide/', kind: 'promo' },
];

const chrome = await launchChrome({ port: 9405, width: 1440, height: 900 });
const cdp = await connect(chrome.port);
await cdp.send('Page.enable');
await cdp.send('Runtime.enable');
await cdp.send('Network.enable');
const consoleErrors = [];
const failedRequests = [];
let requests = [];
cdp.on('Runtime.exceptionThrown', (p) => consoleErrors.push(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text || 'exception'));
cdp.on('Log.entryAdded', (p) => { if (p.entry.level === 'error') consoleErrors.push(p.entry.text); });
cdp.on('Network.loadingFailed', (p) => { if (!p.canceled) failedRequests.push({ url: '', err: p.errorText, type: p.type }); });
cdp.on('Network.requestWillBeSent', (p) => requests.push(p.request.url));
cdp.on('Network.responseReceived', (p) => { if (p.response.status >= 400) failedRequests.push({ url: p.response.url, status: p.response.status }); });
await cdp.send('Log.enable');

const report = { base: BASE, startedAt: new Date().toISOString(), widths: WIDTHS.map((w) => w[0]), pages: {}, interactions: {}, analyticsRequests: [], totalChecks: 0, failures: [] };
function check(name, ok, detail) {
  report.totalChecks += 1;
  if (!ok) report.failures.push({ name, detail });
  return ok;
}
function resetNet() { requests = []; consoleErrors.length = 0; failedRequests.length = 0; }

const metricsExpr = `(() => {
  const visible = (el) => { const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return s.display !== 'none' && s.visibility !== 'hidden' && r.width > 0 && r.height > 0; };
  const vw = window.innerWidth;
  const offenders = [...document.querySelectorAll('body *')].filter((el) => {
    if (!visible(el)) return false;
    if (el.closest('.dt-frame') || el.closest('[data-dt-frame]')) return false;
    const r = el.getBoundingClientRect();
    return r.right > vw + 1.5 || r.left < -1.5;
  }).slice(0, 12).map((el) => { const r = el.getBoundingClientRect(); return { tag: el.tagName, cls: String(el.className || '').slice(0, 60), left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width) }; });
  const sc = document.querySelector('[data-dt-showcase]');
  const hero = document.querySelector('.hero');
  const stages = [...document.querySelectorAll('[data-dt-frame]')].map((f) => { const img = f.querySelector('img'); const r = f.getBoundingClientRect(); return { key: f.dataset.dtFrame, active: f.classList.contains('is-active'), hidden: f.getAttribute('aria-hidden'), img: img ? { complete: img.complete, nw: img.naturalWidth, cur: img.currentSrc.split('/').pop() } : null, w: Math.round(r.width), h: Math.round(r.height) }; });
  const tabs = [...document.querySelectorAll('[data-dt-tab]')].map((t) => { const r = t.getBoundingClientRect(); return { k: t.dataset.dtTab, pressed: t.getAttribute('aria-pressed'), w: Math.round(r.width), h: Math.round(r.height), visible: visible(t) }; });
  const imgs = [...document.querySelectorAll('img')];
  const broken = imgs.filter((i) => i.complete && i.naturalWidth === 0 && i.currentSrc).map((i) => i.currentSrc);
  const designLinks = [...document.querySelectorAll('a[href*="design.zhongsai-steelstructure.com"]')].map((a) => ({ href: a.getAttribute('href'), target: a.getAttribute('target'), rel: a.getAttribute('rel'), source: a.getAttribute('data-configurator-source'), text: (a.textContent || '').trim().replace(/\\s+/g, ' ').slice(0, 60), visible: visible(a), w: Math.round(a.getBoundingClientRect().width), h: Math.round(a.getBoundingClientRect().height) }));
  const form = document.querySelector('form.quote-form');
  const formInfo = form ? {
    id: form.id,
    fields: [...form.querySelectorAll('input,select,textarea')].map((el) => el.name || el.type),
    fileInput: !!form.querySelector('input[type=file][name=drawings]'),
    paths: [...form.querySelectorAll('[data-path]')].map((b) => b.dataset.path),
    turnstile: !!form.querySelector('.cf-turnstile, .turnstile-wrapper'),
    honeypot: !!form.querySelector('[name=website], .hp-field, .honeypot'),
    hidden: [...form.querySelectorAll('input[type=hidden]')].map((i) => i.name),
    submit: (() => { const b = form.querySelector('button[type=submit]'); return b ? { text: b.textContent.trim().slice(0, 40), visible: visible(b) } : null; })(),
  } : null;
  const promo = document.querySelector('[data-design-tool-promo]');
  const promoInfo = promo ? { context: promo.getAttribute('data-design-tool-promo'), h: Math.round(promo.getBoundingClientRect().height), links: [...promo.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')), cta: (() => { const a = promo.querySelector('[data-configurator-link]'); if (!a) return null; const b = a.getBoundingClientRect(); return { text: (a.textContent || '').trim().replace(/\\s+/g, ' ').slice(0, 60), w: Math.round(b.width), h: Math.round(b.height), source: a.getAttribute('data-configurator-source'), href: a.getAttribute('href') }; })() } : null;
  const rail = document.querySelector('.contact-rail');
  const railInfo = rail ? (() => { const r = rail.getBoundingClientRect(); const s = getComputedStyle(rail); return { display: s.display, position: s.position, visible: visible(rail), right: Math.round(r.right), left: Math.round(r.left), w: Math.round(r.width) }; })() : null;
  const mobileBar = document.querySelector('.mobile-bar, .d-mobile-cta');
  const barInfo = mobileBar ? (() => { const r = mobileBar.getBoundingClientRect(); const s = getComputedStyle(mobileBar); return { cls: mobileBar.className, display: s.display, visible: visible(mobileBar), position: s.position, h: Math.round(r.height), bottom: Math.round(r.bottom) }; })() : null;
  const floating = document.querySelector('.floating-social');
  const floatingInfo = floating ? (() => { const r = floating.getBoundingClientRect(); const s = getComputedStyle(floating); return { display: s.display, position: s.position, visible: visible(floating), right: Math.round(r.right), left: Math.round(r.left), w: Math.round(r.width), h: Math.round(r.height), text: (floating.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 100), links: [...floating.querySelectorAll('a')].map((a) => a.getAttribute('href')).slice(0, 4) }; })() : null;
  const header = document.querySelector('header');
  const hLinks = header ? [...header.querySelectorAll('a[href]')].filter(visible).slice(0, 14).map((a) => a.getAttribute('href')) : [];
  const robots = document.querySelector('meta[name="robots"]')?.getAttribute('content') || null;
  const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => { try { const j = JSON.parse(s.textContent); return j['@type'] || (Array.isArray(j) ? 'array' : '?'); } catch { return 'invalid'; } });
  return {
    title: document.title,
    robots,
    canonical: document.querySelector('link[rel=canonical]')?.getAttribute('href') || null,
    hreflang: [...document.querySelectorAll('link[rel=alternate][hreflang]')].map((l) => l.getAttribute('hreflang') + '=' + l.getAttribute('href')),
    descLen: document.querySelector('meta[name=description]')?.getAttribute('content')?.length || 0,
    h1: [...document.querySelectorAll('h1')].map((h) => h.textContent.trim().replace(/\\s+/g, ' ')),
    scrollW: document.documentElement.scrollWidth, innerW: vw, docH: document.documentElement.scrollHeight, offenders,
    heroH: hero ? Math.round(hero.getBoundingClientRect().height) : null,
    heroPaths: [...document.querySelectorAll('[data-hero-path]')].map((a) => ({ kind: a.dataset.heroPath, href: a.getAttribute('href'), target: a.getAttribute('target'), rel: a.getAttribute('rel'), source: a.getAttribute('data-configurator-source'), text: (a.textContent || '').trim().replace(/\\s+/g, ' ').slice(0, 70), visible: visible(a), w: Math.round(a.getBoundingClientRect().width), h: Math.round(a.getBoundingClientRect().height) })),
    showcase: sc ? { top: Math.round(sc.getBoundingClientRect().top + scrollY), h: Math.round(sc.getBoundingClientRect().height), mode: sc.dataset.mode, stageW: Math.round(document.querySelector('[data-dt-stage-media]').getBoundingClientRect().width), stageH: Math.round(document.querySelector('[data-dt-stage-media]').getBoundingClientRect().height), stages, tabs, cta: (() => { const a = sc.querySelector('[data-configurator-link]'); if (!a) return null; const b = a.getBoundingClientRect(); return { href: a.getAttribute('href'), target: a.getAttribute('target'), rel: a.getAttribute('rel'), source: a.getAttribute('data-configurator-source'), visible: visible(a), w: Math.round(b.width), h: Math.round(b.height) }; })(), secondary: sc.querySelector('.dt-secondary')?.getAttribute('href'), title: sc.querySelector('.dt-title')?.textContent.trim().slice(0, 60) } : null,
    promo: promoInfo, form: formInfo, rail: railInfo, mobileBar: barInfo, floating: floatingInfo, headerLinks: hLinks, quoteLinkCount: document.querySelectorAll('a[href*="steel-structure-quote"], a[href*="contact/#quote-form"], a[href$="/contact/"]').length,
    imgs: imgs.length, imgsLoaded: imgs.filter((i) => i.currentSrc).length, broken: broken.slice(0, 8),
    designLinks, ld, details: document.querySelectorAll('details').length,
    gtmLiteral: document.documentElement.innerHTML.includes('GTM-KTPL3HPN'),
    gtmScript: !!document.querySelector('script[src*="googletagmanager"]'),
    gaScript: !!document.querySelector('script[src*="google-analytics"]'),
    gtagStub: typeof window.gtag === 'function', dataLayerLen: Array.isArray(window.dataLayer) ? window.dataLayer.length : null,
    wordCount: (document.querySelector('main')?.innerText || '').trim().split(/\\s+/).length,
  };
})()`;

for (const page of PAGES) {
  report.pages[page.id] = { path: page.path, kind: page.kind, viewports: {} };
  for (const [w, h] of WIDTHS) {
    resetNet();
    await setViewport(cdp, { width: w, height: h, mobile: w <= 768, dpr: 1 });
    await navigate(cdp, BASE + page.path, { waitMs: 600 });
    await evalJs(cdp, `document.fonts?.ready?.then(()=>true) || true`);
    // walk page to trigger lazy images / reveal states, then return to target
    await evalJs(cdp, `(async () => { const H = document.body.scrollHeight; for (let y = 0; y <= H; y += 700) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 25)); } window.scrollTo(0, 0); await new Promise(r => setTimeout(r, 250)); return H; })()`);
    await sleep(500);
    if (page.kind === 'home' || page.kind === 'config') {
      await evalJs(cdp, `(() => { const el = document.querySelector('[data-dt-showcase]'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -64); return true; })()`);
    } else {
      await evalJs(cdp, `(() => { const el = document.querySelector('[data-design-tool-promo]') || document.querySelector('form.quote-form'); el.scrollIntoView({ block: 'center' }); return true; })()`);
    }
    await sleep(800);
    const m = await evalJs(cdp, metricsExpr);
    await screenshot(cdp, path.join(shotDir, `${page.id}-${w}.jpg`), { format: 'jpeg', quality: 82 });
    const tag = `${page.id}@${w}`;
    check(`${tag} no horizontal overflow`, m.scrollW <= m.innerW + 1, { scrollW: m.scrollW, innerW: m.innerW, offenders: m.offenders.slice(0, 5) });
    check(`${tag} single H1`, m.h1.length === 1, m.h1);
    check(`${tag} no broken loaded images`, m.broken.length === 0, m.broken);
    check(`${tag} no failed local requests`, failedRequests.filter((f) => f.url && f.url.startsWith(BASE)).length === 0, failedRequests.filter((f) => f.url && f.url.startsWith(BASE)));
    if (isPreview) {
      check(`${tag} preview robots noindex`, /noindex/i.test(m.robots || ''), m.robots);
      check(`${tag} preview no GTM literal/script`, !m.gtmLiteral && !m.gtmScript && !m.gaScript, { lit: m.gtmLiteral, gtm: m.gtmScript, ga: m.gaScript });
    }
    if (page.kind === 'home' || page.kind === 'config') {
      check(`${tag} showcase visible geometry`, !!m.showcase && m.showcase.stageW > 200 && m.showcase.stageH > 100, m.showcase && { stageW: m.showcase.stageW, stageH: m.showcase.stageH });
      check(`${tag} 3 frames loaded`, m.showcase?.stages.length === 3 && m.showcase.stages.every((s) => s.img?.complete && s.img?.nw > 0), m.showcase?.stages);
      check(`${tag} 3 tabs visible`, m.showcase?.tabs.length === 3 && m.showcase.tabs.every((t) => t.visible && t.h >= 40), m.showcase?.tabs);
      const expectedLang = page.path.startsWith('/zh/') ? 'lang=zh' : 'lang=en';
      check(`${tag} showcase CTA lang link`, m.showcase?.cta?.href === `https://design.zhongsai-steelstructure.com/workbench?${expectedLang}` && m.showcase.cta.target === '_blank' && /noopener/.test(m.showcase.cta.rel || ''), m.showcase?.cta);
      check(`${tag} showcase CTA source`, m.showcase?.cta?.source === (page.kind === 'home' ? 'home_module' : 'landing'), m.showcase?.cta);
      check(`${tag} showcase CTA visible`, m.showcase?.cta?.visible && m.showcase.cta.h >= 40, m.showcase?.cta);
      check(`${tag} showcase secondary quote link`, m.showcase?.secondary === (page.path.startsWith('/zh/') ? '/zh/steel-structure-quote/' : '/en/steel-structure-quote/'), m.showcase?.secondary);
    }
    if (page.kind === 'home') {
      check(`${tag} hero two paths`, m.heroPaths.length === 2 && m.heroPaths.every((p) => p.visible && p.h >= 56), m.heroPaths);
      const design = m.heroPaths.find((p) => p.kind === 'design');
      const quote = m.heroPaths.find((p) => p.kind === 'quote');
      const expectedLang = page.path.startsWith('/zh/') ? 'lang=zh' : 'lang=en';
      check(`${tag} hero design link protocol`, design?.href === `https://design.zhongsai-steelstructure.com/workbench?${expectedLang}` && design?.source === 'hero' && design?.target === '_blank', design);
      check(`${tag} hero quote link`, !!quote?.href && /steel-structure-quote|contact/.test(quote.href) && quote.href.startsWith(page.path.startsWith('/zh/') ? '/zh/' : '/en/'), quote);
      check(`${tag} showcase directly after hero`, m.heroH != null && Math.abs(m.showcase.top - m.heroH) <= 2, { heroH: m.heroH, scTop: m.showcase?.top });
    }
    if (page.kind === 'promo' || page.kind === 'home' || page.kind === 'config') {
      if (page.kind === 'promo') {
        check(`${tag} page promo present`, !!m.promo && m.promo.cta && m.promo.cta.h >= 40 && m.promo.cta.w > 80, m.promo);
        const expectedLang = page.path.startsWith('/zh/') ? 'lang=zh' : 'lang=en';
        check(`${tag} promo CTA protocol`, m.promo?.cta?.href === `https://design.zhongsai-steelstructure.com/workbench?${expectedLang}` && m.promo?.cta?.source != null, m.promo?.cta);
        check(`${tag} promo secondary quote`, Array.isArray(m.promo?.links) && m.promo.links.some((l) => /steel-structure-quote/.test(l)), m.promo?.links);
      }
    }
    // Existing conversion paths: contact/workshop/warehouse carry QuoteForm; home routes to quote/contact; config landing routes to quote + floating contact.
    if (['zh-contact', 'en-workshop', 'en-warehouse'].includes(page.id)) {
      check(`${tag} quote form preserved`, m.form && m.form.fileInput && m.form.dualPath !== false && m.form.paths.includes('drawings') && m.form.paths.includes('nodrawings') && m.form.turnstile && m.form.submit?.visible, m.form && { id: m.form.id, fileInput: m.form.fileInput, paths: m.form.paths, turnstile: m.form.turnstile, submit: m.form.submit, fields: m.form.fields.length });
      check(`${tag} quote form core fields`, !!m.form && ['name', 'email', 'phone', 'country', 'projectType', 'message'].every((n) => m.form.fields.includes(n)), m.form?.fields);
    }
    if (page.kind === 'config') {
      check(`${tag} landing 8 FAQs`, m.details === 8, m.details);
      check(`${tag} landing schema`, ['WebPage', 'WebApplication', 'FAQPage'].every((t) => m.ld.includes(t)) && !m.ld.includes('invalid'), m.ld);
      check(`${tag} landing design source entries`, m.designLinks.filter((l) => l.source === 'landing').length >= 4, m.designLinks.filter((l) => l.source === 'landing').length);
    }
    if (page.kind === 'home') {
      check(`${tag} home quote/contact paths present`, m.quoteLinkCount >= 4, m.quoteLinkCount);
    }
    if (w <= 768) {
      check(`${tag} mobile quick contact bar visible`, !!m.mobileBar && m.mobileBar.visible && m.mobileBar.h >= 40, m.mobileBar);
    } else {
      if (page.kind === 'home') {
        check(`${tag} desktop contact rail visible`, !!m.rail && m.rail.visible && m.rail.display === 'flex' && m.rail.right <= m.innerW, m.rail);
      }
      if (page.kind === 'config') {
        check(`${tag} desktop floating contact visible`, !!m.floating && m.floating.visible && m.floating.right <= m.innerW && m.floating.links.length >= 2, m.floating);
      }
      if (page.kind === 'promo') {
        check(`${tag} desktop floating contact visible`, !!m.floating && m.floating.visible && m.floating.right <= m.innerW, m.floating);
      }
    }
    // analytics requests filter
    const bad = requests.filter((u) => /google-analytics\.com|googletagmanager\.com|connect\.facebook\.net|facebook\.com\/tr/.test(u));
    if (isPreview) check(`${tag} no analytics network`, bad.length === 0, bad);
    report.analyticsRequests.push(...bad.map((u) => `${tag} ${u}`));
    if (consoleErrors.length) {
      const real = consoleErrors.filter((e) => !/turnstile|challenges\.cloudflare|Failed to load resource/i.test(e));
      check(`${tag} no runtime JS errors`, real.length === 0, consoleErrors);
    }
    report.pages[page.id].viewports[w] = { ...m, requests: requests.length, consoleErrors: [...consoleErrors], failed: [...failedRequests].slice(0, 6) };
    await sleep(80);
  }
}

// ---------- Interaction tests ----------
async function testShowcase(page, width, height, mobile) {
  await setViewport(cdp, { width, height, mobile, dpr: 1 });
  await navigate(cdp, BASE + page.path, { waitMs: 700 });
  await evalJs(cdp, `(() => { const el = document.querySelector('[data-dt-showcase]'); el.scrollIntoView({ block: 'center' }); return true; })()`);
  await sleep(700);
  const keys = ['frame', 'xray', 'exterior'];
  const res = { page: page.id, width, steps: [], keyboard: null, event: null };
  for (const key of keys) {
    const r = await evalJs(cdp, `(async () => {
      const root = document.querySelector('[data-dt-showcase]');
      const tab = root.querySelector('[data-dt-tab="${key}"]');
      tab.click();
      await new Promise(r => setTimeout(r, 450));
      const activeFrame = root.querySelector('.dt-frame.is-active');
      return {
        mode: root.dataset.mode,
        pressed: [...root.querySelectorAll('[data-dt-tab]')].map(t => t.dataset.dtTab + ':' + t.getAttribute('aria-pressed') + ':' + t.classList.contains('is-active')),
        activeFrame: activeFrame?.dataset.dtFrame,
        activeAriaHidden: activeFrame?.getAttribute('aria-hidden'),
        stageH: Math.round(root.querySelector('[data-dt-stage-media]').getBoundingClientRect().height),
        stageW: Math.round(root.querySelector('[data-dt-stage-media]').getBoundingClientRect().width),
        title: root.querySelector('[data-dt-mode-title]')?.textContent,
        body: root.querySelector('[data-dt-mode-body]')?.textContent.slice(0, 80),
        nums: [...root.querySelectorAll('[data-dt-mode-num]')].map(n => n.textContent),
        frameLoaded: [...root.querySelectorAll('.dt-frame img')].map(i => i.naturalWidth),
      };
    })()`);
    res.steps.push({ clicked: key, ...r });
    const first = res.steps[0];
    check(`${page.id}@${width} switch ${key}`, r.mode === key && r.activeFrame === key && r.pressed.includes(`${key}:true:true`) && r.pressed.filter((p) => p.endsWith(':true:true')).length === 1 && r.pressed.filter((p) => p.includes('true')).length === 1, r);
    if (res.steps.length > 1) {
      check(`${page.id}@${width} ${key} stage size stable`, r.stageH === first.stageH && r.stageW === first.stageW, { first: [first.stageW, first.stageH], now: [r.stageW, r.stageH] });
      check(`${page.id}@${width} ${key} copy changes`, r.title !== '0' + (res.steps.length - 1) + ' / 03' && r.body !== res.steps[res.steps.length - 2].body, { title: r.title, body: r.body });
    }
  }
  await evalJs(cdp, `(async () => { const root = document.querySelector('[data-dt-showcase]'); root.querySelector('[data-dt-tab="frame"]').click(); await new Promise(r=>setTimeout(r,350)); return true; })()`);
  const kb = await evalJs(cdp, `(async () => {
    const root = document.querySelector('[data-dt-showcase]');
    const tab = root.querySelector('[data-dt-tab="frame"]');
    tab.focus();
    tab.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }));
    await new Promise(r => setTimeout(r, 400));
    const afterArrow = root.dataset.mode;
    const focusedKey = document.activeElement?.dataset?.dtTab;
    const endTab = root.querySelector('[data-dt-tab="xray"]');
    endTab.focus();
    endTab.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true, cancelable: true }));
    await new Promise(r => setTimeout(r, 400));
    return { afterArrow, focusedKey, afterHome: root.dataset.mode, focusAfterHome: document.activeElement?.dataset?.dtTab, outline: getComputedStyle(root.querySelector('[data-dt-tab="exterior"]')).outlineStyle };
  })()`);
  res.keyboard = kb;
  check(`${page.id}@${width} keyboard ArrowRight`, kb.afterArrow === 'xray' && kb.focusedKey === 'xray', kb);
  check(`${page.id}@${width} keyboard Home`, kb.afterHome === 'exterior' && kb.focusAfterHome === 'exterior', kb);

  // CTA click payload (prevent navigation, verify existing configurator_click event + no lead event)
  const ev = await evalJs(cdp, `(() => {
    window.__wd02Click = null;
    const root = document.querySelector('[data-dt-showcase]');
    const a = root.querySelector('[data-configurator-link]');
    const guard = (e) => { if (e.target.closest('[data-configurator-link]')) { e.preventDefault(); } };
    window.addEventListener('click', guard, true);
    window.dataLayer = window.dataLayer || [];
    const before = window.dataLayer.length;
    a.click();
    window.removeEventListener('click', guard, true);
    const added = window.dataLayer.slice(before);
    return { added, href: a.getAttribute('href'), source: a.getAttribute('data-configurator-source') };
  })()`);
  res.event = ev;
  const cfgEv = ev.added.find((e) => e.event === 'configurator_click');
  check(`${page.id}@${width} configurator_click payload`, !!cfgEv && !!ev.href && !ev.added.some((e) => e.event === 'generate_lead'), ev);
  report.interactions[`${page.id}@${width}`] = res;
}
for (const p of PAGES.filter((p) => p.kind === 'home' || p.kind === 'config')) {
  await testShowcase(p, 1440, 900, false);
  await testShowcase(p, 390, 844, true);
}

// ---------- Reduced motion test ----------
await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await setViewport(cdp, { width: 1440, height: 900 });
await navigate(cdp, BASE + '/zh/', { waitMs: 700 });
const rm = await evalJs(cdp, `(() => { const f = document.querySelector('.dt-frame'); const s = getComputedStyle(f); const b = document.querySelector('[data-dt-tab]'); const sb = getComputedStyle(b); return { frameTransition: s.transitionDuration, frameAnim: s.animationDuration, tabTransition: sb.transitionDuration }; })()`);
report.reducedMotion = rm;
check('reduced-motion disables showcase transitions', /^0(\.0+)?s|0\.00001s|0\.0001s|1e-05s/.test(rm.frameTransition.split(',')[0].trim()) || rm.frameTransition.includes('0.00001s'), rm);
await cdp.send('Emulation.setEmulatedMedia', { features: [] });

// ---------- Full-page hero screenshots ----------
for (const [id, url, w, h] of [['zh-home', '/zh/', 1440, 900], ['en-home', '/en/', 1440, 900], ['zh-home', '/zh/', 390, 844], ['en-home', '/en/', 390, 844]]) {
  await setViewport(cdp, { width: w, height: h, mobile: w < 768, dpr: 1 });
  await navigate(cdp, BASE + url, { waitMs: 900 });
  await screenshot(cdp, path.join(shotDir, `${id}-${w}-hero.jpg`), { format: 'jpeg', quality: 84 });
}

report.network = { analyticsRequestCount: report.analyticsRequests.length };
report.endedAt = new Date().toISOString();
fs.writeFileSync(`docs/WEB-DESIGN-02/evidence/${OUT}-report.json`, JSON.stringify(report, null, 2));
console.log(JSON.stringify({ base: BASE, out: OUT, totalChecks: report.totalChecks, failures: report.failures.length, failureList: report.failures.slice(0, 15), interactions: Object.keys(report.interactions), reducedMotion: report.reducedMotion, analyticsRequests: report.analyticsRequestCount }, null, 2));
await closeChrome(chrome);
process.exit(report.failures.length ? 1 : 0);