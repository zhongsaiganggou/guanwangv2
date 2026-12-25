// WEB-DESIGN-02: real key/mouse interaction + screencast on public Preview (zh home 1440)
import fs from 'node:fs';
import { launchChrome, connect, setViewport, navigate, closeChrome, sleep, evalJs, startScreencast } from './cdp.mjs';

const BASE = process.argv.find((a) => a.startsWith('--base='))?.split('=')[1] || 'https://feat-web-design-02-design-en.zhongsai-website-v2.pages.dev';
const chrome = await launchChrome({ port: 9415, width: 1440, height: 900 });
const cdp = await connect(chrome.port);
await cdp.send('Page.enable'); await cdp.send('Runtime.enable');
await setViewport(cdp, { width: 1440, height: 900 });
await navigate(cdp, BASE + '/zh/', { waitMs: 1200 });
await evalJs(cdp, `document.querySelector('[data-dt-showcase]').scrollIntoView({block:'start'}); window.scrollBy(0,-70); true`);
await sleep(600);
const rec = startScreencast(cdp, 'docs/WEB-DESIGN-02/evidence/screencast/zh-home-tabs', { maxWidth: 1280, maxHeight: 900, quality: 72 });
await rec.start();
await sleep(500);
const report = { base: BASE, url: '/zh/', startedAt: new Date().toISOString(), steps: [], keyboard: {} };
const state = () => evalJs(cdp, `(() => { const s = document.querySelector('[data-dt-showcase]'); const a = document.activeElement; const cs = getComputedStyle(a); return { active: a ? (a.dataset?.dtTab ? 'tab:' + a.dataset.dtTab : a.tagName + '.' + String(a.className || '').slice(0,30)) : null, outline: cs.outlineStyle + ' ' + cs.outlineWidth + ' ' + cs.outlineColor, tabs: [...document.querySelectorAll('[data-dt-tab]')].map(t => ({ k: t.dataset.dtTab, pressed: t.getAttribute('aria-pressed'), tabIndex: t.tabIndex })), frames: [...document.querySelectorAll('[data-dt-frame]')].map(f => ({ k: f.dataset.dtFrame, active: f.classList.contains('is-active'), hidden: f.getAttribute('aria-hidden') })), title: document.querySelector('[data-dt-mode-title]')?.textContent?.trim() || null, num: [...s.querySelectorAll('[data-dt-mode-num]')].map(n => n.textContent.trim()).join('/'), body: s.querySelector('[data-dt-mode-body]')?.textContent?.trim().slice(0, 40) || null }; })()`);
report.steps.push({ step: 'initial', ...(await state()) });
async function clickTab(k) {
  const pt = await evalJs(cdp, `(() => { const r = document.querySelector('[data-dt-tab="${k}"]').getBoundingClientRect(); return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) }; })()`);
  await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: pt.x, y: pt.y });
  await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: pt.x, y: pt.y, button: 'left', clickCount: 1 });
  await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: pt.x, y: pt.y, button: 'left', clickCount: 1 });
  await sleep(700);
  report.steps.push({ step: 'real-mouse-click:' + k, ...(await state()) });
}
await clickTab('frame');
await clickTab('xray');
// keyboard: focus selected tab then real ArrowLeft
await evalJs(cdp, `document.querySelector('[data-dt-tab="xray"]').focus(); true`);
await sleep(200);
await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'ArrowLeft', code: 'ArrowLeft', windowsVirtualKeyCode: 37 });
await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'ArrowLeft', code: 'ArrowLeft', windowsVirtualKeyCode: 37 });
await sleep(700);
report.steps.push({ step: 'real-key-arrowleft-from-xray', ...(await state()) });
// real Tab traversal from body to first dt-tab
await evalJs(cdp, `document.activeElement && document.activeElement.blur(); document.body.focus(); window.scrollTo(0, 0); true`);
await sleep(200);
let reached = null;
for (let i = 0; i < 60; i++) {
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  await sleep(80);
  const cur = await evalJs(cdp, `document.activeElement?.dataset?.dtTab || ''`);
  if (cur) { reached = { tabsPressed: i + 1, tab: cur, ...(await state()) }; break; }
}
report.keyboard.tabReachedTab = reached;
if (reached) {
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'ArrowRight', code: 'ArrowRight', windowsVirtualKeyCode: 39 });
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'ArrowRight', code: 'ArrowRight', windowsVirtualKeyCode: 39 });
  await sleep(600);
  report.keyboard.afterRealArrowRight = await state();
}
await sleep(300);
const frames = await rec.stop();
report.frameCount = frames.length;
report.endedAt = new Date().toISOString();
fs.writeFileSync('docs/WEB-DESIGN-02/evidence/a11y-interaction-report.json', JSON.stringify(report, null, 2));
console.log(JSON.stringify({ steps: report.steps.map(s => ({ step: s.step, active: s.active, outline: s.outline, pressed: s.tabs?.map(t => t.k + ':' + t.pressed).join(','), title: s.title, num: s.num })), keyboard: report.keyboard, frameCount: report.frameCount }, null, 2));
await closeChrome(chrome);
process.exit(0);