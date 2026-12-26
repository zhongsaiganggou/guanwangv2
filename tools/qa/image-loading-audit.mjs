// 全站图片加载与真实可见性自动化门禁（零第三方依赖，基于本机 Chrome CDP）
// 设计原则：绝不以“broken image 数量为 0”判通过；逐张验证进入视口的图片有真实 src、成功解码、
// naturalWidth>0、计算可见且非空白占位，并验证内联 background-image 未被 CSS 简写抹除且 HTTP 200。
// 用法：
//   node tools/qa/image-loading-audit.mjs --base http://localhost:4321 [--limit 12] [--concurrency 1] [--no-js] [--out evidence/image-audit.json] [route1 route2 ...]
// 说明：--no-js 模式下导航与滚动全程禁用页面脚本（滚动用 CDP 输入手势），仅在读取只读指标时临时打开脚本执行权限。
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const argv = process.argv.slice(2);
const flagVal = (name, def = null) => { const i = argv.indexOf(name); return i >= 0 && argv[i + 1] ? argv[i + 1] : def; };
const hasFlag = (name) => argv.includes(name);
const base = (flagVal('--base', 'http://localhost:4321')).replace(/\/$/, '');
const noJs = hasFlag('--no-js');
const outFile = flagVal('--out', null);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const CHROME = process.env.CHROME_PATH || (fs.existsSync('C:/Program Files/Google/Chrome/Application/chrome.exe') ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe');

async function getRoutes() {
  const flagsWithValues = ['--base', '--limit', '--out', '--concurrency'];
  const pos = argv.filter((a, i) => !a.startsWith('--') && !flagsWithValues.includes(argv[i - 1]));
  if (pos.length) return pos.map((p) => (p.startsWith('/') ? p : '/' + p));
  const r = await fetch(`${base}/sitemap-0.xml`).catch(() => null);
  let xml = r && r.ok ? await r.text() : '';
  for (const candidate of ['/sitemap-0.xml', '/sitemap.xml', '/sitemap-index.xml']) {
    try {
      const res = await fetch(base + candidate);
      if (!res.ok) continue;
      xml = await res.text();
      if (xml.includes('<urlset')) break;
      const loc = xml.match(/<loc>([^<]+)<\/loc>/)?.[1];
      if (loc) {
        const sub = await fetch(loc);
        if (sub.ok) xml = await sub.text();
      }
      if (xml.includes('<urlset')) break;
    } catch {}
  }
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => { try { return new URL(m[1]).pathname; } catch { return m[1]; } });
  const clean = [...new Set(urls)].filter((p) => p.endsWith('/'));
  if (clean.length) {
    const limit = Number(flagVal('--limit', 0));
    return limit > 0 ? clean.slice(0, limit) : clean;
  }
  // 隔离 Preview 构建无 sitemap（noindex）时的兜底核心商业路由
  const pairs = ['', 'products/', 'projects/', 'steel-workshop/', 'steel-warehouse/', 'steel-mining-factory/', 'agricultural-steel-buildings/', 'engineering-design/', 'manufacturing-quality/', 'markets/', 'contact/', 'about/', 'steel-structure-quote/', 'blog/'];
  const fallback = pairs.flatMap((p) => [`/zh/${p}`, `/en/${p}`]);
  const limit = Number(flagVal('--limit', 0));
  return limit > 0 ? fallback.slice(0, limit) : fallback;
}

async function fetchRetry(url, opts = {}, attempts = 3, timeoutMs = 15000) {
  let lastErr;
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url, { ...opts, signal: AbortSignal.timeout(timeoutMs) });
      return res;
    } catch (e) { lastErr = e; if (i < attempts - 1) await sleep(800 * (i + 1)); }
  }
  throw lastErr;
}

async function runPage(route) {
  const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'zx-img-gate-'));
  // 每个页面独立 Chrome 实例，彻底避免跨页内存/WebGL 累积导致的挂起
  const proc = spawn(CHROME, ['--headless=new', '--no-sandbox', '--disable-dev-shm-usage', '--mute-audio', '--window-size=1440,900', '--remote-debugging-port=0', `--user-data-dir=${profileDir}`, 'about:blank'], { stdio: 'ignore' });
  try {
    let wsUrl = null;
    for (let i = 0; i < 120; i++) {
      const found = await new Promise((resolve) => {
        fs.readdir(profileDir, (err, files) => {
          const f = files?.find((x) => x === 'DevToolsActivePort');
          if (!f) return resolve(null);
          const lines = fs.readFileSync(path.join(profileDir, f), 'utf8').trim().split(/\r?\n/);
          resolve(lines[1] ? `ws://127.0.0.1:${lines[0]}${lines[1]}` : null);
        });
      });
      if (found) { wsUrl = found; break; }
      await sleep(150);
    }
    if (!wsUrl) throw new Error('Chrome DevToolsActivePort not ready');
    // DevToolsActivePort gives browser ws endpoint; get page target via /json/list
    const port = wsUrl.match(/:(\d+)\//)[1];
    let target = null;
    for (let i = 0; i < 40; i++) {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      target = list.find((t) => t.type === 'page');
      if (target) break;
      await sleep(150);
    }
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    let nextId = 1;
    const pending = new Map();
    const imageHttpErrors = [];
    const consoleErrors = [];
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) { const { resolve, reject } = pending.get(msg.id); pending.delete(msg.id); msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result); return; }
      if (msg.method === 'Network.responseReceived' && msg.params?.type === 'Image' && msg.params?.response?.status >= 400) {
        imageHttpErrors.push({ url: msg.params.response.url, status: msg.params.response.status });
      }
      if (msg.method === 'Runtime.exceptionThrown') consoleErrors.push(msg.params.exceptionDetails?.exception?.description || msg.params.exceptionDetails?.text || 'exception');
    };
    const send = (method, params = {}, timeoutMs = 30000) => new Promise((resolve, reject) => {
      const id = nextId++;
      const timer = setTimeout(() => { pending.delete(id); reject(new Error(`CDP timeout ${method}`)); }, timeoutMs);
      pending.set(id, { resolve: (v) => { clearTimeout(timer); resolve(v); }, reject: (e) => { clearTimeout(timer); reject(e); } });
      ws.send(JSON.stringify({ id, method, params }));
    });
    await send('Page.enable');
    await send('Network.enable');
    await send('Runtime.enable');
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    if (noJs) { await send('DOM.enable'); await send('CSS.enable'); await send('Emulation.setScriptExecutionDisabled', { value: true }); }
    const resp = await send('Page.navigate', { url: base + route }, 45000);
    await sleep(2500);
    // 用非阻塞 CDP 滚轮输入滚动（JS 禁用时同样有效），避免 synthesizeScrollGesture 长超时卡住
    const wheel = (deltaY) => send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 700, y: 450, deltaX: 0, deltaY }, 4000).catch(() => {});
    for (let k = 0; k < 26; k++) { await wheel(700); await sleep(160); }
    await sleep(1200);
    for (let k = 0; k < 26; k++) { await wheel(-700); await sleep(50); }
    for (let k = 0; k < 26; k++) { await wheel(700); await sleep(50); }
    await sleep(1500);

    const wasNoJs = noJs;
    if (wasNoJs) {
      // 纯 CDP DOM/CSS 域读取布局与样式，不重新开启页面 JS，也不调用 Runtime.evaluate（避免禁JS页面死锁）
      const { root } = await send('DOM.getDocument', { depth: 1 });
      const styleOf = async (nodeId) => {
        const r = await send('CSS.getComputedStyleForNode', { nodeId }).catch(() => ({ computedStyle: [] }));
        const o = {}; for (const p of r.computedStyle || []) o[p.name] = p.value; return o;
      };
      const attrsOf = async (nodeId) => {
        const r = await send('DOM.getAttributes', { nodeId }).catch(() => ({ attributes: [] }));
        const o = {}; for (let i = 0; i < r.attributes.length; i += 2) o[r.attributes[i]] = r.attributes[i + 1]; return o;
      };
      const boxOf = async (nodeId) => { try { const m = await send('DOM.getBoxModel', { nodeId }); return { w: m.model.width, h: m.model.height }; } catch { return { w: 0, h: 0 }; } };
      const qsa = async (nodeId, selector) => (await send('DOM.querySelectorAll', { nodeId, selector })).nodeIds;
      const failures = [];
      let checkedVisibleImgs = 0;
      const sharpMod = (await import('sharp')).default;
      for (const id of await qsa(root.nodeId, 'img')) {
        const st = await styleOf(id); const b = await boxOf(id);
        if (st.display === 'none' || st.visibility === 'hidden' || b.w < 8 || b.h < 8) continue;
        if (parseFloat(st.opacity || '1') < 0.05) continue; // 堆叠未激活图在下方卡片专项另查
        const at = await attrsOf(id);
        if (!at.src && !at.srcset) { failures.push({ reason: 'no-src' }); continue; }
        // 禁 JS 全程保持脚本禁用：用 Node 拉取真实字节并由 sharp 解码验证自然宽高 > 0
        if (at.src) {
          try {
            const res = await fetchRetry(new URL(at.src, base).href);
            const meta = res.ok ? await sharpMod(Buffer.from(await res.arrayBuffer())).metadata() : null;
            if (!meta?.width) failures.push({ reason: 'no-js-fetch-or-decode-fail', src: at.src.slice(0, 160) });
          } catch { failures.push({ reason: 'no-js-fetch-error', src: at.src.slice(0, 160) }); }
        }
        checkedVisibleImgs++;
      }
      // 案例卡全部 .project-img > img：HTTP 200 + sharp 解码宽高验证 + 布局非零
      const projectCards = [];
      for (const boxId of await qsa(root.nodeId, '.project-img')) {
        const imIds = await qsa(boxId, 'img');
        const boxCs = await styleOf(boxId);
        if (!imIds.length) { projectCards.push({ ok: false, reason: 'no-img-tag' }); continue; }
        const im = imIds[0]; const at = await attrsOf(im); const cs = await styleOf(im);
        const isShown = cs.display !== 'none' && boxCs.display !== 'none';
        let natW = 0;
        if (at.src) {
          try { const res = await fetchRetry(new URL(at.src, base).href); if (res.ok) { const sharp = (await import('sharp')).default; const meta = await sharp(Buffer.from(await res.arrayBuffer())).metadata(); natW = meta.width || 0; } } catch {}
        }
        projectCards.push({ src: at.src || '', naturalWidth: natW, loading: at.loading || null, ok: !isShown || natW > 0 });
      }
      const inlineIds = await qsa(root.nodeId, '[style*="background-image"]');
      let wipedBgCount = 0; const wipedBgSample = []; const bgUrls = new Set();
      for (const id of inlineIds) {
        const cs = await styleOf(id); if (cs['background-image'] === 'none') { wipedBgCount++; if (wipedBgSample.length < 5) wipedBgSample.push('inline-bg-wiped'); }
        const at = await attrsOf(id); const m = (at.style || '').match(/url\(["']?([^"')]+)["']?\)/); if (m) bgUrls.add(m[1]);
      }
      const bgBad = [];
      for (const u of bgUrls) {
        if (!/^https?:|^\//.test(u)) continue;
        try { const r = await fetchRetry(new URL(u, base).href, { method: 'HEAD' }, 2, 12000); if (r.status !== 200) bgBad.push({ url: u, status: r.status }); } catch { bgBad.push({ url: u, status: -1 }); }
      }
      const value = { ok: failures.length === 0 && wipedBgCount === 0 && bgBad.length === 0 && projectCards.every((c) => c.ok), failures, projectCardsFailed: projectCards.filter((c) => !c.ok), projectCardsChecked: projectCards.length, wipedBgCount, wipedBgSample, bgHttpChecked: bgUrls.size, bgBad, checkedVisibleImgs };
      ws.close();
      return { route, noJs: wasNoJs, httpErrorsCount: imageHttpErrors.length, imageHttpErrors: imageHttpErrors.slice(0, 10), pageExceptions: consoleErrors.slice(0, 5), ...value, ok: value.ok && imageHttpErrors.length === 0 };
    }
    const expr = `(async () => {
      const failures = [];
      const seen = new Set();
      const imgs = [...document.querySelectorAll('img')];
      for (const im of imgs) {
        const cs = getComputedStyle(im);
        const r = im.getBoundingClientRect();
        if (cs.display === 'none' || cs.visibility === 'hidden' || r.width < 8 || r.height < 8) continue;
        const stackedInactive = (im.closest('.zx-case-visual') || im.closest('.zx-mfg-visual') || im.closest('.dt-frame') || im.closest('.design-tool-frames')) && !im.classList.contains('is-active') && !im.closest('.is-active');
        if (stackedInactive) continue;
        if (cs.opacity < 0.05) { failures.push({ reason: 'opacity-hidden', src: im.currentSrc || im.getAttribute('src') || '', cls: String(im.className).slice(0, 60) }); continue; }
        const src = im.getAttribute('src') || im.getAttribute('srcset');
        if (!src || (src.startsWith('data:image/gif') && im.getAttribute('data-src'))) { failures.push({ reason: 'unactivated-src', src: src || '', cls: String(im.className).slice(0, 60) }); continue; }
        im.scrollIntoView({ block: 'center', behavior: 'instant' });
        await new Promise((r) => setTimeout(r, 120));
        if (im.naturalWidth === 0) {
          await Promise.race([im.decode().catch(() => 'fail'), new Promise((r) => setTimeout(() => r('timeout'), 8000))]);
        }
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        if (im.naturalWidth === 0) failures.push({ reason: 'naturalWidth=0-or-undecodable', src: (im.currentSrc || src).slice(0, 180), cls: String(im.className).slice(0, 60) });
        else seen.add(im.currentSrc || im.src);
      }
      // 普通案例卡强制每张都在非隐藏状态下有 naturalWidth>0 的真实 <img>
      const projectCards = [];
      for (const box of document.querySelectorAll('.project-img')) {
        const card = box.closest('a') || box.parentElement;
        const title = card?.querySelector('h3')?.textContent?.trim() || '';
        const im = box.querySelector('img');
        const cs = getComputedStyle(box);
        if (!im) { projectCards.push({ title, ok: false, reason: 'no-img-tag' }); continue; }
        const isShown = getComputedStyle(im).display !== 'none' && cs.display !== 'none';
        if (isShown && im.naturalWidth === 0) {
          im.scrollIntoView({ block: 'center', behavior: 'instant' });
          await new Promise((r) => setTimeout(r, 120));
          await Promise.race([im.decode().catch(() => 'fail'), new Promise((r) => setTimeout(() => r('timeout'), 8000))]);
        }
        projectCards.push({ title, src: im.getAttribute('src'), naturalWidth: im.naturalWidth, loading: im.getAttribute('loading'), ok: !isShown || im.naturalWidth > 0 });
      }
      const inlineBg = [...document.querySelectorAll('[style*="background-image"]')];
      const wipedBg = inlineBg.filter((el) => getComputedStyle(el).backgroundImage === 'none').map((el) => String(el.className).slice(0, 60));
      const bgUrls = [...new Set(inlineBg.map((el) => (el.style.backgroundImage.match(/url\\(["']?([^"')]+)["']?\\)/) || [])[1]).filter(Boolean))];
      const bgBad = [];
      for (const u of bgUrls) {
        if (!/^https?:|^\\//.test(u)) continue;
        try { const r = await fetch(u, { method: 'HEAD' }); if (r.status !== 200) bgBad.push({ url: u, status: r.status }); } catch { bgBad.push({ url: u, status: -1 }); }
      }
      return { ok: failures.length === 0 && wipedBg.length === 0 && bgBad.length === 0 && projectCards.every((c) => c.ok), failures, projectCardsFailed: projectCards.filter((c) => !c.ok), projectCardsChecked: projectCards.length, wipedBgCount: wipedBg.length, wipedBgSample: wipedBg.slice(0, 5), bgHttpChecked: bgUrls.length, bgBad, checkedVisibleImgs: seen.size };
    })()`;
    const evalRes = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }, 45000);
    const value = evalRes.result?.value || { ok: false, failures: [{ reason: 'eval-empty' }] };
    ws.close();
    return { route, noJs: wasNoJs, httpErrorsCount: imageHttpErrors.length, imageHttpErrors: imageHttpErrors.slice(0, 10), pageExceptions: consoleErrors.slice(0, 5), ...value, ok: value.ok && imageHttpErrors.length === 0 };
  } finally {
    try { ws.close(); } catch {}
    try { if (proc.pid) spawnSync('taskkill', ['/pid', String(proc.pid), '/T', '/F'], { stdio: 'ignore' }); } catch { try { proc.kill('SIGKILL'); } catch {} }
    setTimeout(() => { try { fs.rmSync(profileDir, { recursive: true, force: true }); } catch {} }, 1500).unref();
  }
}

const routes = await getRoutes();
console.log(`[image-gate] base=${base} routes=${routes.length} noJs=${noJs}`);
const results = [];
const failures = [];
const concurrency = Math.max(1, Math.min(6, Number(flagVal('--concurrency', 3)) || 3));
let nextIdx = 0;
async function worker() {
  while (nextIdx < routes.length) {
    const r = routes[nextIdx++];
    try {
      const res = await runPage(r);
      results.push(res);
      console.log(`[image-gate] ${res.ok ? 'PASS' : 'FAIL'} ${r} visibleImgs=${res.checkedVisibleImgs} fails=${res.failures.length} projectCards=${res.projectCardsChecked} wipedBg=${res.wipedBgCount} bg404=${res.bgBad.length} httpImgErr=${res.httpErrorsCount}`);
      if (!res.ok) failures.push({ route: r, failures: res.failures.slice(0, 5), projectCardsFailed: res.projectCardsFailed, wipedBgSample: res.wipedBgSample, bgBad: res.bgBad, imageHttpErrors: res.imageHttpErrors });
    } catch (e) {
      results.push({ route: r, ok: false, error: String(e.message) });
      failures.push({ route: r, error: String(e.message) });
      console.log(`[image-gate] ERROR ${r} ${e.message}`);
    }
  }
}
await Promise.all(Array.from({ length: concurrency }, () => worker()));
const summary = { base, noJs, totalRoutes: routes.length, passRoutes: routes.length - failures.length, failRoutes: failures.length, ok: failures.length === 0, failures, results };
if (outFile) { fs.mkdirSync(path.dirname(outFile), { recursive: true }); fs.writeFileSync(outFile, JSON.stringify(summary, null, 2), 'utf8'); }
console.log(`[image-gate] SUMMARY ${summary.passRoutes}/${summary.totalRoutes} passed, failures=${summary.failRoutes}, ok=${summary.ok}`);
process.exit(summary.ok ? 0 : 1);
