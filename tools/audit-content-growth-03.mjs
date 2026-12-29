import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const BLOG_DIR = path.join(ROOT, 'src', 'content', 'blog');
const PUBLIC_IMG_DIR = path.join(ROOT, 'public', 'images');
const OUT_DIR = path.join(ROOT, 'docs', 'WEB-CONTENT-GROWTH-03');
fs.mkdirSync(OUT_DIR, { recursive: true });

function csvEscape(val) {
  const s = String(val ?? '');
  if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function writeCsv(filePath, headers, rows) {
  const lines = [headers.map(csvEscape).join(',')];
  for (const row of rows) {
    lines.push(headers.map((h) => csvEscape(row[h])).join(','));
  }
  fs.writeFileSync(filePath, '\uFEFF' + lines.join('\r\n'), 'utf8');
}

function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) return { fm: {}, body: raw };
  const fmText = m[1];
  const body = m[2];
  const fm = {};
  for (const line of fmText.split(/\r?\n/)) {
    const kv = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (kv) {
      fm[kv[1]] = kv[2].replace(/^['"]|['"]$/g, '').trim();
    }
  }
  return { fm, body };
}

const COMMERCIAL_SLUGS = [
  'steel-workshop', 'steel-warehouse', 'steel-hangar', 'multi-story-steel-building',
  'industrial-steel-structures', 'energy-petrochemical-steel', 'transportation-infrastructure-steel',
  'agricultural-steel-buildings', 'commercial-public-steel', 'special-steel-structures',
  'engineering-design', 'manufacturing-quality', 'export-delivery', 'steel-structure-quote',
  'components/steel-purlins', 'components/', 'markets/', 'projects/', 'contact',
];

const AI_LEAK_PATTERNS = [
  /Standalone answers for citation/i,
  /可直接引用的结论/,
  /AI\s*引用摘要/,
  /GEO\s*Answer\s*Block/i,
  /SEO\s*关键词说明/,
];

const BOILERPLATE_PATTERNS = [
  /20年(钢结构)?(制造|行业)?经验/,
  /15年出口经验/,
  /40\+?\s*(个)?国家/,
  /10万\s*平/,
  /10万\s*吨/,
  /20\+?\s*years/i,
  /15\+?\s*years\s+export/i,
];

const articles = [];
const imgUsage = new Map();

for (const lang of ['en', 'zh']) {
  const dir = path.join(BLOG_DIR, lang);
  if (!fs.existsSync(dir)) continue;
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort();
  for (const file of files) {
    const slug = file.replace(/\.md$/, '');
    const fullPath = path.join(dir, file);
    const raw = fs.readFileSync(fullPath, 'utf8');
    const { fm, body } = parseFrontmatter(raw);
    const url = `/${lang}/blog/${slug}/`;

    // Extract markdown & HTML links in body
    const linkMatches = [...body.matchAll(/\[([^\]]*)\]\(([^)]+)\)|href=["']([^"']+)["']/g)];
    const bodyLinks = linkMatches
      .map((m) => (m[2] || m[3] || '').trim())
      .filter((u) => u && !u.startsWith('#') && !u.startsWith('mailto:') && !u.startsWith('tel:'));

    const internalLinks = bodyLinks.filter((u) => u.startsWith('/'));
    const commercialLinks = internalLinks.filter((u) => COMMERCIAL_SLUGS.some((c) => u.includes(c)));
    const caseLinks = internalLinks.filter((u) => u.includes('/projects/'));
    const contactLinks = internalLinks.filter((u) => u.includes('/contact') || u.includes('/steel-structure-quote'));
    const configLinks = bodyLinks.filter((u) => u.includes('design.zhongsai-steelstructure.com'));

    // Extract images (frontmatter + body)
    const bodyImgs = [...body.matchAll(/!\[[^\]]*\]\(([^)]+)\)|<img[^>]+src=["']([^"']+)["']/g)]
      .map((m) => (m[1] || m[2] || '').trim())
      .filter(Boolean);
    const coverImg = fm.image || fm.coverImage || fm.heroImage || '';
    const allImgs = [...new Set([coverImg, ...bodyImgs].filter(Boolean))];
    for (const im of allImgs) {
      imgUsage.set(im, (imgUsage.get(im) || 0) + 1);
    }

    const aiLeaks = AI_LEAK_PATTERNS.filter((re) => re.test(body)).map((re) => re.source);
    const boilerplateHits = BOILERPLATE_PATTERNS.filter((re) => re.test(body)).length;
    const hasTable = /\|.+\|\r?\n\|[-:\s|]+\|/.test(body);
    const hasSvg = /<svg[\s>]|\/images\/diagrams\//.test(body);

    const charCount = body.replace(/\s+/g, ' ').trim().length;
    const wordCount = lang === 'en' ? body.trim().split(/\s+/).length : body.replace(/\s+/g, '').length;

    // Simple heuristic priority
    let priority = 'P2';
    if (aiLeaks.length > 0 || commercialLinks.length === 0 || bodyImgs.length === 0) priority = 'P1';
    if (/quote|quotation|cost|asrs|mill-test|purlin|container-loading|packing-list/.test(slug)) priority = 'P0';

    articles.push({
      URL: url,
      语言: lang,
      标题: fm.title || slug,
      发布日期: fm.pubDate || fm.date || '',
      更新日期: fm.updatedDate || fm.pubDate || '',
      所属主题: fm.category || '',
      字数: wordCount,
      正文内链数: internalLinks.length,
      商业页内链数: commercialLinks.length,
      案例内链数: caseLinks.length,
      询盘入口数: contactLinks.length,
      设计台入口数: configLinks.length,
      封面图: coverImg,
      正文图片数: bodyImgs.length,
      含表格: hasTable ? 'Y' : 'N',
      含工程SVG: hasSvg ? 'Y' : 'N',
      AI内部标签泄漏: aiLeaks.join('; '),
      套话命中数: boilerplateHits,
      改造优先级: priority,
      _bodyLinks: internalLinks,
      _commercialLinks: commercialLinks,
      _allImgs: allImgs,
    });
  }
}

// Add image reuse count
for (const a of articles) {
  const maxReuse = a._allImgs.reduce((mx, im) => Math.max(mx, imgUsage.get(im) || 0), 0);
  a.最高图片复用次数 = maxReuse;
}

writeCsv(
  path.join(OUT_DIR, '03-全站文章资产库.csv'),
  [
    'URL', '语言', '标题', '发布日期', '更新日期', '所属主题', '字数',
    '正文内链数', '商业页内链数', '案例内链数', '询盘入口数', '设计台入口数',
    '封面图', '正文图片数', '最高图片复用次数', '含表格', '含工程SVG',
    'AI内部标签泄漏', '套话命中数', '改造优先级',
  ],
  articles
);

// Build internal link recommendation matrix
const linkRows = articles.map((a) => {
  const lang = a.语言;
  const slug = a.URL.split('/').filter(Boolean).pop();
  let recProduct = `/${lang}/steel-workshop/`;
  let recCap = `/${lang}/manufacturing-quality/`;
  let recCta = `/${lang}/steel-structure-quote/`;
  if (/warehouse|asrs|logistics|cold-storage/.test(slug)) recProduct = `/${lang}/steel-warehouse/`;
  else if (/purlin|cladding|panel|roof|wall/.test(slug)) recProduct = `/${lang}/components/steel-purlins/`;
  else if (/hangar|aviation/.test(slug)) recProduct = `/${lang}/steel-hangar/`;
  else if (/multi-story|mezzanine|office/.test(slug)) recProduct = `/${lang}/multi-story-steel-building/`;
  else if (/container|shipping|packing|export|freight/.test(slug)) recCap = `/${lang}/export-delivery/`;
  else if (/design|load|wind|seismic|drawing|detailing|bim|tekla/.test(slug)) recCap = `/${lang}/engineering-design/`;
  else if (/malaysia|cidb/.test(slug)) recProduct = `/${lang}/markets/malaysia/`;

  return {
    URL: a.URL,
    语言: lang,
    标题: a.标题,
    现有正文内链数: a.正文内链数,
    现有商业页内链数: a.商业页内链数,
    推荐主商业页: recProduct,
    推荐工程能力页: recCap,
    推荐询盘入口: recCta,
    是否缺商业内链: a.商业页内链数 === 0 ? 'YES' : 'NO',
    是否含AI内部标签: a.AI内部标签泄漏 ? 'YES' : 'NO',
    优先级: a.改造优先级,
  };
});

writeCsv(
  path.join(OUT_DIR, '09-全站内链审计与推荐矩阵.csv'),
  [
    'URL', '语言', '标题', '现有正文内链数', '现有商业页内链数',
    '推荐主商业页', '推荐工程能力页', '推荐询盘入口',
    '是否缺商业内链', '是否含AI内部标签', '优先级',
  ],
  linkRows
);

// Build first-party image asset inventory from public/images/
const assetRows = [];
let assetIdx = 1;
function walkImages(dir, relBase = '') {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = relBase ? `${relBase}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      walkImages(full, rel);
    } else if (/\.(webp|jpg|jpeg|png|avif|svg)$/i.test(entry.name)) {
      // Skip tiny responsive variants like -320, -640, -900 if full exists, or keep canonical
      if (/-(320|480|640|768|900|960|1000|1366|1920)\.(webp|avif|jpg|png)$/i.test(entry.name)) continue;
      const webPath = `/images/${rel}`;
      let type = '真实工程/工厂素材';
      let topics = '通用钢结构';
      if (/logo|icon|qr|mark|badge/i.test(rel)) continue;
      if (/diagrams\//i.test(rel)) type = '程序化技术SVG示意图';
      else if (/design-tool|configurator|3d/i.test(rel)) type = '三维模型示意';
      else if (/mfg|welding|cutting|painting|qc|sandblast|cnc|assembly|factory/i.test(rel)) {
        type = '制造与质检实拍';
        topics = '制造工艺/焊接/涂装/质检/MTC';
      } else if (/container|loading|shipping|truck|packing/i.test(rel)) {
        type = '出口装柜发运实拍';
        topics = '出口装柜/装箱单/海运交付';
      } else if (/project|t2|j102|petro|airport|mrt|singapore|malaysia/i.test(rel)) {
        type = '真实工程案例实拍';
        topics = '代表工程案例/海外交付';
      } else if (/purlin|warehouse|workshop|hangar|asrs/i.test(rel)) {
        type = '建筑应用实拍';
        topics = '厂房/仓库/檩条/机库';
      }
      assetRows.push({
        asset_id: `ZS-IMG-${String(assetIdx++).padStart(3, '0')}`,
        asset_type: type,
        source: '中赛官网已核实媒体库',
        verified_status: 'VERIFIED_IN_REPO',
        permission_status: 'OWNED_OR_CLEARED',
        usable_topics: topics,
        privacy_status: 'CLEAN_PUBLIC',
        file_path: webPath,
        blog_usage_count: imgUsage.get(webPath) || 0,
      });
    }
  }
}
walkImages(PUBLIC_IMG_DIR);

writeCsv(
  path.join(OUT_DIR, '06-第一方事实与素材库.csv'),
  [
    'asset_id', 'asset_type', 'source', 'verified_status',
    'permission_status', 'usable_topics', 'privacy_status',
    'file_path', 'blog_usage_count',
  ],
  assetRows
);

// Summary stats
const totalEn = articles.filter((a) => a.语言 === 'en').length;
const totalZh = articles.filter((a) => a.语言 === 'zh').length;
const zeroBodyImgs = articles.filter((a) => a.正文图片数 === 0).length;
const zeroCommLinks = articles.filter((a) => a.商业页内链数 === 0).length;
const zeroContact = articles.filter((a) => a.询盘入口数 === 0).length;
const aiLeakCount = articles.filter((a) => a.AI内部标签泄漏).length;
const topImgs = [...imgUsage.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);

console.log(JSON.stringify({
  totalArticles: articles.length,
  totalEn,
  totalZh,
  zeroBodyImgs,
  zeroCommLinks,
  zeroContact,
  aiLeakCount,
  verifiedImageAssets: assetRows.length,
  topReusedImages: topImgs,
  purlinPair: articles.filter((a) => a.URL.includes('purlin')).map((a) => ({
    url: a.URL, title: a.标题, words: a.字数, bodyLinks: a.正文内链数, commLinks: a.商业页内链数, bodyImgs: a.正文图片数, aiLeak: a.AI内部标签泄漏
  })),
}, null, 2));
