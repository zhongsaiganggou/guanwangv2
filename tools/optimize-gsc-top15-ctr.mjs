import fs from 'node:fs';
import path from 'node:path';

const BLOG_DIR = 'D:/中赛钢构官网/zhongsai-website-v2/src/content/blog';

const UPDATES = [
  {
    file: 'en/steel-structure-anchor-bolt-installation-guide.md',
    seoTitle: 'Steel Column Anchor Bolt Installation: Tolerance & Grouting',
    metaDescription: 'Step-by-step anchor bolt installation for steel columns: rigid bolt cages, templates, pre-pour checks, base plate grouting tolerances & export packing list.',
    lang: 'en',
    links: [
      { label: 'Steel Workshop Solutions', href: '/en/steel-workshop/' },
      { label: 'Manufacturing & QC Standards', href: '/en/manufacturing-quality/' },
    ],
  },
  {
    file: 'zh/steel-warehouse-cost-guide.md',
    seoTitle: '钢结构仓库造价怎么算？报价构成与成本清单｜中赛钢构',
    metaDescription: '拆解钢结构仓库造价核心变量：跨度、檐高、货架荷载、围护保温与 40HQ 出口装柜成本。附报价核对清单，支持免费 3D 预览与分项报价。',
    lang: 'zh',
    links: [
      { label: '钢结构仓库解决方案', href: '/zh/steel-warehouse/' },
      { label: '出口交付与 40HQ 装柜', href: '/zh/export-delivery/' },
    ],
  },
  {
    file: 'en/steel-structure-erection-marks-guide.md',
    seoTitle: 'Steel Erection Marks, Piece Marks & POP Marks Guide',
    metaDescription: 'How steel piece marks, erection marks and CNC POP marks prevent site fit-up errors. Includes numbering logic, paint survival tips & export packing checklist.',
    lang: 'en',
    links: [
      { label: 'Export Packing & Delivery', href: '/en/export-delivery/' },
      { label: 'Manufacturing & Quality Control', href: '/en/manufacturing-quality/' },
    ],
  },
  {
    file: 'en/steel-structure-wind-load-design-guide.md',
    seoTitle: 'Steel Building Wind Load Design: Uplift, Bracing & Codes',
    metaDescription: 'How wind speed, exposure category, roof uplift and openings drive steel building frame weight & purlin spacing across ASCE 7, Eurocode 1 and GB codes.',
    lang: 'en',
    links: [
      { label: 'Steel Workshop Engineering', href: '/en/steel-workshop/' },
      { label: 'Engineering & Detailing Support', href: '/en/engineering-design/' },
    ],
  },
  {
    file: 'en/petrol-station-steel-canopy-design-guide.md',
    seoTitle: 'Petrol Station Steel Canopy Design: Space Frame & Loads',
    metaDescription: 'Key design inputs for fuel station steel canopies: column layout, cantilever span, wind uplift, fascia cladding, corrosion protection & export fabrication.',
    lang: 'en',
    links: [
      { label: 'Commercial & Public Steel Buildings', href: '/en/commercial-public-steel-buildings/' },
      { label: 'Export Delivery & Container Loading', href: '/en/export-delivery/' },
    ],
  },
  {
    file: 'zh/steel-purlin-types-sizes-uses-guide.md',
    seoTitle: 'C型与Z型钢檩条规格尺寸、重量与选型对比｜中赛钢构',
    metaDescription: '一文看懂镀锌 C 型檩条与 Z 型檩条的常用规格尺寸、截面特点、搭接方式及屋面墙面适用场景，附钢结构采购核对要点。',
    lang: 'zh',
    links: [
      { label: '镀锌 C/Z 型钢檩条供货', href: '/zh/components/steel-purlins/' },
      { label: '工业钢结构厂房方案', href: '/zh/steel-workshop/' },
    ],
  },
  {
    file: 'zh/steel-structure-anchor-bolt-installation-guide.md',
    seoTitle: '钢结构地脚螺栓预埋安装：定位、公差与灌浆指南',
    metaDescription: '详解钢柱地脚螺栓预埋全流程：定位套板与钢筋笼固定、浇筑前复测、露出丝扣保护、柱脚二次灌浆公差控制及出口打包要点。',
    lang: 'zh',
    links: [
      { label: '工业钢结构厂房方案', href: '/zh/steel-workshop/' },
      { label: '制造与质量控制体系', href: '/zh/manufacturing-quality/' },
    ],
  },
  {
    file: 'en/steel-building-bracing-systems.md',
    seoTitle: 'Steel Building Bracing Systems: Roof, Wall & Erection Order',
    metaDescription: 'How roof bracing, vertical wall bracing, flange stays and portal frames stabilize steel workshops and warehouses — plus the right site erection sequence.',
    lang: 'en',
    links: [
      { label: 'Industrial Steel Workshops', href: '/en/steel-workshop/' },
      { label: 'Clear-Span Steel Warehouses', href: '/en/steel-warehouse/' },
    ],
  },
  {
    file: 'zh/steel-structure-roof-drainage-guide.md',
    seoTitle: '钢结构屋面排水设计：天沟尺寸、落水管与溢流口计算',
    metaDescription: '避免钢结构厂房暴雨倒灌漏水：详解不锈钢/彩钢天沟截面、落水管间距、端头溢流口设置及热带强降雨地区排水节点要点。',
    lang: 'zh',
    links: [
      { label: '屋面与墙面围护系统', href: '/zh/components/roof-wall-cladding-systems/' },
      { label: '钢结构仓库方案', href: '/zh/steel-warehouse/' },
    ],
  },
  {
    file: 'en/steel-assembly-marking-match-marks.md',
    seoTitle: 'Steel Assembly Marking & Match Marks Guide (With Checklist)',
    metaDescription: 'How steel assembly marks, match marks & trial assembly work in fabrication and export packing. Includes mark types table, coating survival & QC checklist.',
    lang: 'en',
    links: [
      { label: 'Manufacturing & Quality Control', href: '/en/manufacturing-quality/' },
      { label: 'Export Packing & 40HQ Loading', href: '/en/export-delivery/' },
    ],
  },
  {
    file: 'zh/portal-frame-vs-truss-steel-building.md',
    seoTitle: '门式刚架 vs 钢桁架厂房怎么选？跨度与造价对比',
    metaDescription: '对比门式刚架与管桁架/格构桁架在跨度能力、桥式行车荷载、用钢量、40HQ 集装箱装柜效率与安装速度上的核心差异，快速定型。',
    lang: 'zh',
    links: [
      { label: '带行车钢结构厂房方案', href: '/zh/steel-workshop/' },
      { label: '大跨度钢结构仓库方案', href: '/zh/steel-warehouse/' },
    ],
  },
  {
    file: 'en/portal-frame-vs-truss-steel-building.md',
    seoTitle: 'Portal Frame vs Steel Truss Building: Span & Cost Guide',
    metaDescription: 'Compare portal frames and steel roof trusses across clear span, overhead crane loads, steel tonnage, 40HQ container packing efficiency and erection speed.',
    lang: 'en',
    links: [
      { label: 'Steel Structure Workshops', href: '/en/steel-workshop/' },
      { label: 'Steel Structure Warehouses', href: '/en/steel-warehouse/' },
    ],
  },
  {
    file: 'en/steel-structure-erection-crane-selection.md',
    seoTitle: 'Steel Erection Crane Selection: Lift Plan & Capacity Guide',
    metaDescription: 'How to choose mobile or crawler cranes for steel building erection: heaviest column/rafter weight, boom radius, ground bearing & rigging checklist.',
    lang: 'en',
    links: [
      { label: 'Export Delivery & Erection Guidance', href: '/en/export-delivery/' },
      { label: 'Steel Structure Workshops', href: '/en/steel-workshop/' },
    ],
  },
  {
    file: 'zh/how-to-read-steel-structure-drawings.md',
    seoTitle: '钢结构图纸怎么看？图签、构件编号与节点识图指南',
    metaDescription: '零基础快速看懂钢结构施工图与深化加工图：从总说明、轴网平面、柱脚详图、螺栓节点到材料表（BOM）核对，附采购审图清单。',
    lang: 'zh',
    links: [
      { label: '工程设计与深化支持', href: '/zh/engineering-design/' },
      { label: '上传图纸获取分项报价', href: '/zh/contact/' },
    ],
  },
];

const MARKER = '<!-- zs-ctr-boost-2026-12-31 -->';

let count = 0;
for (const u of UPDATES) {
  const full = path.join(BLOG_DIR, u.file);
  if (!fs.existsSync(full)) {
    console.error('MISSING:', u.file);
    continue;
  }
  let txt = fs.readFileSync(full, 'utf8');

  // Update seoTitle, metaDescription, updatedAt cleanly
  if (/^seoTitle:/m.test(txt)) {
    txt = txt.replace(/^seoTitle:\s*.*$/m, `seoTitle: ${JSON.stringify(u.seoTitle)}`);
  } else {
    txt = txt.replace(/^title:\s*.*$/m, (m) => `${m}\nseoTitle: ${JSON.stringify(u.seoTitle)}`);
  }
  if (/^metaDescription:/m.test(txt)) {
    txt = txt.replace(/^metaDescription:\s*.*$/m, `metaDescription: ${JSON.stringify(u.metaDescription)}`);
  } else {
    txt = txt.replace(/^seoTitle:\s*.*$/m, (m) => `${m}\nmetaDescription: ${JSON.stringify(u.metaDescription)}`);
  }
  if (/^updatedAt:/m.test(txt)) {
    txt = txt.replace(/^updatedAt:\s*.*$/m, `updatedAt: "2026-12-31"`);
  }

  // Append commercial resource & next-step block once
  if (!txt.includes(MARKER)) {
    const isZh = u.lang === 'zh';
    const linkList = u.links.map((l) => `- [${l.label}](${l.href})`).join('\n');
    const block = isZh
      ? `\n\n${MARKER}\n## 下一步：获取您的项目工程评估与资料\n\n- **暂无完整图纸？** 可先使用我们的 [免费在线 3D 钢结构配置器](/zh/3d-steel-building-configurator/) 实时预览厂房/仓库体量，再由工程师定制正式设计方案。\n- **已有图纸或工程量清单（BOQ）？** 直接前往 [项目联系与图纸上传页](/zh/contact/)，工程师 24 小时内响应，资料完整后 1–3 个工作日出具分项报价。\n- **内部评审资料**：[下载《中赛钢构制造与出口能力画册》（8 页中文 PDF）](/downloads/%E4%B8%AD%E8%B5%9B%E9%92%A2%E6%9E%84-%E5%88%B6%E9%80%A0%E4%B8%8E%E5%87%BA%E5%8F%A3%E8%83%BD%E5%8A%9B%E7%94%BB%E5%86%8C-ZH.pdf)\n${linkList}\n`
      : `\n\n${MARKER}\n## Next Step: Engineering Review & Project Resources\n\n- **No drawings yet?** Preview dimensions and steel framing first in our [Free 3D Steel Building Configurator](/en/3d-steel-building-configurator/), then let our engineers prepare custom formal drawings.\n- **Have drawings or a BOQ?** Upload PDF, DWG, DXF or Excel files on our [Project Inquiry & Drawing Upload Page](/en/contact/) — engineer reply within 24 hours and itemized quote in 1–3 business days.\n- **Share with your team:** [Download ZhongSai Manufacturing & Export Capability Brochure (8-Page EN PDF)](/downloads/ZhongSai-Steel-Structure-Capability-Brochure-EN.pdf)\n${linkList}\n`;
    txt = txt.trimEnd() + block;
  }

  fs.writeFileSync(full, txt, 'utf8');
  count++;
}
console.log(`Optimized ${count} high-impression GSC opportunity articles.`);
