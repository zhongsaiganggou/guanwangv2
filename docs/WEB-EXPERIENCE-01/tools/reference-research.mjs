// WEB-EXPERIENCE-01 Phase A: reference website research — real browser visits.
// Per-site isolated Chrome lifecycle: a crash/timeout on one site cannot stall the rest.
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outDir = path.resolve('docs/WEB-EXPERIENCE-01/evidence/research');
fs.mkdirSync(outDir, { recursive: true });
const shotDir = path.join(outDir, 'screenshots');
fs.mkdirSync(shotDir, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function createSession(port, tag) {
  const profile = path.join(process.env.TEMP || 'C:\\Windows\\Temp', 'zs-exp-ref-' + tag);
  const chrome = spawn(CHROME, ['--headless=new','--disable-gpu','--disable-dev-shm-usage','--mute-audio','--hide-scrollbars','--no-first-run','--no-default-browser-check','--lang=en-US',`--remote-debugging-port=${port}`,`--user-data-dir=${profile}`,'--window-size=1440,900','about:blank'], { stdio: 'ignore' });
  let ws;
  for (let i=0;i<60;i++){ try { const list=await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); const page=list.find(t=>t.type==='page'); if(page){ ws=new WebSocket(page.webSocketDebuggerUrl); break; } } catch {} await sleep(250); }
  if(!ws){ chrome.kill(); throw new Error('NO_CHROME'); }
  await new Promise((res,rej)=>{ ws.addEventListener('open',res); ws.addEventListener('error',rej); });
  let id=0; const pending=new Map(); let closed=false;
  ws.addEventListener('message', ev=>{ let m; try{ m=JSON.parse(ev.data); }catch{ return; }
    if(m.method==='Page.javascriptDialogOpening'){ send('Page.handleJavaScriptDialog',{accept:true}).catch(()=>{}); }
    if(m.id&&pending.has(m.id)){ const {res,rej,t}=pending.get(m.id); pending.delete(m.id); clearTimeout(t); m.error?rej(new Error(JSON.stringify(m.error))):res(m.result); } });
  ws.addEventListener('close', ()=>{ closed=true; for(const [k,{rej,t}] of pending){ clearTimeout(t); rej(new Error('WS_CLOSED')); } pending.clear(); });
  function send(method,params={}){ return new Promise((res,rej)=>{ if(closed){ rej(new Error('WS_CLOSED')); return; } const i=++id; const t=setTimeout(()=>{ pending.delete(i); rej(new Error('TIMEOUT:'+method)); },25000); pending.set(i,{res,rej,t}); try{ ws.send(JSON.stringify({id:i,method,params})); }catch(e){ clearTimeout(t); pending.delete(i); rej(e); } }); }
  const ev=async ex=>{ const r=await send('Runtime.evaluate',{expression:`(async()=>{${ex}})()`,awaitPromise:true,returnByValue:true}); if(r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0,300)); return r.result.value; };
  const vp=async(w,h,mobile)=>send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile});
  await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
  await send('Network.setBlockedURLs',{urls:['*googletagmanager.com*','*google-analytics.com*','*facebook.net*','*doubleclick.net*','*clarity.ms*','*hotjar*','*tiktok*','*snap.licdn*']});
  async function goto(url,wait=3000){ await send('Page.navigate',{url}); for(let i=0;i<40;i++){ await sleep(200); try{ const st=await ev(`return document.readyState`); if(st==='complete') break; }catch{} } await sleep(wait); }
  const shot=async(name)=>{ try{ const r=await send('Page.captureScreenshot',{format:'jpeg',quality:70}); fs.writeFileSync(path.join(shotDir,name+'.jpg'), Buffer.from(r.data,'base64')); return true; }catch{ return false; } };
  async function close(){ try{ ws.close(); }catch{} try{ spawnSync('taskkill',['/F','/T','/PID',String(chrome.pid)],{stdio:'ignore'}); }catch{} chrome.kill(); await sleep(600); try{ fs.rmSync(profile,{recursive:true,force:true}); }catch{} }
  return { send, ev, vp, goto, shot, close };
}

const PROBE = `
  const libs={ gsap:!!window.gsap, scrollTrigger:!!(window.gsap&&window.ScrollTrigger)||!!window.ScrollTrigger, three:!!window.THREE, lenis:!!window.Lenis||!!document.querySelector('html.lenis'), locomotive:!!window.LocomotiveScroll, barba:!!window.barba, swiper:!!window.Swiper, next:!!window.__NEXT_DATA__, nuxt:!!window.__NUXT__, webflow:!!window.Webflow, react:!!document.querySelector('[data-reactroot],#root') };
  const h1=document.querySelector('h1'); const nav=document.querySelector('header nav, nav');
  const secs=document.querySelectorAll('section').length;
  const videos=[...document.querySelectorAll('video')].map(v=>({src:(v.currentSrc||v.src||'').slice(-60),autoplay:v.autoplay,muted:v.muted,loop:v.loop}));
  const canvas=document.querySelectorAll('canvas').length;
  const hero=document.querySelector('h1')?.closest('section,header,div');
  const heroBg=hero?getComputedStyle(hero).backgroundImage.slice(0,80):null;
  const fonts=[...new Set([...document.querySelectorAll('h1,h2,body')].map(e=>getComputedStyle(e).fontFamily.split(',')[0]))];
  const h1size=h1?getComputedStyle(h1).fontSize:null;
  const navLinks=nav?[...nav.querySelectorAll('a')].slice(0,10).map(a=>a.textContent.trim()).filter(Boolean):[];
  const sticky=[...document.querySelectorAll('header,nav')].map(e=>getComputedStyle(e).position).filter(p=>p==='fixed'||p==='sticky').length;
  const anims=document.getAnimations?document.getAnimations().length:0;
  return { title:document.title, h1:h1?h1.textContent.trim().slice(0,120):null, h1size, fonts, sections:secs, videos, canvas, heroBg, navLinks, stickyNav:sticky, runningAnimations:anims, docHeight:Math.round(document.documentElement.scrollHeight), libs };
`;
const HOVER = `
  const cands=[...document.querySelectorAll('main a, main [class*="card"], main article')].filter(e=>{const r=e.getBoundingClientRect(); return r.width>180&&r.height>100&&r.top>80&&r.top<700;});
  const el=cands[0]; if(!el) return {hover:'no-target'};
  const before=getComputedStyle(el).transform+'|'+getComputedStyle(el).boxShadow.slice(0,40)+'|'+getComputedStyle(el).scale;
  el.dispatchEvent(new MouseEvent('mouseover',{bubbles:true})); el.dispatchEvent(new MouseEvent('mouseenter',{bubbles:true}));
  await new Promise(r=>setTimeout(r,700));
  const after=getComputedStyle(el).transform+'|'+getComputedStyle(el).boxShadow.slice(0,40)+'|'+getComputedStyle(el).scale;
  const img=el.querySelector('img'); const imgT=img?getComputedStyle(img).transform:null;
  return { hover: before!==after ? 'changed' : 'no-change', before:before.slice(0,80), after:after.slice(0,80), imgTransform:imgT, target:(el.className||el.tagName).toString().slice(0,60) };
`;

const sites = process.argv[2] ? JSON.parse(fs.readFileSync(process.argv[2],'utf8')) : [
  {id:'pebsteel',url:'https://www.pebsteel.com/',deep:true,cat:'steel-peer'},
  {id:'epackprefab',url:'https://epackprefab.com/',deep:true,cat:'steel-peer'},
  {id:'kirby',url:'https://www.kirbyinternational.com/',deep:true,cat:'steel-peer'},
  {id:'zamilsteel',url:'https://www.zamilsteel.com/',cat:'steel-peer'},
  {id:'nucor',url:'https://www.nucor.com/',cat:'steel-peer'},
  {id:'bluescope',url:'https://www.bluescope.com/',cat:'steel-peer'},
  {id:'astral',url:'https://www.astralbuildings.com/',cat:'steel-peer'},
  {id:'linear',url:'https://linear.app/',deep:true,cat:'modern-saas'},
  {id:'stripe',url:'https://stripe.com/',cat:'modern-saas'},
  {id:'rivian',url:'https://www.rivian.com/',deep:true,cat:'cinematic-brand'},
  {id:'polestar',url:'https://www.polestar.com/',cat:'cinematic-brand'},
  {id:'tesla',url:'https://www.tesla.com/',cat:'cinematic-brand'},
  {id:'lusion',url:'https://lusion.co/',cat:'webgl-showcase'},
  {id:'activetheory',url:'https://activetheory.net/',cat:'webgl-showcase'},
  {id:'apple-airpods',url:'https://www.apple.com/airpods-pro/',cat:'scroll-narrative'},
  {id:'snohetta',url:'https://www.snohetta.com/',deep:true,cat:'architecture'},
  {id:'big',url:'https://www.big.dk/',cat:'architecture'},
  {id:'foster',url:'https://www.fosterandpartners.com/',cat:'architecture'},
  {id:'zaha',url:'https://www.zaha-hadid.com/',cat:'architecture'},
  {id:'gensler',url:'https://www.gensler.com/',cat:'architecture'},
];

async function visit(s, port, tag){
  const row={id:s.id,url:s.url,cat:s.cat,deep:!!s.deep};
  let sess;
  try{
    sess=await createSession(port, tag);
    console.log('visit',s.id);
    await sess.vp(1440,900,false); await sess.goto(s.url, s.deep?4200:3000);
    row.desktop=await sess.ev(PROBE);
    const bt=((row.desktop.title||'')+' '+(row.desktop.h1||'')).toLowerCase();
    if(/403|access denied|can’t be reached|can't be reached|error|not found|blocked|captcha|verify you are human/.test(bt) && row.desktop.sections<=2){ row.blocked=true; }
    await sess.shot(s.id+'-d-top');
    await sess.ev(`window.scrollTo({top:Math.round(document.documentElement.scrollHeight*0.35),behavior:'instant'}); await new Promise(r=>setTimeout(r,1200)); return 1;`);
    await sess.shot(s.id+'-d-mid');
    if(s.deep){
      row.hover=await sess.ev(HOVER);
      await sess.ev(`window.scrollTo({top:Math.round(document.documentElement.scrollHeight*0.65),behavior:'instant'}); await new Promise(r=>setTimeout(r,1200)); return 1;`);
      await sess.shot(s.id+'-d-low');
      row.scrollBehavior=await sess.ev(`const y0=scrollY; window.scrollTo({top:y0+600,behavior:'smooth'}); await new Promise(r=>setTimeout(r,1400)); return {from:y0,to:Math.round(scrollY),smoothed:Math.abs(scrollY-y0-600)<40};`);
    }
    await sess.vp(390,844,true); await sess.goto(s.url,2500);
    await sess.shot(s.id+'-m-top');
    row.mobileMenu=await sess.ev(`const t=[...document.querySelectorAll('button,[role=button],a')].find(e=>/menu|nav|burger/i.test((e.getAttribute('aria-label')||'')+(e.className||'').toString())&&e.getBoundingClientRect().width>0); if(!t) return 'no-toggle-found'; t.click(); await new Promise(r=>setTimeout(r,900)); const open=document.querySelector('[class*="menu"][class*="open"],[class*="nav"][class*="active"],[aria-expanded="true"]'); return open?'opened':'clicked-no-visible-panel';`);
    await sess.shot(s.id+'-m-menu');
    row.mobileOverflow=await sess.ev(`return document.documentElement.scrollWidth-390;`);
  }catch(e){ row.error=String(e).slice(0,200); console.log('ERR',s.id,row.error); }
  if(sess){ await sess.close(); }
  return row;
}

const results=[];
const RESULT_FILE = process.argv[3] || 'reference-research.json';
let port=9400;
for(const s of sites){
  let row=await visit(s, port++, s.id);
  if(row.error){ await sleep(1500); console.log('retry',s.id); row=await visit(s, port++, s.id+'-r'); }
  results.push(row);
  fs.writeFileSync(path.join(outDir,RESULT_FILE), JSON.stringify({generatedAt:new Date().toISOString(),results},null,1));
  console.log('done',s.id,row.error||'ok');
}
console.log('ALL DONE',results.length);
process.exit(0);