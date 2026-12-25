import { spawn } from 'node:child_process';
import fs from 'node:fs'; import path from 'node:path';
const CHROME='C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'; const PORT=9375;
const profile=path.join(process.env.TEMP,'zs-exp-errprobe');
const chrome=spawn(CHROME,['--headless=new','--disable-gpu','--no-first-run',`--remote-debugging-port=${PORT}`,`--user-data-dir=${profile}`,'--window-size=1440,900','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms)); let ws;
for(let i=0;i<80;i++){try{const l=await(await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();const p=l.find(t=>t.type==='page');if(p){ws=new WebSocket(p.webSocketDebuggerUrl);break;}}catch{}await sleep(250);}
await new Promise(r=>ws.addEventListener('open',r));
let id=0;const pend=new Map();
ws.addEventListener('message',ev=>{const m=JSON.parse(ev.data);if(m.id&&pend.has(m.id)){const{res,rej,t}=pend.get(m.id);pend.delete(m.id);clearTimeout(t);m.error?rej(new Error(JSON.stringify(m.error))):res(m.result);}});
const send=(method,params={})=>new Promise((res,rej)=>{const i=++id;const t=setTimeout(()=>{pend.delete(i);rej(new Error('TO:'+method));},40000);pend.set(i,{res,rej,t});ws.send(JSON.stringify({id:i,method,params}));});
const ev=async ex=>{const r=await send('Runtime.evaluate',{expression:`(async()=>{${ex}})()`,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw new Error(JSON.stringify(r.exceptionDetails).slice(0,500));return r.result.value;};
await send('Page.enable');await send('Runtime.enable');
await send('Page.navigate',{url:'http://localhost:4321/en/'});await sleep(4000);
const out=await ev(`
  window.__errs=[];
  window.addEventListener('error',e=>{window.__errs.push({msg:e.message,file:(e.filename||'').split('/').pop(),line:e.lineno,col:e.colno});});
  document.getElementById('zxStageLoad').click();
  await new Promise(r=>setTimeout(r,4500));
  const frame=[...document.querySelectorAll('.zx-mode')].find(b=>b.dataset.mode==='frame');
  frame.click(); await new Promise(r=>setTimeout(r,400));
  const st=[...document.querySelectorAll('.zx-asm-step')][1];
  st.click(); await new Promise(r=>setTimeout(r,400));
  return window.__errs;
`);
console.log(JSON.stringify(out,null,1));
try{ws.close();}catch{} chrome.kill(); await sleep(600); try{fs.rmSync(profile,{recursive:true,force:true});}catch{}
process.exit(0);