#!/usr/bin/env node
// tools/check-shell-cjk.mjs — 注入后验门禁：英文页 HTML 里不得残留中文
//
// 背景（N9A）：bundle 是 644 KB 外链，慢网 8 秒才到，期间页面读到的是壳页静态标记，
// 所以「英文页首帧即英文」只能靠构建期注入保证。v12 的断言只看 39 个 data-i18n 节点，
// 兜底块 / <noscript> 段 / 首帧 banner / 单位按钮都不在这 39 个里，中文会静默漏过去。
// 本门禁改看整页：逐文本节点判 CJK，任一命中即构建失败。
//
// 判据与边界：
//   - 只看文本节点：注释、<script>、<style> 不算（它们不是可见文案）。
//   - 属性值不在范围内（aria-label 已由 localizeShellBody 的 data-i18n-aria 断言覆盖）。
//   - 例外清单只允许「等老板拍板」的三项口径，且逐条校验必须命中，清单过期同样失败：
//     顶栏品牌「中赛钢构」、语言切换器「中文」（图签厂名是 bundle 运行时 SVG，不在此页 HTML 里）。
//
// 两道检查：① 注入体（localizeShellBody 的产物，构建期真正写进页面的那一段）；
//          ② 已构建的 dist/en/configurator/index.html（含 Astro 模板自己加的内容，dist 存在时才跑）。
// 第 ② 道必须排在 astro build 之后（package.json build 链里就是那个位置）。

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadC12Artifact, localizeShellBody } from '../src/data/configurator-artifact.mjs';

const CJK_RE = /[\u3400-\u9fff]/;
const SEP = '\u0000';

/** 等老板拍板的例外（EN 侧口径未定，v12.1 不动）。每条都必须真的出现，否则说明清单已过期 */
const ALLOWED = [
  { text: '中赛钢构', reason: '顶栏品牌（EN 侧口径待拍板）' },
  // 运行时语言 chip 的叶子是单字「中」（app.mjs 用 textContent 设，进不了静态 HTML）；
  // 静态页上真出现的「中文」只有 EN 页 <noscript> 里的 /zh/ 切换链接，两者都属语言入口，逐条按字面收
  { text: '中文', reason: 'EN 页 noscript 语言切换链接（待拍板）' },
  // EN 页语言 chip 的静态叶：标的是「切换到的目标语言」，英文页写「中」（构建期定值，不再是首帧 EN 自我指向）
  { text: '中', reason: 'EN 页语言 chip（构建期定值）' },
];

/** 去注释 / 脚本 / 样式，按标签切成文本节点，并解码数字实体（&#x4e2d; 也要判得出中文） */
function textNodes(html) {
  const cleaned = html
    .replace(/<!--[\s\S]*?-->/g, SEP)
    .replace(/<script\b[\s\S]*?<\/script>/gi, SEP)
    .replace(/<style\b[\s\S]*?<\/style>/gi, SEP)
    .replace(/<[^>]*>/g, SEP)
    .replace(/&#x([0-9a-fA-F]+);/g, (m, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (m, dec) => String.fromCodePoint(Number(dec)));
  return cleaned
    .split(SEP)
    .map((s) => s.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
}

function scan(label, html, allowedTexts) {
  const nodes = textNodes(html);
  const allowed = new Set(allowedTexts);
  const used = new Set();
  const bad = [];
  for (const node of nodes) {
    if (!CJK_RE.test(node)) continue;
    if (allowed.has(node)) {
      used.add(node);
      continue;
    }
    bad.push(node.length > 60 ? node.slice(0, 60) + '…' : node);
  }
  if (bad.length) {
    console.error(`FAIL  ${label}: ${bad.length} 个文本节点仍含中文（共 ${nodes.length} 个文本节点）：`);
    for (const b of bad) console.error(`  - ${b}`);
    return false;
  }
  console.log(`PASS  ${label}: ${nodes.length} 个文本节点，非例外中文 0；例外命中 ${used.size}/${allowedTexts.length}（${[...used].join(' / ') || '无'}）`);
  return true;
}

const art = loadC12Artifact();
const enBody = localizeShellBody(art.body, 'en');

let ok = true;
// ① 注入体：只允许「中赛钢构」品牌与语言 chip 的单字「中」（页脚的语言切换链接是 Astro 模板加的，不在产物体内）
ok = scan('注入体 EN body', enBody, ['中赛钢构', '中']) && ok;

// ② 构建产物：整页，例外清单允许两条
const distEn = join(process.cwd(), 'dist', 'en', 'configurator', 'index.html');
if (existsSync(distEn)) {
  // 例外清单必须逐条都在页面上出现，避免「文案改过了、清单还在」的假绿
  const pageHtml = readFileSync(distEn, 'utf8');
  ok = scan('dist/en/configurator/index.html', pageHtml, ALLOWED.map((a) => a.text)) && ok;
  const absent = ALLOWED.map((a) => a.text).filter((t) => !textNodes(pageHtml).includes(t));
  if (absent.length) {
    console.error(`FAIL  例外清单过期：以下条目在 dist EN 页已不存在 —— ${absent.join(' / ')}（文案改过就同步清单）`);
    ok = false;
  }
  const zhPage = join(process.cwd(), 'dist', 'zh', 'configurator', 'index.html');
  if (existsSync(zhPage)) {
    const zhNodes = textNodes(readFileSync(zhPage, 'utf8'));
    console.log(`INFO  dist/zh/configurator/index.html: ${zhNodes.length} 个文本节点（中文页不判 CJK，只作对照）`);
  }
} else {
  console.error('WARN  未找到 dist/en/configurator/index.html：第二道检查跳过（本文件应在 astro build 之后运行）');
}

if (!ok) {
  console.error('\n门禁失败：英文页仍有中文。文案要么进 DICT 走 data-i18n，要么按 data-lang-only 分语言。');
  process.exit(1);
}
console.log('\nSHELL CJK GATE PASSED');
