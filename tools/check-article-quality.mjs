import fs from 'node:fs';
import path from 'node:path';

/**
 * Reusable article quality gate for manual edits and future auto-publishing pipelines.
 * Usage:
 *   node tools/check-article-quality.mjs [optional-file-or-slug...]
 */
const ROOT = process.cwd();
const BLOG_DIR = path.join(ROOT, 'src', 'content', 'blog');
const PUBLIC_DIR = path.join(ROOT, 'public');

const BANNED_PUBLIC_PATTERNS = [
  { name: 'AI prompt leak (Standalone answers for citation)', re: /Standalone answers for citation/i },
  { name: 'AI prompt leak (可直接引用的结论)', re: /可直接引用的结论/ },
  { name: 'AI prompt leak (AI引用摘要)', re: /AI\s*引用摘要/ },
  { name: 'Legacy phone number', re: /131[\s-]?9200[\s-]?7378|8613192007378/ },
  { name: 'Self-distancing cert disclaimer', re: /非中赛自身证书|非深圳市中赛钢结构进出口有限公司自身证书/ },
  { name: 'Prohibited "own factory" phrasing', re: /\bown factory\b|自有工厂/i },
];

const targetArgs = process.argv.slice(2);
const files = [];
for (const lang of ['en', 'zh']) {
  const dir = path.join(BLOG_DIR, lang);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.md'))) {
    const rel = path.join('src', 'content', 'blog', lang, f);
    if (targetArgs.length === 0 || targetArgs.some((a) => rel.includes(a) || f.includes(a))) {
      files.push({ lang, file: f, full: path.join(dir, f), rel });
    }
  }
}

let errors = 0;
let warnings = 0;

for (const item of files) {
  const raw = fs.readFileSync(item.full, 'utf8');
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  const body = m ? m[2] : raw;

  // 1. Check banned public strings
  for (const rule of BANNED_PUBLIC_PATTERNS) {
    if (rule.re.test(body)) {
      console.error(`[FAIL] ${item.rel}: ${rule.name}`);
      errors++;
    }
  }

  // 2. Check image existence & non-empty alt
  const imgMatches = [...body.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)];
  for (const im of imgMatches) {
    const alt = im[1].trim();
    const src = im[2].trim();
    if (!alt) {
      console.warn(`[WARN] ${item.rel}: empty alt on ${src}`);
      warnings++;
    }
    if (src.startsWith('/')) {
      const diskPath = path.join(PUBLIC_DIR, src.replace(/^\//, ''));
      if (!fs.existsSync(diskPath)) {
        console.error(`[FAIL] ${item.rel}: missing image on disk -> ${src}`);
        errors++;
      }
    }
  }

  // 3. Check cross-language internal link mistakes
  const otherLang = item.lang === 'en' ? '/zh/' : '/en/';
  const links = [...body.matchAll(/\[[^\]]*\]\((\/[^)]+)\)/g)].map((x) => x[1]);
  for (const l of links) {
    if (l.startsWith(otherLang)) {
      console.error(`[FAIL] ${item.rel}: wrong language internal link -> ${l}`);
      errors++;
    }
  }
}

console.log(`Checked ${files.length} articles: ${errors} errors, ${warnings} warnings.`);
if (errors > 0) process.exit(1);
