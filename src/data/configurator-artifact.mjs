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
import SHELL_I18N from './configurator-shell-en.mjs';
import { dirname, join } from 'node:path';

export const C12_PINS = Object.freeze({
  indexHtml: 'aa74741d84fe409498d042c916ba5382d968e7cecf5dcd6a84829e9734f4c1fe', // v12.4（2026-12-19：BOM 容器查询门控 280/260 + 320 档隐藏编号 + DXF \U+ 转义 + 图签品牌收口 + A01–A07 名称与一致性表同词）
  bundle: 'f6379b669ffeed39c3c1b9b1a6668ac67ad5701ef4a92fb23a9bc81d3c35dd78', // v12.4（644,657 B：styles.css 两条 @container 排在基础规则之后；common.mjs dxfAscii；bom.mjs 名称去单位括号）
  // 字节数以这里为唯一来源：验收脚本别再写死数字（v12.3 → v12.4 换包时写死的那处 644554 就是这么红的）。
  bundleBytes: 644657,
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

/* ------------------------------------------------ 壳页 i18n（按 lang 生成注入体） */

const SHELL_KEY_RE = /data-i18n="([^"]+)"/g;
const SHELL_ARIA_RE = /data-i18n-aria="([^"]+)"/g;
const CJK_RE = /[\u3400-\u9fff]/;
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const htmlText = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const htmlAttr = (s) => htmlText(s).replace(/"/g, '&quot;');

/** 壳页实际节点集（34 个文本 + 5 个 aria），按产物 DOM 现场枚举，不写死数量 */
export function collectShellI18nKeys(body) {
  const keys = new Set();
  for (const m of body.matchAll(SHELL_KEY_RE)) keys.add(m[1]);
  for (const m of body.matchAll(SHELL_ARIA_RE)) keys.add(m[1]);
  return [...keys];
}

/* ------------------------------------------------ 按语言丢弃整块（legacyNotice / noscript） */

const LANG_ONLY_OPEN_RE = /<([a-zA-Z][\w.-]*)(\s[^>]*?data-lang-only="(zh|en)"[^>]*?)>/g;
const LANG_ONLY_ATTR_RE = /\sdata-lang-only="(?:zh|en)"/g;

/** 从 openTagStart 之后找到同名标签的配对结束位置（同标签名计数，避免被同名嵌套截断） */
function findElementEnd(html, tagName, openEnd) {
  const re = new RegExp(`<(/?)${tagName}\\b[^>]*>`, 'gi');
  re.lastIndex = openEnd;
  let depth = 1;
  let m;
  while ((m = re.exec(html))) {
    if (m[1] === '/') {
      depth -= 1;
      if (depth === 0) return m.index + m[0].length;
    } else if (!m[0].endsWith('/>')) {
      depth += 1;
    }
  }
  fail(`壳页 ${tagName} 标签未闭合，无法按语言分块`);
}

/**
 * 丢掉不属于 lang 的整块内容（产物里用 data-lang-only="zh|en" 标出）。
 *
 * 为什么必须在构建期丢、而不是运行时按 <html lang> 隐藏：
 * 兜底块和 <noscript> 段所在的场景里 bundle 根本不执行（老设备 / JS 全禁），运行时没有再切换语言的机会；
 * 而英文页 HTML 里只要还留着中文，构建门禁 tools/check-shell-cjk.mjs 就会直接失败——
 * 门禁能过的前提是这一层先把另一种语言真正删掉，不是靠 CSS 遮住。
 */
export function dropForeignLangBlocks(html, lang) {
  // 一次扫描收集所有「不属于 lang」的整块区间，再统一拼接；区间可能重叠（外层块内的内层块），按起点排序后合并
  const ranges = [];
  const re = new RegExp(LANG_ONLY_OPEN_RE.source, 'g');
  let m;
  while ((m = re.exec(html))) {
    if (m[3] === lang) continue; // 保留这块，lastIndex 已推进，继续往后扫
    ranges.push([m.index, findElementEnd(html, m[1], m.index + m[0].length)]);
  }
  let removed = 0;
  let out = html;
  if (ranges.length) {
    ranges.sort((a, b) => a[0] - b[0]);
    const merged = [ranges[0]];
    for (const r of ranges.slice(1)) {
      const last = merged[merged.length - 1];
      if (r[0] < last[1]) last[1] = Math.max(last[1], r[1]);
      else merged.push(r);
    }
    out = '';
    let cursor = 0;
    for (const [start, end] of merged) {
      out += html.slice(cursor, start);
      cursor = end;
      removed += 1;
    }
    out += html.slice(cursor);
  }
  return { body: out.replace(LANG_ONLY_ATTR_RE, ''), removed };
}

/**
 * 把壳页标记按 lang 生成本地化注入体。
 * 英文页首帧就应是英文：bundle 是 644 KB 外链，慢网下要 8 秒才到，
 * 期间若壳页是中文，英文访客开局读的是整页中文（N9A）。
 * 映射来自 DICT（scripts/emit-shell-dict.mjs 生成），不手抄，避免改文案时两处不同步。
 * 两种语言都按 DICT 生成：zh 侧不能留产物里的静态串，否则 DICT.zh 与静态串一旦不同步，
 * 用户看到的就是「首帧一个版本、bundle 起来（applyStaticText 在 init 与切语言时各跑一次）后换成另一版」的跳变。
 * 2026-12-18 实测正是这一处：panel.note 静态串缺「36 m 阈值」一句，DICT.zh 有。
 * 断言：产物里出现的每个键都必须按 lang 齐全；替换后逐个回读，英文侧残留中文即构建失败。
 */
export function localizeShellBody(body, lang) {
  const keys = collectShellI18nKeys(body);
  const missing = keys.filter((k) => !SHELL_I18N[k] || !String(SHELL_I18N[k][lang] || '').trim());
  if (missing.length) {
    fail(`壳页 i18n 键在映射里缺 ${lang}：${missing.join(', ')}（请在源码 DICT 补齐后重跑 emit-shell-dict）`);
  }

  // 先按语言丢掉另一种语言的整块（兜底块 / noscript），再替换 39 个 i18n 节点
  const dropped = dropForeignLangBlocks(body, lang);
  if (dropped.removed === 0) {
    fail(`壳页没有可丢弃的另一种语言块（lang=${lang}）：data-lang-only 标记丢失会让英文页残留中文`);
  }

  let out = dropped.body;
  for (const key of keys) {
    const want = SHELL_I18N[key][lang];
    const k = escRe(key);
    out = out.replace(new RegExp(`(data-i18n="${k}"[^>]*>)([^<]*)(<)`, 'g'), (m, p1, p2, p3) => p1 + htmlText(want) + p3);
    out = out.replace(new RegExp(`(aria-label=")([^"]*)("[^>]*data-i18n-aria="${k}")`, 'g'), (m, p1, p2, p3) => p1 + htmlAttr(want) + p3);
  }

  // 回读：文本节点必须等于该语言的映射值；英文侧另加「不得残留中文」（brand 厂名等非 i18n 节点不在断言范围）
  for (const key of keys) {
    const k = escRe(key);
    const wantText = htmlText(SHELL_I18N[key][lang]);
    for (const m of out.matchAll(new RegExp(`data-i18n="${k}"[^>]*>([^<]*)<`, 'g'))) {
      const got = m[1];
      if (lang === 'en' && CJK_RE.test(got)) fail(`英文壳页仍残留中文：${key} → "${got}"`);
      if (got !== wantText) fail(`壳页文本未按 ${lang} 映射替换：${key} → "${got}"`);
    }
    for (const m of out.matchAll(new RegExp(`aria-label="([^"]*)"[^>]*data-i18n-aria="${k}"`, 'g'))) {
      if (lang === 'en' && CJK_RE.test(m[1])) fail(`英文壳页 aria-label 仍残留中文：${key} → "${m[1]}"`);
      if (m[1] !== htmlAttr(SHELL_I18N[key][lang])) fail(`壳页 aria-label 未按 ${lang} 映射替换：${key}`);
    }
  }

  // 语言 chip 的静态叶：产物写死「EN」（语义是"切换到 EN"），英文页首帧就成了「EN → EN」自我指向。
  // bundle 起来后 applyStaticText 会写「中」，慢网下（644 KB 外链）这段窗口可达数秒。
  // 这里按 lang 在构建期定值，与 shell-dict 同源：zh 页 EN、en 页 中。不加 data-i18n 键——
  // 那会改动 DICT 口径（39 = 34 + 5）并要求重出产物、重锁哈希，而这一处根本不需要 bundle 参与。
  const langBtnWant = lang === 'en' ? '中' : 'EN';
  let langBtnCount = 0;
  out = out.replace(/(<button[^>]*\bid="langBtn"[^>]*>)([^<]*)(<\/button>)/g, (m, p1, p2, p3) => {
    langBtnCount += 1;
    return p1 + langBtnWant + p3;
  });
  if (langBtnCount !== 1) {
    fail(`壳页 #langBtn 静态叶应恰好 1 处，实际 ${langBtnCount} 处（产物结构变了，请同步 configurator-artifact.mjs）`);
  }
  if (!out.includes(`id="langBtn" class="chip" type="button">${langBtnWant}</button>`)) {
    fail(`壳页 #langBtn 未按 ${lang} 定值（期望静态叶「${langBtnWant}」）`);
  }
  return out;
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
