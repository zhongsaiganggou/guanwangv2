import { spawn } from 'node:child_process';
import fs from 'node:fs'; import path from 'node:path';
const CHROME='C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'; const PORT=9377;
const outDir=path.resolve('docs/WEB-EXPERIENCE-01/evidence/home-test/screenshots');
const profile=path.join(process.env.TEMP,'zs-exp-stageprobe');
const chrome=spawn(CHROME,['--headless=new','--disable-gpu','--no-first-run','--hide-scrollbars',`--remote-debugging-port=${PORT}`,`--user-data-dir=${profile}`,'--window-size=1440,900','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms)); let ws;
for(let i=0;i<80;i++){try{const l=await(await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();const p=l.find(t=>t.type==='page');if(p){ws=new WebSocket(p.webSocketDebuggerUrl);break;}}catch{}await sleep(250);}
await new Promise(r=>ws.addEventListener('open',r));
let id=0;const pend=new Map();
ws.addEventListener('message',ev=>{const m=JSON.parse(ev.data);if(m.id&&pend.has(m.id)){const{res,rej,t}=pend.get(m.id);pend.delete(m.id);clearTimeout(t);m.error?rej(new Error(JSON.stringify(m.error))):res(m.result);}});
const send=(method,params={})=>new Promise((res,rej)=>{const i=++id;const t=setTimeout(()=>{pend.delete(i);rej(new Error('TO:'+method));},40000);pend.set(i,{res,rej,t});ws.send(JSON.stringify({id:i,method,params}));});
const ev=async ex=>{const r=await send('Runtime.evaluate',{expression:`(async()=>{${ex}})()`,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw new Error(JSON.stringify(r.exceptionDetails).slice(0,400));return r.result.value;};
await send('Page.enable');await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
await send('Page.navigate',{url:'http://localhost:4321/en/'});await sleep(4000);
await ev(`document.getElementById('zxStageLoad').click(); await new Promise(r=>setTimeout(r,4500)); const st=document.getElementById('zxStage'); st.scrollIntoView({block:'center'}); await new Promise(r=>setTimeout(r,1200)); return 1;`);
const shot=async n=>{const r=await send('Page.captureScreenshot',{format:'jpeg',quality:82});fs.writeFileSync(path.join(outDir,n+'.jpg'),Buffer.from(r.data,'base64'));};
await shot('en-stage-complete');
await ev(`[...document.querySelectorAll('.zx-mode')].find(b=>b.dataset.mode==='frame').click(); await new Promise(r=>setTimeout(r,700)); return 1;`);
await shot('en-stage-frame');
await ev(`[...document.querySelectorAll('.zx-mode')].find(b=>b.dataset.mode==='xray').click(); await new Promise(r=>setTimeout(r,700)); return 1;`);
await shot('en-stage-xray');
await ev(`[...document.querySelectorAll('.zx-asm-step')][5].click(); await new Promise(r=>setTimeout(r,700)); [...document.querySelectorAll('.zx-mode')].find(b=>b.dataset.mode==='complete').click(); await new Promise(r=>setTimeout(r,700)); return 1;`);
await shot('en-stage-complete-full');
console.log('stage shots done');
try{ws.close();}catch{} chrome.kill(); await sleep(600); try{fs.rmSync(profile,{recursive:true,force:true});}catch{}
process.exit(0);