// WEB-DESIGN-02 performance comparison: Production vs Preview, same machine/network/browser, cold cache
// Usage: node docs/WEB-DESIGN-02/tools/perf-compare.mjs
import fs from 'node:fs';
import { launchChrome, connect, setViewport, closeChrome, sleep, evalJs } from './cdp.mjs';

const PROD = 'https://zhongsai-steelstructure.com';
const PREVIEW = 'https://feat-web-design-02-design-en.zhongsai-website-v2.pages.dev';
const CASES = [
  { id: 'zh-home-desktop', path: '/zh/', w: 1440, h: 900, mobile: false },
  { id: 'zh-home-mobile', path: '/zh/', w: 390, h: 844, mobile: true, dpr: 3 },
  { id: 'en-home-desktop', path: '/en/', w: 1440, h: 900, mobile: false },
  { id: 'en-home-mobile', path: '/en/', w: 390, h: 844, mobile: true, dpr: 3 },
];
const RUNS = 3;

const chrome = await launchChrome({ port: 9412, width: 1440, height: 900 });
const cdp = await connect(chrome.port);
await cdp.send('Page.enable');
await cdp.send('Runtime.enable');
await cdp.send('Network.enable');

const HOOK = `(() => {
  window.__wd02perf = { lcp: 0, lcpEl: '', cls: 0, shifts: 0, fcp: 0, longTasks: 0, longTaskMs: 0 };
  try {
    new PerformanceObserver((l) => { for (const e of l.getEntries()) { window.__wd02perf.lcp = e.startTime; const el = e.element; window.__wd02perf.lcpEl = el ? (el.tagName + (el.className ? '.' + String(el.className).split(' ')[0] : '')) : e.url || ''; } }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((l) => { for (const e of l.getEntries()) { if (!e.hadRecentInput) { window.__wd02perf.cls += e.value; window.__wd02perf.shifts++; } } }).observe({ type: 'layout-shift', buffered: true });
    new PerformanceObserver((l) => { for (const e of l.getEntries()) { if (e.name === 'first-contentful-paint') window.__wd02perf.fcp = e.startTime; } }).observe({ type: 'paint', buffered: true });
    new PerformanceObserver((l) => { for (const e of l.getEntries()) { window.__wd02perf.longTasks++; window.__wd02perf.longTaskMs += e.duration; } }).observe({ type: 'longtask', buffered: true });
  } catch (e) {}
})();`;
await cdp.send('Page.addScriptToEvaluateOnNewDocument', { source: HOOK });

async function runOnce(base, c) {
  await setViewport(cdp, { width: c.w, height: c.h, mobile: !!c.mobile, dpr: c.dpr || 1 });
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
  await cdp.send('Network.clearBrowserCache');
  try { await cdp.send('Network.setCookie', { name: '__wd02perf', value: String(Date.now()), url: base }); } catch {}
  const loadP = new Promise((resolve) => {
    const off = cdp.on('Page.loadEventFired', () => { off(); resolve(true); });
    setTimeout(() => { off(); resolve(false); }, 45000);
  });
  const t0 = Date.now();
  await cdp.send('Page.navigate', { url: base + c.path });
  await loadP;
  await sleep(3500);
  const data = await evalJs(cdp, `(() => {
    const p = window.__wd02perf || {};
    const nav = performance.getEntriesByType('navigation')[0] || {};
    const res = performance.getEntriesByType('resource').map((r) => ({ n: r.name, t: r.initiatorType, dur: r.duration, tr: r.transferSize || 0, enc: r.encodedBodySize || 0, dec: r.decodedBodySize || 0 }));
    const byType = {};
    let totalTr = 0, totalEnc = 0;
    for (const r of res) { byType[r.t] = byType[r.t] || { count: 0, tr: 0 }; byType[r.t].count++; byType[r.t].tr += r.tr; totalTr += r.tr; totalEnc += r.enc; }
    return {
      lcp: Math.round(p.lcp || 0), lcpEl: p.lcpEl || '', fcp: Math.round(p.fcp || 0), cls: Math.round((p.cls || 0) * 1000) / 1000, shifts: p.shifts || 0,
      longTasks: p.longTasks || 0, longTaskMs: Math.round(p.longTaskMs || 0),
      ttfb: Math.round(nav.responseStart || 0), domContentLoaded: Math.round(nav.domContentLoadedEventEnd || 0), load: Math.round(nav.loadEventEnd || 0),
      requests: res.length + 1, transferKB: Math.round(totalTr / 1024), encodedKB: Math.round(totalEnc / 1024),
      byType, resources: res.map(r => ({ n: r.n.split('/').slice(-2).join('/').slice(0, 80), t: r.t, kb: Math.round(r.tr / 1024), dur: Math.round(r.dur) })).filter(r => r.kb > 30).slice(0, 20),
    };
  })()`);
  data.wallMs = Date.now() - t0;
  return data;
}

const median = (arr) => { const s = [...arr].sort((a, b) => a - b); return s[Math.floor(s.length / 2)]; };
const avg = (arr) => Math.round(arr.reduce((a, b) => a + b, 0) / arr.length * 10) / 10;

const report = { startedAt: new Date().toISOString(), prod: PROD, preview: PREVIEW, runs: RUNS, env: 'headless Chrome local, cold cache, same machine/network; 3 runs median (ttfb/fcp/lcp/cls/longTasks), transfer avg', cases: {} };
for (const c of CASES) {
  report.cases[c.id] = { path: c.path, viewport: `${c.w}x${c.h}${c.mobile ? ' mobile@' + (c.dpr || 1) + 'x' : ''}`, prod: [], preview: [] };
  for (let i = 0; i < RUNS; i++) {
    report.cases[c.id].prod.push(await runOnce(PROD, c));
    report.cases[c.id].preview.push(await runOnce(PREVIEW, c));
  }
}
const out = { ...report, summary: {} };
for (const [cid, v] of Object.entries(report.cases)) {
  const m = (side, key) => median(v[side].map((x) => x[key]));
  const a = (side, key) => avg(v[side].map((x) => x[key]));
  const one = (side) => {
    const last = v[side][v[side].length - 1];
    return { ttfb: m(side, 'ttfb'), fcp: m(side, 'fcp'), lcp: m(side, 'lcp'), cls: Math.round(median(v[side].map(x => x.cls)) * 1000) / 1000, longTasks: m(side, 'longTasks'), longTaskMs: m(side, 'longTaskMs'), load: m(side, 'load'), requests: m(side, 'requests'), transferKB: a(side, 'transferKB'), lcpEl: last.lcpEl, byType: last.byType, topResources: last.resources };
  };
  out.summary[cid] = { viewport: v.viewport, prod: one('prod'), preview: one('preview') };
}
fs.writeFileSync('docs/WEB-DESIGN-02/evidence/perf-compare.json', JSON.stringify(out, null, 2));
console.log(JSON.stringify(out.summary, null, 2));
await closeChrome(chrome);
process.exit(0);