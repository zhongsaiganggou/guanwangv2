import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const BASE = process.env.QA_BASE || 'https://59590205.zhongsai-website-v2.pages.dev';
const OUT_DIR = path.resolve('docs/WEB-GROWTH-01/evidence');
const SHOT_DIR = path.join(OUT_DIR, 'screenshots');
fs.mkdirSync(SHOT_DIR, { recursive: true });

const targets = [
  '/en/manufacturing-quality/',
  '/zh/manufacturing-quality/',
  '/en/services/structural-steel-detailing/',
  '/zh/services/structural-steel-detailing/',
  '/en/agricultural-steel-buildings/',
  '/zh/agricultural-steel-buildings/',
  '/en/components/steel-trusses/',
  '/zh/components/steel-trusses/',
  '/en/markets/thailand/',
  '/zh/markets/thailand/',
  '/en/blog/steel-structure-anchor-bolt-installation-guide/',
  '/zh/blog/steel-structure-anchor-bolt-installation-guide/'
];
const viewports = [
  [1920, 1080], [1440, 900], [1024, 768], [768, 1024], [430, 932], [390, 844], [360, 800]
];
const shotTargets = new Set([
  '/en/manufacturing-quality/',
  '/zh/markets/thailand/',
  '/zh/blog/steel-structure-anchor-bolt-installation-guide/'
]);

const port = 9333;
const profile = path.resolve('docs/WEB-GROWTH-01/evidence/chrome-qa-profile');
fs.rmSync(profile, { recursive: true, force: true });
const chrome = spawn(CHROME, [
  '--headless=new',
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`,
  '--no-first-run', '--no-default-browser-check', '--disable-gpu',
  '--hide-scrollbars', '--disable-extensions', '--mute-audio',
  '--window-size=1920,1080', 'about:blank'
], { stdio: 'ignore' });

const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws;
let nextId = 1;
const pending = new Map();

async function connect() {
  for (let i = 0; i < 80; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const page = list.find(t => t.type === 'page');
      if (page?.webSocketDebuggerUrl) {
        ws = new WebSocket(page.webSocketDebuggerUrl);
        await new Promise((res, rej) => {
          ws.addEventListener('open', res, { once: true });
          ws.addEventListener('error', rej, { once: true });
        });
        ws.addEventListener('message', ev => {
          const msg = JSON.parse(ev.data);
          if (msg.id && pending.has(msg.id)) {
            const { resolve, reject } = pending.get(msg.id);
            pending.delete(msg.id);
            msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result);
          }
        });
        return;
      }
    } catch {}
    await sleep(250);
  }
  throw new Error('Chrome CDP did not start');
}

function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = nextId++;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}

async function evalJs(expression) {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails));
  return r.result.value;
}

async function setViewport(w, h) {
  await send('Emulation.setDeviceMetricsOverride', {
    width: w, height: h, deviceScaleFactor: 1, mobile: false
  });
  await sleep(120);
}

async function goto(url) {
  await send('Page.navigate', { url });
  for (let i = 0; i < 60; i++) {
    await sleep(200);
    try {
      const ready = await evalJs('document.readyState');
      if (ready === 'complete') break;
    } catch {}
  }
  await sleep(500);
}

const metricsExpr = `(() => {
  const de = document.documentElement;
  const vw = de.clientWidth;
  const imgs = [...document.images];
  const over = [...document.querySelectorAll('body *')].filter(el => {
    const r = el.getBoundingClientRect();
    if (!(r.width > 0) || r.right <= vw + 1) return false;
    const cs = getComputedStyle(el);
    if (cs.position === 'fixed') return false;
    let p = el.parentElement;
    while (p && p !== document.body) {
      const pcs = getComputedStyle(p);
      if (/(auto|scroll|hidden|clip)/.test(pcs.overflowX)) return false;
      p = p.parentElement;
    }
    return true;
  }).slice(0, 4).map(el => ({ tag: el.tagName, cls: String(el.className).slice(0, 40), right: Math.round(el.getBoundingClientRect().right) }));
  return {
    title: document.title,
    h1: (document.querySelector('h1')?.innerText || '').trim().replace(/\\s+/g, ' ').slice(0, 90),
    lang: de.lang,
    sw: de.scrollWidth, cw: de.clientWidth,
    overflow: de.scrollWidth > de.clientWidth + 1,
    overflowEls: over,
    imgs: imgs.length,
    broken: imgs.filter(i => i.complete && i.naturalWidth === 0).length,
    faqItems: document.querySelectorAll('.faq-item').length,
    details: document.querySelectorAll('details').length,
    forms: document.querySelectorAll('form').length,
    cta: [...document.querySelectorAll('a.btn, .hero-cta-group a')].length
  };
})()`;

async function clickPoint(sel) {
  const rect = await evalJs(`(() => {
    const el = document.querySelector(${JSON.stringify(sel)});
    if (!el) return null;
    el.scrollIntoView({ block: 'center' });
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, text: (el.innerText || '').trim().slice(0, 60) };
  })()`);
  if (!rect) return null;
  await sleep(300);
  const rect2 = await evalJs(`(() => {
    const el = document.querySelector(${JSON.stringify(sel)});
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  })()`);
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: rect2.x, y: rect2.y });
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: rect2.x, y: rect2.y, button: 'left', clickCount: 1 });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: rect2.x, y: rect2.y, button: 'left', clickCount: 1 });
  await sleep(350);
  return rect;
}

async function screenshot(file) {
  const r = await send('Page.captureScreenshot', { format: 'png', fromSurface: true, captureBeyondViewport: false });
  fs.writeFileSync(file, Buffer.from(r.data, 'base64'));
}

const report = {
  generatedAt: new Date().toISOString(),
  base: BASE,
  viewports: viewports.map(v => v[0]),
  results: [],
  screenshots: [],
  interactions: []
};

try {
  await connect();
  await send('Page.enable');
  await send('Runtime.enable');
  await setViewport(1920, 1080);

  for (const t of targets) {
    const url = BASE + t;
    const entry = { path: t, viewports: [] };
    for (const [w, h] of viewports) {
      await setViewport(w, h);
      await goto(url);
      await evalJs('window.scrollTo(0, document.body.scrollHeight); true');
      await sleep(250);
      await evalJs('window.scrollTo(0, 0); true');
      await sleep(150);
      const m = await evalJs(metricsExpr);
      entry.viewports.push({ width: w, height: h, ...m });
      if (shotTargets.has(t)) {
        const safe = t.replace(/^\/|\/$/g, '').replace(/\//g, '-');
        const file = path.join(SHOT_DIR, `${safe}-${w}.png`);
        await screenshot(file);
        report.screenshots.push(path.relative(process.cwd(), file).replace(/\\/g, '/'));
      }
    }
    report.results.push(entry);
  }

  // Interaction checks at 390px
  await setViewport(390, 844);
  // 1) Manufacturing FAQ button toggles
  await goto(BASE + '/en/manufacturing-quality/');
  const manuClick = await clickPoint('.faq-question');
  const manuState = await evalJs(`(() => {
    const item = document.querySelector('.faq-item');
    const btn = item?.querySelector('.faq-question');
    return { open: !!item?.classList.contains('open'), expanded: btn?.getAttribute('aria-expanded'), text: (btn?.innerText || '').trim().slice(0, 70) };
  })()`);
  report.interactions.push({ name: 'manufacturing_faq_toggle', clicked: manuClick, state: manuState });

  // 2) Thailand native details FAQ opens
  await goto(BASE + '/en/markets/thailand/');
  const thClick = await clickPoint('.faq-list details summary');
  const thState = await evalJs(`(() => {
    const d = document.querySelector('.faq-list details');
    return { open: !!d?.open, q: (d?.querySelector('summary')?.innerText || '').trim().slice(0, 80) };
  })()`);
  report.interactions.push({ name: 'thailand_details_faq_toggle', clicked: thClick, state: thState });

  // 3) Mobile navigation opens on home
  await goto(BASE + '/en/');
  const menuClick = await clickPoint('#navToggle');
  const menuState = await evalJs(`(() => {
    const drawer = document.querySelector('#drawer');
    const btn = document.querySelector('#navToggle');
    return { expanded: btn?.getAttribute('aria-expanded'), drawerClass: drawer?.className, drawerHidden: drawer?.getAttribute('aria-hidden'), drawerDisplay: drawer ? getComputedStyle(drawer).display : null };
  })()`);
  report.interactions.push({ name: 'mobile_menu_toggle', clicked: menuClick, state: menuState });

  // 4) Contact form tab switch (no submission)
  await goto(BASE + '/en/contact/');
  const tabClicked = await clickPoint('button[role="tab"]:nth-of-type(2), .form-tab:nth-of-type(2), [data-tab="2"]');
  const tabState = await evalJs(`(() => {
    const tabs = [...document.querySelectorAll('[role="tab"], .form-tab')];
    return { tabCount: tabs.length, selected: tabs.map(t => ({ text: (t.innerText || '').trim().slice(0, 40), selected: t.getAttribute('aria-selected') || t.classList.contains('active') })) };
  })()`);
  report.interactions.push({ name: 'contact_form_tab_switch', clicked: tabClicked, state: tabState });

  fs.writeFileSync(path.join(OUT_DIR, 'preview-qa-matrix.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify({
    targets: report.results.length,
    viewports: viewports.length,
    records: report.results.reduce((n, r) => n + r.viewports.length, 0),
    overflowCount: report.results.reduce((n, r) => n + r.viewports.filter(v => v.overflow).length, 0),
    brokenImages: report.results.reduce((n, r) => n + r.viewports.reduce((m, v) => m + v.broken, 0), 0),
    screenshots: report.screenshots.length,
    interactions: report.interactions.map(i => ({ name: i.name, state: i.state }))
  }, null, 2));
} finally {
  try { ws?.close(); } catch {}
  try { chrome.kill(); } catch {}
  await sleep(300);
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
}