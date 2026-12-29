import fs from 'node:fs';
import path from 'node:path';

/**
 * Patches all leaking blog articles (0 body images, 0 commercial links, or 0 inquiry links)
 * by injecting a topic-matched bilingual engineering SVG + verified first-party photo +
 * natural commercial product/capability links + stage-matched inquiry CTA.
 */
const ROOT = process.cwd();
const BLOG_DIR = path.join(ROOT, 'src', 'content', 'blog');
const PUBLIC_DIR = path.join(ROOT, 'public');

const COMMERCIAL_SLUGS = [
  'steel-workshop', 'steel-warehouse', 'steel-hangar', 'multi-story-steel-building',
  'industrial-steel-structures', 'energy-petrochemical-steel', 'transportation-infrastructure-steel',
  'agricultural-steel-buildings', 'commercial-public-steel', 'special-steel-structures',
  'engineering-design', 'manufacturing-quality', 'export-delivery', 'steel-structure-quote',
  'components/steel-purlins', 'components/', 'markets/', 'projects/', 'contact',
];

function assertImg(webPath) {
  const disk = path.join(PUBLIC_DIR, webPath.replace(/^\//, ''));
  if (!fs.existsSync(disk)) throw new Error(`Missing image on disk: ${webPath}`);
}

function pickTopicPack(slug, lang) {
  const zh = lang === 'zh';
  if (/cost|price|budget|quot|rfq|bid|estimat/.test(slug)) {
    return {
      svg: `/images/diagrams/steel-building-cost-drivers-${lang}.svg`,
      svgAlt: zh ? '钢结构厂房造价五大核心影响变量示意图' : 'Five primary cost drivers affecting steel building budgets',
      photo: '/images/home-exp/v2/sol-workshop.avif',
      photoAlt: zh ? '工业钢结构厂房与桥式行车梁实拍' : 'Industrial steel workshop interior with overhead crane beams',
      productLink: zh ? '[钢结构厂房方案](/zh/steel-workshop/)' : '[Steel Workshop Solutions](/en/steel-workshop/)',
      capLink: zh ? '[钢结构报价单阅读指南](/zh/blog/steel-structure-quotation-reading-guide/)' : '[Steel Structure Quotation Reading Guide](/en/blog/steel-structure-quotation-reading-guide/)',
      h2: zh ? '工程造价与供货边界速览' : 'Budget Drivers & Commercial Scope Alignment',
    };
  }
  if (/container|shipping|export|freight|port|customs|packing|unloading/.test(slug)) {
    return {
      svg: `/images/diagrams/export-container-loading-flow-${lang}.svg`,
      svgAlt: zh ? '钢结构出口装箱单与集装箱配载交付流程图' : 'Export steel structure packing list and container loading workflow',
      photo: '/images/home-exp/container-loading-310_web-900.webp',
      photoAlt: zh ? '中赛制造基地钢结构构件装柜实拍' : 'Steel structure components loaded into export shipping containers',
      productLink: zh ? '[出口交付与海运服务](/zh/export-delivery/)' : '[Export Delivery & Sea Freight](/en/export-delivery/)',
      capLink: zh ? '[制造与质量控制](/zh/manufacturing-quality/)' : '[Manufacturing & Quality Control](/en/manufacturing-quality/)',
      h2: zh ? '出口配载与海运交付衔接' : 'Export Containerization & Delivery Coordination',
    };
  }
  if (/weld|paint|coat|galvan|corrosion|blast|qc|inspect|mtc|steel-grade|bolt|fabricat/.test(slug)) {
    return {
      svg: `/images/diagrams/drawing-to-fabrication-flow-${lang}.svg`,
      svgAlt: zh ? '从工程深化图纸到车间制造交付五步流程图' : 'Five-step workflow from engineering drawings to shop fabrication',
      photo: '/images/home-exp/mfg-3-qc-900.webp',
      photoAlt: zh ? '中赛制造基地出厂前钢结构质量检验实拍' : 'Steel fabrication quality inspection inside ZhongSai manufacturing base',
      productLink: zh ? '[制造与质量控制体系](/zh/manufacturing-quality/)' : '[Manufacturing & Quality Control](/en/manufacturing-quality/)',
      capLink: zh ? '[工程深化设计能力](/zh/engineering-design/)' : '[Engineering & Detailing Capabilities](/en/engineering-design/)',
      h2: zh ? '车间制造与质量控制链路' : 'Shop Fabrication & Quality Control Chain',
    };
  }
  if (/warehouse|logistics|cold|asrs|dock|storage/.test(slug)) {
    return {
      svg: `/images/diagrams/workshop-column-grid-span-${lang}.svg`,
      svgAlt: zh ? '工业仓储建筑平面柱网、跨度与柱距排布示意图' : 'Industrial warehouse column grid, clear span and bay spacing schematic',
      photo: '/images/home-exp/v2/sol-warehouse.avif',
      photoAlt: zh ? '大跨度钢结构物流仓库外景实拍' : 'Large-span steel warehouse exterior for logistics operations',
      productLink: zh ? '[钢结构仓库方案](/zh/steel-warehouse/)' : '[Steel Warehouse Solutions](/en/steel-warehouse/)',
      capLink: zh ? '[工程深化设计](/zh/engineering-design/)' : '[Engineering Design](/en/engineering-design/)',
      h2: zh ? '柱网规划与仓储建筑交付衔接' : 'Column Grid Planning & Warehouse Delivery',
    };
  }
  if (/truss|hangar|span|portal|frame|crane|mezzanine|multi-stor|seismic|wind|load|design|detailing|tekla|bim/.test(slug)) {
    return {
      svg: `/images/diagrams/portal-frame-vs-truss-${lang}.svg`,
      svgAlt: zh ? '门式刚架与钢桁架结构形式对比示意图' : 'Portal frame versus steel truss structural system comparison schematic',
      photo: '/images/home-exp/fct-3-assembly-900.webp',
      photoAlt: zh ? '中赛制造基地钢结构主构件组立加工实拍' : 'Primary structural steel fabrication and assembly inside ZhongSai manufacturing base',
      productLink: zh ? '[工程深化与结构设计](/zh/engineering-design/)' : '[Engineering & Structural Design](/en/engineering-design/)',
      capLink: zh ? '[钢结构厂房方案](/zh/steel-workshop/)' : '[Steel Workshop Solutions](/en/steel-workshop/)',
      h2: zh ? '结构选型与深化制造衔接' : 'Structural Selection & Detailing Handover',
    };
  }
  // Default: Inquiry path + real manufacturing photo
  return {
    svg: `/images/diagrams/inquiry-path-drawing-vs-concept-${lang}.svg`,
    svgAlt: zh ? '钢结构项目双路径询盘指引：已有图纸与尚未出图对接流程' : 'Two inquiry paths for steel structure projects: ready drawings versus early concept stage',
    photo: '/images/home-exp/mfg-1-cnc-cutting-900.webp',
    photoAlt: zh ? '中赛制造基地数控切割加工实拍' : 'CNC steel plate cutting inside ZhongSai manufacturing base',
    productLink: zh ? '[钢结构厂房方案](/zh/steel-workshop/)' : '[Steel Workshop Solutions](/en/steel-workshop/)',
    capLink: zh ? '[制造与质量控制](/zh/manufacturing-quality/)' : '[Manufacturing & Quality](/en/manufacturing-quality/)',
    h2: zh ? '项目对接与工程交付参考' : 'Engineering Scope & Project Inquiry Path',
  };
}

let patchedCount = 0;
const patchedUrls = [];

for (const lang of ['en', 'zh']) {
  const dir = path.join(BLOG_DIR, lang);
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort()) {
    const slug = file.replace(/\.md$/, '');
    const fullPath = path.join(dir, file);
    let raw = fs.readFileSync(fullPath, 'utf8');
    const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
    if (!m) continue;
    const body = m[2];

    const bodyImgs = [...body.matchAll(/!\[[^\]]*\]\(([^)]+)\)|<img[^>]+src=["']([^"']+)["']/g)];
    const links = [...body.matchAll(/\[[^\]]*\]\((\/[^)]+)\)|href=["'](\/[^"']+)["']/g)].map((x) => x[1] || x[2]);
    const commLinks = links.filter((u) => COMMERCIAL_SLUGS.some((c) => u.includes(c)));
    const ctaLinks = links.filter((u) => u.includes('/contact') || u.includes('/steel-structure-quote'));

    const needsImg = bodyImgs.length === 0;
    const needsComm = commLinks.length === 0;
    const needsCta = ctaLinks.length === 0;
    if (!needsImg && !needsComm && !needsCta) continue;

    const pack = pickTopicPack(slug, lang);
    assertImg(pack.svg);
    assertImg(pack.photo);

    const zh = lang === 'zh';
    const block = zh
      ? `
## ${pack.h2}

![${pack.svgAlt}](${pack.svg})

*图示说明：工程概念示意，非正式施工图；实际结构选型、用钢量与交付周期需结合项目图纸、当地荷载规范与发运条件确认。*

在项目深化与制造阶段，可结合查看中赛的${pack.productLink}、${pack.capLink}与[海外代表工程案例](/zh/projects/)，提前对齐构件标准与交付边界。

![${pack.photoAlt}](${pack.photo})

> **需要工程师协助复核方案或核价？** 已有图纸或 BOQ 可直接前往[钢结构在线报价与图纸上传页](/zh/steel-structure-quote/)提交资料；仅有地块尺寸与用途也可通过[联系我们](/zh/contact/)或[3D 钢结构建筑配置器](https://design.zhongsai-steelstructure.com/workbench?lang=zh)获取初步参考。
`
      : `
## ${pack.h2}

![${pack.svgAlt}](${pack.svg})

*Schematic note: Concept reference only—not for construction. Final framing, tonnage, and lead time depend on structural drawings, local design codes, and shipping terms.*

To align technical scope before fabrication, review our ${pack.productLink}, ${pack.capLink}, and verified [Completed Steel Projects](/en/projects/).

![${pack.photoAlt}](${pack.photo})

> **Need an engineering review or itemized export quote?** If you already have drawings or a BOQ, upload them on our [Steel Structure Quote](/en/steel-structure-quote/) page; if you are still sizing your building, reach out via [Contact Us](/en/contact/) or explore dimensions in the [3D Steel Building Configurator](https://design.zhongsai-steelstructure.com/workbench?lang=en).
`;

    // Update updatedAt
    raw = raw.replace(/^updatedAt:\s*['"][^'"]+['"]/m, 'updatedAt: "2026-12-29"');

    // Append cleanly before the end (or before FAQ if present)
    const fmEnd = raw.indexOf('\n---', 3);
    const bodyStart = raw.indexOf('\n', fmEnd + 4) + 1;
    const head = raw.slice(0, bodyStart);
    let newBody = raw.slice(bodyStart).trimEnd();
    const faqPos = newBody.search(/\r?\n##\s*(FAQ|Frequently Asked Questions|常见问题)/i);
    if (faqPos !== -1) {
      newBody = newBody.slice(0, faqPos) + '\n\n' + block.trim() + '\n' + newBody.slice(faqPos) + '\n';
    } else {
      newBody = newBody + '\n\n' + block.trim() + '\n';
    }

    fs.writeFileSync(fullPath, head + newBody, 'utf8');
    patchedCount++;
    patchedUrls.push(`/${lang}/blog/${slug}/`);
  }
}

console.log(`Patched ${patchedCount} leaking articles:`);
for (const u of patchedUrls) console.log(' -', u);
