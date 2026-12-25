// WEB-EXPERIENCE-01 · homepage real-browser test (dev or preview).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9371;
const BASE = process.argv[2] || 'http://localhost:4321';
const outDir = path.resolve('docs/WEB-EXPERIENCE-01/evidence/home-test');
fs.mkdirSync(outDir, { recursive: true });
const shotDir = path.join(outDir, 'screenshots'); fs.mkdirSync(shotDir, { recursive: true });
const profile = path.join(process.env.TEMP || 'C:\\Windows\\Temp', 'zs-exp-hometest');
const chrome = spawn(CHROME, ['--headless=new','--disable-gpu','--disable-dev-shm-usage','--mute-audio','--hide-scrollbars','--no-first-run',`--remote-debugging-port=${PORT}`,`--user-data-dir=${profile}`,'--window-size=1440,900','about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws;
for (let i=0;i<80;i++){ try { const v=await fetch(`http://127.0.0.1:${PORT}/json/version`); if(v.ok){ const list=await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); const p=list.find(t=>t.type==='page'); if(p){ ws=new WebSocket(p.webSocketDebuggerUrl); break; } } } catch {} await sleep(250); }
await new Promise((res,rej)=>{ ws.addEventListener('open',res); ws.addEventListener('error',rej); });
let id=0; const pending=new Map(); const consoleErrors=[]; const pageErrors=[];
ws.addEventListener('message', ev=>{ let m; try{m=JSON.parse(ev.data);}catch{return;}
  if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error'){ consoleErrors.push(m.params.args.map(a=>a.value||a.description||'').join(' ').slice(0,200)); }
  if(m.method==='Runtime.exceptionThrown'){ pageErrors.push(JSON.stringify(m.params.exceptionDetails).slice(0,200)); }
  if(m.method==='Page.javascriptDialogOpening'){ send('Page.handleJavaScriptDialog',{accept:true}).catch(()=>{}); }
  if(m.id&&pending.has(m.id)){ const {res,rej,t}=pending.get(m.id); pending.delete(m.id); clearTimeout(t); m.error?rej(new Error(JSON.stringify(m.error))):res(m.result); } });
ws.addEventListener('close', ()=>{ for(const [k,{rej,t}] of pending){ clearTimeout(t); rej(new Error('WS_CLOSED')); } pending.clear(); });
function send(method,params={}){ return new Promise((res,rej)=>{ const i=++id; const t=setTimeout(()=>{pending.delete(i);rej(new Error('TIMEOUT:'+method));},45000); pending.set(i,{res,rej,t}); try{ws.send(JSON.stringify({id:i,method,params}));}catch(e){clearTimeout(t);pending.delete(i);rej(e);} }); }
const ev=async ex=>{ const r=await send('Runtime.evaluate',{expression:`(async()=>{${ex}})()`,awaitPromise:true,returnByValue:true}); if(r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0,300)); return r.result.value; };
const vp=async(w,h,mobile)=>send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile});
await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
await send('Network.setBlockedURLs',{urls:['*googletagmanager.com*','*google-analytics.com*','*challenges.cloudflare.com*','*facebook.net*','*doubleclick.net*']});
async function goto(url,wait=2500){ await send('Page.navigate',{url}); for(let i=0;i<60;i++){ await sleep(200); try{ if((await ev(`return document.readyState`))==='complete') break; }catch{} } await sleep(wait); }
const shot=async n=>{ const r=await send('Page.captureScreenshot',{format:'jpeg',quality:78}); fs.writeFileSync(path.join(shotDir,n+'.jpg'),Buffer.from(r.data,'base64')); };
const results=[];
for(const lang of ['en','zh']){
  const row={lang};
  await vp(1440,900,false); await goto(`${BASE}/${lang}/`,3000);
  row.title=await ev(`return document.title`);
  row.h1=await ev(`return document.querySelector('h1')?.textContent.trim()`);
  row.overflowD=await ev(`return document.documentElement.scrollWidth-1440`);
  await shot(`${lang}-d-hero`);
  // scroll through sections
  await ev(`window.scrollTo(0,document.getElementById('building').offsetTop-60); await new Promise(r=>setTimeout(r,900)); return 1;`); await shot(`${lang}-d-building`);
  // load 3D
  row.load3D=await ev(`const b=document.getElementById('zxStageLoad'); if(!b) return 'no-btn'; b.click(); await new Promise(r=>setTimeout(r,4500)); const cv=document.querySelector('#zxStage canvas'); return {canvas:!!cv, live:document.getElementById('zxStage').classList.contains('is-live')};`);
  await shot(`${lang}-d-3d`);
  row.modeSwitch=await ev(`const f=[...document.querySelectorAll('.zx-mode')].find(b=>b.dataset.mode==='frame'); f.click(); await new Promise(r=>setTimeout(r,600)); return f.getAttribute('aria-pressed');`);
  row.asmStage=await ev(`const s=[...document.querySelectorAll('.zx-asm-step')][1]; s.click(); await new Promise(r=>setTimeout(r,600)); return s.getAttribute('aria-current');`);
  await shot(`${lang}-d-3d-frame-stage1`);
  // solutions
  await ev(`window.scrollTo(0,document.getElementById('solutions').offsetTop-60); await new Promise(r=>setTimeout(r,900)); return 1;`);
  row.solSwitch=await ev(`const items=[...document.querySelectorAll('.zx-sol-item')]; items[2].dispatchEvent(new MouseEvent('mouseenter',{bubbles:true})); await new Promise(r=>setTimeout(r,500)); return document.getElementById('zxSolTitle').textContent;`);
  await shot(`${lang}-d-solutions`);
  // cases
  await ev(`window.scrollTo(0,document.getElementById('projects').offsetTop-60); await new Promise(r=>setTimeout(r,900)); return 1;`);
  row.caseInitial=await ev(`return document.getElementById('zxCaseTitle').textContent`);
  row.caseNext=await ev(`document.getElementById('zxCaseNext').click(); await new Promise(r=>setTimeout(r,500)); return document.getElementById('zxCaseTitle').textContent`);
  row.caseFilter=await ev(`const t=[...document.querySelectorAll('.zx-case-tab')].find(b=>b.dataset.filter==='energy'); t.click(); await new Promise(r=>setTimeout(r,500)); return {title:document.getElementById('zxCaseTitle').textContent,count:document.getElementById('zxCaseCount').textContent};`);
  await shot(`${lang}-d-cases`);
  // manufacturing
  await ev(`window.scrollTo(0,document.getElementById('manufacturing').offsetTop-60); await new Promise(r=>setTimeout(r,700)); return 1;`);
  await ev(`const s=[...document.querySelectorAll('.zx-mfg-step')][3]; s.scrollIntoView({block:'center'}); await new Promise(r=>setTimeout(r,900)); return 1;`);
  row.mfgActive=await ev(`return [...document.querySelectorAll('.zx-mfg-step')].findIndex(s=>s.classList.contains('is-active'))`);
  await shot(`${lang}-d-mfg`);
  await ev(`window.scrollTo(0,document.getElementById('inquiry').offsetTop-60); await new Promise(r=>setTimeout(r,800)); return 1;`); await shot(`${lang}-d-cta`);
  // mobile
  await vp(390,844,true); await goto(`${BASE}/${lang}/`,2500);
  row.overflowM=await ev(`return document.documentElement.scrollWidth-390`);
  await shot(`${lang}-m-hero`);
  row.drawer=await ev(`document.getElementById('zxToggle').click(); await new Promise(r=>setTimeout(r,600)); const d=document.getElementById('zxDrawer'); const open=d.dataset.open; const links=d.querySelectorAll('.zx-drawer-link').length; document.querySelector('.zx-drawer-close').click(); await new Promise(r=>setTimeout(r,400)); return {open,links,closed:d.dataset.open};`);
  await shot(`${lang}-m-menu`);
  row.mobileBar=await ev(`const b=document.querySelector('.zx-mobilebar'); return b?getComputedStyle(b).display:'none';`);
  await ev(`window.scrollTo(0,document.getElementById('projects').offsetTop-40); await new Promise(r=>setTimeout(r,800)); return 1;`); await shot(`${lang}-m-cases`);
  await ev(`window.scrollTo(0,document.getElementById('building').offsetTop-40); await new Promise(r=>setTimeout(r,800)); return 1;`); await shot(`${lang}-m-building`);
  results.push(row);
  console.log('done',lang,JSON.stringify(row).slice(0,400));
}
fs.writeFileSync(path.join(outDir,'home-test.json'),JSON.stringify({base:BASE,generatedAt:new Date().toISOString(),results,consoleErrors,pageErrors},null,1));
console.log('CONSOLE_ERRORS',consoleErrors.length,'PAGE_ERRORS',pageErrors.length);
console.log('ALL DONE');
try{ws.close();}catch{} chrome.kill(); await sleep(800); try{fs.rmSync(profile,{recursive:true,force:true});}catch{}
process.exit(0);