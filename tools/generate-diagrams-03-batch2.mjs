import fs from 'node:fs';
import path from 'node:path';

const OUT = path.join(process.cwd(), 'public', 'images', 'diagrams');
fs.mkdirSync(OUT, { recursive: true });

const FONT = "-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', 'Segoe UI', Roboto, sans-serif";

function wrapSvg(title, subtitle, footnote, inner, height = 430) {
  const raw = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 ${height}" width="960" height="${height}" role="img" aria-label="${title}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0d1e2e"/>
      <stop offset="100%" stop-color="#091521"/>
    </linearGradient>
  </defs>
  <rect width="960" height="${height}" rx="18" fill="url(#bg)"/>
  <rect x="1" y="1" width="958" height="${height - 2}" rx="17" fill="none" stroke="rgba(255,255,255,0.12)"/>
  <text x="40" y="46" fill="#e3ba74" font-family="${FONT}" font-size="13" font-weight="700" letter-spacing="1.4">${subtitle}</text>
  <text x="40" y="78" fill="#f8fafc" font-family="${FONT}" font-size="24" font-weight="800">${title}</text>
  <line x1="40" y1="96" x2="920" y2="96" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
  ${inner}
  <text x="40" y="${height - 20}" fill="rgba(203,213,225,0.72)" font-family="${FONT}" font-size="12">${footnote}</text>
</svg>
`;
  return raw.replace(/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g, '&amp;');
}

// 7. Portal Frame vs Steel Truss
function makePortalVsTruss(zh) {
  const title = zh ? '门式刚架与钢桁架结构形式对比示意' : 'Portal Frame vs. Steel Truss: Structural System Comparison';
  const sub = zh ? 'STRUCTURAL SELECTION · 主体结构选型示意' : 'STRUCTURAL SELECTION · FRAME VS. TRUSS';
  const foot = zh
    ? '工程示意，非正式施工图；实际跨度选型、截面尺寸及用钢量需依据当地风雪荷载与结构计算确定。'
    : 'Concept schematic — not for construction; final structural system depends on span, crane loads, and local code.';
  const lTitle = zh ? '门式刚架（常规工业厂房 / 仓库主力）' : 'Portal Frame (Standard Workshops & Warehouses)';
  const l1 = zh ? '• 变截面实腹 H 型钢梁柱，制造标准化、安装快' : '• Tapered solid-web H-sections — fast fabrication & erection';
  const l2 = zh ? '• 净空利用率高，管线与桥式行车布置清晰' : '• Clean clear height for cranes and overhead MEP';
  const l3 = zh ? '• 适合常见中小及中大跨度单层/多跨工业建筑' : '• Economical for most single- or multi-bay industrial spans';
  const rTitle = zh ? '钢桁架 / 空间网架（超大跨度 / 重荷载优先）' : 'Steel Truss (Long Clear Spans & Heavy Roof Loads)';
  const r1 = zh ? '• 上下弦杆 + 腹杆三角受拉压，抗弯刚度高' : '• Triangulated chords & web members for high stiffness';
  const r2 = zh ? '• 适合超大无柱跨度（机库、展馆、重型料棚）' : '• Suited to hangars, arenas, and wide clear-span roofs';
  const r3 = zh ? '• 节点数量多，深化与集装箱分段运输需提前策划' : '• More connections; requires splice planning for containers';
  const inner = `
  <rect x="40" y="118" width="425" height="260" rx="14" fill="rgba(255,255,255,0.04)" stroke="rgba(96,165,250,0.4)"/>
  <text x="62" y="150" fill="#7dd3fc" font-family="${FONT}" font-size="15" font-weight="700">${lTitle}</text>
  <!-- Portal frame graphic -->
  <path d="M110 278 L110 205 L252 178 L394 205 L394 278" fill="none" stroke="#60a5fa" stroke-width="9" stroke-linejoin="round"/>
  <line x1="90" y1="278" x2="414" y2="278" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>
  <text x="62" y="314" fill="#f1f5f9" font-family="${FONT}" font-size="13">${l1}</text>
  <text x="62" y="338" fill="#cbd5e1" font-family="${FONT}" font-size="13">${l2}</text>
  <text x="62" y="362" fill="#94a3b8" font-family="${FONT}" font-size="13">${l3}</text>

  <rect x="495" y="118" width="425" height="260" rx="14" fill="rgba(255,255,255,0.04)" stroke="rgba(227,186,116,0.45)"/>
  <text x="517" y="150" fill="#e3ba74" font-family="${FONT}" font-size="15" font-weight="700">${rTitle}</text>
  <!-- Truss graphic -->
  <line x1="555" y1="200" x2="860" y2="200" stroke="#e3ba74" stroke-width="5"/>
  <line x1="555" y1="234" x2="860" y2="234" stroke="#e3ba74" stroke-width="5"/>
  <path d="M555 200 L595 234 L635 200 L675 234 L715 200 L755 234 L795 200 L835 234 L860 200" fill="none" stroke="#e3ba74" stroke-width="3"/>
  <line x1="555" y1="200" x2="555" y2="278" stroke="#94a3b8" stroke-width="7"/>
  <line x1="860" y1="200" x2="860" y2="278" stroke="#94a3b8" stroke-width="7"/>
  <line x1="535" y1="278" x2="880" y2="278" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>
  <text x="517" y="314" fill="#f1f5f9" font-family="${FONT}" font-size="13">${r1}</text>
  <text x="517" y="338" fill="#cbd5e1" font-family="${FONT}" font-size="13">${r2}</text>
  <text x="517" y="362" fill="#94a3b8" font-family="${FONT}" font-size="13">${r3}</text>
  `;
  return wrapSvg(title, sub, foot, inner, 430);
}

// 8. Workshop Column Grid & Span Plan
function makeColumnGrid(zh) {
  const title = zh ? '工业厂房平面柱网、跨度与柱距排布示意' : 'Industrial Workshop Plan: Span, Bay Spacing & Bracing Bays';
  const sub = zh ? 'LAYOUT PLANNING · 平面柱网与支撑布局' : 'LAYOUT PLANNING · COLUMN GRID SCHEMATIC';
  const foot = zh
    ? '工程示意，非正式施工图；柱距（常见 6–9m）、跨度与支撑开间位置按工艺产线及风震荷载确定。'
    : 'Concept schematic — not for construction; bay spacing, clear span, and braced bays follow process layout & local code.';
  const lSpan = zh ? '跨度 Span（无柱生产区）' : 'Clear Span (Column-Free Bay)';
  const lBay = zh ? '柱距 Bay Spacing（沿纵向排布）' : 'Bay Spacing (Longitudinal Grid)';
  const lBrace = zh ? '柱间/屋面交叉支撑开间' : 'Braced Bay (Wind & Stability)';
  const lCrane = zh ? '行车轨道梁方向（沿纵向贯通）' : 'Overhead Crane Runway Direction';
  const inner = `
  <rect x="40" y="120" width="880" height="248" rx="14" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.12)"/>
  <!-- Outer frame plan -->
  <rect x="110" y="160" width="740" height="150" fill="rgba(96,165,250,0.06)" stroke="#60a5fa" stroke-width="2"/>
  <!-- Grid lines -->
  <line x1="258" y1="160" x2="258" y2="310" stroke="rgba(255,255,255,0.18)" stroke-dasharray="5 4"/>
  <line x1="406" y1="160" x2="406" y2="310" stroke="rgba(255,255,255,0.18)" stroke-dasharray="5 4"/>
  <line x1="554" y1="160" x2="554" y2="310" stroke="rgba(255,255,255,0.18)" stroke-dasharray="5 4"/>
  <line x1="702" y1="160" x2="702" y2="310" stroke="rgba(255,255,255,0.18)" stroke-dasharray="5 4"/>
  <!-- Bracing X in bay 2 and bay 5 -->
  <path d="M258 160 L406 310 M406 160 L258 310" stroke="#e3ba74" stroke-width="2" stroke-dasharray="6 4"/>
  <path d="M702 160 L850 310 M850 160 L702 310" stroke="#e3ba74" stroke-width="2" stroke-dasharray="6 4"/>
  <!-- Crane runway line -->
  <line x1="110" y1="235" x2="850" y2="235" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="10 6"/>
  <!-- Column dots -->
  ${[110, 258, 406, 554, 702, 850].map((x) => `<rect x="${x - 5}" y="155" width="10" height="10" fill="#e3ba74"/><rect x="${x - 5}" y="305" width="10" height="10" fill="#e3ba74"/>`).join('')}
  <text x="480" y="146" text-anchor="middle" fill="#cbd5e1" font-family="${FONT}" font-size="13" font-weight="700">${lBay}</text>
  <text x="480" y="228" text-anchor="middle" fill="#7dd3fc" font-family="${FONT}" font-size="12" font-weight="700">${lCrane}</text>
  <text x="332" y="294" text-anchor="middle" fill="#e3ba74" font-family="${FONT}" font-size="11" font-weight="700">${lBrace}</text>
  <text x="480" y="348" text-anchor="middle" fill="#f8fafc" font-family="${FONT}" font-size="13">${lSpan}</text>
  `;
  return wrapSvg(title, sub, foot, inner, 420);
}

// 9. Drawing to Fabrication Flow
function makeDrawingToFab(zh) {
  const title = zh ? '从方案图纸到车间数控加工的五步工程交付链' : 'From Engineering Drawings to Shop Fabrication: 5-Step Flow';
  const sub = zh ? 'ENGINEERING WORKFLOW · 深化与制造衔接' : 'ENGINEERING WORKFLOW · DETAILING TO SHOP';
  const foot = zh
    ? '工程示意；施工图审批、荷载复核及当地注册工程师盖章责任按项目合同界定。'
    : 'Concept schematic; local PE stamping and statutory approval boundaries follow the project contract.';
  const steps = zh
    ? [
        ['1. 荷载与规范锁定', '风/雪/地震/行车', '明确设计规范与钢号'],
        ['2. Tekla 三维深化', '节点碰撞校核', '输出 GA 与构件详图'],
        ['3. 业主/总包签批', '审批图冻结版本', '锁定锚栓与预留洞口'],
        ['4. CNC 下料与组焊', 'NC1 数据直连机床', 'WPS 焊接与 UT/MT 检'],
        ['5. 抛丸涂装与发运', 'Sa2.5 + DFT 检测', '按安装顺序打捆装柜'],
      ]
    : [
        ['1. Design Criteria', 'Wind/seismic/crane', 'Lock code & steel grade'],
        ['2. Tekla 3D Detailing', 'Clash-free joints', 'GA & shop drawings'],
        ['3. Client Approval', 'Freeze revision', 'Lock anchor bolts & MEP'],
        ['4. CNC & Welding', 'NC1 direct to shop', 'WPS & UT/MT NDT'],
        ['5. Blast & Dispatch', 'Sa2.5 & DFT check', 'Zone-sequenced loading'],
      ];
  const boxes = steps
    .map(([h, a, b], i) => {
      const x = 40 + i * 180;
      const arrow = i < 4 ? `<path d="M${x + 164} 225 L${x + 176} 225" stroke="#e3ba74" stroke-width="2.5"/><polygon points="${x + 178},225 ${x + 171},220 ${x + 171},230" fill="#e3ba74"/>` : '';
      return `
  <rect x="${x}" y="148" width="160" height="154" rx="14" fill="rgba(255,255,255,0.045)" stroke="rgba(227,186,116,0.38)"/>
  <text x="${x + 14}" y="182" fill="#e3ba74" font-family="${FONT}" font-size="14" font-weight="700">${h}</text>
  <line x1="${x + 14}" y1="196" x2="${x + 146}" y2="196" stroke="rgba(255,255,255,0.12)"/>
  <text x="${x + 14}" y="226" fill="#f1f5f9" font-family="${FONT}" font-size="13">${a}</text>
  <text x="${x + 14}" y="256" fill="#94a3b8" font-family="${FONT}" font-size="12">${b}</text>
  ${arrow}`;
    })
    .join('');
  return wrapSvg(title, sub, foot, boxes, 370);
}

// 10. Inquiry Path: With Drawings vs Concept Stage
function makeInquiryPath(zh) {
  const title = zh ? '钢结构项目双路径询盘指引：已有图纸 vs. 尚未出图' : 'Two Inquiry Paths: Ready Drawings/BOQ vs. Early Concept Stage';
  const sub = zh ? 'RFQ ROUTING · 高效对接工程团队' : 'RFQ ROUTING · FASTEST PATH TO ACCURATE PRICING';
  const foot = zh
    ? '提示：无论处于哪个阶段，提供项目所在国家/城市、建筑尺寸与用途即可在 24 小时内获得工程师初审反馈。'
    : 'Tip: Sharing your project city/country, target dimensions, and building use enables an engineer review within 24 hours.';
  const inner = zh
    ? `
  <rect x="40" y="122" width="425" height="236" rx="16" fill="rgba(227,186,116,0.08)" stroke="rgba(227,186,116,0.5)"/>
  <text x="64" y="160" fill="#e3ba74" font-family="${FONT}" font-size="17" font-weight="800">路径 A｜已有设计图、BOQ 或标书</text>
  <text x="64" y="196" fill="#f8fafc" font-family="${FONT}" font-size="14">1. 上传 PDF / DWG 设计图或 Excel 清单</text>
  <text x="64" y="226" fill="#cbd5e1" font-family="${FONT}" font-size="14">2. 工程师为您做 Tekla 深化与节点复核</text>
  <text x="64" y="256" fill="#cbd5e1" font-family="${FONT}" font-size="14">3. 输出分项制造报价 + 出口装柜海运方案</text>
  <rect x="64" y="286" width="248" height="40" rx="20" fill="#d4a756"/>
  <text x="188" y="311" text-anchor="middle" fill="#0b1a28" font-family="${FONT}" font-size="14" font-weight="800">入口：传图深化与精准报价页 →</text>

  <rect x="495" y="122" width="425" height="236" rx="16" fill="rgba(96,165,250,0.08)" stroke="rgba(96,165,250,0.45)"/>
  <text x="519" y="160" fill="#7dd3fc" font-family="${FONT}" font-size="17" font-weight="800">路径 B｜尚未出图（支持按需定制设计）</text>
  <text x="519" y="196" fill="#f8fafc" font-family="${FONT}" font-size="14">1. 提供地块尺寸、建筑用途与行车需求</text>
  <text x="519" y="226" fill="#cbd5e1" font-family="${FONT}" font-size="14">2. 可先用 3D 概念预览直观沟通（非施工图）</text>
  <text x="519" y="256" fill="#cbd5e1" font-family="${FONT}" font-size="14">3. 由中赛工程师专门为您定制设计图纸与报价</text>
  <rect x="519" y="286" width="254" height="40" rx="20" fill="rgba(96,165,250,0.22)" stroke="#7dd3fc"/>
  <text x="646" y="311" text-anchor="middle" fill="#f8fafc" font-family="${FONT}" font-size="14" font-weight="700">入口：提交需求定制设计 / 3D 预览 →</text>
  `
    : `
  <rect x="40" y="122" width="425" height="236" rx="16" fill="rgba(227,186,116,0.08)" stroke="rgba(227,186,116,0.5)"/>
  <text x="64" y="160" fill="#e3ba74" font-family="${FONT}" font-size="17" font-weight="800">Path A | Existing Drawings, BOQ or Tender</text>
  <text x="64" y="196" fill="#f8fafc" font-family="${FONT}" font-size="14">1. Upload PDF / DWG drawings or Excel BOQ</text>
  <text x="64" y="226" fill="#cbd5e1" font-family="${FONT}" font-size="14">2. Engineers perform Tekla detailing &amp; review</text>
  <text x="64" y="256" fill="#cbd5e1" font-family="${FONT}" font-size="14">3. Receive itemized fabrication &amp; export quote</text>
  <rect x="64" y="286" width="258" height="40" rx="20" fill="#d4a756"/>
  <text x="193" y="311" text-anchor="middle" fill="#0b1a28" font-family="${FONT}" font-size="14" font-weight="800">Upload for Detailing &amp; Quote →</text>

  <rect x="495" y="122" width="425" height="236" rx="16" fill="rgba(96,165,250,0.08)" stroke="rgba(96,165,250,0.45)"/>
  <text x="519" y="160" fill="#7dd3fc" font-family="${FONT}" font-size="17" font-weight="800">Path B | No Drawings (Custom Design Ready)</text>
  <text x="519" y="196" fill="#f8fafc" font-family="${FONT}" font-size="14">1. Share land size, building use &amp; crane specs</text>
  <text x="519" y="226" fill="#cbd5e1" font-family="${FONT}" font-size="14">2. Optional 3D visual preview (not drawings)</text>
  <text x="519" y="256" fill="#cbd5e1" font-family="${FONT}" font-size="14">3. Engineers custom-design drawings &amp; budget</text>
  <rect x="519" y="286" width="268" height="40" rx="20" fill="rgba(96,165,250,0.22)" stroke="#7dd3fc"/>
  <text x="653" y="311" text-anchor="middle" fill="#f8fafc" font-family="${FONT}" font-size="14" font-weight="700">Request Custom Design / 3D Preview →</text>
  `;
  return wrapSvg(title, sub, foot, inner, 415);
}

const files = [
  ['portal-frame-vs-truss-en.svg', makePortalVsTruss(false)],
  ['portal-frame-vs-truss-zh.svg', makePortalVsTruss(true)],
  ['workshop-column-grid-span-en.svg', makeColumnGrid(false)],
  ['workshop-column-grid-span-zh.svg', makeColumnGrid(true)],
  ['drawing-to-fabrication-flow-en.svg', makeDrawingToFab(false)],
  ['drawing-to-fabrication-flow-zh.svg', makeDrawingToFab(true)],
  ['inquiry-path-drawing-vs-concept-en.svg', makeInquiryPath(false)],
  ['inquiry-path-drawing-vs-concept-zh.svg', makeInquiryPath(true)],
];

for (const [name, svg] of files) {
  fs.writeFileSync(path.join(OUT, name), svg, 'utf8');
}
console.log(`Generated ${files.length} additional bilingual SVG engineering diagrams.`);
