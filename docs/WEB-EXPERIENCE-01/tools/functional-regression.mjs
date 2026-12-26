// WEB-EXPERIENCE-01 · functional regression probe on preview homepage (contact channels, CTA targets, wechat, lang, drawer, cases, mfg, 3D).
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs'; import path from 'node:path';
const CHROME='C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE=process.argv[2]; const PORT=9600+Math.floor(Math.random()*300);
const profile=path.join(process.env.TEMP,'zs-exp-func');
const chrome=spawn(CHROME,['--headless=new','--disable-gpu','--no-first-run','--hide-scrollbars',`--remote-debugging-port=${PORT}`,`--user-data-dir=${profile}`,'--window-size=1440,900','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms)); let ws;
for(let i=0;i<80;i++){try{const l=await(await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();const p=l.find(t=>t.type==='page');if(p){ws=new WebSocket(p.webSocketDebuggerUrl);break;}}catch{}await sleep(250);}
await new Promise(r=>ws.addEventListener('open',r));
let id=0;const pend=new Map();
ws.addEventListener('message',ev=>{const m=JSON.parse(ev.data);if(m.method==='Page.javascriptDialogOpening'){send('Page.handleJavaScriptDialog',{accept:true}).catch(()=>{});}if(m.id&&pend.has(m.id)){const{res,rej,t}=pend.get(m.id);pend.delete(m.id);clearTimeout(t);m.error?rej(new Error(JSON.stringify(m.error))):res(m.result);}});
const send=(method,params={})=>new Promise((res,rej)=>{const i=++id;const t=setTimeout(()=>{pend.delete(i);rej(new Error('TO:'+method));},30000);pend.set(i,{res,rej,t});try{ws.send(JSON.stringify({id:i,method,params}));}catch(e){clearTimeout(t);pend.delete(i);rej(e);}});
const ev=async ex=>{const r=await send('Runtime.evaluate',{expression:`(async()=>{${ex}})()`,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw new Error(JSON.stringify(r.exceptionDetails).slice(0,300));return r.result.value;};
await send('Page.enable');await send('Runtime.enable');await send('Network.enable');
await send('Network.setBlockedURLs',{urls:['*googletagmanager.com*','*google-analytics.com*','*challenges.cloudflare.com*','*facebook.net*','*doubleclick.net*']});
const out={base:BASE,results:[]};
for(const lang of ['en','zh']){
  for(const mode of ['desktop','mobile']){
    const W=mode==='mobile'?390:1440,H=mode==='mobile'?844:900;
    await send('Emulation.setDeviceMetricsOverride',{width:W,height:H,deviceScaleFactor:1,mobile:mode==='mobile'});
    await send('Page.navigate',{url:`${BASE}/${lang}/`}); await sleep(3500);
    const row={lang,mode};
    row.cta=await ev(`const q=[...document.querySelectorAll('a')].filter(a=>/contact|inquiry|quote/i.test(a.getAttribute('href')||'')); const c=[...document.querySelectorAll('a')].filter(a=>/configurator|design/i.test(a.getAttribute('href')||'')); return {quoteHrefs:[...new Set(q.map(a=>a.getAttribute('href')))].slice(0,4), configHrefs:[...new Set(c.map(a=>a.getAttribute('href')))].slice(0,4)};`);
    row.channels=await ev(`const wa=[...document.querySelectorAll('a')].map(a=>a.href).filter(h=>/wa\\.me|whatsapp/i.test(h)); const mail=[...document.querySelectorAll('a')].map(a=>a.href).filter(h=>/mailto:/i.test(h)); const wx=document.querySelectorAll('[data-wx-open],[data-wx-btn]').length; return {wa:[...new Set(wa)].slice(0,3), mail:[...new Set(mail)].slice(0,3), wxTriggers:wx};`);
    row.langSwitch=await ev(`const a=[...document.querySelectorAll('a.zx-lang')][0]; return a?{href:a.getAttribute('href'),hreflang:a.getAttribute('hreflang')}:null;`);
    row.wechatOverlay=await ev(`const t=document.querySelector('[data-wx-open]'); if(!t) return 'no-trigger'; t.click(); await new Promise(r=>setTimeout(r,700)); const o=document.getElementById('wx-overlay'); const open=o?(getComputedStyle(o).display!=='none' && !o.hidden):false; if(o){const c=o.querySelector('button,[data-wx-close],.wx-close'); if(c)c.click();} await new Promise(r=>setTimeout(r,400)); return {opened:open};`);
    if(mode==='mobile'){ row.drawer=await ev(`document.getElementById('zxToggle').click(); await new Promise(r=>setTimeout(r,600)); const d=document.getElementById('zxDrawer'); const o=d.dataset.open; const links=d.querySelectorAll('.zx-drawer-link').length; const lang=d.querySelector('a.zx-lang')?d.querySelector('a.zx-lang').getAttribute('href'):null; document.querySelector('.zx-drawer-close').click(); await new Promise(r=>setTimeout(r,400)); return {open:o,links,langInDrawer:lang,closed:d.dataset.open};`);
      row.mobileBar=await ev(`const b=document.querySelector('.zx-mobilebar'); if(!b) return null; return {display:getComputedStyle(b).display, links:[...b.querySelectorAll('a,button')].length};`); }
    row.cases=await ev(`const t0=document.getElementById('zxCaseTitle').textContent; document.getElementById('zxCaseNext').click(); await new Promise(r=>setTimeout(r,400)); const t1=document.getElementById('zxCaseTitle').textContent; const tabs=[...document.querySelectorAll('.zx-case-tab')].map(b=>b.dataset.filter); return {initial:t0,afterNext:t1,changed:t0!==t1,tabs};`);
    row.nav=await ev(`return [...document.querySelectorAll('.zx-nav-link, .zx-drawer-link')].map(a=>a.getAttribute('href')).filter(Boolean).slice(0,12);`);
    out.results.push(row);
    console.log(lang,mode,JSON.stringify(row).slice(0,300));
  }
}
fs.mkdirSync('docs/WEB-EXPERIENCE-01/evidence/func',{recursive:true});
fs.writeFileSync('docs/WEB-EXPERIENCE-01/evidence/func/functional-regression.json',JSON.stringify(out,null,1));
console.log('FUNC DONE');
try{ws.close();}catch{} spawnSync('taskkill',['/F','/T','/PID',String(chrome.pid)],{stdio:'ignore'}); chrome.kill(); await sleep(500); try{fs.rmSync(profile,{recursive:true,force:true});}catch{}
process.exit(0);