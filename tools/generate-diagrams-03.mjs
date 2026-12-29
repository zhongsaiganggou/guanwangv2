import fs from 'node:fs';
import path from 'node:path';

const OUT = path.join(process.cwd(), 'public', 'images', 'diagrams');
fs.mkdirSync(OUT, { recursive: true });

const FONT = "-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', 'Segoe UI', Roboto, sans-serif";

function wrapSvg(title, subtitle, footnote, inner, height = 440) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 ${height}" width="960" height="${height}" role="img" aria-label="${title}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0d1e2e"/>
      <stop offset="100%" stop-color="#091521"/>
    </linearGradient>
    <linearGradient id="brass" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#d4a756"/>
      <stop offset="100%" stop-color="#b8842d"/>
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
}

// 1. Quotation Scope Breakdown
function makeQuotationSvg(zh) {
  const title = zh ? '钢结构报价单六大核心供货范围拆解' : 'Steel Structure Quotation: 6 Core Scope Layers';
  const sub = zh ? 'QUOTATION SCOPE AUDIT · 报价核对示意' : 'QUOTATION SCOPE AUDIT · COMMERCIAL SCHEMATIC';
  const foot = zh
    ? '工程示意，非施工图或固定报价比例；具体供货边界以合同技术附件与 BOQ 为准。'
    : 'Concept schematic — not a fixed cost split; verify exact scope boundaries against contract BOQ.';
  const items = zh
    ? [
        ['01 主刚架系统', 'H 型钢柱/梁、吊车梁、端墙柱', '核对材质等级（Q355B / ASTM A572）与计算重量口径'],
        ['02 次结构与支撑', 'C/Z 型檩条、系杆、拉条、隅撑', '核对镀锌量（Z275 等）与节点板是否含在报价内'],
        ['03 围护与采光', '屋面/墙面板、保温棉、采光带、天沟', '核对板厚（含涂层还是基板）、峰高与收边泛水'],
        ['04 防腐与防火', '抛丸除锈 Sa2.5、底/中/面漆膜厚', '核对 DFT 干膜厚度微米数与海运防锈补漆'],
        ['05 连接与附件', '地脚螺栓、高强螺栓、自攻钉、密封胶', '核对地脚螺栓是否提前发运及含税/港口条款'],
        ['06 出口包装与海运', '钢托架打捆、装箱单、40\'HC/OT 装柜', '明确 EXW / FOB / CIF 与目的港清关责任边界'],
      ]
    : [
        ['01 Primary Frame', 'H-section columns, rafters, crane beams', 'Check steel grade (Q355B / ASTM A572) & weight basis'],
        ['02 Secondary & Bracing', 'C/Z purlins, girts, tie rods, fly bracing', 'Verify galvanizing coating mass (e.g. Z275) & gussets'],
        ['03 Roof & Wall Cladding', 'Profiled sheets, insulation, skylights, gutters', 'Confirm base-metal thickness (BMT) vs total thickness'],
        ['04 Surface Protection', 'Sa2.5 shot blasting, primer / mid / topcoat', 'Verify dry film thickness (DFT µm) & touch-up paint'],
        ['05 Fasteners & Anchor Bolts', 'Anchor bolts, 10.9S bolts, screws, sealants', 'Confirm early anchor-bolt shipment & spare ratio'],
        ['06 Export Packing & Freight', 'Steel cradles, packing list, 40\'HC / 40\'OT', 'Clarify EXW / FOB / CIF & destination unloading scope'],
      ];
  const cards = items
    .map(([h, l1, l2], i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 40 + col * 450;
      const y = 118 + row * 94;
      return `
  <rect x="${x}" y="${y}" width="430" height="80" rx="12" fill="rgba(255,255,255,0.045)" stroke="rgba(227,186,116,0.32)"/>
  <text x="${x + 18}" y="${y + 26}" fill="#e3ba74" font-family="${FONT}" font-size="15" font-weight="700">${h}</text>
  <text x="${x + 18}" y="${y + 48}" fill="#f1f5f9" font-family="${FONT}" font-size="13">${l1}</text>
  <text x="${x + 18}" y="${y + 68}" fill="#94a3b8" font-family="${FONT}" font-size="12">${l2}</text>`;
    })
    .join('');
  return wrapSvg(title, sub, foot, cards, 446);
}

// 2. AS/RS Rack & Column Clearance
function makeAsrsSvg(zh) {
  const title = zh ? '自动化立体库（AS/RS）货架巷道与钢柱排布示意' : 'AS/RS Warehouse: Rack Aisle vs. Steel Column Grid';
  const sub = zh ? 'INTERFACE COORDINATION · 柱网与公差示意' : 'INTERFACE COORDINATION · GRID & CLEARANCE';
  const foot = zh
    ? '工程示意，非正式施工图；实际柱距、地坪平整度与变形限值由结构工程师与货架集成商联合复核。'
    : 'Concept schematic — not for construction; exact bay spacing, slab flatness and drift limits require engineer sign-off.';
  const lCol = zh ? '钢柱避让货架巷道' : 'Columns Aligned Out of Aisles';
  const lRack = zh ? '高层货架区' : 'High-Bay Racking';
  const lAisle = zh ? '堆垛机巷道' : 'Stacker Crane Aisle';
  const lClear = zh ? '屋面净高 = 货架顶 + 喷淋/照明 + 钢梁挠度余量' : 'Clear Height = Top Rack + MEP/Sprinkler + Rafter Deflection';
  const lSlab = zh ? '高平整度工业地坪 + 柱基锚栓坐标复核' : 'Super-Flat Slab + Anchor Bolt Survey Tolerance';
  const inner = `
  <rect x="40" y="120" width="880" height="250" rx="14" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.12)"/>
  <!-- Roof rafter -->
  <path d="M80 175 L480 142 L880 175" fill="none" stroke="#e3ba74" stroke-width="6" stroke-linejoin="round"/>
  <!-- Steel columns -->
  <rect x="76" y="175" width="14" height="170" fill="#60a5fa"/>
  <rect x="473" y="146" width="14" height="199" fill="#60a5fa"/>
  <rect x="870" y="175" width="14" height="170" fill="#60a5fa"/>
  <!-- Racks -->
  <rect x="125" y="210" width="95" height="135" fill="rgba(227,186,116,0.18)" stroke="#e3ba74" stroke-width="1.5"/>
  <rect x="335" y="210" width="95" height="135" fill="rgba(227,186,116,0.18)" stroke="#e3ba74" stroke-width="1.5"/>
  <rect x="530" y="210" width="95" height="135" fill="rgba(227,186,116,0.18)" stroke="#e3ba74" stroke-width="1.5"/>
  <rect x="740" y="210" width="95" height="135" fill="rgba(227,186,116,0.18)" stroke="#e3ba74" stroke-width="1.5"/>
  <!-- Aisle arrows -->
  <line x1="228" y1="278" x2="327" y2="278" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 4"/>
  <line x1="633" y1="278" x2="732" y2="278" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 4"/>
  <!-- Floor slab -->
  <line x1="60" y1="345" x2="900" y2="345" stroke="#94a3b8" stroke-width="4"/>
  <!-- Labels -->
  <text x="172" y="282" text-anchor="middle" fill="#f8fafc" font-family="${FONT}" font-size="13" font-weight="700">${lRack}</text>
  <text x="382" y="282" text-anchor="middle" fill="#f8fafc" font-family="${FONT}" font-size="13" font-weight="700">${lRack}</text>
  <text x="577" y="282" text-anchor="middle" fill="#f8fafc" font-family="${FONT}" font-size="13" font-weight="700">${lRack}</text>
  <text x="787" y="282" text-anchor="middle" fill="#f8fafc" font-family="${FONT}" font-size="13" font-weight="700">${lRack}</text>
  <text x="278" y="264" text-anchor="middle" fill="#7dd3fc" font-family="${FONT}" font-size="12" font-weight="700">${lAisle}</text>
  <text x="682" y="264" text-anchor="middle" fill="#7dd3fc" font-family="${FONT}" font-size="12" font-weight="700">${lAisle}</text>
  <rect x="190" y="110" width="580" height="24" rx="12" fill="#0d1e2e" stroke="rgba(227,186,116,0.45)"/>
  <text x="480" y="126" text-anchor="middle" fill="#e3ba74" font-family="${FONT}" font-size="12" font-weight="700">${lClear}</text>
  <text x="480" y="365" text-anchor="middle" fill="#cbd5e1" font-family="${FONT}" font-size="12">${lSlab}  ·  ${lCol}</text>
  `;
  return wrapSvg(title, sub, foot, inner, 420);
}

// 3. MTC Traceability Flow
function makeMtcSvg(zh) {
  const title = zh ? 'EN 10204 3.1 钢材材质证明（MTC）全链路追溯流程' : 'EN 10204 3.1 Mill Test Certificate (MTC) Traceability Chain';
  const sub = zh ? 'QUALITY TRACEABILITY · 材质追溯闭环' : 'QUALITY TRACEABILITY · MILL TO SITE';
  const foot = zh
    ? '工程示意；具体化学成分、冲击功与第三方见证要求按项目规范及合同检验计划（ITP）执行。'
    : 'Concept schematic; exact chemical, Charpy impact and third-party witness tests follow the project ITP.';
  const steps = zh
    ? [
        ['1. 钢厂炉批号', '热轧卷/板炉号', '附 EN 10204 3.1 MTC'],
        ['2. 进厂来料复核', '核对炉号/厚度', '必要时第三方抽检'],
        ['3. 数控下料移植', '钢印/喷码移植', '排料图绑定炉批号'],
        ['4. 组立焊接记录', 'WPS/焊材批号', 'UT/MT 无损检测报告'],
        ['5. 涂装装箱交付', '构件编号映射', '随货交付完整竣工包'],
      ]
    : [
        ['1. Steel Mill Heat No.', 'Plate / coil heat ID', 'EN 10204 3.1 MTC issued'],
        ['2. Incoming IQC', 'Verify heat & thickness', 'Lab re-test if specified'],
        ['3. CNC Nesting Map', 'Hard-stamp transfer', 'Plate-to-part heat map'],
        ['4. Fit-Up & Welding', 'WPS & consumable lot', 'UT / MT NDT reports'],
        ['5. Packing & Handover', 'Piece-mark traceability', 'Final QA dossier & PL'],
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

// 4. C vs Z Purlin Section Comparison
function makePurlinSvg(zh) {
  const title = zh ? 'C 型檩条与 Z 型檩条截面形式与搭接对比' : 'C-Purlin vs. Z-Purlin: Section Geometry & Continuity';
  const sub = zh ? 'SECONDARY FRAMING · 截面与受力示意' : 'SECONDARY FRAMING · SECTION SCHEMATIC';
  const foot = zh
    ? '工程示意，非正式施工图；具体截面高度、壁厚、拉条排布及搭接长度由结构计算确定。'
    : 'Concept schematic — not for construction; exact depth, thickness, sag rods and lap length follow structural design.';
  const cHead = zh ? 'C 型檩条（简支 / 墙梁优先）' : 'C-Purlin (Simple Span / Wall Girts)';
  const cL1 = zh ? '• 截面呈对称 C 形，端部平齐便于安装门窗框' : '• Symmetric C profile — flat face suits wall girts & frames';
  const cL2 = zh ? '• 无法嵌套搭接，多按单跨简支体系受力' : '• Cannot nest/lap over rafters — typically simple-span';
  const cL3 = zh ? '• 常见于中小跨度屋面、山墙及围护墙梁' : '• Common for walls, openings and shorter roof bays';
  const zHead = zh ? 'Z 型檩条（连续搭接 / 大坡度屋面优先）' : 'Z-Purlin (Continuous Lapping / Long Bays)';
  const zL1 = zh ? '• 翼缘反向错开，可在主刚架支座处嵌套搭接' : '• Opposing flanges nest cleanly over rafter supports';
  const zL2 = zh ? '• 形成连续梁受力，降低跨中弯矩与挠度' : '• Creates continuous-beam action, cutting mid-span deflection';
  const zL3 = zh ? '• 适合大柱距工业厂房与连续多跨屋面系统' : '• Preferred for wide-bay industrial & logistics roofs';

  const inner = `
  <!-- Left Card: C Purlin -->
  <rect x="40" y="118" width="425" height="260" rx="14" fill="rgba(255,255,255,0.04)" stroke="rgba(96,165,250,0.4)"/>
  <text x="64" y="152" fill="#7dd3fc" font-family="${FONT}" font-size="16" font-weight="700">${cHead}</text>
  <!-- C cross section -->
  <path d="M295 190 L295 174 L210 174 L210 274 L295 274 L295 258" fill="none" stroke="#60a5fa" stroke-width="10" stroke-linecap="square" stroke-linejoin="miter"/>
  <text x="64" y="314" fill="#f1f5f9" font-family="${FONT}" font-size="13">${cL1}</text>
  <text x="64" y="338" fill="#cbd5e1" font-family="${FONT}" font-size="13">${cL2}</text>
  <text x="64" y="362" fill="#94a3b8" font-family="${FONT}" font-size="13">${cL3}</text>

  <!-- Right Card: Z Purlin -->
  <rect x="495" y="118" width="425" height="260" rx="14" fill="rgba(255,255,255,0.04)" stroke="rgba(227,186,116,0.45)"/>
  <text x="519" y="152" fill="#e3ba74" font-family="${FONT}" font-size="16" font-weight="700">${zHead}</text>
  <!-- Z cross section + nested lap ghost -->
  <path d="M640 190 L640 174 L710 174 L710 274 L780 274 L780 258" fill="none" stroke="#e3ba74" stroke-width="10" stroke-linecap="square" stroke-linejoin="miter"/>
  <path d="M652 198 L652 184 L720 184 L720 264 L790 264 L790 250" fill="none" stroke="rgba(227,186,116,0.42)" stroke-width="4" stroke-dasharray="5 3"/>
  <text x="519" y="314" fill="#f1f5f9" font-family="${FONT}" font-size="13">${zL1}</text>
  <text x="519" y="338" fill="#cbd5e1" font-family="${FONT}" font-size="13">${zL2}</text>
  <text x="519" y="362" fill="#94a3b8" font-family="${FONT}" font-size="13">${zL3}</text>
  `;
  return wrapSvg(title, sub, foot, inner, 430);
}

// 5. Steel Workshop Cost Drivers
function makeCostSvg(zh) {
  const title = zh ? '钢结构厂房造价五大核心影响变量（非固定单价）' : 'Steel Workshop Budget: 5 Primary Cost Drivers';
  const sub = zh ? 'BUDGET ARCHITECTURE · 成本构成逻辑' : 'BUDGET ARCHITECTURE · COST DRIVER MAP';
  const foot = zh
    ? '工程示意；钢结构无统一每平米固定单价，精确预算需依据图纸、荷载规范与目的地海运条件核算。'
    : 'Concept schematic — no fixed per-sqm price applies; accurate pricing depends on drawings, design loads and destination freight.';
  const rows = zh
    ? [
        ['1. 跨度、檐高与柱距', '无柱大跨度或超高檐口会显著增加主刚架用钢量与节点板厚度', 88],
        ['2. 行车吨位与荷载规范', '桥式吊车（5t–50t+）、台风风压、雪荷载与抗震设防直接决定截面', 82],
        ['3. 围护与保温配置', '单层彩钢板 vs 岩棉/PU 夹芯板、采光带与通风气楼差异明显', 64],
        ['4. 防腐防火等级', '常规室内涂装 vs 沿海 C4/C5 重防腐、热浸镀锌或防火涂料', 58],
        ['5. 深化加工与出口海运', '异形复杂节点加工工时 + 40\'HC/40\'OT 柜型配载与目的港运价', 52],
      ]
    : [
        ['1. Span, Eave Height & Bay', 'Wide clear spans and high eaves increase primary frame weight', 88],
        ['2. Crane Load & Local Code', 'Overhead cranes (5t–50t+), typhoon wind, snow & seismic zones', 82],
        ['3. Cladding & Insulation', 'Single-skin sheeting vs. rockwool/PU sandwich panels & louvers', 64],
        ['4. Corrosion & Fire Rating', 'Standard indoor coating vs. coastal C4/C5 or hot-dip galvanizing', 58],
        ['5. Detailing & Sea Freight', 'Complex connection man-hours + 40\'HC/OT container optimization', 52],
      ];
  const bars = rows
    .map(([label, desc, pct], i) => {
      const y = 122 + i * 56;
      const barW = Math.round((pct / 100) * 320);
      return `
  <text x="40" y="${y + 18}" fill="#f8fafc" font-family="${FONT}" font-size="14" font-weight="700">${label}</text>
  <text x="40" y="${y + 38}" fill="#94a3b8" font-family="${FONT}" font-size="12">${desc}</text>
  <rect x="600" y="${y + 8}" width="320" height="16" rx="8" fill="rgba(255,255,255,0.08)"/>
  <rect x="600" y="${y + 8}" width="${barW}" height="16" rx="8" fill="url(#brass)"/>`;
    })
    .join('');
  return wrapSvg(title, sub, foot, bars, 435);
}

// 6. Export Container Loading Flow
function makeContainerSvg(zh) {
  const title = zh ? '钢结构出口装箱单与集装箱配载交付流程' : 'Export Steel Structure: Packing List & Container Loading Flow';
  const sub = zh ? 'EXPORT LOGISTICS · 出口配载标准链路' : 'EXPORT LOGISTICS · CONTAINERIZATION FLOW';
  const foot = zh
    ? '工程示意；实际柜型（40\'HC / 40\'OT / 散货）与配载数量以构件最大外形尺寸及重量复核为准。'
    : 'Concept schematic; final container mix (40\'HC / 40\'OT / breakbulk) depends on max member envelope and weight.';
  const steps = zh
    ? [
        ['1. 构件编码与分组', '按安装轴线/区域分组', '构件喷码对应安装图'],
        ['2. 钢托架防损打捆', '型钢/檩条/板材分托', '木方垫隔保护涂层'],
        ['3. 柜型与重心模拟', '长件≤11.8m 进 40\'HC', '超宽超高走 40\'OT/FR'],
        ['4. 现场装柜绑扎', '钢丝绳/紧固带防移位', '每柜留存装柜实拍'],
        ['5. 清关单证交付', '箱单/发票/提单/MTC', '支持目的港按区卸货'],
      ]
    : [
        ['1. Piece-Mark Grouping', 'Group by erection zone', 'Marks match GA drawings'],
        ['2. Steel Cradle Bundling', 'Separate beams & purlins', 'Timber dunnage for paint'],
        ['3. Container Simulation', '≤11.8m members in 40\'HC', 'Oversize via 40\'OT / FR'],
        ['4. Loading & Lashing', 'Blocked & braced load', 'Photo record per container'],
        ['5. Customs & Handover', 'PL / CI / B/L / MTC set', 'Zone-by-zone unloading'],
      ];
  const boxes = steps
    .map(([h, a, b], i) => {
      const x = 40 + i * 180;
      const arrow = i < 4 ? `<path d="M${x + 164} 225 L${x + 176} 225" stroke="#60a5fa" stroke-width="2.5"/><polygon points="${x + 178},225 ${x + 171},220 ${x + 171},230" fill="#60a5fa"/>` : '';
      return `
  <rect x="${x}" y="148" width="160" height="154" rx="14" fill="rgba(255,255,255,0.045)" stroke="rgba(96,165,250,0.4)"/>
  <text x="${x + 14}" y="182" fill="#7dd3fc" font-family="${FONT}" font-size="14" font-weight="700">${h}</text>
  <line x1="${x + 14}" y1="196" x2="${x + 146}" y2="196" stroke="rgba(255,255,255,0.12)"/>
  <text x="${x + 14}" y="226" fill="#f1f5f9" font-family="${FONT}" font-size="13">${a}</text>
  <text x="${x + 14}" y="256" fill="#94a3b8" font-family="${FONT}" font-size="12">${b}</text>
  ${arrow}`;
    })
    .join('');
  return wrapSvg(title, sub, foot, boxes, 370);
}

const files = [
  ['quotation-scope-breakdown-en.svg', makeQuotationSvg(false)],
  ['quotation-scope-breakdown-zh.svg', makeQuotationSvg(true)],
  ['asrs-rack-column-clearance-en.svg', makeAsrsSvg(false)],
  ['asrs-rack-column-clearance-zh.svg', makeAsrsSvg(true)],
  ['mtc-traceability-flow-en.svg', makeMtcSvg(false)],
  ['mtc-traceability-flow-zh.svg', makeMtcSvg(true)],
  ['cz-purlin-section-comparison-en.svg', makePurlinSvg(false)],
  ['cz-purlin-section-comparison-zh.svg', makePurlinSvg(true)],
  ['steel-building-cost-drivers-en.svg', makeCostSvg(false)],
  ['steel-building-cost-drivers-zh.svg', makeCostSvg(true)],
  ['export-container-loading-flow-en.svg', makeContainerSvg(false)],
  ['export-container-loading-flow-zh.svg', makeContainerSvg(true)],
];

for (const [name, svg] of files) {
  // Escape any bare '&' not already an XML entity so strict SVG XML parsers never fail
  const safeSvg = svg.replace(/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g, '&amp;');
  fs.writeFileSync(path.join(OUT, name), safeSvg, 'utf8');
}
console.log(`Generated ${files.length} bilingual SVG engineering diagrams in ${OUT}`);
