#!/usr/bin/env node
/**
 * tools/check-en-cjk.mjs — EN 页面中日韩字符门禁（2026-12-21 组长裁定：改写、不删）
 *
 * 背景：旧版 tools/check-shell-cjk.mjs 除了扫 EN 页面残留中文，还绑定了
 * src/data/configurator-artifact.mjs 与「例外词必须逐条出现」的强约束。C12 v7 产物
 * 随换装分支一起下线，那个模块已经不在了；但「EN 页面上不许残留中文」这道闸必须留下，
 * 否则英文落地页里混进一句中文没有任何东西会拦住。
 *
 * 作用域（本轮实测依据）：整文件扫描在本站不可用——全站共享外壳（_layout / Header /
 * JSON-LD legalName / 语言切换 aria-label / 构建期内联的代码注释）本身就带中文，
 * 未改动的 EN 页同样命中（en/about、en/products 各上百处）。所以闸门只判**本页自有内容**：
 *   · <main> 内文（本轮落地页正文、H1、按钮、面包屑、eyebrow）
 *   · <title> 与 <meta name="description">
 * 扫之前先剔除 HTML 注释与全部 <script>（含 JSON-LD）。共享外壳的中文另作计数打印，
 * 只记录、不判失败，避免用「外壳本来就有中文」把门禁变成永远红的摆设。
 *
 * 允许词（白名单）：中赛钢构 / 中文 / 中 —— 中文站名与语言切换词在 EN 语境里是刻意的。
 */
import { readFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const TARGET = path.join(ROOT, 'dist', 'en', 'configurator', 'index.html');

/** 刻意保留的中文片段（先剔除再判定） */
const ALLOWED = ['中赛钢构', '中文', '中'];

/** CJK 统一表意文字 + 假名 + 谚文 */
const CJK = /[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uFF66-\uFF9F]/g;

const strip = (s) =>
  s
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');

function countCjk(s) {
  const m = s.match(CJK);
  return m ? m.length : 0;
}

function collectHits(label, text, hits) {
  text.split('\n').forEach((line, i) => {
    CJK.lastIndex = 0;
    let m;
    while ((m = CJK.exec(line))) {
      const col = m.index + 1;
      hits.push({
        label,
        line: i + 1,
        col,
        char: m[0],
        text: line.slice(Math.max(0, m.index - 40), m.index + 40).trim(),
      });
    }
  });
}

async function main() {
  try {
    await access(TARGET);
  } catch {
    console.error(`[check-en-cjk] FAIL 找不到构建产物：${path.relative(ROOT, TARGET)}`);
    process.exit(1);
  }

  const raw = await readFile(TARGET, 'utf8');
  const cleaned = strip(raw);

  const mainMatch = cleaned.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  if (!mainMatch) {
    console.error('[check-en-cjk] FAIL 页面里找不到 <main> 区块，作用域无法确定');
    process.exit(1);
  }
  const titleMatch = cleaned.match(/<title>([\s\S]*?)<\/title>/i);
  const descMatch = cleaned.match(/<meta\s+name="description"\s+content="([^"]*)"/i);

  const scopes = [
    ['main', mainMatch[1]],
    ['title', titleMatch ? titleMatch[1] : ''],
    ['description', descMatch ? descMatch[1] : ''],
  ];

  const hits = [];
  for (const [label, body] of scopes) {
    let scored = body;
    for (const word of ALLOWED) scored = scored.split(word).join('');
    collectHits(label, scored, hits);
  }

  const fullPageCjk = countCjk(cleaned);
  const note = `共享外壳中日韩字符 ${fullPageCjk} 处（未改动 EN 页同样存在，不计入判定）`;

  if (hits.length) {
    console.error(`[check-en-cjk] FAIL ${path.relative(ROOT, TARGET)} 本页自有内容命中 ${hits.length} 处中日韩字符`);
    for (const h of hits.slice(0, 20)) {
      console.error(`  ${h.label} L${h.line}:${h.col}  '${h.char}'  …${h.text}…`);
    }
    if (hits.length > 20) console.error(`  …另有 ${hits.length - 20} 处未列出`);
    console.error(`  [check-en-cjk] ${note}`);
    process.exit(1);
  }

  console.log(
    `[check-en-cjk] PASS ${path.relative(ROOT, TARGET)} 本页自有内容（main / title / description）无中日韩字符残留` +
      `（允许词：${ALLOWED.join(' / ')}）；${note}`
  );
}

main().catch((err) => {
  console.error('[check-en-cjk] ERROR', err);
  process.exit(1);
});
