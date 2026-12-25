import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9345;
const BASE = 'https://a12e0404.zhongsai-website-v2.pages.dev';
const outDir = path.resolve('docs/WEB-INTEGRATION-01/evidence');
const profile = path.join(outDir, 'chrome-regression-profile');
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
const goto = async (url, wait=800) => { const n=++navCount; const u=url+(url.includes('?')?'&':'?')+'audit='+n; await send('Page.navigate', { url: u }); for (let i=0;i<50;i++) { await sleep(150); try { const st=await evaluate(`return {rs:document.readyState, has:!!document.documentElement, href:location.href}`); if (st.has && st.rs!=='loading' && st.href.includes('audit='+n)) break; } catch {} } await sleep(wait); };
await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
await send('Network.setBlockedURLs', { urls: ['*googletagmanager.com*','*google-analytics.com*','*challenges.cloudflare.com*','*facebook.net*','*facebook.com*','*clarity.ms*','*doubleclick.net*','*gstatic.com*'] });
const out = { base:BASE, generatedAt:new Date().toISOString(), checks:{} };
// 1 mobile drawer + mobile quick contact bar + WeChat overlay on EN home 390
await setViewport(390,844,true); await goto(BASE+'/en/',1000);
out.checks.home390 = await evaluate(`
  const t=document.querySelector('#navToggle'); const drawer=document.querySelector('#drawer');
  const vis=()=>drawer?getComputedStyle(drawer).display!=='none'&&drawer.getBoundingClientRect().width>0:false;
  const before={expanded:t?.getAttribute('aria-expanded')||null, drawerVisible:vis()};
  t?.click(); await new Promise(r=>setTimeout(r,450));
  const opened={expanded:t?.getAttribute('aria-expanded')||null, drawerVisible:vis(), navLinks:drawer?drawer.querySelectorAll('a').length:0};
  t?.click(); await new Promise(r=>setTimeout(r,400));
  const closed={expanded:t?.getAttribute('aria-expanded')||null, drawerVisible:vis()};
  const wx=document.querySelector('[data-wx-open]'); wx?.click(); await new Promise(r=>setTimeout(r,350));
  const ov=document.querySelector('#wx-overlay');
  const wxOpened=ov?{exists:true, visible:getComputedStyle(ov).display!=='none'&&ov.getBoundingClientRect().height>0, cls:ov.className}:{exists:false};
  const wa=document.querySelector('.mobile-bar a.mb-brand');
  const em=document.querySelector('.mobile-bar a[href^="mailto:"]');
  const bar=document.querySelector('.mobile-bar');
  return {before,opened,closed,wxOpened,whatsappHref:wa?.getAttribute('href')||null,emailHref:em?.getAttribute('href')||null,mobileBarVisible: bar?getComputedStyle(bar).display!=='none':false, mobileBarLinks: bar?bar.querySelectorAll('a').length:0};
`);
// 2 project filter 1440
await setViewport(1440,900,false); await goto(BASE+'/en/projects/',3200);
out.checks.projectsFilter = await evaluate(`
  const cards=[...document.querySelectorAll('.project-card-wrapper')]; const count=()=>cards.filter(c=>getComputedStyle(c).display!=='none').length;
  const before=count(); const btn=[...document.querySelectorAll('.filter-btn')].find(b=>b.dataset.category==='Industrial Manufacturing');
  btn?.click(); await new Promise(r=>setTimeout(r,650));
  const afterIndustrial=count(); const active=document.querySelector('.filter-btn.active')?.textContent?.trim();
  const all=[...document.querySelectorAll('.filter-btn')].find(b=>b.dataset.category==='all'); all?.click(); await new Promise(r=>setTimeout(r,650));
  return {before, buttons:document.querySelectorAll('.filter-btn').length, afterIndustrial, active, afterAll:count()};
`);
// 3 FAQ toggle on EN products page
await goto(BASE+'/en/products/',3200);
out.checks.faq = await evaluate(`
  const b=document.querySelector('.faq-question'); if(!b) return {found:false};
  const panel=document.getElementById(b.getAttribute('aria-controls')); const h=()=>panel?panel.getBoundingClientRect().height:0;
  const before={expanded:b.getAttribute('aria-expanded'), answerHeight:h()};
  b.click(); await new Promise(r=>setTimeout(r,350));
  const opened={expanded:b.getAttribute('aria-expanded'), answerHeight:h(), maxHeight:panel?.style.maxHeight||null, text:(panel?.textContent||'').trim().slice(0,80)};
  b.click(); await new Promise(r=>setTimeout(r,350));
  return {found:true,before,opened,closed:{expanded:b.getAttribute('aria-expanded'), answerHeight:h()}};
`);
// 4 language switch about
await goto(BASE+'/en/about/',800);
out.checks.langSwitch = await evaluate(`
  const links=[...document.querySelectorAll('a[hreflang], a.lang-switch, [data-lang-switch] a, header a[href^="/zh/"]')].map(a=>({href:a.getAttribute('href'),hreflang:a.getAttribute('hreflang')}));
  return {found:links.slice(0,8)};
`);
// 5 contact form presence (no submit)
await setViewport(390,844,true); await goto(BASE+'/en/contact/',900);
out.checks.contactForm = await evaluate(`
  const f=document.querySelector('#quote-form-form'); const ts=document.querySelector('.cf-turnstile');
  return {formFound:!!f, fields:f?f.querySelectorAll('input,select,textarea').length:0, fileInputs:f?f.querySelectorAll('input[type=file]').length:0, submitBtn:!!f?.querySelector('button[type=submit]'), turnstileContainer:!!ts, turnstileRendered:ts?.getAttribute('data-rendered')||null};
`);
fs.writeFileSync(path.join(outDir,'regression-smoke.json'), JSON.stringify(out,null,2));
console.log(JSON.stringify(out,null,2));
ws.close(); chrome.kill(); process.exit(0);

