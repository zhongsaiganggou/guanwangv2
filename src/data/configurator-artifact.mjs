// configurator-artifact.mjs - 构建期加载器：把已验收的 C12 配置器（v7 单文件产物）拆成可承载于新页面的两部分。
//
// 输入是验收锁定的两个文件（src/c12/v7/index.html + src/c12/v7/bundle.js），不做任何手工改写。
// 三条硬约束，任何一条不成立都让构建直接失败 —— 配置器内容一旦漂移，配置器页与首页板块就同时失效，
// 这种失败必须以构建失败暴露，不允许静默降级成"看起来还在"：
//   1. 两个源文件的 sha256 必须等于验收锁定值（C12_PINS）；
//   2. body 内联的 bundle 必须与 bundle.js 字节完全一致，替换成外链后内容零丢失；
//   3. 页面依赖的 DOM 锚点（#stage / #ctaReview / #ctaQuote / #legacyNotice）必须存在。
//
// 为什么替换内联脚本：内联 640KB 会让两个页面各自背一份无法缓存的 JS；外链 /c12/bundle.js
// 可走 public/_headers 的长缓存，且 HTML 只剩 CSS + 标记（约 34KB）。

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

export const C12_PINS = Object.freeze({
  indexHtml: '1dd2e285519d34390f1b04831e8b704e572e4ccf69529fbeae8e9b989e14fc6f', // v11（2026-12-18：派生量双语+去内部键名 / 图纸标题栏身份 ZS-SCHEME-0001 / 精度统一 / 导出中性文件名 / BOM 身份列）
  bundle: '9b8dc2d4701501d2b26f9c96b067090e711900fd9d216e1160addf5c37691a1f', // v11
});

const HERE = dirname(fileURLToPath(import.meta.url));
/**
 * 仓库根必须在构建期解析：Astro 会把本模块打包进 dist/chunks/，那时 import.meta.url 指向 dist，
 * 用它拼路径会去找 dist/c12/v7/index.html（2026-12-18 实测就是在这里构建失败的）。
 * 因此以 cwd 为准，并用两个哨兵文件确认，避免 cwd 不在仓库根时静默读到空路径。
 */
function resolveRepoRoot() {
  const candidates = [process.cwd(), join(HERE, '..', '..'), join(HERE, '..', '..', '..')];
  for (const dir of candidates) {
    if (existsSync(join(dir, 'src', 'c12', 'v7', 'index.html')) && existsSync(join(dir, 'astro.config.mjs'))) {
      return dir;
    }
  }
  throw new Error('[c12-artifact] 无法定位仓库根（找不到 src/c12/v7/index.html）；请在仓库根运行构建');
}
const REPO_ROOT = resolveRepoRoot();
export const C12_V7_DIR = join(REPO_ROOT, 'src', 'c12', 'v7');

/** 外链 bundle 的站点内路径（页面里写进 <script src>，同时决定 public 下的落盘位置） */
export const C12_BUNDLE_URL_PATH = '/c12/bundle.js';
export const C12_BUNDLE_PUBLIC_PATH = join(REPO_ROOT, 'public', 'c12', 'bundle.js');

/**
 * 内联 bundle 的定位锚点 = 源码常量 "zs-param@2.0-joint"。
 * 不能用 `var Dn=` 这类压缩变量名做锚点：2026-12-18 文案修订后 esbuild 把它重命名成 Nn，
 * 硬编码标记直接失配（构建报"找不到内联 bundle"）。版本字符串来自源码字面量，压缩不会改写。
 * 定位之后仍然做字节全等校验，锚点只负责找位置，不承担正确性。
 */
const INLINE_BUNDLE_ANCHOR = Buffer.from('"zs-param@2.0-joint"');
const SCRIPT_OPEN = '<script>';
const SCRIPT_CLOSE = '</script>';

/** body 内必须存在的锚点（缺任一，配置器页 3D / CTA / 兜底面板就会静默失效） */
const REQUIRED_ANCHORS = ['id="stage"', 'id="ctaReview"', 'id="ctaQuote"', 'id="legacyNotice"', 'id="panelBtn"'];

function fail(message) {
  throw new Error(`[c12-artifact] ${message}`);
}

function sha256(buffer) {
  return createHash('sha256').update(buffer).digest('hex');
}

/** 读取 bundle 并校验锁定哈希；vendor-configurator 与页面构建共用这一份读取逻辑 */
export function readC12Bundle() {
  const file = join(C12_V7_DIR, 'bundle.js');
  if (!existsSync(file)) fail(`缺少 ${file}，无法构建配置器页面`);
  const buffer = readFileSync(file);
  const got = sha256(buffer);
  if (got !== C12_PINS.bundle) {
    fail(`bundle.js sha256 漂移：期望 ${C12_PINS.bundle}，实际 ${got}。配置器源码未经重新验收不得替换。`);
  }
  return buffer;
}

/**
 * 幂等地把锁定 bundle 同步到 public/c12/bundle.js。
 * 构建链里的 tools/vendor-configurator.mjs 会先跑一次（保证 astro build 拷进 dist）；
 * 这里再兜一次，是为了 dev/单页构建时 public 下也有该文件可被服务。
 */
export function syncBundleToPublic() {
  const buffer = readC12Bundle();
  const want = sha256(buffer);
  let need = true;
  if (existsSync(C12_BUNDLE_PUBLIC_PATH)) {
    need = sha256(readFileSync(C12_BUNDLE_PUBLIC_PATH)) !== want;
  }
  if (need) {
    mkdirSync(dirname(C12_BUNDLE_PUBLIC_PATH), { recursive: true });
    writeFileSync(C12_BUNDLE_PUBLIC_PATH, buffer);
  }
  return { path: C12_BUNDLE_PUBLIC_PATH, sha256: want, bytes: buffer.length };
}

let cached = null;

/**
 * 解析 v7 产物为 { css, body }。
 * css  = <style> 内的全部样式（全部规则已由源项目收敛在 .zs-c12 作用域下）；
 * body = <body class="zs-c12"> 内的全部标记与脚本，末尾的内联 bundle 已换成外链。
 */
export function loadC12Artifact() {
  if (cached) return cached;

  const indexFile = join(C12_V7_DIR, 'index.html');
  if (!existsSync(indexFile)) fail(`缺少 ${indexFile}，无法构建配置器页面`);

  const html = readFileSync(indexFile);
  const indexSha = sha256(html);
  if (indexSha !== C12_PINS.indexHtml) {
    fail(`index.html sha256 漂移：期望 ${C12_PINS.indexHtml}，实际 ${indexSha}。配置器源码未经重新验收不得替换。`);
  }

  const bundle = readC12Bundle();

  // ---- head 里的样式 ----
  const styleOpen = html.indexOf('<style>');
  const styleClose = html.indexOf('</style>');
  if (styleOpen < 0 || styleClose <= styleOpen) fail('index.html 中找不到 <style>…</style>');
  const css = html.subarray(styleOpen + '<style>'.length, styleClose).toString('utf8');
  if (!css.includes('.zs-c12')) fail('样式未收敛在 .zs-c12 作用域下，不得嵌入其他页面');

  // ---- body ----
  const bodyOpen = html.indexOf('<body');
  const bodyTagEnd = html.indexOf('>', bodyOpen);
  const bodyClose = html.indexOf('</body>');
  if (bodyOpen < 0 || bodyTagEnd < 0 || bodyClose <= bodyTagEnd) fail('index.html 中找不到 body 边界');
  const bodyTag = html.subarray(bodyOpen, bodyTagEnd + 1).toString('utf8');
  if (bodyTag !== '<body class="zs-c12">') fail(`body 开标签不符合预期：${bodyTag}`);

  const bodyStart = bodyTagEnd + 1;
  const bodyInner = html.subarray(bodyStart, bodyClose);

  // ---- 内联 bundle → 外链 ----
  const anchorAt = bodyInner.lastIndexOf(INLINE_BUNDLE_ANCHOR);
  if (anchorAt < 0) fail('body 中找不到版本锚点 "zs-param@2.0-joint"，结构与验收版本不一致');
  const scriptOpenAt = bodyInner.lastIndexOf(Buffer.from(SCRIPT_OPEN), anchorAt);
  if (scriptOpenAt < 0) fail('版本锚点之前没有 <script> 开标签，无法定位内联 bundle');
  const inlineStart = scriptOpenAt + SCRIPT_OPEN.length;
  const inlineEnd = bodyInner.indexOf(Buffer.from(SCRIPT_CLOSE), anchorAt);
  if (inlineEnd < 0) fail('内联 bundle 缺少 </script> 收口');
  const inlineScript = bodyInner.subarray(inlineStart, inlineEnd);
  if (inlineScript.length !== bundle.length || !inlineScript.equals(bundle)) {
    fail(`内联脚本与 bundle.js 不一致（内联 ${inlineScript.length}B / bundle ${bundle.length}B），替换会丢代码`);
  }

  const bodyOut =
    bodyInner.subarray(0, scriptOpenAt).toString('utf8') +
    // onerror 兜底：外链形态下 bundle 下载失败要立刻弹老设备提示，不能等 15 s 定时器
    `<script src="${C12_BUNDLE_URL_PATH}" onerror="window.__zsLegacyFallback&amp;&amp;window.__zsLegacyFallback()"></script>` +
    bodyInner.subarray(inlineEnd + SCRIPT_CLOSE.length).toString('utf8');

  for (const anchor of REQUIRED_ANCHORS) {
    if (!bodyOut.includes(anchor)) fail(`门禁：body 缺少必需锚点 ${anchor}`);
  }

  const synced = syncBundleToPublic();

  cached = {
    css,
    body: bodyOut,
    indexSha,
    bundleSha: synced.sha256,
    bundleUrlPath: C12_BUNDLE_URL_PATH,
    metrics: {
      cssBytes: Buffer.byteLength(css, 'utf8'),
      bodyBytes: Buffer.byteLength(bodyOut, 'utf8'),
      inlineBundleBytes: inlineScript.length,
      bundleBytes: bundle.length,
    },
  };
  return cached;
}
