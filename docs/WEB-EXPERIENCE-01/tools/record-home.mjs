// WEB-EXPERIENCE-01 · continuous real-browser screen recording via CDP screencast + ffmpeg.
// usage: node record-home.mjs <base> <lang> <desktop|mobile> <out.mp4> <journey: full|3d|cases|mfg>
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs'; import path from 'node:path';
const CHROME='C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const FFMPEG='C:\\Users\\Administrator\\AppData\\Local\\Microsoft\\WinGet\\Packages\\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\\ffmpeg-9.0.2-full_build\\bin\\ffmpeg.exe';
const [,,BASE,LANG,MODE,OUT,JOURNEY='full']=process.argv;
const PORT=9500+Math.floor(Math.random()*400);
const tag='rec-'+LANG+'-'+MODE+'-'+JOURNEY;
const frameDir=path.join(process.env.TEMP,'zs-frames-'+tag); fs.mkdirSync(frameDir,{recursive:true});
const profile=path.join(process.env.TEMP,'zs-exp-'+tag);
const W=MODE==='mobile'?390:1440, H=MODE==='mobile'?844:900;
const chrome=spawn(CHROME,['--headless=new','--disable-gpu','--mute-audio','--hide-scrollbars','--no-first-run',`--remote-debugging-port=${PORT}`,`--user-data-dir=${profile}`,`--window-size=${W},${H}`,'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws; for(let i=0;i<80;i++){try{const l=await(await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();const p=l.find(t=>t.type==='page');if(p){ws=new WebSocket(p.webSocketDebuggerUrl);break;}}catch{}await sleep(250);}
if(!ws){console.log('NO_CHROME');process.exit(2);}
await new Promise(r=>ws.addEventListener('open',r));
let id=0;const pend=new Map();let frames=0;
ws.addEventListener('message',ev=>{const m=JSON.parse(ev.data);
  if(m.method==='Page.screencastFrame'){ frames++; fs.writeFileSync(path.join(frameDir,String(frames).padStart(5,'0')+'.jpg'),Buffer.from(m.params.data,'base64')); send('Page.screencastFrameAck',{sessionId:m.params.sessionId}).catch(()=>{}); }
  if(m.method==='Page.javascriptDialogOpening'){send('Page.handleJavaScriptDialog',{accept:true}).catch(()=>{});}
  if(m.id&&pend.has(m.id)){const{res,rej,t}=pend.get(m.id);pend.delete(m.id);clearTimeout(t);m.error?rej(new Error(JSON.stringify(m.error))):res(m.result);}});
const send=(method,params={})=>new Promise((res,rej)=>{const i=++id;const t=setTimeout(()=>{pend.delete(i);rej(new Error('TO:'+method));},30000);pend.set(i,{res,rej,t});try{ws.send(JSON.stringify({id:i,method,params}));}catch(e){clearTimeout(t);pend.delete(i);rej(e);}});
const ev=async ex=>{const r=await send('Runtime.evaluate',{expression:`(async()=>{${ex}})()`,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw new Error(JSON.stringify(r.exceptionDetails).slice(0,300));return r.result.value;};
await send('Page.enable');await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride',{width:W,height:H,deviceScaleFactor:1,mobile:MODE==='mobile'});
await send('Network.enable');await send('Network.setBlockedURLs',{urls:['*googletagmanager.com*','*google-analytics.com*','*challenges.cloudflare.com*','*facebook.net*','*doubleclick.net*']});
await send('Page.navigate',{url:`${BASE}/${LANG}/`}); await sleep(4000);
await send('Page.startScreencast',{format:'jpeg',quality:70,maxWidth:W,maxHeight:H,everyFrame:true});
const scroll=async(sel,extra=900)=>{ await ev(`const e=document.querySelector('${sel}'); if(e) e.scrollIntoView({block:'start',behavior:'instant'}); window.scrollBy(0,-70); await new Promise(r=>setTimeout(r,${extra})); return 1;`); };
const wait=ms=>sleep(ms);
const step=async(name,fn)=>{ try{ await fn(); }catch(e){ console.log('STEP_ERR',name,String(e).slice(0,120)); } };
const load3D=async()=>{ await ev(`const b=document.getElementById('zxStageLoad'); if(b) b.click(); return 1;`).catch(()=>{});
  for(let i=0;i<30;i++){ await sleep(500); const has=await ev(`return !!document.querySelector('#zxStage canvas');`).catch(()=>false); if(has) return true; } return false; };
await step('hero',()=>wait(1500));
if(JOURNEY==='full'||JOURNEY==='3d'){
  await step('scroll-building',()=>scroll('#building'));
  const ok=await load3D(); console.log('3d loaded',ok);
  await step('drag',()=>ev(`const cv=document.querySelector('#zxStage canvas'); if(!cv) return 0; const r=cv.getBoundingClientRect(); const cx=r.left+r.width/2, cy=r.top+r.height/2;
    const opt=(x,y)=>({bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:1,pointerType:'mouse',button:0,buttons:1});
    cv.dispatchEvent(new PointerEvent('pointerdown',opt(cx,cy))); await new Promise(r=>setTimeout(r,120));
    for(let i=1;i<=10;i++){ cv.dispatchEvent(new PointerEvent('pointermove',opt(cx+i*14,cy-i*3))); await new Promise(r=>setTimeout(r,60)); }
    cv.dispatchEvent(new PointerEvent('pointerup',opt(cx+140,cy-30))); await new Promise(r=>setTimeout(r,700)); return 1;`));
  for(const m of ['frame','xray','complete']){ await step('mode-'+m,()=>ev(`const b=[...document.querySelectorAll('.zx-mode')].find(b=>b.dataset.mode==='${m}'); if(b)b.click(); await new Promise(r=>setTimeout(r,900)); return 1;`)); }
  for(let i=0;i<6;i++){ await step('asm-'+i,()=>ev(`const s=[...document.querySelectorAll('.zx-asm-step')][${i}]; if(s)s.click(); await new Promise(r=>setTimeout(r,700)); return 1;`)); }
  await step('reset',()=>ev(`const b=document.getElementById('zxReset'); if(b)b.click(); await new Promise(r=>setTimeout(r,700)); return 1;`));
}
if(JOURNEY==='full'||JOURNEY==='cases'){
  await step('scroll-solutions',()=>scroll('#solutions'));
  await step('sol-hover',()=>ev(`const it=[...document.querySelectorAll('.zx-sol-item')][2]; if(it)it.dispatchEvent(new MouseEvent('mouseenter',{bubbles:true})); await new Promise(r=>setTimeout(r,800)); return 1;`));
  await step('scroll-projects',()=>scroll('#projects'));
  await step('case-next1',()=>ev(`const b=document.getElementById('zxCaseNext'); if(b)b.click(); await new Promise(r=>setTimeout(r,800)); return 1;`));
  await step('case-next2',()=>ev(`const b=document.getElementById('zxCaseNext'); if(b)b.click(); await new Promise(r=>setTimeout(r,800)); return 1;`));
  await step('case-filter-infra',()=>ev(`const b=[...document.querySelectorAll('.zx-case-tab')].find(b=>b.dataset.filter==='infra'); if(b)b.click(); await new Promise(r=>setTimeout(r,900)); return 1;`));
  await step('case-filter-all',()=>ev(`const b=[...document.querySelectorAll('.zx-case-tab')].find(b=>b.dataset.filter==='all'); if(b)b.click(); await new Promise(r=>setTimeout(r,700)); return 1;`));
}
if(JOURNEY==='full'||JOURNEY==='mfg'){
  await step('scroll-mfg',()=>scroll('#manufacturing'));
  for(let i=0;i<6;i++){ await step('mfg-'+i,()=>ev(`const s=[...document.querySelectorAll('.zx-mfg-step')][${i}]; if(s)s.scrollIntoView({block:'center',behavior:'instant'}); await new Promise(r=>setTimeout(r,800)); return 1;`)); }
  await step('scroll-export',()=>scroll('#export'));
  await step('scroll-inquiry',()=>scroll('#inquiry'));
}
if(JOURNEY==='full' && MODE==='mobile'){
  await step('drawer-open',()=>ev(`window.scrollTo(0,0); await new Promise(r=>setTimeout(r,600)); const b=document.getElementById('zxToggle'); if(b)b.click(); await new Promise(r=>setTimeout(r,900)); return 1;`));
  await step('drawer-close',()=>ev(`const b=document.querySelector('.zx-drawer-close'); if(b)b.click(); await new Promise(r=>setTimeout(r,600)); return 1;`));
}
if(JOURNEY==='full'){ await step('bottom',()=>ev(`window.scrollTo(0,document.body.scrollHeight); await new Promise(r=>setTimeout(r,1200)); return 1;`)); }
await sleep(800);
await send('Page.stopScreencast'); await sleep(500);
console.log('frames',frames);
try{ws.close();}catch{} spawnSync('taskkill',['/F','/T','/PID',String(chrome.pid)],{stdio:'ignore'}); chrome.kill(); await sleep(600);
fs.mkdirSync(path.dirname(OUT),{recursive:true});
const r=spawnSync(FFMPEG,['-y','-framerate','12','-i',path.join(frameDir,'%05d.jpg'),'-c:v','libx264','-pix_fmt','yuv420p','-r','12','-movflags','+faststart',OUT],{stdio:'ignore'});
console.log('ffmpeg exit',r.status,'->',OUT);
try{fs.rmSync(frameDir,{recursive:true,force:true});}catch{} try{fs.rmSync(profile,{recursive:true,force:true});}catch{}
process.exit(0);