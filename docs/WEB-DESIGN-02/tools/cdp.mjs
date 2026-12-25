// Minimal Chrome DevTools Protocol helper for WEB-DESIGN-02 browser verification.
// Uses local Chrome in headless mode; no external dependencies.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function launchChrome({ port = 9402, width = 1440, height = 900, profileName } = {}) {
  const profileDir = path.join(os.tmpdir(), profileName || `wd02-chrome-${Date.now()}`);
  fs.rmSync(profileDir, { recursive: true, force: true });
  fs.mkdirSync(profileDir, { recursive: true });
  const child = spawn(
    CHROME,
    [
      '--headless=new',
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${profileDir}`,
      `--window-size=${width},${height}`,
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-background-networking',
      '--disable-component-update',
      '--disable-sync',
      '--disable-extensions',
      '--hide-scrollbars',
      '--lang=zh-CN',
      'about:blank',
    ],
    { stdio: 'ignore', windowsHide: true }
  );
  let ready = false;
  for (let i = 0; i < 80; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (res.ok) {
        ready = true;
        break;
      }
    } catch {
      /* retry */
    }
    await sleep(150);
  }
  if (!ready) {
    child.kill();
    throw new Error('Chrome remote debugging port did not open');
  }
  return { child, port, profileDir };
}

export async function connect(port) {
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const page = targets.find((t) => t.type === 'page') || targets[0];
  if (!page || !page.webSocketDebuggerUrl) throw new Error('No page target');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true });
    ws.addEventListener('error', reject, { once: true });
  });
  let nextId = 1;
  const pending = new Map();
  const listeners = new Map();
  ws.addEventListener('message', (event) => {
    let msg;
    try {
      msg = JSON.parse(event.data);
    } catch {
      return;
    }
    if (msg.id) {
      const entry = pending.get(msg.id);
      if (!entry) return;
      pending.delete(msg.id);
      if (msg.error) entry.reject(new Error(`${entry.method}: ${msg.error.message || JSON.stringify(msg.error)}`));
      else entry.resolve(msg.result);
      return;
    }
    const handlers = listeners.get(msg.method);
    if (handlers) handlers.forEach((fn) => fn(msg.params));
  });
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = nextId++;
      pending.set(id, { resolve, reject, method });
      ws.send(JSON.stringify({ id, method, params }));
    });
  const on = (method, fn) => {
    if (!listeners.has(method)) listeners.set(method, []);
    listeners.get(method).push(fn);
    return () => {
      const arr = listeners.get(method) || [];
      const idx = arr.indexOf(fn);
      if (idx >= 0) arr.splice(idx, 1);
    };
  };
  const close = async () => {
    try {
      ws.close();
    } catch {
      /* ignore */
    }
  };
  return { ws, send, on, close };
}

export async function evalJs(cdp, expression, { awaitPromise = true, timeoutMs = 30000 } = {}) {
  const res = await cdp.send('Runtime.evaluate', {
    expression,
    awaitPromise,
    returnByValue: true,
    timeout: timeoutMs,
  });
  if (res.exceptionDetails) {
    const text = res.exceptionDetails.exception?.description || res.exceptionDetails.text || 'evaluate failed';
    throw new Error(text);
  }
  return res.result?.value;
}

export async function waitFor(cdp, predicate, { timeoutMs = 20000, interval = 200 } = {}) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      if (await evalJs(cdp, predicate)) return true;
    } catch {
      /* retry */
    }
    await sleep(interval);
  }
  return false;
}

export async function setViewport(cdp, { width, height, mobile = false, dpr = 1 }) {
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: dpr,
    mobile,
    screenWidth: width,
    screenHeight: height,
  });
  await cdp.send('Emulation.setTouchEmulationEnabled', mobile ? { enabled: true, maxTouchPoints: 5 } : { enabled: false });
}

export async function navigate(cdp, url, { waitMs = 800, timeoutMs = 30000 } = {}) {
  const loadPromise = new Promise((resolve) => {
    const off = cdp.on('Page.loadEventFired', () => {
      off();
      resolve(true);
    });
    setTimeout(() => {
      off();
      resolve(false);
    }, timeoutMs);
  });
  await cdp.send('Page.navigate', { url });
  await loadPromise;
  await waitFor(cdp, 'document.readyState === "complete"', { timeoutMs: 10000 });
  await sleep(waitMs);
}

export async function screenshot(cdp, filePath, { fullPage = false, clip = null, format = 'jpeg', quality = 86 } = {}) {
  let params = { format, quality, fromSurface: true };
  if (format === 'png') params = { format, fromSurface: true };
  if (clip) {
    params.clip = { ...clip, scale: 1 };
    params.captureBeyondViewport = true;
  } else if (fullPage) {
    const metrics = await cdp.send('Page.getLayoutMetrics');
    const width = Math.ceil(metrics.cssContentSize.width);
    const height = Math.min(Math.ceil(metrics.cssContentSize.height), 20000);
    params.clip = { x: 0, y: 0, width, height, scale: 1 };
    params.captureBeyondViewport = true;
  }
  const res = await cdp.send('Page.captureScreenshot', params);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, Buffer.from(res.data, 'base64'));
  return filePath;
}

export function startScreencast(cdp, frameDir, { maxWidth = 1280, maxHeight = 900, quality = 75 } = {}) {
  fs.rmSync(frameDir, { recursive: true, force: true });
  fs.mkdirSync(frameDir, { recursive: true });
  const frames = [];
  let lastTime = 0;
  let lastCss = '';
  const off = cdp.on('Page.screencastFrame', (params) => {
    const now = Date.now();
    const cssKey = params.metadata?.deviceWidth + 'x' + params.metadata?.deviceHeight;
    // Coalesce frames to ~8fps and avoid exact duplicate layout frames.
    if (now - lastTime >= 100 || cssKey !== lastCss || frames.length === 0) {
      const name = `frame-${String(frames.length).padStart(5, '0')}.jpg`;
      fs.writeFileSync(path.join(frameDir, name), Buffer.from(params.data, 'base64'));
      frames.push({ file: name, ts: params.metadata?.timestamp ? Math.round(params.metadata.timestamp * 1000) : now });
      lastTime = now;
      lastCss = cssKey;
    }
    cdp.send('Page.screencastFrameAck', { sessionId: params.sessionId }).catch(() => {});
  });
  return {
    start: async () => {
      await cdp.send('Page.startScreencast', { format: 'jpeg', quality, maxWidth, maxHeight, everyNthFrame: 1 });
    },
    stop: async () => {
      try {
        await cdp.send('Page.stopScreencast');
      } catch {
        /* ignore */
      }
      off();
      fs.writeFileSync(path.join(frameDir, 'frames.json'), JSON.stringify(frames, null, 2));
      return frames;
    },
  };
}

export async function closeChrome(chrome) {
  try {
    chrome.child.kill();
  } catch {
    /* ignore */
  }
  await sleep(300);
  try {
    if (chrome.profileDir && fs.existsSync(chrome.profileDir)) {
      fs.rmSync(chrome.profileDir, { recursive: true, force: true });
    }
  } catch {
    /* ignore */
  }
}

export async function clickSelector(cdp, selector, { index = 0 } = {}) {
  return evalJs(
    cdp,
    `(() => {
      const els = [...document.querySelectorAll(${JSON.stringify(selector)})];
      const el = els[${index}];
      if (!el) return { ok: false, reason: 'not found', count: els.length };
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return { ok: false, reason: 'zero rect' };
      el.scrollIntoView({ block: 'center', inline: 'center' });
      el.click();
      return { ok: true, text: (el.textContent || '').trim().replace(/\\s+/g, ' ').slice(0, 80), tag: el.tagName, rect: { x: r.x, y: r.y, w: r.width, h: r.height } };
    })()`
  );
}