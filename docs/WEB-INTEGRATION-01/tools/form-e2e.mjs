import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9445;
const BASE = 'https://80456a97.zhongsai-website-v2.pages.dev';
const URL = BASE + '/en/contact/?e2e=web-integration-01-' + Date.now();
const outDir = path.resolve('docs/WEB-INTEGRATION-01/evidence');
const shotDir = path.join(outDir, 'screenshots');
const profile = path.join(outDir, 'chrome-form-profile');
fs.rmSync(profile, { recursive: true, force: true });
const chrome = spawn(CHROME, ['--no-first-run','--no-default-browser-check','--disable-blink-features=AutomationControlled',`--remote-debugging-port=${PORT}`,`--user-data-dir=${profile}`,'--window-size=1280,1200','about:blank'], { stdio: ['ignore','ignore','pipe'] }); chrome.stderr.on('data', d => fs.appendFileSync(path.join(outDir,'chrome-form-stderr.log'), d));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const result = { url: URL, startedAt: new Date().toISOString(), steps: [], apiResponses: [] };
let ws;
try {
  let ready=false; for (let i=0;i<60;i++) { try { const r = await fetch(`http://127.0.0.1:${PORT}/json/version`); if (r.ok) { ready=true; break; } } catch {} await sleep(250); }
  if (!ready) throw new Error('Chrome CDP not ready');
  const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
  const target = list.find(t => t.type === 'page');
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.addEventListener('open', res); ws.addEventListener('error', rej); });
  let id = 0; const pending = new Map();
  ws.addEventListener('message', (ev) => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { const {res, rej} = pending.get(m.id); pending.delete(m.id); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); } else if (m.method === 'Network.responseReceived' && m.params.response.url.includes('/api/project-inquiry')) { const rid = m.params.requestId; send('Network.getResponseBody', { requestId: rid }).then(b => { let body = b.body; try { body = JSON.parse(body); } catch {} result.apiResponses.push({ status: m.params.response.status, body }); }).catch(e => result.apiResponses.push({ status: m.params.response.status, bodyError: String(e) })); } });
  const send = (method, params={}) => new Promise((res, rej) => { const mid = ++id; pending.set(mid, {res, rej}); ws.send(JSON.stringify({id: mid, method, params})); });
  const evaluate = async (expr) => { const r = await send('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0,500)); return r.result.value; };
  await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 1200, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: URL });
  for (let i=0;i<80;i++) { await sleep(250); try { const ok = await evaluate(`return !!document.querySelector('#quote-form-form') && document.readyState !== 'loading'`); if (ok) break; } catch {} }
  await sleep(1500);
  result.steps.push({ step: 'form_loaded', state: await evaluate(`const f=document.querySelector('#quote-form-form'); return f?{ready:true, lang:f.dataset.lang, title:document.title}:{ready:false}`) });

  // Fill synthetic QA data through real DOM inputs/events (no real customer data).
  const fill = await evaluate(`
    const f=document.querySelector('#quote-form-form');
    const set=(name,val)=>{const el=f.querySelector('[name="'+name+'"]'); if(!el) return 'missing'; const proto=el.tagName==='SELECT'?HTMLSelectElement.prototype:el.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(proto,'value').set.call(el,val); el.dispatchEvent(new Event('input',{bubbles:true})); el.dispatchEvent(new Event('change',{bubbles:true})); return el.value;};
    const opts=(name)=>[...f.querySelector('[name="'+name+'"]').options].map(o=>({v:o.value,t:o.textContent.trim()}));
    const out={};
    const nd=f.querySelector('.form-path-btn[data-path="nodrawings"]'); if(nd) nd.click();
    const pt=opts('projectType').find(o=>o.v); out.projectType=set('projectType',pt?.v||'');
    const ct=opts('customerType').find(o=>o.v); out.customerType=set('customerType',ct?.v||'');
    out.projectStage=set('projectStage','planning');
    const co=opts('country'); const my=co.find(o=>/malaysia/i.test(o.t)) || co.find(o=>o.v && !/select/i.test(o.t));
    out.country=set('country',my?.v||''); out.countryOpt=my;
    out.name=set('name','v2 qa test WEB-INTEGRATION-01 preview');
    out.email=set('email','qa-preview@zhongsai-steelstructure.com');
    out.phone=set('phone','123456789');
    const cr=opts('hasCrane').find(o=>o.v); if(cr) out.hasCrane=set('hasCrane',cr.v);
    out.length=set('length','20'); out.width=set('width','10'); out.height=set('height','8');
    out.intendedUse=set('intendedUse','Warehouse concept - automated preview QA test only');
    out.message=set('message','Automated form E2E test from isolated Preview (WEB-INTEGRATION-01, 2026-12-25). Synthetic test record. No real project. Please ignore.');
    out.active_path=set('active_path', f.querySelector('input[name="active_path"]').value || 'nodrawings');
    out.website=f.querySelector('[name="website"]').value;
    out.turnstile={token:(f.querySelector('.cf-turnstile')?.dataset.token||'').length, rendered:f.querySelector('.cf-turnstile')?.dataset.rendered};
    return out;
  `);
  result.steps.push({ step: 'filled', fill });

  // Wait for Turnstile token
  const t0 = Date.now(); let ts = null; const timeline = [];
  for (let i=0;i<60;i++) { await sleep(1000); ts = await evaluate(`const t=document.querySelector('.cf-turnstile'); const inp=document.querySelector('input[name="cf-turnstile-response"]'); return {dataset:(t?.dataset.token||'').length, input:(inp?.value||'').length, iframes:document.querySelectorAll('iframe').length, rendered:t?.dataset.rendered||null, widget:t?.dataset.widgetId||null}`); if (i%5===0) timeline.push({ t: Math.round((Date.now()-t0)/1000), ...ts }); if (ts.dataset>0 || ts.input>0) break; }
  result.steps.push({ step: 'turnstile_wait', elapsedSec: Math.round((Date.now()-t0)/1000), final: ts, timeline });
  if (ts.dataset>0 || ts.input>0) {
    const preSubmit = await evaluate(`const f=document.querySelector('#quote-form-form'); const b=f.querySelector('.btn-submit-full'); return {btnText:b?.textContent.trim(), disabled:b?.disabled, submitting:f.dataset.submitting||null}`); result.steps.push({ step: 'pre_submit', preSubmit });
    await evaluate(`document.querySelector('#quote-form-form .btn-submit-full').click(); return true`);
    let ui = null;
    for (let i=0;i<30;i++) { await sleep(500); ui = await evaluate(`const f=document.querySelector('#quote-form-form'); const s=f.querySelector('.form-success'); const e=f.querySelector('.form-error'); return {successShown:s?.classList.contains('show')||false, successText:s?.innerText?.slice(0,300)||'', errorShown:e?.classList.contains('show')||false, errorText:e?.innerText?.slice(0,300)||'', submitting:f.dataset.submitting||null, btnDisabled:f.querySelector('.btn-submit-full')?.disabled}`); if (ui.successShown || ui.errorShown || result.apiResponses.length) break; }
    await sleep(1000);
    result.steps.push({ step: 'submit_result', ui, apiResponses: result.apiResponses });
    const s = await send('Page.captureScreenshot', { format:'png' });
    fs.writeFileSync(path.join(shotDir,'preview-form-e2e-result.png'), Buffer.from(s.data,'base64'));
  } else {
    result.steps.push({ step: 'blocked', reason: 'TURNSTILE_TOKEN_NOT_ISSUED_IN_HEADLESS_BROWSER', note: 'No submit click executed. Check Turnstile/headless challenge; requires manual browser verification.' });
    const s = await send('Page.captureScreenshot', { format:'png' });
    fs.writeFileSync(path.join(shotDir,'preview-form-e2e-blocked.png'), Buffer.from(s.data,'base64'));
  }
} catch (e) {
  result.error = String(e && e.stack || e);
} finally {
  try { ws?.close(); } catch {}
  try { chrome.kill(); } catch {}
  result.finishedAt = new Date().toISOString();
  fs.writeFileSync(path.join(outDir,'preview-form-e2e.json'), JSON.stringify(result, null, 2));
  console.log(JSON.stringify(result, null, 2));
  process.exit(0);
}


