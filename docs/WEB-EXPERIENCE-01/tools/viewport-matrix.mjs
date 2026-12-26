// WEB-EXPERIENCE-01 · eight-viewport responsive matrix on preview (screenshots + overflow + key layout signals).
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs'; import path from 'node:path';
const CHROME='C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE=process.argv[2]; const PORT=9650+Math.floor(Math.random()*300);
const OUT='docs/WEB-EXPERIENCE-01/evidence/viewports'; fs.mkdirSync(OUT,{recursive:true});
const profile=path.join(process.env.TEMP,'zs-exp-vp');
const chrome=spawn(CHROME,['--headless=new','--disable-gpu','--no-first-run','--hide-scrollbars',`--remote-debugging-port=${PORT}`,`--user-data-dir=${profile}`,'--window-size=1440,900','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms)); let ws;
for(let i=0;i<80;i++){try{const l=await(await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();const p=l.find(t=>t.type==='page');if(p){ws=new WebSocket(p.webSocketDebuggerUrl);break;}}catch{}await sleep(250);}
await new Promise(r=>ws.addEventListener('open',r));
let id=0;const pend=new Map();
ws.addEventListener('message',ev=>{const m=JSON.parse(ev.data);if(m.id&&pend.has(m.id)){const{res,rej,t}=pend.get(m.id);pend.delete(m.id);clearTimeout(t);m.error?rej(new Error(JSON.stringify(m.error))):res(m.result);}});
const send=(method,params={})=>new Promise((res,rej)=>{const i=++id;const t=setTimeout(()=>{pend.delete(i);rej(new Error('TO:'+method));},30000);pend.set(i,{res,rej,t});try{ws.send(JSON.stringify({id:i,method,params}));}catch(e){clearTimeout(t);pend.delete(i);rej(e);}});
const ev=async ex=>{const r=await send('Runtime.evaluate',{expression:`(async()=>{${ex}})()`,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw new Error(JSON.stringify(r.exceptionDetails).slice(0,300));return r.result.value;};
await send('Page.enable');await send('Runtime.enable');await send('Network.enable');
await send('Network.setBlockedURLs',{urls:['*googletagmanager.com*','*google-analytics.com*','*challenges.cloudflare.com*','*facebook.net*','*doubleclick.net*']});
const widths=[1920,1440,1280,1024,768,430,390,360];
const rows=[];
for(const lang of ['en','zh']){
  for(const w of widths){
    const mobile=w<768;
    await send('Emulation.setDeviceMetricsOverride',{width:w,height:mobile?844:900,deviceScaleFactor:1,mobile});
    await send('Page.navigate',{url:`${BASE}/${lang}/`}); await sleep(2800);
    const m=await ev(`return { overflow: document.documentElement.scrollWidth-${w}, navDisplay: getComputedStyle(document.querySelector('.zx-nav')).display, toggleDisplay: getComputedStyle(document.getElementById('zxToggle')).display, barDisplay: document.querySelector('.zx-mobilebar')?getComputedStyle(document.querySelector('.zx-mobilebar')).display:'none', railDisplay: document.querySelector('.zx-rail')?getComputedStyle(document.querySelector('.zx-rail')).display:'none', h1size: getComputedStyle(document.querySelector('h1')).fontSize, heroH: Math.round(document.querySelector('.zx-hero').getBoundingClientRect().height) };`);
    const r=await send('Page.captureScreenshot',{format:'jpeg',quality:72});
    fs.writeFileSync(path.join(OUT,`${lang}-${w}.jpg`),Buffer.from(r.data,'base64'));
    rows.push({lang,width:w,...m});
    console.log(lang,w,JSON.stringify(m));
  }
}
fs.writeFileSync(path.join(OUT,'viewport-matrix.json'),JSON.stringify({base:BASE,rows},null,1));
console.log('VP DONE');
try{ws.close();}catch{} spawnSync('taskkill',['/F','/T','/PID',String(chrome.pid)],{stdio:'ignore'}); chrome.kill(); await sleep(500); try{fs.rmSync(profile,{recursive:true,force:true});}catch{}
process.exit(0);