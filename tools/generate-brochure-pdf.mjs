import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(process.cwd());
const PUBLIC = path.join(ROOT, 'public');
const OUT_DIR = path.join(PUBLIC, 'downloads');
const TMP_DIR = path.join(ROOT, 'tmp', 'brochure-build');

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(TMP_DIR, { recursive: true });

const img = (rel) => pathToFileURL(path.join(PUBLIC, rel)).href;

const CHROME_CANDIDATES = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
];
const BROWSER = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
if (!BROWSER) throw new Error('No headless Chrome or Edge executable found.');

const CONTENT = {
  en: {
    langAttr: 'en',
    docTitle: 'ZhongSai Steel Structure — Manufacturing & Export Capability Brochure',
    outFile: 'ZhongSai-Steel-Structure-Capability-Brochure-EN.pdf',
    brand: 'ZHONGSAI STEEL STRUCTURE',
    companyFull: 'Shenzhen ZhongSai Steel Structure Import & Export Co., Ltd.',
    siteUrl: 'https://zhongsai-steelstructure.com/en/',
    siteDisplay: 'zhongsai-steelstructure.com',
    configUrl: 'https://design.zhongsai-steelstructure.com/workbench?lang=en',
    waUrl: 'https://wa.me/8613113270408',
    wecomUrl: 'https://work.weixin.qq.com/ca/cawcdecda02ad29b5c',
    email: 'zb@zhongsai-steelstructure.com',
    phone: '+86 131 1327 0408',
    p1: {
      kicker: '2026 CORPORATE CAPABILITY BROCHURE',
      h1a: 'Engineered Steel',
      h1b: 'Structures for',
      h1c: 'Global Projects.',
      lead: 'From structural detailing and heavy steel fabrication in Guangdong to 40HQ containerized export and overseas installation technical guidance.',
      metrics: [
        { num: '15+', label: 'Years Export Experience' },
        { num: '60+', label: 'Countries Delivered' },
        { num: 'GB / AISC / EN', label: 'Multi-Code Fabrication' },
        { num: '24h', label: 'Engineer Response' },
      ],
      footLeft: 'Dongguan & Huizhou Manufacturing Bases · Shenzhen Export Hub',
      footRight: 'Design · Fabrication · Export',
    },
    p2: {
      kicker: '01 · COMPANY OVERVIEW & SERVICE SCOPE',
      title: 'One Controlled Chain From Shop Drawings to Overseas Port',
      lead: 'ZhongSai integrates structural engineering coordination, fabrication across Dongguan and Huizhou manufacturing bases, quality inspection, and containerized export delivery for international industrial, logistics, and infrastructure projects.',
      stats: [
        { num: '2', unit: 'Bases', desc: 'Dongguan & Huizhou fabrication bases near Shenzhen & Guangzhou ports' },
        { num: '60+', unit: 'Markets', desc: 'Southeast Asia, Middle East, Africa & Latin America project supply' },
        { num: '3D', unit: 'Preview', desc: 'Interactive 3D preview plus Tekla/CAD shop drawing detailing' },
        { num: '1–3', unit: 'Days', desc: 'Itemized quotation turnaround once project specs are complete' },
      ],
      incTitle: 'What ZhongSai Delivers',
      inc: [
        'Structural design support, Tekla 3D modeling & fabrication shop drawings',
        'Primary steel fabrication: H-beams, box columns, crane girders, trusses',
        'Secondary members: C/Z purlins, bracing, girts & roof/wall cladding systems',
        'Shot blasting, anti-corrosion painting or hot-dip galvanizing per environment',
        '100% piece marking, packing lists, 40HQ/40OT container loading & export docs',
        'Erection drawings, marking guides & remote/on-site installation guidance',
      ],
      excTitle: 'Clear Project Responsibility Boundary',
      exc: [
        'Local civil works, concrete foundations & anchor bolt embedding',
        'Local building permits, local authority stamping & registered engineer sign-off',
        'On-site erection labor, crane rental & local general contracting (EPC)',
        'Destination customs brokerage & inland haulage (full export docs supplied)',
      ],
      note: 'Clear scope boundaries protect project schedules and eliminate hidden surprises between fabrication supply and local civil execution.',
    },
    p3: {
      kicker: '02 · CORE BUILDING SYSTEMS',
      title: 'Industrial, Logistics & Heavy Structural Solutions',
      lead: 'Every steel building is engineered around real operational loads — overhead cranes, pallet racking modules, wind/seismic zones, and container shipping limits.',
      cards: [
        {
          img: 'images/products/app-industrial-workshop-hero.jpg',
          tag: 'INDUSTRIAL PLANTS',
          title: 'Steel Workshops & Crane Factories',
          desc: 'Portal frames and multi-span steel structures engineered for manufacturing lines, heavy equipment bays, and overhead crane runway girders with reinforced columns and corbels.',
        },
        {
          img: 'images/products/app-warehouse-logistics-hero.jpg',
          tag: 'LOGISTICS & STORAGE',
          title: 'Clear-Span Warehouses & Distribution',
          desc: 'Column grids optimized around selective, double-deep, or VNA pallet racking, high-bay clear heights, loading dock openings, and insulated cladding.',
        },
        {
          img: 'images/company/factory-steel-beam-fabrication.jpg',
          tag: 'HEAVY & SPECIALTY',
          title: 'Heavy Frames, Mezzanines & Pipe Racks',
          desc: 'Fabricated box sections, heavy trusses, industrial platforms, mining conveyor galleries, and custom steel components built to project specifications.',
        },
        {
          img: 'images/products/detail-loading-dock.jpg',
          tag: 'ENCLOSURE & SECONDARY',
          title: 'Purlins, Cladding & Insulation Systems',
          desc: 'Coordinated supply of galvanized C/Z purlins, profiled steel sheets, PU/rock-wool sandwich panels, roof skylights, and waterproofing flashings.',
        },
      ],
    },
    p4: {
      kicker: '03 · DIGITAL DIFFERENTIATOR',
      title: 'Free Online 3D Steel Building Configurator',
      lead: 'No drawings yet? Visualize your workshop or warehouse in interactive 3D before engineering starts — adjust dimensions live, inspect the steel frame, then hand off to our engineers.',
      views: [
        { img: 'images/design-tool/v2/exterior-1000.webp', title: '01 · Full Building Envelope', desc: 'Review roof slope, cladding, dock doors, canopies & overall massing.' },
        { img: 'images/design-tool/v2/frame-1000.webp', title: '02 · Structural Steel Frame', desc: 'Inspect primary portal frames, columns, purlins & bracing geometry.' },
        { img: 'images/design-tool/v2/xray-1000.webp', title: '03 · X-Ray Dual View', desc: 'Compare exterior envelope and internal steel structure side by side.' },
      ],
      pathA: {
        tag: 'NO DRAWINGS YET',
        title: 'Preview in 3D → Custom Engineer Design',
        items: [
          'Free in browser, no registration or software download required',
          'Customize length, width, eave height, mezzanine, crane & canopy options',
          'Our engineers turn your confirmed brief into formal drawings & itemized quote',
        ],
      },
      pathB: {
        tag: 'HAVE DRAWINGS / BOQ',
        title: 'Upload Drawings → Detailing & Direct Quote',
        items: [
          'Submit PDF, DWG, DXF, IFC, or Excel BOQ directly to our engineering team',
          'We verify steel grades, connection details, coating & container splice points',
          'Engineer reply within 24 hours; itemized quotation in 1–3 business days',
        ],
      },
      ctaLabel: 'Launch Free 3D Preview Online → design.zhongsai-steelstructure.com',
      disclaimer: 'Note: The 3D configurator provides an interactive conceptual preview to speed up early planning. Formal structural calculations, shop drawings, and code compliance are executed by qualified engineers.',
    },
    p5: {
      kicker: '04 · MANUFACTURING & QUALITY CONTROL',
      title: 'Traceable Fabrication Built to International Codes',
      lead: 'Cutting, fit-up, submerged-arc welding, straightening, CNC drilling, shot blasting, and coating are executed under controlled inspection checkpoints with full material traceability.',
      steps: [
        { num: '01', title: 'Raw Material & MTC', desc: 'Q355B / project-specified steel verified against EN 10204 3.1 Mill Test Certificates and heat numbers.' },
        { num: '02', title: 'CNC Cutting & Drilling', desc: 'Gantry CNC plasma/flame cutting and precision hole drilling directly from Tekla NC data.' },
        { num: '03', title: 'Assembly & Welding', desc: 'H-beam fit-up, submerged-arc welding (SAW), and qualified manual welding on complex nodes.' },
        { num: '04', title: 'NDT & Dimensional QC', desc: 'Visual, dimensional, UT/MT weld testing, and 3D total-station checks on critical assemblies.' },
        { num: '05', title: 'Blasting & Coating', desc: 'Sa2.5 shot blasting, multi-coat anti-corrosion paint or hot-dip galvanizing with DFT verification.' },
        { num: '06', title: 'Marking & Final Release', desc: 'Permanent piece marks matched to erection drawings and itemized packing lists.' },
      ],
      photos: [
        { img: 'images/manufacturing/real/cnc-cutting.jpg', cap: 'CNC Gantry Plate Cutting' },
        { img: 'images/manufacturing/real/steel-welding-assembly-9822.webp', cap: 'Heavy Structural Assembly & Welding' },
        { img: 'images/manufacturing/real/qc-inspection.jpg', cap: 'Dimensional & Coating Inspection' },
      ],
      codesTitle: 'Supported Engineering Codes & Certification Systems',
      codes: ['GB (China)', 'AISC / AWS (USA)', 'EN 1090 / Eurocode', 'BS / AS/NZS', 'ISO 9001 QMS', 'EN 10204 3.1 MTC'],
    },
    p6: {
      kicker: '05 · EXPORT PACKING & CONTAINERIZED DELIVERY',
      title: 'Engineered for 40HQ & 40OT Sea Freight From Day One',
      lead: 'Export logistics starts at the detailing desk. Splice locations, member lengths, steel bundling racks, and container stowage plans are engineered to protect coatings and reduce sea freight.',
      diagram: 'images/diagrams/export-container-loading-flow-en.svg',
      photos: [
        { img: 'images/export/container-loading-310_web.jpg', cap: '40HQ Container Stowage with Timber Dunnage' },
        { img: 'images/manufacturing/real/component-marking.jpg', cap: '100% Piece Marking for Site Erection' },
        { img: 'images/export/loading-truck_web.jpg', cap: 'Heavy Member Dispatch to Port' },
      ],
      docsTitle: 'Complete Export Documentation Package',
      docs: [
        'Commercial Invoice & Detailed Piece-by-Piece Packing List',
        'Bill of Lading (B/L) Coordination & Export Customs Clearance',
        'Mill Test Certificates (MTC) & Factory QC Inspection Records',
        'Erection Drawings, Bolt Lists & Container-to-Zone Unloading Map',
      ],
    },
    p7: {
      kicker: '06 · REPRESENTATIVE PROJECT TRACK RECORD',
      title: 'Proven Supply Across Infrastructure, Industry & Logistics',
      lead: 'Selected domestic and overseas projects demonstrating heavy fabrication precision, tight tolerance control, and batch delivery reliability.',
      projects: [
        {
          img: 'images/projects/overseas/clean/t2-kingpost.jpg',
          loc: 'SINGAPORE · AVIATION INFRASTRUCTURE',
          title: 'Singapore Changi Airport T2 Connection',
          specs: '209 Kingposts · ~4,600 Tonnes · CHS 950×50 mm · ~110,000 Shear Studs',
          desc: 'Batch fabrication of heavy tubular kingpost columns with strict dimensional tolerance and third-party inspection compliance.',
        },
        {
          img: 'images/projects/overseas/clean/j102-station.jpg',
          loc: 'SINGAPORE · RAIL TRANSIT',
          title: 'Singapore LTA J102 MRT Station',
          specs: '~1,900 Tonnes · 15,000 External Flanges · 3D Total-Station QC',
          desc: 'Complex external-flange structural nodes manufactured under resident RTO factory supervision and ITA quality oversight.',
        },
        {
          img: 'images/projects/shenzhen-international-zhanjiang-logistics-port-aerial-rendering-clean.jpg',
          loc: 'GUANGDONG · LOGISTICS HUB',
          title: 'Zhanjiang Comprehensive Logistics Port',
          specs: 'Multi-Span Logistics Warehouses & Distribution Bays',
          desc: 'Large-scale steel framing fabrication and batch supply engineered for high-throughput warehousing and multi-dock logistics.',
        },
        {
          img: 'images/projects/guangzhou-gongkong-high-end-equipment-base-aerial-rendering-clean.jpg',
          loc: 'GUANGDONG · INDUSTRIAL PLANT',
          title: 'Guangzhou High-End Equipment R&D Base',
          specs: 'Heavy Industrial Workshops · Overhead Crane Bays',
          desc: 'Modern industrial manufacturing facility steel structure supply integrating crane runway systems and flexible production bays.',
        },
      ],
    },
    p8: {
      kicker: '07 · START YOUR PROJECT',
      title: 'RFQ Preparation Checklist & Direct Engineering Contact',
      lead: 'Share your drawings, BOQ, or basic dimensions. Our engineering team responds within 24 hours and delivers itemized quotations in 1–3 business days once specifications are complete.',
      check1Title: 'Option A · Have Drawings / BOQ',
      check1: [
        'Project country & city (for wind/seismic/climate context)',
        'Architectural or structural drawings (PDF / DWG / DXF / IFC)',
        'Bill of Quantities (BOQ) & technical specifications',
        'Specified design code, steel grade & coating requirements',
        'Target delivery schedule & destination port (FOB / CIF)',
      ],
      check2Title: 'Option B · Concept / Planning Stage',
      check2: [
        'Project country & intended use (workshop, warehouse, crane plant)',
        'Approximate Length × Width × Eave Height',
        'Overhead crane tonnage / quantity (if required)',
        'Roof & wall cladding / insulation requirements',
        'Optional: preview layout first in our free 3D configurator',
      ],
      contactTitle: 'Direct Engineering & Export Desk',
      qr1Label: 'Iris · A13112809306',
      qr2Label: 'Export · zhongsai166',
      wecomBtn: '1-Tap Add on WeCom / WeChat ↗',
      waBtn: 'Chat on WhatsApp (+86 131 1327 0408) ↗',
      footer: '© 2026 Shenzhen ZhongSai Steel Structure Import & Export Co., Ltd. · All rights reserved.',
    },
  },
  zh: {
    langAttr: 'zh-CN',
    docTitle: '中赛钢构 — 钢结构制造与出口能力画册',
    outFile: '中赛钢构-制造与出口能力画册-ZH.pdf',
    brand: '中赛钢构 · ZHONGSAI STEEL STRUCTURE',
    companyFull: '深圳市中赛钢结构进出口有限公司',
    siteUrl: 'https://zhongsai-steelstructure.com/zh/',
    siteDisplay: 'zhongsai-steelstructure.com',
    configUrl: 'https://design.zhongsai-steelstructure.com/workbench?lang=zh',
    waUrl: 'https://wa.me/8613113270408',
    wecomUrl: 'https://work.weixin.qq.com/ca/cawcdecda02ad29b5c',
    email: 'zb@zhongsai-steelstructure.com',
    phone: '+86 131 1327 0408',
    p1: {
      kicker: '2026 企业制造与出口能力画册',
      h1a: '面向全球工程的',
      h1b: '钢结构制造与',
      h1c: '出口交付专家。',
      lead: '从结构深化设计与广东重钢制造，到 40HQ 集装箱科学装柜与海外安装技术指导，全链路受控交付。',
      metrics: [
        { num: '15+', label: '年海外出口经验' },
        { num: '60+', label: '个交付国家与地区' },
        { num: 'GB / AISC / EN', label: '多国规范深化制造' },
        { num: '24小时', label: '工程师快速响应' },
      ],
      footLeft: '广东东莞 · 惠州制造基地 ｜ 深圳出口运营中心',
      footRight: '设计深化 · 工厂制造 · 出口交付',
    },
    p2: {
      kicker: '01 · 企业概览与服务边界',
      title: '从深化加工图到海外目的港的受控交付链路',
      lead: '中赛钢构整合结构工程深化团队、东莞与惠州制造基地及出口交付团队，为东南亚、中东、非洲、拉美等全球工业厂房、物流仓储及基础设施项目提供一站式钢结构供应。',
      stats: [
        { num: '2', unit: '大基地', desc: '东莞与惠州制造基地，紧邻深圳与广州出海口岸' },
        { num: '60+', unit: '国家', desc: '长期服务东南亚、中东、非洲及拉美海外工程项目' },
        { num: '3D', unit: '在线预览', desc: '免费在线 3D 预览 + Tekla/CAD 专业深化加工图' },
        { num: '1–3', unit: '工作日', desc: '资料完整后出具清晰分项报价与装柜预估方案' },
      ],
      incTitle: '中赛钢构核心交付范围',
      inc: [
        '结构设计支持、Tekla 三维建模与构件深化加工图编制',
        '主结构制造：焊接 H 型钢、箱型柱、吊车梁、重型钢桁架等',
        '次结构与围护：镀锌 C/Z 型檩条、支撑、压型钢板及保温夹芯板',
        'Sa2.5 抛丸除锈、多道防腐涂装或热浸镀锌表面处理',
        '100% 构件喷码编号、明细装箱单、40HQ/40OT 科学配载与出口单证',
        '海外安装图、编号对照表及远程/按约现场安装技术指导',
      ],
      excTitle: '清晰的工程责任边界',
      exc: [
        '项目所在国当地土建、混凝土基础及地脚螺栓预埋施工',
        '当地政府报批、规划许可及当地注册工程师签章确认',
        '海外现场吊装人工、吊机租赁及当地总包（EPC）施工',
        '目的港进口报关代理与当地内陆拖车（我方提供完整出口单证）',
      ],
      note: '明确制造出口与当地施工的界面边界，可有效规避海外工程推进中的隐性成本与工期风险。',
    },
    p3: {
      kicker: '02 · 核心建筑与产品体系',
      title: '工业厂房、物流仓储与重型钢结构方案',
      lead: '每一套钢结构方案都围绕真实使用工况定制——桥式行车吨位、托盘货架柱网、当地风雪地震荷载及海运集装箱限界。',
      cards: [
        {
          img: 'images/products/app-industrial-workshop-hero.jpg',
          tag: '工业生产厂房',
          title: '钢结构厂房与带行车车间',
          desc: '门式刚架与多跨重型钢框架，将桥式行车起重量、工作制、牛腿托架与柱脚反力一次纳入主体结构设计。',
        },
        {
          img: 'images/products/app-warehouse-logistics-hero.jpg',
          tag: '物流与仓储中心',
          title: '大跨度钢结构仓库与配送枢纽',
          desc: '围绕选择性、双深度或 VNA 窄通道货架优化柱网间距，统筹高位净空、多装卸月台开洞与屋墙保温。',
        },
        {
          img: 'images/company/factory-steel-beam-fabrication.jpg',
          tag: '重钢与特种结构',
          title: '重型钢构、夹层平台与管廊桁架',
          desc: '箱型柱、大跨钢桁架、厂房二层钢平台、矿业输送廊道及各类非标定制钢构件按图精密加工。',
        },
        {
          img: 'images/products/detail-loading-dock.jpg',
          tag: '围护与次结构系统',
          title: '钢檩条、围护板材与保温系统',
          desc: '随主体协同供应镀锌 C/Z 型檩条、金属压型板、聚氨酯/岩棉夹芯板、采光带及配套防水泛水件。',
        },
      ],
    },
    p4: {
      kicker: '03 · 数字化差异能力',
      title: '免费在线 3D 钢结构建筑配置器',
      lead: '还没有正式图纸？在工程启动前即可在浏览器里实时调节厂房/仓库尺寸，切换外观与钢构骨架视图，快速对齐方案方向。',
      views: [
        { img: 'images/design-tool/v2/exterior-1000.webp', title: '01 · 完整建筑外观', desc: '实时预览屋面坡度、墙面围护、装卸门洞、雨棚与整体体量。' },
        { img: 'images/design-tool/v2/frame-1000.webp', title: '02 · 钢结构骨架视图', desc: '隐藏围护板，清晰查看主刚架、钢柱、钢梁、檩条与支撑关系。' },
        { img: 'images/design-tool/v2/xray-1000.webp', title: '03 · X 光透视对照', desc: '半透明外壳与内部钢构同屏对照，沟通需求更直观高效。' },
      ],
      pathA: {
        tag: '暂无图纸客户',
        title: '免费 3D 预览 → 工程师定制正式设计',
        items: [
          '打开浏览器免费使用，无需注册登录，无需安装专业软件',
          '自由调整长宽高、门窗、行车、夹层与悬挑雨棚配置',
          '确认方向后由中赛工程师出具定制设计方案与分项报价',
        ],
      },
      pathB: {
        tag: '已有图纸 / BOQ 客户',
        title: '直接上传图纸 → 工程深化与精准报价',
        items: [
          '支持上传 PDF、DWG、DXF、IFC 或 Excel 工程量清单',
          '工程师核对钢材牌号、连接节点、防腐要求及装柜分段',
          '24 小时内工程师首次回复，资料完整后 1–3 个工作日分项报价',
        ],
      },
      ctaLabel: '立即免费体验 3D 预览 → design.zhongsai-steelstructure.com',
      disclaimer: '说明：在线 3D 配置器用于前期方案沟通与可视化预览，不替代正式施工图。正式结构验算、施工图及规范审查由专业结构工程师按项目所在地标准完成。',
    },
    p5: {
      kicker: '04 · 工厂制造与质量控制',
      title: '全流程可追溯的国际标准钢结构制造',
      lead: '从钢材入库炉批号核验、数控下料、埋弧焊接、抛丸除锈到干膜测厚与喷码出厂，每道关键工序均留存质检记录。',
      steps: [
        { num: '01', title: '原材入库与 MTC 核验', desc: 'Q355B 及项目指定牌号钢材均核对 EN 10204 3.1 材质证明与原始炉批号。' },
        { num: '02', title: '数控下料与精密钻孔', desc: 'Tekla 数控数据直连龙门切割与三维钻孔设备，严控孔距与下料精度。' },
        { num: '03', title: '组立矫正与埋弧焊接', desc: '自动埋弧焊（SAW）与持证焊工协同作业，保障厚板与复杂节点焊缝质量。' },
        { num: '04', title: '无损探伤与尺寸检验', desc: '外观、几何尺寸、UT/MT 探伤及关键复杂节点三维全站仪精密复测。' },
        { num: '05', title: '抛丸除锈与防腐涂装', desc: 'Sa2.5 抛丸除锈后执行多道防腐涂装或热镀锌，并逐批核查干膜厚度（DFT）。' },
        { num: '06', title: '喷码编号与出厂放行', desc: '每件构件永久喷码编号，与安装图、装箱清单一一对应。' },
      ],
      photos: [
        { img: 'images/manufacturing/real/cnc-cutting.jpg', cap: '数控龙门钢板切割下料' },
        { img: 'images/manufacturing/real/steel-welding-assembly-9822.webp', cap: '重型钢构件组立与焊接' },
        { img: 'images/manufacturing/real/qc-inspection.jpg', cap: '尺寸精度与涂层质量检验' },
      ],
      codesTitle: '支持执行的工程规范与国际认证体系',
      codes: ['中国标准 GB', '美国标准 AISC / AWS', '欧盟标准 EN 1090', '英标 BS / 澳标 AS', 'ISO 9001 质量体系', 'EN 10204 3.1 材质单'],
    },
    p6: {
      kicker: '05 · 科学装柜与海外出口交付',
      title: '从深化阶段即按 40HQ / 40OT 集装箱限界规划',
      lead: '海外项目最怕超长装不下、海运磕碰掉漆、工地找件混乱。我们在深化设计阶段就同步规划螺栓拼接点、钢托架打捆与卸货顺序。',
      diagram: 'images/diagrams/export-container-loading-flow-zh.svg',
      photos: [
        { img: 'images/export/container-loading-310_web.jpg', cap: '40HQ 集装箱垫木防护与科学配载' },
        { img: 'images/manufacturing/real/component-marking.jpg', cap: '100% 构件喷码编号对应安装图' },
        { img: 'images/export/loading-truck_web.jpg', cap: '大型钢构件装车发运至港口' },
      ],
      docsTitle: '随货配套完整出口与清关单证',
      docs: [
        '商业发票（CI）与逐件明细装箱单（PL）',
        '出口报关资料与海运提单（B/L）信息协调',
        '钢材材质证明书（MTC）与出厂质量检验记录',
        '海外安装图、高强螺栓清单及分柜卸货分区对照表',
      ],
    },
    p7: {
      kicker: '06 · 代表工程案例',
      title: '基础设施、高端制造与大型物流项目实证',
      lead: '精选新加坡与大湾区代表性工程，展现中赛钢构在重型节点加工、高精度公差控制及大批量交付上的真实履约能力。',
      projects: [
        {
          img: 'images/projects/overseas/clean/t2-kingpost.jpg',
          loc: '新加坡 · 航空枢纽基础设施',
          title: '新加坡樟宜机场 T2 连接通道项目',
          specs: '209 支 Kingpost · 约 4,600 吨 · CHS 950×50 mm · 约 11 万颗栓钉',
          desc: '重型钢管柱批次制造，严格执行高精度尺寸公差与第三方驻厂检验标准。',
        },
        {
          img: 'images/projects/overseas/clean/j102-station.jpg',
          loc: '新加坡 · 轨道交通站点',
          title: '新加坡 LTA J102 地铁站钢结构',
          specs: '约 1,900 吨 · 15,000 片外法兰节点 · 三维全站仪精度控制',
          desc: '采用复杂外法兰连接节点，全程接受 RTO 驻厂监造与 ITA 质量监督。',
        },
        {
          img: 'images/projects/shenzhen-international-zhanjiang-logistics-port-aerial-rendering-clean.jpg',
          loc: '广东湛江 · 现代物流枢纽',
          title: '湛江综合物流港钢结构项目',
          specs: '多跨大型物流仓库与配送枢纽钢结构供货',
          desc: '面向高吞吐量仓储配送需求的大跨度钢结构主体制作与批次交付。',
        },
        {
          img: 'images/projects/guangzhou-gongkong-high-end-equipment-base-aerial-rendering-clean.jpg',
          loc: '广东广州 · 高端装备基地',
          title: '广州高端装备研发生产基地',
          specs: '重型工业制造厂房 · 多跨带行车生产车间',
          desc: '大湾区现代装备制造厂房钢结构制作，整合吊车梁系统与灵活柱网空间。',
        },
      ],
    },
    p8: {
      kicker: '07 · 开启项目合作',
      title: '询价资料准备清单与工程师直连方式',
      lead: '发送图纸、BOQ 或基本建筑尺寸即可启动项目评估。我们承诺 24 小时内工程师首次回复，资料完整后 1–3 个工作日出具清晰分项报价。',
      check1Title: '路径 A · 已有图纸或工程量清单',
      check1: [
        '项目所在国家及城市（用于核对风荷载与气候环境）',
        '建筑图或结构图（支持 PDF / DWG / DXF / IFC）',
        '工程量清单（BOQ）及项目技术规格书',
        '指定设计规范、钢材牌号与涂装防腐要求',
        '期望交期与目的港（FOB / CIF 贸易条款）',
      ],
      check2Title: '路径 B · 暂无图纸 / 规划初期',
      check2: [
        '项目所在国家与建筑用途（厂房 / 仓库 / 带行车车间）',
        '大致长度 × 宽度 × 檐口高度参考尺寸',
        '是否需要桥式行车及大致起重量、台数',
        '屋面墙面压型板或保温夹芯板要求',
        '推荐：先用免费 3D 配置器预览体量，沟通更高效',
      ],
      contactTitle: '中赛工程与海外业务直连',
      qr1Label: 'Iris · A13112809306',
      qr2Label: '出口工厂 · zhongsai166',
      wecomBtn: '一键跳转添加企业微信 ↗',
      waBtn: 'WhatsApp 直连 (+86 131 1327 0408) ↗',
      footer: '© 2026 深圳市中赛钢结构进出口有限公司 · 保留所有权利',
    },
  },
};

function renderHtml(c) {
  const runningHeader = (pageNum) => `
    <div class="run-head">
      <span class="rh-brand">${c.brand}</span>
      <span class="rh-page">${String(pageNum).padStart(2, '0')} / 08</span>
    </div>`;
  const runningFooter = () => `
    <div class="run-foot">
      <a href="${c.siteUrl}">${c.siteDisplay}</a>
      <span>${c.email} &nbsp;·&nbsp; ${c.phone}</span>
    </div>`;

  return `<!DOCTYPE html>
<html lang="${c.langAttr}">
<head>
<meta charset="utf-8" />
<title>${c.docTitle}</title>
<style>
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", "Helvetica Neue", Arial, sans-serif;
    color: #0b1a28;
    background: #ffffff;
    line-height: 1.5;
  }
  a { color: inherit; text-decoration: none; }
  .page {
    position: relative;
    width: 210mm;
    height: 297mm;
    overflow: hidden;
    page-break-after: always;
    break-after: page;
    background: #f6f3ec;
    padding: 16mm 15mm 14mm;
    display: flex;
    flex-direction: column;
  }
  .page:last-child { page-break-after: auto; break-after: auto; }
  .page.dark { background: #0b1a28; color: #f6f3ec; }

  /* Running Header & Footer */
  .run-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 4mm;
    margin-bottom: 6mm;
    border-bottom: 0.35mm solid rgba(11, 26, 40, 0.14);
    font-size: 8.5pt;
    letter-spacing: 0.12em;
    font-weight: 700;
    color: #5b6b7a;
  }
  .page.dark .run-head { border-bottom-color: rgba(246, 243, 236, 0.16); color: #9db0c2; }
  .rh-page { color: #b8863b; }
  .run-foot {
    margin-top: auto;
    padding-top: 3.5mm;
    border-top: 0.35mm solid rgba(11, 26, 40, 0.12);
    display: flex;
    justify-content: space-between;
    font-size: 8pt;
    color: #64748b;
  }
  .page.dark .run-foot { border-top-color: rgba(246, 243, 236, 0.14); color: #94a3b8; }

  /* Typography */
  .kicker {
    font-size: 8.5pt;
    font-weight: 800;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #b8863b;
    margin-bottom: 2.5mm;
  }
  .h2 {
    font-size: 20pt;
    font-weight: 800;
    line-height: 1.2;
    letter-spacing: -0.02em;
    color: #0b1a28;
    margin-bottom: 3mm;
  }
  .page.dark .h2 { color: #ffffff; }
  .lead {
    font-size: 10pt;
    line-height: 1.62;
    color: #415262;
    margin-bottom: 6mm;
    max-width: 170mm;
  }
  .page.dark .lead { color: rgba(246, 243, 236, 0.8); }

  /* PAGE 1 COVER */
  .cover {
    padding: 0;
    background: #0b1a28;
    color: #ffffff;
  }
  .cover-bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.34;
  }
  .cover-grad {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(11,26,40,0.92) 0%, rgba(11,26,40,0.68) 42%, rgba(11,26,40,0.96) 100%);
  }
  .cover-inner {
    position: relative;
    z-index: 2;
    height: 100%;
    padding: 18mm 16mm 14mm;
    display: flex;
    flex-direction: column;
  }
  .cover-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 6mm;
    border-bottom: 0.4mm solid rgba(210, 165, 95, 0.35);
  }
  .cover-logo { height: 11mm; width: auto; }
  .cover-badge {
    font-size: 8pt;
    font-weight: 700;
    letter-spacing: 0.14em;
    color: #e3c48c;
    border: 0.35mm solid rgba(210, 165, 95, 0.5);
    padding: 2mm 4.5mm;
    border-radius: 999px;
  }
  .cover-hero { margin-top: 22mm; }
  .cover-kicker {
    font-size: 9.5pt;
    font-weight: 800;
    letter-spacing: 0.18em;
    color: #d2a55f;
    margin-bottom: 5mm;
  }
  .cover-h1 {
    font-size: 38pt;
    font-weight: 800;
    line-height: 1.08;
    letter-spacing: -0.025em;
    color: #ffffff;
    margin-bottom: 6mm;
  }
  .cover-h1 span { color: #d2a55f; }
  .cover-lead {
    font-size: 11.5pt;
    line-height: 1.65;
    color: rgba(246, 243, 236, 0.86);
    max-width: 145mm;
  }
  .cover-strip {
    margin-top: 16mm;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 4mm;
  }
  .cover-thumb {
    border-radius: 3mm;
    overflow: hidden;
    border: 0.35mm solid rgba(255, 255, 255, 0.18);
    height: 36mm;
  }
  .cover-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .cover-metrics {
    margin-top: auto;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 3.5mm;
    padding: 5.5mm;
    border-radius: 4mm;
    background: rgba(255, 255, 255, 0.06);
    border: 0.35mm solid rgba(210, 165, 95, 0.32);
  }
  .cm-num { font-size: 14pt; font-weight: 800; color: #e3c48c; line-height: 1.2; white-space: nowrap; }
  .cm-lbl { font-size: 8pt; color: rgba(246, 243, 236, 0.78); margin-top: 1mm; }
  .cover-foot {
    margin-top: 6mm;
    padding-top: 4mm;
    border-top: 0.3mm solid rgba(255, 255, 255, 0.15);
    display: flex;
    justify-content: space-between;
    font-size: 8.5pt;
    color: rgba(246, 243, 236, 0.72);
  }

  /* CARDS & GRIDS */
  .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3.5mm; }
  .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4mm; }
  .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 4.5mm; }

  .stat-card {
    background: #ffffff;
    border-radius: 3.5mm;
    padding: 4.5mm 4mm;
    border: 0.3mm solid rgba(11, 26, 40, 0.09);
  }
  .stat-num { font-size: 18pt; font-weight: 800; color: #0b1a28; line-height: 1.15; }
  .stat-num span { font-size: 9pt; font-weight: 700; color: #b8863b; margin-left: 1mm; }
  .stat-desc { font-size: 8.2pt; color: #526374; margin-top: 1.8mm; line-height: 1.45; }

  .box-card {
    background: #ffffff;
    border-radius: 4mm;
    padding: 5.5mm;
    border: 0.3mm solid rgba(11, 26, 40, 0.09);
  }
  .box-card.dark-card {
    background: #0b1a28;
    color: #f6f3ec;
    border-color: rgba(210, 165, 95, 0.25);
  }
  .box-card h3 {
    font-size: 11.5pt;
    font-weight: 800;
    margin-bottom: 3.5mm;
    color: #0b1a28;
  }
  .box-card.dark-card h3 { color: #e3c48c; }
  .bullet-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 2.3mm;
    font-size: 9pt;
    line-height: 1.48;
  }
  .bullet-list li { position: relative; padding-left: 4.2mm; }
  .bullet-list li::before {
    content: "";
    position: absolute;
    left: 0;
    top: 2mm;
    width: 1.8mm;
    height: 1.8mm;
    border-radius: 50%;
    background: #b8863b;
  }
  .box-card.dark-card .bullet-list li::before { background: #d2a55f; }
  .callout-note {
    margin-top: 5mm;
    padding: 4mm 5mm;
    border-radius: 3mm;
    background: rgba(184, 134, 59, 0.11);
    border-left: 1.2mm solid #b8863b;
    font-size: 8.8pt;
    color: #2b3b4a;
  }

  /* Photo Cards (P3 / P7) */
  .photo-card {
    background: #ffffff;
    border-radius: 4mm;
    overflow: hidden;
    border: 0.3mm solid rgba(11, 26, 40, 0.09);
    display: flex;
    flex-direction: column;
  }
  .photo-card .ph-img { height: 48mm; width: 100%; overflow: hidden; }
  .photo-card .ph-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .photo-card .ph-body { padding: 4.5mm 5mm 5mm; flex: 1; }
  .ph-tag { font-size: 7.5pt; font-weight: 800; letter-spacing: 0.1em; color: #b8863b; margin-bottom: 1.5mm; }
  .ph-title { font-size: 11.5pt; font-weight: 800; color: #0b1a28; margin-bottom: 1.8mm; line-height: 1.3; }
  .ph-specs {
    display: inline-block;
    font-size: 8pt;
    font-weight: 700;
    color: #0b1a28;
    background: #f1ece0;
    padding: 1mm 2.5mm;
    border-radius: 1.5mm;
    margin-bottom: 2mm;
  }
  .ph-desc { font-size: 8.6pt; color: #4a5b6c; line-height: 1.5; }

  /* Dark Bento (P4) */
  .view-card {
    background: rgba(255, 255, 255, 0.05);
    border: 0.3mm solid rgba(255, 255, 255, 0.14);
    border-radius: 3.5mm;
    overflow: hidden;
  }
  .view-card img { width: 100%; height: 34mm; object-fit: cover; display: block; }
  .view-body { padding: 3.5mm 4mm; }
  .view-body h4 { font-size: 9.5pt; font-weight: 800; color: #e3c48c; margin-bottom: 1.2mm; }
  .view-body p { font-size: 8.2pt; color: rgba(246, 243, 236, 0.78); line-height: 1.45; }

  .cta-bar {
    margin-top: 5mm;
    display: block;
    text-align: center;
    padding: 4mm 6mm;
    border-radius: 999px;
    background: linear-gradient(135deg, #d2a55f 0%, #b8863b 100%);
    color: #0b1a28;
    font-size: 10.5pt;
    font-weight: 800;
    letter-spacing: 0.02em;
  }

  /* Step Grid (P5) */
  .step-card {
    background: #ffffff;
    border-radius: 3.5mm;
    padding: 4mm;
    border: 0.3mm solid rgba(11, 26, 40, 0.09);
  }
  .step-num { font-size: 9pt; font-weight: 800; color: #b8863b; letter-spacing: 0.08em; }
  .step-card h4 { font-size: 10pt; font-weight: 800; color: #0b1a28; margin: 1mm 0 1.5mm; }
  .step-card p { font-size: 8.2pt; color: #4a5b6c; line-height: 1.45; }

  .cap-photo {
    background: #ffffff;
    border-radius: 3.5mm;
    overflow: hidden;
    border: 0.3mm solid rgba(11, 26, 40, 0.09);
  }
  .cap-photo img { width: 100%; height: 34mm; object-fit: cover; display: block; }
  .cap-photo div { padding: 2.2mm 3mm; font-size: 8pt; font-weight: 700; color: #0b1a28; text-align: center; }

  .pill-row { display: flex; flex-wrap: wrap; gap: 2.5mm; margin-top: 2.5mm; }
  .code-pill {
    padding: 1.6mm 3.6mm;
    border-radius: 999px;
    background: #0b1a28;
    color: #e3c48c;
    font-size: 8.2pt;
    font-weight: 700;
  }

  /* Diagram box (P6) */
  .diag-wrap {
    background: #ffffff;
    border-radius: 4mm;
    padding: 3.5mm;
    border: 0.3mm solid rgba(11, 26, 40, 0.09);
    margin-bottom: 5mm;
    text-align: center;
  }
  .diag-wrap img { width: 100%; max-height: 66mm; object-fit: contain; display: block; margin: 0 auto; }

  /* Back Cover (P8) */
  .contact-panel {
    margin-top: 6mm;
    background: rgba(255, 255, 255, 0.06);
    border: 0.35mm solid rgba(210, 165, 95, 0.35);
    border-radius: 4.5mm;
    padding: 6mm;
    display: grid;
    grid-template-columns: 1.25fr 0.75fr;
    gap: 6mm;
    align-items: center;
  }
  .cp-info h3 { font-size: 13pt; font-weight: 800; color: #e3c48c; margin-bottom: 2.5mm; }
  .cp-line { font-size: 9.5pt; color: #f6f3ec; margin-bottom: 1.8mm; }
  .cp-btns { display: flex; flex-direction: column; gap: 2.8mm; margin-top: 4mm; }
  .btn-wa {
    display: block; text-align: center; padding: 3mm 4mm; border-radius: 999px;
    background: #25d366; color: #0b1a28; font-size: 9pt; font-weight: 800;
  }
  .btn-wecom {
    display: block; text-align: center; padding: 3mm 4mm; border-radius: 999px;
    background: #07c160; color: #ffffff; font-size: 9pt; font-weight: 800;
  }
  .qr-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 3mm; }
  .qr-box { background: #ffffff; border-radius: 3mm; padding: 2.5mm; text-align: center; }
  .qr-box img { width: 100%; aspect-ratio: 1/1; object-fit: contain; display: block; }
  .qr-box span { display: block; margin-top: 1.5mm; font-size: 7.5pt; font-weight: 700; color: #0b1a28; }
</style>
</head>
<body>

<!-- PAGE 1: COVER -->
<section class="page cover">
  <img class="cover-bg" src="${img('images/manufacturing/real/factory-aerial-panorama.jpg')}" alt="" />
  <div class="cover-grad"></div>
  <div class="cover-inner">
    <div class="cover-top">
      <img class="cover-logo" src="${img('images/logo-zs-dark-bg.svg')}" alt="${c.brand}" />
      <span class="cover-badge">${c.siteDisplay.toUpperCase()}</span>
    </div>
    <div class="cover-hero">
      <p class="cover-kicker">${c.p1.kicker}</p>
      <h1 class="cover-h1">${c.p1.h1a}<br/>${c.p1.h1b}<br/><span>${c.p1.h1c}</span></h1>
      <p class="cover-lead">${c.p1.lead}</p>
    </div>
    <div class="cover-strip">
      <div class="cover-thumb"><img src="${img('images/company/factory-interior-production.webp')}" alt="" /></div>
      <div class="cover-thumb"><img src="${img('images/export/container-loading-310_web.jpg')}" alt="" /></div>
      <div class="cover-thumb"><img src="${img('images/projects/overseas/clean/t2-kingpost.jpg')}" alt="" /></div>
    </div>
    <div class="cover-metrics">
      ${c.p1.metrics.map((m) => `<div><div class="cm-num">${m.num}</div><div class="cm-lbl">${m.label}</div></div>`).join('')}
    </div>
    <div class="cover-foot">
      <span>${c.p1.footLeft}</span>
      <span>${c.p1.footRight}</span>
    </div>
  </div>
</section>

<!-- PAGE 2: COMPANY OVERVIEW & SERVICE SCOPE -->
<section class="page">
  ${runningHeader(2)}
  <p class="kicker">${c.p2.kicker}</p>
  <h2 class="h2">${c.p2.title}</h2>
  <p class="lead">${c.p2.lead}</p>
  <div class="grid-4" style="margin-bottom: 6mm;">
    ${c.p2.stats.map((s) => `<div class="stat-card"><div class="stat-num">${s.num}<span>${s.unit}</span></div><div class="stat-desc">${s.desc}</div></div>`).join('')}
  </div>
  <div class="grid-2" style="margin-bottom: 5mm;">
    <div class="box-card dark-card">
      <h3>${c.p2.incTitle}</h3>
      <ul class="bullet-list">${c.p2.inc.map((x) => `<li>${x}</li>`).join('')}</ul>
    </div>
    <div class="box-card">
      <h3>${c.p2.excTitle}</h3>
      <ul class="bullet-list">${c.p2.exc.map((x) => `<li>${x}</li>`).join('')}</ul>
      <div class="callout-note">${c.p2.note}</div>
    </div>
  </div>
  <div style="border-radius:4mm; overflow:hidden; height: 52mm; border:0.3mm solid rgba(11,26,40,0.09);">
    <img src="${img('images/manufacturing/real/workshop-overview-wide-9815.jpg')}" alt="" style="width:100%; height:100%; object-fit:cover; display:block;" />
  </div>
  ${runningFooter()}
</section>

<!-- PAGE 3: CORE BUILDING SYSTEMS -->
<section class="page">
  ${runningHeader(3)}
  <p class="kicker">${c.p3.kicker}</p>
  <h2 class="h2">${c.p3.title}</h2>
  <p class="lead">${c.p3.lead}</p>
  <div class="grid-2" style="gap: 5mm;">
    ${c.p3.cards.map((card) => `
      <div class="photo-card">
        <div class="ph-img"><img src="${img(card.img)}" alt="" /></div>
        <div class="ph-body">
          <div class="ph-tag">${card.tag}</div>
          <div class="ph-title">${card.title}</div>
          <p class="ph-desc">${card.desc}</p>
        </div>
      </div>`).join('')}
  </div>
  ${runningFooter()}
</section>

<!-- PAGE 4: 3D CONFIGURATOR (DARK SHOWCASE) -->
<section class="page dark">
  ${runningHeader(4)}
  <p class="kicker">${c.p4.kicker}</p>
  <h2 class="h2">${c.p4.title}</h2>
  <p class="lead">${c.p4.lead}</p>
  <div class="grid-3" style="margin-bottom: 6mm;">
    ${c.p4.views.map((v) => `
      <div class="view-card">
        <img src="${img(v.img)}" alt="" />
        <div class="view-body"><h4>${v.title}</h4><p>${v.desc}</p></div>
      </div>`).join('')}
  </div>
  <div class="grid-2">
    <div class="box-card dark-card" style="background: rgba(255,255,255,0.05);">
      <div class="ph-tag">${c.p4.pathA.tag}</div>
      <h3>${c.p4.pathA.title}</h3>
      <ul class="bullet-list">${c.p4.pathA.items.map((x) => `<li>${x}</li>`).join('')}</ul>
    </div>
    <div class="box-card dark-card" style="background: rgba(255,255,255,0.05);">
      <div class="ph-tag">${c.p4.pathB.tag}</div>
      <h3>${c.p4.pathB.title}</h3>
      <ul class="bullet-list">${c.p4.pathB.items.map((x) => `<li>${x}</li>`).join('')}</ul>
    </div>
  </div>
  <a class="cta-bar" href="${c.configUrl}">${c.p4.ctaLabel}</a>
  <p style="margin-top: 4mm; font-size: 8.2pt; color: rgba(246,243,236,0.68); line-height: 1.55;">${c.p4.disclaimer}</p>
  ${runningFooter()}
</section>

<!-- PAGE 5: MANUFACTURING & QUALITY CONTROL -->
<section class="page">
  ${runningHeader(5)}
  <p class="kicker">${c.p5.kicker}</p>
  <h2 class="h2">${c.p5.title}</h2>
  <p class="lead">${c.p5.lead}</p>
  <div class="grid-3" style="margin-bottom: 5mm;">
    ${c.p5.steps.map((s) => `<div class="step-card"><div class="step-num">${s.num}</div><h4>${s.title}</h4><p>${s.desc}</p></div>`).join('')}
  </div>
  <div class="grid-3" style="margin-bottom: 5mm;">
    ${c.p5.photos.map((p) => `<div class="cap-photo"><img src="${img(p.img)}" alt="" /><div>${p.cap}</div></div>`).join('')}
  </div>
  <div class="box-card" style="padding: 4.5mm 5mm;">
    <h3 style="margin-bottom: 1.5mm; font-size: 10.5pt;">${c.p5.codesTitle}</h3>
    <div class="pill-row">${c.p5.codes.map((x) => `<span class="code-pill">${x}</span>`).join('')}</div>
  </div>
  ${runningFooter()}
</section>

<!-- PAGE 6: EXPORT PACKING & CONTAINERIZED DELIVERY -->
<section class="page">
  ${runningHeader(6)}
  <p class="kicker">${c.p6.kicker}</p>
  <h2 class="h2">${c.p6.title}</h2>
  <p class="lead">${c.p6.lead}</p>
  <div class="diag-wrap">
    <img src="${img(c.p6.diagram)}" alt="" />
  </div>
  <div class="grid-3" style="margin-bottom: 5mm;">
    ${c.p6.photos.map((p) => `<div class="cap-photo"><img src="${img(p.img)}" alt="" /><div>${p.cap}</div></div>`).join('')}
  </div>
  <div class="box-card dark-card" style="padding: 5mm;">
    <h3 style="margin-bottom: 2.5mm;">${c.p6.docsTitle}</h3>
    <ul class="bullet-list" style="display:grid; grid-template-columns:1fr 1fr; gap:2.2mm 6mm;">
      ${c.p6.docs.map((x) => `<li>${x}</li>`).join('')}
    </ul>
  </div>
  ${runningFooter()}
</section>

<!-- PAGE 7: REPRESENTATIVE PROJECTS -->
<section class="page">
  ${runningHeader(7)}
  <p class="kicker">${c.p7.kicker}</p>
  <h2 class="h2">${c.p7.title}</h2>
  <p class="lead">${c.p7.lead}</p>
  <div class="grid-2" style="gap: 5mm;">
    ${c.p7.projects.map((p) => `
      <div class="photo-card">
        <div class="ph-img" style="height: 44mm;"><img src="${img(p.img)}" alt="" /></div>
        <div class="ph-body">
          <div class="ph-tag">${p.loc}</div>
          <div class="ph-title">${p.title}</div>
          <div class="ph-specs">${p.specs}</div>
          <p class="ph-desc">${p.desc}</p>
        </div>
      </div>`).join('')}
  </div>
  ${runningFooter()}
</section>

<!-- PAGE 8: RFQ CHECKLIST & BACK COVER -->
<section class="page dark">
  ${runningHeader(8)}
  <p class="kicker">${c.p8.kicker}</p>
  <h2 class="h2">${c.p8.title}</h2>
  <p class="lead">${c.p8.lead}</p>
  <div class="grid-2">
    <div class="box-card dark-card" style="background: rgba(255,255,255,0.05);">
      <h3>${c.p8.check1Title}</h3>
      <ul class="bullet-list">${c.p8.check1.map((x) => `<li>${x}</li>`).join('')}</ul>
    </div>
    <div class="box-card dark-card" style="background: rgba(255,255,255,0.05);">
      <h3>${c.p8.check2Title}</h3>
      <ul class="bullet-list">${c.p8.check2.map((x) => `<li>${x}</li>`).join('')}</ul>
    </div>
  </div>
  <div class="contact-panel">
    <div class="cp-info">
      <img src="${img('images/logo-zs-dark-bg.svg')}" alt="${c.brand}" style="height: 9mm; margin-bottom: 3.5mm;" />
      <h3>${c.p8.contactTitle}</h3>
      <div class="cp-line"><strong>${c.companyFull}</strong></div>
      <div class="cp-line">Web: <a href="${c.siteUrl}" style="color:#e3c48c;">${c.siteDisplay}</a></div>
      <div class="cp-line">3D Tool: <a href="${c.configUrl}" style="color:#e3c48c;">design.zhongsai-steelstructure.com</a></div>
      <div class="cp-line">Email: <a href="mailto:${c.email}" style="color:#e3c48c;">${c.email}</a></div>
      <div class="cp-line">WhatsApp / Tel: <a href="${c.waUrl}" style="color:#e3c48c;">${c.phone}</a></div>
      <div class="cp-btns">
        <a class="btn-wa" href="${c.waUrl}">${c.p8.waBtn}</a>
        <a class="btn-wecom" href="${c.wecomUrl}">${c.p8.wecomBtn}</a>
      </div>
    </div>
    <div class="qr-pair">
      <div class="qr-box">
        <img src="${img('images/contact/wechat-qr-iris.png')}" alt="${c.p8.qr1Label}" />
        <span>${c.p8.qr1Label}</span>
      </div>
      <div class="qr-box">
        <img src="${img('images/contact/wechat-qr-export.png')}" alt="${c.p8.qr2Label}" />
        <span>${c.p8.qr2Label}</span>
      </div>
    </div>
  </div>
  <div class="run-foot" style="justify-content:center;">
    <span>${c.p8.footer}</span>
  </div>
</section>

</body>
</html>`;
}

for (const lang of ['en', 'zh']) {
  const c = CONTENT[lang];
  const htmlPath = path.join(TMP_DIR, `brochure-${lang}.html`);
  const pdfPath = path.join(OUT_DIR, c.outFile);
  fs.writeFileSync(htmlPath, renderHtml(c), 'utf8');
  execFileSync(
    BROWSER,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--no-pdf-header-footer',
      `--print-to-pdf=${pdfPath}`,
      pathToFileURL(htmlPath).href,
    ],
    { stdio: 'pipe', timeout: 60000 }
  );
  const sizeMB = (fs.statSync(pdfPath).size / (1024 * 1024)).toFixed(2);
  console.log(`[brochure] generated ${lang.toUpperCase()} -> ${pdfPath} (${sizeMB} MB)`);
}
