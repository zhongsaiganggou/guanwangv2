// configurator-link.ts — 中赛钢构智能设计台（3D 在线设计）唯一配置源
//
// 2026-12-24 WEB-DESIGN-01：
//   1. 设计台已改为独立子域名公开版：https://design.zhongsai-steelstructure.com/workbench
//   2. 全站入口（顶部导航 / 首页展示模块 / 首屏次级 CTA / 产品与规划页面 / 联系与询盘页 / 页脚 /
//      /zh|en/configurator/ 落地页）统一从本文件取地址、开关与文案，不在各页面写死。
//   3. 功能开关由构建环境变量 PUBLIC_DESIGN_TOOL_ENABLED 控制：
//      未设置或为 'true' → 开启；设为 'false' → 全站入口降级为不可点击的关闭态（便于回滚）。
//
// 链接参数核实（2026-12-24 实测公开版源码 D:\zhongsai-deploy\release\rc2-src\client\src\pages\WorkbenchPage：
//   WorkbenchPage 只读取 searchParams.get('tab')；语言只读本地存储 savedRef.lang；全仓未读取 locale / lang / utm_*）。
//   因此这里不拼 ?locale= 或任何伪造参数，中英文均使用纯 `/workbench` 地址。
//   设计台界面语言由其内部记忆决定（首次默认中文），英文站访客的语言跟随属设计台侧后续能力，不在官网侧伪造。

export const CONFIGURATOR_BASE = 'https://design.zhongsai-steelstructure.com/workbench';

export type ConfiguratorLang = 'zh' | 'en';

/** 分析事件 configurator_click 的来源分类（与 tests 及 GTM 规划共用，不随页面文案改动） */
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
  void lang; // 设计台暂不支持 URL 语言参数，中英文共用同一入口
  return CONFIGURATOR_BASE;
}

/** 外链统一打开方式：新窗口 + 断开 opener 引用 */
export const CONFIGURATOR_LINK_ATTRS = { target: '_blank', rel: 'noopener noreferrer' } as const;

/** 三张真实设计台素材：同一栋示例厂房（60 × 30 × 8 m）的完整建筑 / 钢结构骨架 / X 光透视 */
export const DESIGN_TOOL_IMAGES = {
  exterior: {
    key: 'exterior',
    src: '/images/design-tool/building-exterior-1200.webp',
    avifSet:
      '/images/design-tool/building-exterior-800.avif 800w, /images/design-tool/building-exterior-1200.avif 1200w',
    webpSet:
      '/images/design-tool/building-exterior-800.webp 800w, /images/design-tool/building-exterior-1200.webp 1200w',
    width: 1200,
    height: 594,
    title: { zh: '完整建筑', en: 'Full Building' },
    alt: {
      zh: '智能设计台实时生成的钢结构厂房完整建筑三维效果图',
      en: 'Real-time 3D view of a complete steel factory building generated in the design tool',
    },
    note: { zh: '屋面、墙面、门窗与雨棚同步预览', en: 'Roof, walls, openings and canopies in one view' },
  },
  frame: {
    key: 'frame',
    src: '/images/design-tool/steel-frame-1200.webp',
    avifSet:
      '/images/design-tool/steel-frame-800.avif 800w, /images/design-tool/steel-frame-1200.avif 1200w',
    webpSet:
      '/images/design-tool/steel-frame-800.webp 800w, /images/design-tool/steel-frame-1200.webp 1200w',
    width: 1200,
    height: 594,
    title: { zh: '钢结构骨架', en: 'Structural Frame' },
    alt: {
      zh: '同一栋厂房在智能设计台中的钢结构骨架三维视图，可见钢柱、钢梁与檩条',
      en: '3D structural frame view of the same factory building in the design tool, showing columns, beams and purlins',
    },
    note: { zh: '柱、梁、檩条与支撑一眼看清', en: 'Columns, beams, purlins and bracing at a glance' },
  },
  xray: {
    key: 'xray',
    src: '/images/design-tool/xray-view-1200.webp',
    avifSet:
      '/images/design-tool/xray-view-800.avif 800w, /images/design-tool/xray-view-1200.avif 1200w',
    webpSet:
      '/images/design-tool/xray-view-800.webp 800w, /images/design-tool/xray-view-1200.webp 1200w',
    width: 1200,
    height: 594,
    title: { zh: 'X 光透视', en: 'X-Ray View' },
    alt: {
      zh: '同一栋厂房在智能设计台中的 X 光透视三维视图，同时显示建筑外轮廓与内部钢结构',
      en: '3D X-ray view of the same factory building in the design tool, showing the building envelope and internal steel structure together',
    },
    note: { zh: '同时核对建筑外观与内部结构', en: 'Check the envelope and structure together' },
  },
} as const;

export type DesignToolImageKey = keyof typeof DESIGN_TOOL_IMAGES;

/** 预留短视频能力：填入 src 后首图自动渐进增强为静音循环视频，静态图/低性能/省流/减动效自动回退 */
export const DESIGN_TOOL_VIDEO: { src: string; poster: string } = {
  src: '',
  poster: DESIGN_TOOL_IMAGES.exterior.src,
};

export interface ConfiguratorCopy {
  /** 顶部导航词条（中文「在线设计」/ 英文「3D Building Designer」） */
  nav: string;
  /** 首页展示模块 eyebrow */
  homeLabel: string;
  /** 首页展示模块标题 */
  homeH2: string;
  /** 首页展示模块说明 */
  homeDesc: string;
  /** 首页展示模块 / 页面主 CTA */
  cta: string;
  /** 首页展示模块辅助说明（三项能力用 · 分隔） */
  hint: string;
  /** 首屏次级 CTA 文案 */
  heroCta: string;
  /** 展示素材下方的真实示例说明 */
  sampleNote: string;
  /** 首页展示模块三张图的栏目标签 */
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
    homeLabel: '3D 在线设计',
    homeH2: '没有图纸？先设计您的钢结构建筑',
    homeDesc:
      '自由调整建筑尺寸、门窗、夹层、吊车及雨棚，实时查看建筑三维效果，让您的建设想法变成可视化建筑方案。',
    cta: '免费开始设计我的建筑',
    hint: '无需注册 · 无需登录 · 实时三维设计',
    heroCta: '免费3D设计我的建筑',
    sampleNote: '真实设计台界面 · 示例方案 60 × 30 × 8 m · 1,800 m²',
    galleryLabel: '同一栋示例厂房的三种真实视图',
    landingH1: '免费在线设计您的钢结构建筑',
    landingBody:
      '在浏览器中调整建筑尺寸、门窗、夹层、吊车及雨棚，实时查看钢结构建筑三维效果；无需注册，无需登录。',
    metaDescription:
      '中赛钢构 3D 在线设计工具：无需注册或登录，在浏览器中调整钢结构建筑尺寸、门窗、夹层、吊车及雨棚，实时查看三维效果。',
    offCta: '暂未开放',
    offNote: '3D 在线设计工具暂未开放，请通过联系页面获取项目支持。',
  },
  en: {
    nav: '3D Building Designer',
    homeLabel: '3D ONLINE DESIGN',
    homeH2: 'Design Your Steel Building in 3D',
    homeDesc:
      'Customize your building dimensions, doors, windows, mezzanines, cranes and canopies. Explore your preliminary building concept in an interactive 3D configurator.',
    cta: 'Start Designing Your Building',
    hint: 'No Registration · No Login · Real-Time 3D Design',
    heroCta: 'Design My Building in 3D',
    sampleNote: 'Real design-tool view · Sample 60 × 30 × 8 m · 1,800 m²',
    galleryLabel: 'Three real views of the same sample factory building',
    landingH1: 'Design Your Steel Building in 3D — Free Online Tool',
    landingBody:
      'Adjust building dimensions, doors, windows, mezzanines, cranes and canopies in your browser and explore your steel building concept in real time. No registration, no login.',
    metaDescription:
      'ZhongSai Steel Structure 3D online designer: no registration or login. Adjust building dimensions, doors, windows, mezzanines, cranes and canopies and preview the building in real time.',
    offCta: 'Not yet available',
    offNote: 'The 3D design tool is not yet publicly available. Please use the contact page for project support.',
  },
};

/** 关闭态覆盖：只覆盖需要呈现“暂未开放”的位置；导航词条仍保持「在线设计 / 3D Building Designer」 */
const CONFIGURATOR_OFF_COPY: Record<ConfiguratorLang, Partial<ConfiguratorCopy>> = {
  zh: {
    homeH2: '3D 在线设计暂未开放',
    homeDesc: '3D 在线设计工具暂未开放，请通过联系页面获取项目支持。',
    cta: '暂未开放',
    heroCta: '3D 在线设计暂未开放',
    hint: '',
    landingH1: '3D 在线设计暂未开放',
    landingBody: '3D 在线设计工具暂未开放，请通过联系页面获取项目支持。',
    metaDescription: '中赛钢构 3D 在线设计工具暂未开放，请通过联系页面获取项目支持。',
  },
  en: {
    homeH2: '3D Building Designer — Coming Soon',
    homeDesc: 'The 3D design tool is not yet publicly available. Please use the contact page for project support.',
    cta: 'Not yet available',
    heroCta: '3D Designer Coming Soon',
    hint: '',
    landingH1: '3D Building Designer — Coming Soon',
    landingBody: 'The 3D design tool is not yet publicly available. Please use the contact page for project support.',
    metaDescription:
      'ZhongSai Steel Structure 3D online designer is not yet publicly available. Please use the contact page for project support.',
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
export type DesignToolPromoKey = 'workshop' | 'warehouse' | 'planning' | 'engineering' | 'contact' | 'quote';

export interface DesignToolPromoCopy {
  title: string;
  desc: string;
}

const DESIGN_TOOL_PROMO_COPY: Record<DesignToolPromoKey, Record<ConfiguratorLang, DesignToolPromoCopy>> = {
  workshop: {
    zh: {
      title: '先设计厂房尺寸，再发送询价',
      desc: '在浏览器中调整跨度、檐高、门窗等主要参数，实时查看三维效果；把方案作为项目沟通的起点。',
    },
    en: {
      title: 'Size your factory in 3D, then request a quote',
      desc: 'Adjust span, eaves height, openings and other main options in your browser, preview the building in real time, and use it to start the conversation.',
    },
  },
  warehouse: {
    zh: {
      title: '先模拟仓库布局，再确认方案',
      desc: '调整仓库长度、宽度、檐高与门窗，实时查看三维建筑效果，让仓储项目需求更容易说清。',
    },
    en: {
      title: 'Model your warehouse layout in 3D first',
      desc: 'Adjust length, width, eaves height and openings and preview the warehouse in real time, making storage requirements easier to communicate.',
    },
  },
  planning: {
    zh: {
      title: '还没有图纸？先用 3D 把想法画出来',
      desc: '在浏览器里设置建筑尺寸与主要配置，先得到可讨论的三维建筑方案，再和我们确认结构选型与报价条件。',
    },
    en: {
      title: 'No drawings yet? Start with a 3D concept',
      desc: 'Set building dimensions and main options in your browser to create a discussion-ready 3D concept before we confirm structural scope and quotation inputs.',
    },
  },
  engineering: {
    zh: {
      title: '方案初期，先用 3D 明确建筑条件',
      desc: '进入深化设计前，用可视化三维方案确认建筑尺寸、门窗与内部配置，减少前期沟通反复。',
    },
    en: {
      title: 'Clarify the building brief in 3D before detailing',
      desc: 'Before detailed design begins, use a visual 3D concept to align on dimensions, openings and internal options, reducing back-and-forth.',
    },
  },
  contact: {
    zh: {
      title: '还没有图纸？先做一版 3D 方案',
      desc: '提交询盘前，可在浏览器里直接设计钢结构建筑，实时查看三维效果，再把方案或想法发给我们。',
    },
    en: {
      title: 'No drawings yet? Create a quick 3D concept',
      desc: 'Before sending your enquiry, design a steel building in your browser, preview it in 3D and share the concept with our team.',
    },
  },
  quote: {
    zh: {
      title: '提交询价前，先试试 3D 设计',
      desc: '用真实设计台快速调整建筑尺寸与配置，查看三维效果；已有图纸或初步想法都欢迎继续提交询价。',
    },
    en: {
      title: 'Try the 3D designer before requesting a quote',
      desc: 'Adjust building dimensions and options in the real design tool and preview the result in 3D; drawings and preliminary ideas are both welcome.',
    },
  },
};

export function designToolPromoCopy(key: DesignToolPromoKey, lang: ConfiguratorLang): DesignToolPromoCopy {
  if (!CONFIGURATOR_ENABLED) {
    return { title: configuratorCopy(lang).offCta, desc: configuratorCopy(lang).offNote };
  }
  return DESIGN_TOOL_PROMO_COPY[key][lang];
}