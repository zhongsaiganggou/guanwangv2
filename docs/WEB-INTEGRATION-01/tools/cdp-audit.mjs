import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9338;
const BASE = 'https://80456a97.zhongsai-website-v2.pages.dev';
const outDir = path.resolve('docs/WEB-INTEGRATION-01/evidence');
const shotDir = path.join(outDir, 'screenshots');
const profile = path.join(outDir, 'chrome-cdp-profile2');
const chrome = spawn(CHROME, ['--headless=new','--disable-gpu','--hide-scrollbars','--no-first-run','--no-default-browser-check',`--remote-debugging-port=${PORT}`,`--user-data-dir=${profile}`,'--window-size=1280,900','about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
let ok=false; for (let i=0;i<40;i++) { try { const r = await fetch(`http://127.0.0.1:${PORT}/json/version`); if (r.ok) { ok=true; break; } } catch {} await sleep(250); }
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
const goto = async (url, wait=700) => { const n=++navCount; const u=url+(url.includes('?')?'&':'?')+'audit='+n; await send('Page.navigate', { url: u }); for (let i=0;i<50;i++) { await sleep(150); try { const st=await evaluate(`return {rs:document.readyState, has:!!document.documentElement, href:location.href}`); if (st.has && st.rs!=='loading' && st.href.includes('audit='+n)) break; } catch {} } await sleep(wait); };
const shot = async (name) => { const r = await send('Page.captureScreenshot', { format:'png', captureBeyondViewport:false }); fs.writeFileSync(path.join(shotDir, name), Buffer.from(r.data, 'base64')); return fs.statSync(path.join(shotDir, name)).size; };
await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
await send('Network.setBlockedURLs', { urls: ['*googletagmanager.com*','*google-analytics.com*','*challenges.cloudflare.com*','*facebook.net*','*facebook.com*','*clarity.ms*','*doubleclick.net*','*gstatic.com*'] });
const out = { base: BASE, generatedAt: new Date().toISOString(), blockedExternal: ['googletagmanager','google-analytics','challenges.cloudflare(turnstile)','facebook','clarity','doubleclick','gstatic'], showcase: {}, home: {}, matrix: [], screenshots: {} };

// A. showcase lazy load + switch in real Chrome (390 mobile)
await setViewport(390, 844, true);
await goto(BASE + '/en/', 1500);
const before = await evaluate(`const sc=document.querySelector('[data-dt-showcase]'); return {scrollY:scrollY, frames:[...sc.querySelectorAll('[data-dt-frame]')].map(f=>{const i=f.querySelector('img'); return {k:f.dataset.dtFrame, loaded:f.dataset.dtLoaded||null, src:i.getAttribute('src').slice(0,60), dataSrc:i.getAttribute('data-src'), nw:i.naturalWidth, sources:[...f.querySelectorAll('source')].map(s=>({t:s.type,src:!!s.getAttribute('srcset'),data:!!s.getAttribute('data-srcset')}))}})}`);
await evaluate(`const sc=document.querySelector('[data-dt-showcase]'); window.scrollTo(0, sc.getBoundingClientRect().top + window.scrollY - 80); return true`);
let prewarmMs = null; const t0 = Date.now();
for (let i=0;i<30;i++) { await sleep(200); const done = await evaluate(`const sc=document.querySelector('[data-dt-showcase]'); return [...sc.querySelectorAll('[data-dt-frame]')].every(f=>f.dataset.dtLoaded==='true' && f.querySelector('img').complete && f.querySelector('img').naturalWidth>0)`); if (done) { prewarmMs = Date.now() - t0; break; } }
const afterScroll = await evaluate(`const sc=document.querySelector('[data-dt-showcase]'); return {scrollY:scrollY, y:Math.round(sc.getBoundingClientRect().top), frames:[...sc.querySelectorAll('[data-dt-frame]')].map(f=>{const i=f.querySelector('img'); return {k:f.dataset.dtFrame, loaded:f.dataset.dtLoaded||null, cur:(i.currentSrc||'').split('/').pop(), nw:i.naturalWidth, complete:i.complete, dataSrc:i.getAttribute('data-src')||null, sourcesStillData:[...f.querySelectorAll('source')].map(s=>!!s.getAttribute('data-srcset'))}})}`);
await evaluate(`document.querySelector('[data-dt-showcase] [data-dt-tab="frame"]').click(); return true`);
let swMs = null; const t1 = Date.now();
for (let i=0;i<30;i++) { await sleep(100); const m = await evaluate(`return document.querySelector('[data-dt-showcase]').dataset.mode`); if (m === 'frame') { swMs = Date.now() - t1; break; } }
const afterClick = await evaluate(`const sc=document.querySelector('[data-dt-showcase]'); const f=sc.querySelector('[data-dt-frame="frame"]'); const i=f.querySelector('img'); return {mode:sc.dataset.mode, loading:sc.dataset.dtLoading||null, activeFrameClass:f.className, cur:(i.currentSrc||'').split('/').pop(), nw:i.naturalWidth, loaded:f.dataset.dtLoaded}`); 
await evaluate(`document.querySelector('[data-dt-showcase] [data-dt-tab="xray"]').click(); return true`);
for (let i=0;i<30;i++) { await sleep(100); const m = await evaluate(`return document.querySelector('[data-dt-showcase]').dataset.mode`); if (m === 'xray') break; }
const afterClick2 = await evaluate(`const sc=document.querySelector('[data-dt-showcase]'); const f=sc.querySelector('[data-dt-frame="xray"]'); const i=f.querySelector('img'); return {mode:sc.dataset.mode, activeFrameClass:f.className, cur:(i.currentSrc||'').split('/').pop(), nw:i.naturalWidth}`);
out.showcase = { before, prewarmMs, afterScroll, switchFrameMs: swMs, afterClick, afterClick2 };

// B. 7 viewports fresh reload home EN
const vps = [[1920,1080],[1440,900],[1024,768],[768,1024],[430,932],[390,844],[360,780]];
for (const [w,h] of vps) { await setViewport(w,h,w<600); await goto(BASE + '/en/', 1200); const m = await evaluate(`const img=document.querySelector('.hero-bg img'); return {w:innerWidth, h:innerHeight, dpr:devicePixelRatio, cw:document.documentElement.clientWidth, sw:document.documentElement.scrollWidth, overflow:document.documentElement.scrollWidth-window.innerWidth, hero:(img?.currentSrc||'').split('/').pop(), srcAttr:img?.src?.split('/').pop(), sizes:img?.sizes, heroEntries:performance.getEntriesByType('resource').map(e=>e.name.split('/').pop()).filter(n=>n.startsWith('hero-')&&n.endsWith('.avif'))} `); out.home['home-en-'+w] = m; }

// C. matrix: 9 pages x 7 viewports
const pages = ['/zh/','/en/about/','/zh/about/','/en/manufacturing-quality/','/zh/manufacturing-quality/','/en/projects/','/zh/projects/','/en/contact/','/zh/steel-structure-quote/','/en/blog/steel-structure-eave-height-clear-height-planning/','/zh/blog/gangjiegou-changfang-zaojia-zhinan/','/en/blog/steel-workshop-cost-factory-building-price/'];
for (const p of pages) { for (const [w,h] of vps) { await setViewport(w,h,w<600); await goto(BASE + p, 650); const m = await evaluate(`return {title:document.title, w:innerWidth, sw:document.documentElement.scrollWidth, overflow:document.documentElement.scrollWidth-window.innerWidth, h1:document.querySelector('h1')?.textContent?.trim().slice(0,80)||null, noindex:!!document.querySelector('meta[name="robots"][content*="noindex"]')}`); out.matrix.push({ page:p, vp:w, ...m }); } }

// D. extra screenshots
for (const [p,name,w,h] of [['/zh/','home-zh',390,844],['/en/about/','about-en',390,844],['/zh/manufacturing-quality/','manufacturing-zh',1440,900],['/en/projects/','projects-en',1440,900],['/zh/blog/gangjiegou-changfang-zaojia-zhinan/','article-cost-zh',390,844],['/en/blog/steel-structure-eave-height-clear-height-planning/','article-eave-en',390,844]]) { await setViewport(w,h,w<600); await goto(BASE+p, 900); out.screenshots[name] = await shot(`cdp-${name}-${w}.png`); }
fs.writeFileSync(path.join(outDir,'browser-cdp-audit.json'), JSON.stringify(out, null, 2));
console.log(JSON.stringify({ showcase: out.showcase, home: out.home, matrixCount: out.matrix.length, overflowFails: out.matrix.filter(x=>x.overflow>1).map(x=>({p:x.page,vp:x.vp,ov:x.overflow})), maxOverflow: Math.max(...out.matrix.map(x=>x.overflow)), titles: [...new Set(out.matrix.map(x=>x.title))].length, screenshots: out.screenshots }, null, 2));
ws.close(); chrome.kill(); process.exit(0);
