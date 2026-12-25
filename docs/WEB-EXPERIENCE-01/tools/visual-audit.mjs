// WEB-EXPERIENCE-01 Phase A: real-browser visual audit (hardened).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9357;
const outDir = path.resolve('docs/WEB-EXPERIENCE-01/evidence/audit');
fs.mkdirSync(outDir, { recursive: true });
const shotDir = path.join(outDir, 'screenshots');
fs.mkdirSync(shotDir, { recursive: true });
const profile = path.join(process.env.TEMP || 'C:\\Windows\\Temp', 'zs-exp-audit-profile2');

const chrome = spawn(CHROME, ['--headless=new','--disable-gpu','--disable-dev-shm-usage','--mute-audio','--hide-scrollbars','--no-first-run','--no-default-browser-check',`--remote-debugging-port=${PORT}`,`--user-data-dir=${profile}`,'--window-size=1440,900','about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws;
for (let i=0;i<80;i++){ try { const v=await fetch(`http://127.0.0.1:${PORT}/json/version`); if(v.ok){ const list=await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); const page=list.find(t=>t.type==='page'); if(page){ ws=new WebSocket(page.webSocketDebuggerUrl); break; } } } catch {} await sleep(250); }
if(!ws){ console.log('NO_CHROME'); process.exit(2); }
await new Promise((res,rej)=>{ ws.addEventListener('open',res); ws.addEventListener('error',rej); });
let id=0; const pending=new Map();
ws.addEventListener('message', ev=>{ let m; try{ m=JSON.parse(ev.data); }catch{ return; }
  if(m.method==='Page.javascriptDialogOpening'){ send('Page.handleJavaScriptDialog',{accept:true}).catch(()=>{}); }
  if(m.id&&pending.has(m.id)){ const {res,rej,t}=pending.get(m.id); pending.delete(m.id); clearTimeout(t); m.error?rej(new Error(JSON.stringify(m.error))):res(m.result); } });
ws.addEventListener('close', ()=>{ for(const [k,{rej,t}] of pending){ clearTimeout(t); rej(new Error('WS_CLOSED')); } pending.clear(); });
function send(method,params={}){ return new Promise((res,rej)=>{ const i=++id; const t=setTimeout(()=>{ pending.delete(i); rej(new Error('TIMEOUT:'+method)); },30000); pending.set(i,{res,rej,t}); try{ ws.send(JSON.stringify({id:i,method,params})); }catch(e){ clearTimeout(t); pending.delete(i); rej(e); } }); }
const ev=async ex=>{ const r=await send('Runtime.evaluate',{expression:`(async()=>{${ex}})()`,awaitPromise:true,returnByValue:true}); if(r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0,300)); return r.result.value; };
const vp=async(w,h,mobile)=>send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile});
await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
await send('Network.setBlockedURLs',{urls:['*googletagmanager.com*','*google-analytics.com*','*challenges.cloudflare.com*','*facebook.net*','*facebook.com*','*clarity.ms*','*doubleclick.net*']});
let nav=0;
async function goto(url,wait=1600){ const n=++nav; const u=url+(url.includes('?')?'&':'?')+'audit='+n;
  await send('Page.navigate',{url:u});
  for(let i=0;i<50;i++){ await sleep(200); try{ const st=await ev(`return {rs:document.readyState,href:location.href}`); if(st&&st.rs==='complete'&&st.href.includes('audit='+n)) break; }catch{} }
  await sleep(wait);
}
const shot=async(name)=>{ const r=await send('Page.captureScreenshot',{format:'jpeg',quality:72}); fs.writeFileSync(path.join(shotDir,name+'.jpg'), Buffer.from(r.data,'base64')); };

const METRICS = `
  const secs=[...document.querySelectorAll('main section, main > div > section')];
  const secInfo=secs.slice(0,40).map(s=>{ const r=s.getBoundingClientRect(); const h2=s.querySelector('h2'); const cards=s.querySelectorAll('[class*="card"]').length; const grids=[...s.querySelectorAll('*')].filter(e=>{const st=getComputedStyle(e); return st.display==='grid' && (st.gridTemplateColumns.split(' ').length>=3);}).length; return {h:Math.round(r.height), h2:h2?h2.textContent.trim().slice(0,60):null, cards, grids3plus:grids}; });
  const all=[...document.querySelectorAll('body *')];
  let rounded=0, shadow=0, bordered=0;
  for(const e of all){ const st=getComputedStyle(e); if(parseFloat(st.borderRadius)>6) rounded++; if(st.boxShadow!=='none') shadow++; if(parseFloat(st.borderTopWidth)>0&&st.borderTopStyle!=='none') bordered++; }
  const imgs=[...document.querySelectorAll('main img')].filter(i=>i.getBoundingClientRect().width>40);
  const imgSizes=imgs.map(i=>{const r=i.getBoundingClientRect(); return Math.round(r.width)+'x'+Math.round(r.height);});
  const bigImg=imgs.filter(i=>i.getBoundingClientRect().width>700).length;
  const h2s=[...document.querySelectorAll('main h2')].map(h=>{const st=getComputedStyle(h); return st.fontSize+'/'+st.fontWeight+'/'+st.textAlign;});
  const numbered=[...document.querySelectorAll('main *')].filter(e=>e.children.length===0&&/^0?[1-9][0-9]?$|^[0-9]{2}$/.test(e.textContent.trim())).length;
  const anims=document.getAnimations?document.getAnimations().length:0;
  const videos=document.querySelectorAll('video').length;
  const canvas=document.querySelectorAll('canvas').length;
  const buttons=[...document.querySelectorAll('a.btn, button, .btn, [class*="cta"]')].length;
  return { url:location.pathname, title:document.title, docHeight:Math.round(document.documentElement.scrollHeight), sections:secs.length, secInfo, roundedEls:rounded, shadowEls:shadow, borderedEls:bordered, mainImgs:imgs.length, bigImgs:bigImg, imgSizes:imgSizes.slice(0,25), h2Styles:[...new Set(h2s)], numberedBadges:numbered, runningAnimations:anims, videos, canvas, buttons };
`;

const PROD='https://zhongsai-steelstructure.com';
const PREV='https://a12e0404.zhongsai-website-v2.pages.dev';
const plan=[
  {base:PROD,tag:'prod',pages:['/en/','/zh/','/en/products/','/en/steel-workshop/','/en/steel-warehouse/','/en/projects/','/en/manufacturing-quality/','/en/engineering-design/','/en/configurator/','/en/markets/malaysia/','/en/about/','/en/contact/','/en/blog/steel-workshop-cost-factory-building-price/'],desktopShots:3,mobileShots:2},
  {base:PREV,tag:'prev',pages:['/en/','/zh/','/en/steel-workshop/','/en/projects/','/en/manufacturing-quality/','/en/configurator/'],desktopShots:3,mobileShots:2},
];
const results=[];
for(const grp of plan){
  for(const p of grp.pages){
    const slug=(grp.tag+p).replace(/[^a-z0-9]+/gi,'-').replace(/^-|-$/g,'');
    const row={base:grp.tag,page:p};
    try{
      console.log('start',grp.tag,p);
      await vp(1440,900,false); await goto(grp.base+p,1800);
      row.desktop=await ev(METRICS);
      for(let s=0;s<grp.desktopShots;s++){ await ev(`window.scrollTo(0, Math.round(${s}*(document.documentElement.scrollHeight-innerHeight)/${Math.max(grp.desktopShots-1,1)})); await new Promise(r=>setTimeout(r,700)); return 1;`); await shot(slug+'-d'+s); }
      await vp(390,844,true); await goto(grp.base+p,1500);
      row.mobile=await ev(METRICS);
      for(let s=0;s<grp.mobileShots;s++){ await ev(`window.scrollTo(0, Math.round(${s}*(document.documentElement.scrollHeight-innerHeight)/${Math.max(grp.mobileShots-1,1)})); await new Promise(r=>setTimeout(r,700)); return 1;`); await shot(slug+'-m'+s); }
      row.mobileOverflow=await ev(`return document.documentElement.scrollWidth-390;`);
    }catch(e){ row.error=String(e).slice(0,200); console.log('ERR',grp.tag,p,row.error); }
    results.push(row);
    fs.writeFileSync(path.join(outDir,'visual-audit.json'), JSON.stringify({generatedAt:new Date().toISOString(),results},null,1));
    console.log('done',grp.tag,p,row.error||'ok');
  }
}
console.log('ALL DONE', results.length);
try{ ws.close(); }catch{}
chrome.kill(); await sleep(800);
try{ fs.rmSync(profile,{recursive:true,force:true}); }catch{}
process.exit(0);