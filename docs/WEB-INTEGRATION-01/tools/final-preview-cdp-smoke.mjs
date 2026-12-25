import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9341;
const BASE = 'https://a12e0404.zhongsai-website-v2.pages.dev';
const outDir = path.resolve('docs/WEB-INTEGRATION-01/evidence');
const profile = path.join(outDir, 'chrome-final-smoke-profile');
const chrome = spawn(CHROME, ['--headless=new','--disable-gpu','--hide-scrollbars','--no-first-run','--no-default-browser-check',`--remote-debugging-port=${PORT}`,`--user-data-dir=${profile}`,'--window-size=1280,900','about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
for (let i=0;i<40;i++) { try { const r = await fetch(`http://127.0.0.1:${PORT}/json/version`); if (r.ok) break; } catch {} await sleep(250); }
const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
const target = list.find(t => t.type === 'page');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.addEventListener('open', res); ws.addEventListener('error', rej); });
let id = 0; const pending = new Map();
ws.addEventListener('message', (ev) => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { const {res, rej} = pending.get(m.id); pending.delete(m.id); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); } });
const send = (method, params={}) => new Promise((res, rej) => { const mid = ++id; pending.set(mid, {res, rej}); ws.send(JSON.stringify({id: mid, method, params})); });
const evaluate = async (expr) => { const r = await send('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0,300)); return r.result.value; };
const setViewport = async (w,h,mobile=false) => send('Emulation.setDeviceMetricsOverride', { width:w, height:h, deviceScaleFactor:1, mobile });
let navCount=0;
const goto = async (url, wait=450) => { const n=++navCount; const u=url+(url.includes('?')?'&':'?')+'audit='+n; await send('Page.navigate', { url: u }); for (let i=0;i<50;i++) { await sleep(150); try { const st=await evaluate(`return {rs:document.readyState, has:!!document.documentElement, href:location.href}`); if (st.has && st.rs!=='loading' && st.href.includes('audit='+n)) break; } catch {} } await sleep(wait); };
await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
await send('Network.setBlockedURLs', { urls: ['*googletagmanager.com*','*google-analytics.com*','*challenges.cloudflare.com*','*facebook.net*','*facebook.com*','*clarity.ms*','*doubleclick.net*','*gstatic.com*'] });
const pages = ['/en/contact/','/zh/contact/','/en/export-delivery/shipments/','/zh/export-delivery/shipments/','/en/steel-structure-quote/','/zh/steel-structure-quote/','/en/','/zh/'];
const rows = [];
for (const p of pages) {
  for (const [w,h] of [[390,844],[1440,900]]) {
    await setViewport(w,h,w<600);
    await goto(BASE + p, 550);
    const m = await evaluate(`const links=[...document.querySelectorAll('main a[href]')].filter(a=>a.offsetParent!==null).map(a=>a.getAttribute('href')); return {title:document.title, w:innerWidth, sw:document.documentElement.scrollWidth, overflow:document.documentElement.scrollWidth-window.innerWidth, h1:document.querySelector('h1')?.textContent?.trim().slice(0,80)||null, noindex:!!document.querySelector('meta[name="robots"][content*="noindex"]'), visibleMainInternalLinks:[...new Set(links.filter(h=>h.startsWith('/')))].length, sampleLinks:[...new Set(links.filter(h=>/configurator|export-delivery|quotation-reading|packed-loaded|engineering-design/.test(h)))].slice(0,6)}`);
    rows.push({ page:p, vp:w, ...m });
  }
}
const out = { base: BASE, generatedAt: new Date().toISOString(), rows, overflowFails: rows.filter(r=>r.overflow>1), maxOverflow: Math.max(...rows.map(r=>r.overflow)) };
fs.writeFileSync(path.join(outDir,'final-preview-cdp-smoke.json'), JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
ws.close(); chrome.kill(); process.exit(0);