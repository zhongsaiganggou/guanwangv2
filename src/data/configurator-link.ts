// configurator-link.ts — 中赛钢构智能设计台（3D 在线建筑配置）唯一配置源
//
// 2026-12-24 WEB-DESIGN-01：设计台改为独立子域名公开版。
// 2026-12-25 WEB-DESIGN-02：
//   1. 文案从“免费设计软件”改为“概念方案配置工具”，不承诺正式工程设计、施工图、准确报价或结构验算；
//   2. 三模式素材升级为同一栋示例建筑的高质量方案示意（完整建筑 / 钢结构骨架 / X 光透视），
//      在素材与页面中均标注“建筑方案示意 / 3D 建筑配置演示 / 概念性设计方案”；
//   3. 链接协议固定为 https://design.zhongsai-steelstructure.com/workbench?lang=zh|en，
//      不新增 type/template/尺寸/用途等未支持参数；UTM 白名单由 configurator-track.js 合并。
//
// 功能开关：PUBLIC_DESIGN_TOOL_ENABLED=false 关闭；未设置或其它值默认开启。

export const CONFIGURATOR_BASE = 'https://design.zhongsai-steelstructure.com/workbench';

export type ConfiguratorLang = 'zh' | 'en';

/** 分析事件 configurator_click 的来源分类（沿用 WEB-DESIGN-01 口径） */
export type ConfiguratorSource =
  | 'home_module'
  | 'hero'
  | 'nav'
  | 'footer'
  | 'product'
  | 'planning'
  | 'contact'
  | 'landing'
  | 'other';

/** 集中功能开关：只认 PUBLIC_DESIGN_TOOL_ENABLED=false 为关闭，其余（含未设置）默认开启 */
const enabledFlag = import.meta.env.PUBLIC_DESIGN_TOOL_ENABLED;
export const CONFIGURATOR_ENABLED = String(enabledFlag) !== 'false';

/**
 * 设计台外链地址；开关关闭时返回空字符串。
 * 调用方一律用 `href={href || undefined}` 落地，关闭态无 href 天然不可聚焦，并挂 aria-disabled="true"。
 */
export function configuratorHref(lang: ConfiguratorLang): string {
  if (!CONFIGURATOR_ENABLED) return '';
  const url = new URL(CONFIGURATOR_BASE);
  url.searchParams.set('lang', lang);
  return url.toString();
}

/** 外链统一打开方式：新窗口 + 断开 opener 引用 */
export const CONFIGURATOR_LINK_ATTRS = { target: '_blank', rel: 'noopener noreferrer' } as const;

/**
 * 三张同一栋示例建筑的概念方案示意（WEB-DESIGN-02）：
 * 同一建筑体量、观察角度、门窗位置、场地与光照；标注“建筑方案示意”，不冒充已建工程。
 */
export const DESIGN_TOOL_IMAGES = {
  exterior: {
    key: 'exterior',
    src: '/images/design-tool/v2/exterior-1000.webp',
    avifSet:
      '/images/design-tool/v2/exterior-640.avif 640w, /images/design-tool/v2/exterior-1000.avif 1000w, /images/design-tool/v2/exterior-1600.avif 1600w',
    webpSet:
      '/images/design-tool/v2/exterior-640.webp 640w, /images/design-tool/v2/exterior-1000.webp 1000w, /images/design-tool/v2/exterior-1600.webp 1600w',
    width: 1600,
    height: 900,
    title: { zh: '完整建筑', en: 'Full Building' },
    alt: {
      zh: '同一栋示例钢结构工业厂房的完整建筑方案示意渲染图，可见金属屋面、压型钢板墙面与门窗',
      en: 'Concept render of a complete example steel industrial building, showing the metal roof, profiled wall cladding and openings',
    },
    note: { zh: '屋面、墙面、门窗与整体比例同步预览', en: 'Roof, walls, openings and overall proportions in one view' },
  },
  frame: {
    key: 'frame',
    src: '/images/design-tool/v2/frame-1000.webp',
    avifSet:
      '/images/design-tool/v2/frame-640.avif 640w, /images/design-tool/v2/frame-1000.avif 1000w, /images/design-tool/v2/frame-1600.avif 1600w',
    webpSet:
      '/images/design-tool/v2/frame-640.webp 640w, /images/design-tool/v2/frame-1000.webp 1000w, /images/design-tool/v2/frame-1600.webp 1600w',
    width: 1600,
    height: 900,
    title: { zh: '钢结构骨架', en: 'Structural Frame' },
    alt: {
      zh: '同一栋示例建筑在钢结构骨架模式下的方案示意渲染图，可见钢柱、钢梁、檩条与支撑',
      en: 'Concept render of the same example building in structural frame mode, showing steel columns, beams, purlins and bracing',
    },
    note: { zh: '柱、梁、檩条与支撑的空间关系一眼看清', en: 'Columns, beams, purlins and bracing at a glance' },
  },
  xray: {
    key: 'xray',
    src: '/images/design-tool/v2/xray-1000.webp',
    avifSet:
      '/images/design-tool/v2/xray-640.avif 640w, /images/design-tool/v2/xray-1000.avif 1000w, /images/design-tool/v2/xray-1600.avif 1600w',
    webpSet:
      '/images/design-tool/v2/xray-640.webp 640w, /images/design-tool/v2/xray-1000.webp 1000w, /images/design-tool/v2/xray-1600.webp 1600w',
    width: 1600,
    height: 900,
    title: { zh: 'X 光透视', en: 'X-Ray View' },
    alt: {
      zh: '同一栋示例建筑在 X 光透视模式下的方案示意渲染图，半透明外壳内可见内部钢结构',
      en: 'Concept render of the same example building in X-ray mode, showing the internal steel frame inside a translucent envelope',
    },
    note: { zh: '同时核对建筑外观与内部结构关系', en: 'Check the envelope and internal structure together' },
  },
} as const;

export type DesignToolImageKey = keyof typeof DESIGN_TOOL_IMAGES;

/** 首页与落地页三模式切换说明（集中管理，按钮与说明同步） */
export const DESIGN_TOOL_MODES = [
  {
    key: 'exterior',
    num: '01',
    title: { zh: '完整建筑', en: 'Full Building' },
    short: { zh: '查看建筑外形与围护', en: 'Envelope & overall look' },
    body: {
      zh: '先看建筑整体：屋面形式、墙面围护、门窗位置与体量比例。适合在还没有图纸时，把“想建多大、做什么用”变成可讨论的外观参考。',
      en: 'Start with the whole building: roof form, wall cladding, opening positions and proportions. Useful when drawings are not ready and the brief still needs a visual reference.',
    },
  },
  {
    key: 'frame',
    num: '02',
    title: { zh: '钢结构骨架', en: 'Structural Frame' },
    short: { zh: '查看柱、梁、檩条与支撑', en: 'Columns, beams, purlins, bracing' },
    body: {
      zh: '隐去屋面与墙面，查看钢柱、钢梁、檩条和支撑的空间关系，帮助您把使用需求（跨度感、层高感、内部空间）说得更具体。',
      en: 'Hide the cladding to see how columns, beams, purlins and bracing are arranged, so you can describe spatial needs such as clear span and height more concretely.',
    },
  },
  {
    key: 'xray',
    num: '03',
    title: { zh: 'X 光透视', en: 'X-Ray View' },
    short: { zh: '外观与结构同屏对照', en: 'Envelope and frame together' },
    body: {
      zh: '半透明外壳与内部钢结构同屏对照，便于说明建筑外观和内部结构的关系；这一视图是概念演示，不是结构计算或施工图。',
      en: 'Compare a translucent envelope with the internal steel frame in one view. This is a conceptual demonstration, not structural calculation or construction drawings.',
    },
  },
] as const;

/** 预留短视频能力：填入 src 后首图自动渐进增强为静音循环视频，静态图/低性能/省流/减动效自动回退 */
export const DESIGN_TOOL_VIDEO: { src: string; poster: string } = {
  src: '',
  poster: DESIGN_TOOL_IMAGES.exterior.src,
};

export interface ConfiguratorCopy {
  /** 顶部导航词条 */
  nav: string;
  /** 首页展示模块 eyebrow */
  homeLabel: string;
  /** 首页展示模块标题 */
  homeH2: string;
  /** 首页展示模块说明 */
  homeDesc: string;
  /** 主 CTA */
  cta: string;
  /** 辅助说明 */
  hint: string;
  /** 首屏入口 A 文案 */
  heroCta: string;
  /** 首屏入口 B（已有图纸）文案 */
  heroHaveDrawings: string;
  /** 展示素材下方的示例与概念标注 */
  sampleNote: string;
  /** 首页展示模式栏目标签 */
  galleryLabel: string;
  /** 落地页 H1 / 正文 / meta */
  landingH1: string;
  landingBody: string;
  metaDescription: string;
  /** 功能关闭时统一降级文案 */
  offCta: string;
  offNote: string;
}

const CONFIGURATOR_COPY: Record<ConfiguratorLang, ConfiguratorCopy> = {
  zh: {
    nav: '在线设计',
    homeLabel: '3D 建筑配置演示',
    homeH2: '有建厂想法，还没有图纸？先看看您的钢结构建筑方案。',
    homeDesc:
      '根据建筑用途、尺寸与使用需求，在线探索钢结构厂房或仓库的初步方案，再与中赛钢构沟通设计、制造及出口交付。',
    cta: '开始设计我的建筑',
    hint: '免费使用在线配置工具 · 无需注册登录 · 输出为概念方案示意',
    heroCta: '开始设计我的建筑',
    heroHaveDrawings: '已有图纸？提交项目需求',
    sampleNote: '建筑方案示意 · 3D 建筑配置演示 · 非已建工程',
    galleryLabel: '同一栋示例建筑的三种展示模式',
    landingH1: '在线配置钢结构建筑初步方案',
    landingBody:
      '根据建筑用途、尺寸和使用需求，在中赛钢构在线建筑配置工具中探索钢结构厂房或仓库的初步建筑方案，再与我们的团队沟通设计、制造及出口交付。工具输出为概念方案示意，不等同于正式工程设计、施工图、结构计算或准确报价。',
    metaDescription:
      '中赛钢构在线钢结构建筑配置工具：按用途调整尺寸、门窗、夹层、吊车与雨棚，探索厂房或仓库初步方案。概念示意，不替代正式工程设计。',
    offCta: '暂未开放',
    offNote: '3D 在线建筑配置工具暂未开放，请通过联系页面获取项目支持。',
  },
  en: {
    nav: '3D Configurator',
    homeLabel: '3D BUILDING CONFIGURATOR',
    homeH2: 'Plan Your Steel Building Before You Build',
    homeDesc:
      'Explore an initial steel building concept based on your intended use, dimensions and project needs, then discuss design, fabrication and export delivery with ZhongSai Steel Structure.',
    cta: 'Start Designing Your Building',
    hint: 'Free-to-use configurator · No registration or login · Concept scheme only',
    heroCta: 'Start Designing Your Building',
    heroHaveDrawings: 'Already Have Drawings? Contact Our Team',
    sampleNote: 'Concept visual · 3D building configurator demo · Not a built project',
    galleryLabel: 'Three views of the same example building',
    landingH1: 'Configure Your Steel Building Concept Online',
    landingBody:
      'Use ZhongSai’s online building configurator to explore an initial concept for a steel factory or warehouse based on intended use, dimensions and project needs, then discuss design, fabrication and export delivery with our team. The output is a conceptual scheme, not formal engineering design, construction drawings, structural calculation or an accurate quotation.',
    metaDescription:
      'Explore an initial steel factory or warehouse concept with ZhongSai’s online building configurator. Adjust dimensions, openings, mezzanine, crane and canopy options. Concept only, not formal engineering design.',
    offCta: 'Not yet available',
    offNote: 'The 3D building configurator is not yet publicly available. Please use the contact page for project support.',
  },
};

/** 关闭态覆盖：只覆盖需要呈现“暂未开放”的位置；导航词条仍保持「在线设计 / 3D Configurator」 */
const CONFIGURATOR_OFF_COPY: Record<ConfiguratorLang, Partial<ConfiguratorCopy>> = {
  zh: {
    homeH2: '3D 在线建筑配置暂未开放',
    homeDesc: '3D 在线建筑配置工具暂未开放，请通过联系页面获取项目支持。',
    cta: '暂未开放',
    heroCta: '在线建筑配置暂未开放',
    hint: '',
    landingH1: '在线建筑配置工具暂未开放',
    landingBody: '3D 在线建筑配置工具暂未开放，请通过联系页面获取项目支持。',
    metaDescription: '中赛钢构 3D 在线建筑配置工具暂未开放，请通过联系页面获取项目支持。',
  },
  en: {
    homeH2: '3D Building Configurator — Coming Soon',
    homeDesc: 'The 3D building configurator is not yet publicly available. Please use the contact page for project support.',
    cta: 'Not yet available',
    heroCta: '3D Configurator Coming Soon',
    hint: '',
    landingH1: 'Online Building Configurator — Coming Soon',
    landingBody: 'The 3D building configurator is not yet publicly available. Please use the contact page for project support.',
    metaDescription:
      'ZhongSai Steel Structure’s 3D building configurator is not yet publicly available. Please use the contact page for project support.',
  },
};

export type ConfiguratorCopyResolved = ConfiguratorCopy;

/** 唯一取文案入口：开启态原样返回；关闭态按关闭文案覆盖 */
export function configuratorCopy(lang: ConfiguratorLang): ConfiguratorCopyResolved {
  const base = CONFIGURATOR_COPY[lang];
  if (CONFIGURATOR_ENABLED) return { ...base };
  return { ...base, ...CONFIGURATOR_OFF_COPY[lang] };
}

/** 页面场景化文案（集中管理，各页面按 key 取用，避免散落硬编码） */
export type DesignToolPromoKey =
  | 'workshop'
  | 'warehouse'
  | 'planning'
  | 'engineering'
  | 'contact'
  | 'quote'
  | 'industrial'
  | 'logistics'
  | 'mezzanine'
  | 'projects'
  | 'country'
  | 'article';

export interface DesignToolPromoCopy {
  title: string;
  desc: string;
  /** 场景化主 CTA；缺省用全局 cta */
  cta?: string;
  /** 场景化备注，提醒概念方案边界 */
  note?: string;
}

const DESIGN_TOOL_PROMO_COPY: Record<DesignToolPromoKey, Record<ConfiguratorLang, DesignToolPromoCopy>> = {
  workshop: {
    zh: {
      title: '先配置厂房尺寸，再发送询价',
      desc: '按工艺需求调整跨度、长度、檐高与门窗，先得到可讨论的初步方案；已有图纸的客户可直接进入询价。',
      cta: '配置厂房初步方案',
    },
    en: {
      title: 'Size your factory concept, then request a quote',
      desc: 'Adjust span, length, eaves height and openings around your process needs to start a discussion. If drawings are ready, go straight to a quote request.',
      cta: 'Configure a factory concept',
    },
  },
  warehouse: {
    zh: {
      title: '先模拟仓库体量与布局，再确认方案',
      desc: '调整长度、宽度、檐高、门窗与雨棚，查看仓储建筑外观与内部结构关系；现有仓库图纸可直接发送询价。',
      cta: '配置仓库初步方案',
    },
    en: {
      title: 'Shape your warehouse concept before design starts',
      desc: 'Adjust length, width, eaves height, openings and canopy to review the envelope and internal frame. Warehouse drawings can be sent directly for a quote.',
      cta: 'Configure a warehouse concept',
    },
  },
  planning: {
    zh: {
      title: '还没有图纸？先把建设想法可视化',
      desc: '用建筑配置工具探索尺寸与主要配置，得到可用于沟通的初步方案，再与中赛确认结构范围与报价输入。',
      cta: '开始配置建筑方案',
    },
    en: {
      title: 'No drawings yet? Turn the brief into a concept view',
      desc: 'Explore dimensions and main options in the configurator to create a discussion-ready concept, then confirm structural scope and quotation inputs with ZhongSai.',
      cta: 'Start a building concept',
    },
  },
  engineering: {
    zh: {
      title: '进入深化前，先把建筑条件对齐',
      desc: '用概念方案确认建筑体量、门窗与内部配置，减少前期反复；正式设计、结构计算与施工图仍由注册工程师及设计团队负责。',
      cta: '先做方案示意',
    },
    en: {
      title: 'Align the building brief before detailing',
      desc: 'Use a concept view to align on massing, openings and internal options. Formal design, structural calculation and construction drawings remain the responsibility of registered engineers.',
      cta: 'Create a concept view',
    },
  },
  contact: {
    zh: {
      title: '还没有图纸？可以先配置一版方案再来聊',
      desc: '在线配置初步方案后，再把想法或图纸提交给我们；已有图纸的客户请继续直接填写下方询盘表单。',
      cta: '去配置初步方案',
    },
    en: {
      title: 'No drawings yet? Create a concept, then talk to us',
      desc: 'Configure an initial scheme and share it with our team. If you already have drawings, continue directly with the inquiry form below.',
      cta: 'Open the configurator',
    },
  },
  quote: {
    zh: {
      title: '已有图纸可直接询价；没有图纸可先做方案',
      desc: '图纸、BOQ 与建设需求均可直接提交。尚未形成图纸的客户，可先用在线配置工具把体量、尺寸与用途说清。',
      cta: '先配置方案，再补充询价',
    },
    en: {
      title: 'Have drawings? Request a quote. No drawings? Start with a concept.',
      desc: 'Send drawings, a BOQ or a written brief directly. If the project is still at idea stage, use the configurator to clarify size, use and layout first.',
      cta: 'Configure first, then request a quote',
    },
  },
  industrial: {
    zh: {
      title: '重载与工业厂房：先讨论体量与内部空间',
      desc: '结合设备布置、行车与层高需求先探索建筑体量示意；涉及荷载、基础与结构安全的判断，需由项目注册工程师基于图纸与当地规范完成。',
      cta: '配置工业厂房初步方案',
    },
    en: {
      title: 'Heavy-duty and industrial plants: start with massing and internal space',
      desc: 'Explore a conceptual building envelope around equipment, crane and height needs. Loads, foundations and structural safety must be assessed by the project’s registered engineer using drawings and local codes.',
      cta: 'Configure an industrial concept',
    },
  },
  logistics: {
    zh: {
      title: '物流仓储建筑：先看大净空与装卸布局',
      desc: '以货架、通道、月台与高仓需求为起点，探索建筑长度、宽度、檐高和门窗配置的初步关系；实际方案以正式设计为准。',
      cta: '配置仓储建筑初步方案',
    },
    en: {
      title: 'Logistics and storage: review clear height and loading layout',
      desc: 'Start from racking, aisles, docks and high-bay needs to explore building length, width, eaves height and openings. Final solutions remain subject to formal design.',
      cta: 'Configure a storage building concept',
    },
  },
  mezzanine: {
    zh: {
      title: '夹层、平台与雨棚：先看空间关系',
      desc: '在主要建筑体量中加入夹层、平台或雨棚等选项做初步示意，便于沟通使用需求；具体节点、荷载与连接由正式深化设计确定。',
      cta: '探索夹层与平台方案',
    },
    en: {
      title: 'Mezzanines, platforms and canopies: see the spatial fit first',
      desc: 'Add mezzanine, platform or canopy options to a conceptual building view to communicate intended use. Connections, loads and details are confirmed in formal detailing.',
      cta: 'Explore a mezzanine concept',
    },
  },
  projects: {
    zh: {
      title: '有类似项目想法？先配置一版初步方案',
      desc: '参考同类型建筑的体量与布局，在浏览器里探索您的项目条件，再把想法交给中赛团队做技术评审；已有项目图纸可直接询价。',
      cta: '按项目想法配置方案',
    },
    en: {
      title: 'Planning a similar project? Start with a concept view',
      desc: 'Use a comparable building type as a starting point to explore your own dimensions and layout, then bring the idea to ZhongSai for technical review. Existing drawings can go straight to a quote request.',
      cta: 'Configure your project concept',
    },
  },
  country: {
    zh: {
      title: '海外项目：先把建筑需求说清楚',
      desc: '在线配置工具只用于初步建筑方案沟通，不判断当地规范、许可或审批要求；这些事项需由项目所在地的注册工程师与主管部门确认。',
      cta: '先配置初步建筑方案',
      note: '概念方案示意，不替代当地规范审查与正式工程设计。',
    },
    en: {
      title: 'Overseas projects: clarify the building brief first',
      desc: 'The configurator is for early-stage building concept discussion only. It does not assess local codes, permits or approvals, which must be confirmed by locally registered engineers and authorities.',
      cta: 'Start with a building concept',
      note: 'Concept visual only — not a substitute for local code review or formal engineering design.',
    },
  },
  article: {
    zh: {
      title: '看完文章，先用配置工具理清自己的需求',
      desc: '把文章里的尺寸、用途与布局思路带进在线配置工具，形成一张可讨论的初步建筑方案；需要正式评审时，直接发送图纸或项目需求。',
      cta: '试试在线配置',
    },
    en: {
      title: 'After reading, clarify your own brief with the configurator',
      desc: 'Apply the dimensions, use and layout ideas from this article to build a discussion-ready concept. When you need formal review, send your drawings or project requirements directly.',
      cta: 'Try the configurator',
    },
  },
};

export function designToolPromoCopy(key: DesignToolPromoKey, lang: ConfiguratorLang): DesignToolPromoCopy {
  if (!CONFIGURATOR_ENABLED) {
    return { title: configuratorCopy(lang).offCta, desc: configuratorCopy(lang).offNote };
  }
  return DESIGN_TOOL_PROMO_COPY[key][lang];
}
/**
 * WEB-INTEGRATION-01：文章页设计台推广分级（按 slug 语义判断，不改变页面正文与主 CTA）。
 * A 级不在文章中使用（A 级为主产品/规划页 banner）；文章仅 B / C / D：
 * - B：建筑体量、布局、空间规划、建筑类型前期方案类文章 → compact 卡片；
 * - D：采购/报价/运输/单证/检验/纯技术构件与标准资料 → 不主动推广；
 * - C：其余一般技术/案例/制造类文章 → 轻量文字链接。
 * 注意：规则顺序必须先 D 后 B，避免 "cost/layout" 等词被误分。
 */
export type ArticleDesignToolTier = 'B' | 'C' | 'D';

const ARTICLE_D_TIER_RE =
  /(supplier|manufacturer|procurement|specification|quotation|rfq|payment|hs-code|shipping|packing|container|export-document|export-doc|insurance|demurrage|cargo|import|export|cost|price|warranty|defect-liability|audit|inspection|ndt|non-destructive|welding|mill-test|pre-shipment|site-acceptance|punch-list|contract|timeline|change-order|material-substitution|theoretical-vs-actual|testing|cms-publishing|mistake|purlin|bolt|anchor|bracing|deck|floor|coating|corrosion|fire|seismic|wind-load|snow-load|steel-grades|steel-sections|temporary|marking|mark|waterproof|drainage|lightning|maintenance|lifespan|sustainability|recycl|stairs|partition|thermal-expansion|expansion-joints|solar|roof-access|surface-treatment|insulation|condensation|cladding|weight|mill-certificate|fabrication-drawings|documents-required|production-process|fabrication-process|fabrication-tolerance|erection-crane|erection-mark|installation|receiving|unloading|erection|site|design-codes|ventilation|kiln|zaojia|xuanze)/i;

const ARTICLE_B_TIER_RE =
  /(layout|planning|plan|design-guide|building-guide|column-grid|bay-spacing|eave-height|clear-height|mezzanine|canopy|extension|retrofit|expand|showroom|hangar|cleanroom|cold-storage|data-center|school|labour-camp|poultry|car-park|multi-storey|warehouse|workshop|factory|industrial|storage|silo|loading-dock|door|opening|aircraft|automated|palm-oil|biomass|cement|waste-to-energy|water-treatment|textile|food-processing|mining|conveyor|pipe-rack|platform|relocatable|labor-camp)/i;

export function articleDesignToolTier(slug: string): ArticleDesignToolTier {
  const s = slug.toLowerCase();
  if (ARTICLE_D_TIER_RE.test(s)) return 'D';
  if (ARTICLE_B_TIER_RE.test(s)) return 'B';
  return 'C';
}
