/**
 * PHASE 23 — design preview content source.
 * Only facts already published on the live site or supplied by the client are used.
 * No invented clients, tonnages, certifications, countries, lead times or savings.
 */

export type Lang = 'en' | 'zh';

export const brand = {
  name: { en: 'ZhongSai Steel Structure', zh: '中赛钢构' },
  legal: {
    en: 'Shenzhen ZhongSai Steel Structure Import & Export Co., Ltd.',
    zh: '深圳市中赛钢结构进出口有限公司',
  },
  facts: {
    yearsSteel: 20,
    yearsExport: 15,
    baseM2: '100,000',
    capacityT: '100,000',
    workforce: '300+',
    countries: 'Global',
  },
  email: 'zb@zhongsai-steelstructure.com',
  whatsapp: 'https://wa.me/8613113270408',
  bases: {
    en: 'Dongguan and Huizhou manufacturing bases, Guangdong, China',
    zh: '中国广东东莞、惠州制造基地',
  },
};

export const certs = [
  { code: 'CE EN 1090', label: { en: 'Execution Class 1–3', zh: '执行等级 1–3' } },
  { code: 'CIDB', label: { en: 'Malaysia, IBS', zh: '马来西亚 CIDB' } },
  { code: 'ISO 9001', label: { en: 'Quality management', zh: '质量管理体系' } },
  { code: 'ISO 3834-2', label: { en: 'Welding quality', zh: '焊接质量体系' } },
  { code: 'ISO 14001', label: { en: 'Environmental', zh: '环境管理体系' } },
];

export const solutions = [
  {
    key: 'industrial',
    n: '01',
    title: { en: 'Industrial & Manufacturing', zh: '工业厂房与制造基地' },
    line: {
      en: 'Production halls, assembly workshops and metallurgical plants. Long spans, crane runway beams, heavy point loads.',
      zh: '生产车间、装配厂房与冶金厂区。大跨度、吊车梁、重型集中荷载。',
    },
    img: '/images/design/app-industrial-workshop-hero.jpg',
    href: '/en/steel-workshop/',
    hrefZh: '/zh/steel-workshop/',
  },
  {
    key: 'warehouse',
    n: '02',
    title: { en: 'Warehousing & Logistics', zh: '仓储与物流' },
    line: {
      en: 'Distribution centres, loading docks, canopies and high-bay racking layouts.',
      zh: '配送中心、装卸月台、雨篷与高货架库区布置。',
    },
    img: '/images/design/app-warehouse-logistics-hero.jpg',
    href: '/en/steel-warehouse/',
    hrefZh: '/zh/steel-warehouse/',
  },
  {
    key: 'mining',
    n: '03',
    title: { en: 'Mining, Energy & Heavy Industry', zh: '矿业、能源与重工业' },
    line: {
      en: 'Screen houses, conveyor galleries, pipe racks, silo and bin support structures.',
      zh: '筛分站、输送廊、管廊、料仓与筒仓支撑结构。',
    },
    img: '/images/design/app-mining-energy-hero.jpg',
    href: '/en/steel-mining-factory/',
    hrefZh: '/zh/steel-mining-factory/',
  },
  {
    key: 'agri',
    n: '04',
    title: { en: 'Agriculture & Livestock', zh: '农业与养殖' },
    line: {
      en: 'Grain storage, poultry houses, dairy and greenhouse frames with corrosion control.',
      zh: '粮食储存、禽舍、牧场与温室骨架，配套防腐控制。',
    },
    img: '/images/design/app-agriculture-livestock.jpg',
    href: '/en/agricultural-steel-buildings/',
    hrefZh: '/zh/agricultural-steel-buildings/',
  },
  {
    key: 'commercial',
    n: '05',
    title: { en: 'Commercial & Public', zh: '商业与公共建筑' },
    line: {
      en: 'Malls, exhibition halls, hospitals, schools and long-span public roofs.',
      zh: '商场、展馆、医院、学校与大跨公共屋面。',
    },
    img: '/images/design/app-commercial-public-building.jpg',
    href: '/en/commercial-public-steel-buildings/',
    hrefZh: '/zh/commercial-public-steel-buildings/',
  },
  {
    key: 'transport',
    n: '06',
    title: { en: 'Transport & Infrastructure', zh: '交通与基础设施' },
    line: {
      en: 'Airport structures, stations, bridges, gantries and noise barriers.',
      zh: '机场结构、车站、桥梁、龙门架与声屏障。',
    },
    img: '/images/design/app-transport-infrastructure.jpg',
    href: '/en/transportation-infrastructure-steel/',
    hrefZh: '/zh/transportation-infrastructure-steel/',
  },
];

export const projects = [
  {
    key: 'sg',
    name: { en: 'Singapore Changi Airport T2 Connect', zh: '新加坡樟宜机场 T2 Connect' },
    place: { en: 'Singapore', zh: '新加坡' },
    sector: { en: 'Airport expansion', zh: '机场扩建' },
    figure: { en: '209 kingposts · approx. 4,600 t', zh: '209 根 Kingpost · 约 4,600 吨' },
    note: {
      en: 'CHS950×50 and UB914×419×446.4 sections, 110,000 D25×100 shear studs.',
      zh: '采用 CHS950×50、UB914×419×446.4 等材料，11 万颗 D25×100 栓钉。',
    },
    img: '/images/projects/overseas/singapore-airport-t2-connect.jpg',
    href: '/en/projects/singapore-airport-t2-connect/',
    hrefZh: '/zh/projects/singapore-airport-t2-connect/',
  },
  {
    key: 'macau',
    name: { en: 'Macau Londoner', zh: '澳门伦敦人' },
    place: { en: 'Macau', zh: '中国澳门' },
    sector: { en: 'Commercial renovation', zh: '商业旧改' },
    figure: { en: 'Approx. 8,000 t · 2-year programme', zh: '约 8,000 吨 · 历时 2 年' },
    note: {
      en: 'VIP lobby canopy, Crystal Palace roof, GRC-supported frame and performance hall.',
      zh: 'VIP 大堂雨篷、水晶宫屋面、GRC 背负钢架与演艺馆。',
    },
    img: '/images/projects/overseas/macau-londoner.jpg',
    href: '/en/projects/macau-londoner/',
    hrefZh: '/zh/projects/macau-londoner/',
  },
  {
    key: 'luxshare',
    name: { en: 'Shantou Luxshare Precision', zh: '汕头立讯精密产业中心' },
    place: { en: 'Shantou, Guangdong', zh: '广东汕头' },
    sector: { en: 'Industrial park', zh: '产业园区' },
    figure: { en: 'Multi-building production campus', zh: '多栋生产厂区' },
    note: {
      en: 'Large-floorplate workshops with coordinated roof and wall cladding packages.',
      zh: '大面宽生产车间，屋面与墙面围护系统同步深化。',
    },
    img: '/images/projects/shantou-luxshare-precision-electronics-aerial-rendering.jpg',
    href: '/en/projects/shantou-luxshare-electronics-center/',
    hrefZh: '/zh/projects/shantou-luxshare-electronics-center/',
  },
  {
    key: 'cnpc',
    name: { en: 'CNPC Cracking Furnace', zh: '中油六建裂解炉' },
    place: { en: 'Guangdong', zh: '广东' },
    sector: { en: 'Energy & petrochemical', zh: '石化能源' },
    figure: { en: 'Heavy process structure', zh: '重型工艺结构' },
    note: {
      en: 'Furnace support steelwork fabricated to process-plant tolerances.',
      zh: '裂解炉支撑钢结构，按工艺装置精度制造。',
    },
    img: '/images/projects/cnpc-sixth-construction-cracking-furnace-aerial-view.jpg',
    href: '/en/projects/cnpc-cracking-furnace/',
    hrefZh: '/zh/projects/cnpc-cracking-furnace/',
  },
];

export const processSteps = [
  {
    n: '01',
    title: { en: 'Project review', zh: '项目评审' },
    detail: {
      en: 'Location, use, dimensions, loading basis and what drawings already exist.',
      zh: '确认项目地点、用途、尺寸、荷载依据与已有图纸。',
    },
  },
  {
    n: '02',
    title: { en: 'Engineering & detailing', zh: '工程与深化' },
    detail: {
      en: 'Shop drawings, connection detailing and a buildability review before steel is cut.',
      zh: '加工图、节点深化，在切割前完成可制造性复核。',
    },
  },
  {
    n: '03',
    title: { en: 'Fabrication & QC', zh: '制造与质检' },
    detail: {
      en: 'Cutting, welding, dimensional inspection, surface treatment and documented QC.',
      zh: '切割、焊接、尺寸检验、表面处理与可追溯质检记录。',
    },
  },
  {
    n: '04',
    title: { en: 'Marking, packing & loading', zh: '标记、包装与装柜' },
    detail: {
      en: 'Component marks, packing lists and container loading plans issued together.',
      zh: '构件标记、装箱单与装柜方案同步交付。',
    },
  },
  {
    n: '05',
    title: { en: 'Export coordination', zh: '出口协调' },
    detail: {
      en: 'Shipping documents, port handling and delivery sequence aligned to site programme.',
      zh: '出口单证、港口操作与现场进度匹配的到货顺序。',
    },
  },
  {
    n: '06',
    title: { en: 'Installation guidance', zh: '安装技术指导' },
    detail: {
      en: 'Erection drawings, bolt sequence and remote technical support during installation.',
      zh: '安装图、螺栓顺序与安装期间远程技术支持。',
    },
  },
];

export const boundary = {
  en: {
    ours: ['Design coordination and detailing', 'Fabrication and QC', 'Marking, packing and container loading', 'Export coordination', 'Installation technical guidance'],
    theirs: ['Permits and registered engineer', 'Foundations and civil works', 'Local labour and physical erection', 'Authority submissions'],
  },
  zh: {
    ours: ['设计协调与深化', '制造与质检', '标记、包装与装柜', '出口协调', '安装技术指导'],
    theirs: ['许可与注册工程师', '基础与土建', '本地人工与现场吊装', '主管部门申报'],
  },
};

export const nav = [
  { label: { en: 'Solutions', zh: '解决方案' }, href: '/en/solutions/', hrefZh: '/zh/solutions/' },
  { label: { en: 'Projects', zh: '项目案例' }, href: '/en/projects/', hrefZh: '/zh/projects/' },
  { label: { en: 'Manufacturing', zh: '制造能力' }, href: '/en/manufacturing-quality/', hrefZh: '/zh/manufacturing-quality/' },
  { label: { en: 'Engineering', zh: '工程设计' }, href: '/en/engineering-design/', hrefZh: '/zh/engineering-design/' },
  { label: { en: 'Resources', zh: '技术资源' }, href: '/en/resources/', hrefZh: '/zh/resources/' },
  { label: { en: 'About', zh: '关于中赛' }, href: '/en/about/', hrefZh: '/zh/about/' },
];

export const ui = {
  en: {
    quoteCta: 'Send drawings for quotation',
    quoteShort: 'Request a quote',
    langSwitch: '中文',
    langHref: '/design/{scheme}/zh/',
    heroEyebrow: 'Steel structure manufacturing & project supply',
    heroH1a: 'Steel structures,',
    heroH1b: 'built to the drawing.',
    heroH1c: '',
    heroLead:
      'ZhongSai supports overseas steel projects from design coordination and detailing through fabrication, QC, packing, container loading and installation guidance.',
    viewProjects: 'See selected projects',
    trustTitle: 'Manufacturing evidence, not marketing claims',
    solutionsTitle: 'By project application',
    solutionsLead: 'Six application families. One detailing and fabrication standard.',
    allSolutions: 'All solutions',
    manufacturingTitle: 'From plate to container',
    projectsTitle: 'Selected projects',
    allProjects: 'All projects',
    processTitle: 'How a project moves',
    processLead: 'Six stages, each with a defined deliverable and a named owner.',
    rfqTitle: 'Two ways to start',
    rfqLead: 'Send what you already have. We will tell you what is still missing.',
    rfqA: 'I have drawings or a BOQ',
    rfqAdesc: 'Upload structural drawings, architectural drawings or a bill of quantities. We review buildability and revert with a fabrication scope.',
    rfqB: 'I do not have complete drawings',
    rfqBdesc: 'Send the site location, building use, approximate dimensions and any loading information. We help define the scope before pricing.',
    rfqCheck: 'What helps us quote faster',
    footerNote: 'Design preview for internal evaluation. Not indexed, no analytics, no form submission.',
  },
  zh: {
    quoteCta: '提交图纸获取报价',
    quoteShort: '获取报价',
    langSwitch: 'English',
    langHref: '/design/{scheme}/',
    heroEyebrow: '钢结构制造与项目供货',
    heroH1a: '钢结构，',
    heroH1b: '按图建造。',
    heroH1c: '',
    heroLead:
      '中赛为海外钢结构项目提供从设计协调、深化出图，到制造、质检、包装装柜与安装技术指导的全过程支持。',
    viewProjects: '查看代表项目',
    trustTitle: '用制造证据说话',
    solutionsTitle: '按项目应用分类',
    solutionsLead: '六大应用方向，同一套深化与制造标准。',
    allSolutions: '全部解决方案',
    manufacturingTitle: '从钢板到集装箱',
    projectsTitle: '代表项目',
    allProjects: '全部项目',
    processTitle: '项目如何推进',
    processLead: '六个阶段，每个阶段都有明确交付物与责任方。',
    rfqTitle: '两种开始方式',
    rfqLead: '把已有的资料发给我们，我们来告诉你还缺什么。',
    rfqA: '已有图纸或工程量清单',
    rfqAdesc: '上传结构图、建筑图或工程量清单。我们复核可制造性，并给出制造范围与报价。',
    rfqB: '暂无完整图纸',
    rfqBdesc: '提供项目地点、建筑用途、大致尺寸与已知荷载信息。我们先协助明确范围，再进入报价。',
    rfqCheck: '提供这些信息可以更快报价',
    footerNote: '内部评审用设计预览，不参与索引、不加载统计、不提交表单。',
  },
};

export const rfqInputs = {
  en: ['Site country and location', 'Building use and dimensions', 'Drawings or BOQ if available', 'Crane, load or corrosion requirements', 'Target delivery window'],
  zh: ['项目国家与地点', '建筑用途与尺寸', '已有图纸或工程量清单', '吊车、荷载或防腐要求', '期望交付时间'],
};

export const t = <T,>(v: { en: T; zh: T }, lang: Lang): T => v[lang];
