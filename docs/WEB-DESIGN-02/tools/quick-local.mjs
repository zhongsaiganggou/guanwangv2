import path from 'node:path';
import fs from 'node:fs';
import { launchChrome, connect, navigate, setViewport, screenshot, evalJs, closeChrome, sleep } from './cdp.mjs';

const outDir = 'docs/WEB-DESIGN-02/screenshots/local-wip';
fs.mkdirSync(outDir, { recursive: true });
const chrome = await launchChrome({ port: 9402, width: 1440, height: 900 });
const cdp = await connect(chrome.port);
await cdp.send('Page.enable');
const errors = [];
cdp.on('Runtime.exceptionThrown', (p) => errors.push(p.exceptionDetails?.text || 'exception'));
cdp.on('Log.entryAdded', (p) => { if (p.entry.level === 'error') errors.push(p.entry.text); });
await cdp.send('Log.enable');

for (const [name, url, vp] of [
  ['zh-home-1440', 'http://127.0.0.1:4321/zh/', { width: 1440, height: 900 }],
  ['en-home-1440', 'http://127.0.0.1:4321/en/', { width: 1440, height: 900 }],
  ['zh-config-1440', 'http://127.0.0.1:4321/zh/configurator/', { width: 1440, height: 900 }],
  ['en-config-1440', 'http://127.0.0.1:4321/en/configurator/', { width: 1440, height: 900 }],
  ['zh-home-390', 'http://127.0.0.1:4321/zh/', { width: 390, height: 844, mobile: true, dpr: 2 }],
]) {
  await setViewport(cdp, vp);
  await navigate(cdp, url, { waitMs: 900 });
  // scroll showcase into view to trigger lazy load
  await evalJs(cdp, `(() => { const el = document.querySelector('[data-dt-showcase]'); if (el) el.scrollIntoView({block:'start'}); return !!el; })()`);
  await sleep(1200);
  await evalJs(cdp, `window.scrollTo(0,0)`);
  await sleep(300);
  await screenshot(cdp, path.join(outDir, `${name}-top.jpg`));
  if (name.includes('home')) {
    await evalJs(cdp, `document.querySelector('[data-dt-showcase]')?.scrollIntoView({block:'start'})`);
    await sleep(600);
    await screenshot(cdp, path.join(outDir, `${name}-showcase.jpg`));
  }
  const info = await evalJs(cdp, `(() => {
    const sc = document.querySelector('[data-dt-showcase]');
    const hero = document.querySelector('.hero');
    const r = sc?.getBoundingClientRect();
    const stages = [...document.querySelectorAll('[data-dt-frame]')].map(f => ({ key: f.dataset.dtFrame, active: f.classList.contains('is-active'), img: (()=>{const i=f.querySelector('img'); return i?{complete:i.complete,nw:i.naturalWidth,src:i.currentSrc}:null;})() }));
    return {
      title: document.title,
      scrollW: document.documentElement.scrollWidth,
      innerW: window.innerWidth,
      docH: document.documentElement.scrollHeight,
      heroH: hero ? Math.round(hero.getBoundingClientRect().height) : null,
      showcaseTop: sc ? Math.round(sc.getBoundingClientRect().top + scrollY) : null,
      showcaseH: sc ? Math.round(sc.getBoundingClientRect().height) : null,
      stageW: document.querySelector('[data-dt-stage-media]')?.getBoundingClientRect().width,
      stageH: document.querySelector('[data-dt-stage-media]')?.getBoundingClientRect().height,
      tabs: [...document.querySelectorAll('[data-dt-tab]')].map(t => ({ k: t.dataset.dtTab, pressed: t.getAttribute('aria-pressed'), h: Math.round(t.getBoundingClientRect().height) })),
      stages,
      cta: document.querySelector('[data-dt-showcase] [data-configurator-link]')?.getAttribute('href'),
      ctaVisible: (()=>{const a=document.querySelector('[data-dt-showcase] [data-configurator-link]'); if(!a) return false; const b=a.getBoundingClientRect(); return b.width>0 && b.height>0 && b.bottom>0;})(),
      mobileBar: (()=>{const b=document.querySelector('.mobile-cta-bar'); if(!b) return null; const s=getComputedStyle(b); return {display:s.display, position:s.position, h:Math.round(b.getBoundingClientRect().height)};})(),
      rail: (()=>{const b=document.querySelector('.contact-rail'); if(!b) return null; const s=getComputedStyle(b); return {display:s.display, position:s.position};})(),
    };
  })()`);
  console.log(name, JSON.stringify(info));
}
console.log('ERRORS', JSON.stringify(errors));
await closeChrome(chrome);