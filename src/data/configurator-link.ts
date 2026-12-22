// configurator-link.ts — 新在线配置器的唯一地址 + 文案常量（2026-12-21 老板指令）
//
// 背景：旧站内配置器（原 /zh/configurator/ 与 /en/configurator/ 上的三维/BOM 那一版）
// 整套下线，新配置器是独立应用，按老板指令「单独开一个导航栏页面」以新窗口外链接入。
// 全站任何指向新配置器的入口 —— 主导航第 7 项、首页 S8T 指引区、旧 URL 的落地页 ——
// 都从这里取地址与文案，避免多处各写一份以后再次分叉。
//
// 换公开地址只改 CONFIGURATOR_BASE 这一行；locale 参数由 configuratorHref 拼。
// 已知事实（不要绕过、不要改造）：该应用对未登录访客会 302 到飞书账号登录页，
// 本站只负责把链接接对。
//
// 文案替换点：产品经理统一口径到位后，只改本文件 COPY 里对应语言的字符串即可
// （导航词条、首页 S8T 的 label / H2 / note / 按钮 / 提示、落地页的 H1 / 正文 / 按钮）。
//
// 新应用能力当前尚未核实 —— 所有文案刻意不描述具体功能（三维 / BOM / 图纸等）。

export const CONFIGURATOR_BASE =
  'https://4khhkt1g5tyg4-app_17m60z4q0vg-1884829919497435.aiforce.run/app/app_17m60z4q0vg/workbench';

export type ConfiguratorLang = 'zh' | 'en';

/** 语言参数：中文 zh_CN、英文 en_US（与全站 /zh/、/en/ 前缀逐一对齐） */
const LOCALE: Record<ConfiguratorLang, string> = { zh: 'zh_CN', en: 'en_US' };

// 真源开关（2026-12-21 组长裁定）：新应用对匿名访客仍 302 到飞书登录页，老板尚未设为公开访问。
// false 时全站入口一律渲染为关闭态 —— 不返回 '#'，返回空字符串；调用方一律用 `href={href || undefined}`
// 落地（无 href 的 <a> 天然不可聚焦，不加 tabindex），并挂 aria-disabled="true" + is-disabled。
// 打开只需把这一行改成 true —— 三个入口（导航第 7 项 / 首页 S8T / 两个落地页按钮）同源生效。
export const CONFIGURATOR_ENABLED = false;

/** 带 locale 的完整外链地址；开关关闭时返回空字符串 */
export function configuratorHref(lang: ConfiguratorLang): string {
  if (!CONFIGURATOR_ENABLED) return '';
  return `${CONFIGURATOR_BASE}?locale=${LOCALE[lang]}`;
}

/** 外链统一打开方式：新窗口 + 断开 opener 引用（导航 / 首页 / 落地页共用一套属性） */
export const CONFIGURATOR_LINK_ATTRS = { target: '_blank', rel: 'noopener noreferrer' } as const;

export interface ConfiguratorCopy {
  /** 导航词条 */
  nav: string;
  /** 首页 S8T 小标签 */
  homeLabel: string;
  /** 首页 S8T 标题（单行字符串，自然折行；不再按 .cl 强制两行） */
  homeH2: string;
  /** 首页 S8T 说明 */
  homeNote: string;
  /** 首页 S8T 主按钮 / 落地页按钮 / 站内链接文字 */
  cta: string;
  /** 首页 S8T 按钮下方提示 */
  homeHint: string;
  /** 首页 S8T noscript 前置句（后接链接） */
  noscript: string;
  /** 落地页 H1 */
  landingH1: string;
  /** 落地页正文一句话 */
  landingBody: string;
  /** 落地页 meta description（<meta name="description"> 与 og:description / twitter:description 同源，只此一处） */
  metaDescription: string;
}

/**
 * 关闭态覆盖（2026-12-22 产品经理五槽定稿，组长逐字派发）：只在 CONFIGURATOR_ENABLED=false 时生效。
 * 五槽对位：槽1=按钮(cta)、槽2=落地页正文(landingBody)、槽3=首页 S8T 说明(homeNote)、
 * 槽4=提示(homeHint)、槽5=noscript；另含 H1(landingH1)。
 * 槽6=落地页 meta description(metaDescription) —— 2026-12-22 组长裁定按第六槽收口：
 * 该串原本写死在两个落地页 astro 里（开启态措辞），开关一开就得改回，故与五槽同源管理。
 * 开启态同名字段一律不改。
 * 首页 S8T 的 label(homeLabel) 与 H2(homeH2) 按组长裁定不动。
 * 导航词条(nav) 不在这里：EN 的 'Configurator' 缩词属版面杠杆、与开关状态无关，
 * 已落在基座 CONFIGURATOR_COPY.en.nav（2026-12-22 组长复核后归位）。
 */
export interface ConfiguratorOffCopy extends Partial<ConfiguratorCopy> {
  /** 落地页正文尾部转化句（句中「联系页面 / the contact page」链站内联系页），仅关闭态出现 */
  landingContact?: { before: string; link: string; after: string; href: string };
}

export const CONFIGURATOR_OFF_COPY: Record<ConfiguratorLang, ConfiguratorOffCopy> = {
  zh: {
    cta: '在线配置器',
    landingBody: '旧版配置器已停用，新版在线配置器尚未对外开放。',
    // 2026-12-23 产品经理定稿（组长转派）：首页 S8T 说明段首句与落地页 lead 逐字相等 ——
    // ZH 原为「旧版已停用」，比落地页少「配置器」三字，说句脱离小标题读不通；此处对齐。
    homeNote: '旧版配置器已停用，新版在线配置器尚未对外开放。',
    homeHint: '暂未开放',
    noscript: '在线配置器尚未对外开放。',
    landingH1: '在线配置器',
    metaDescription: '中赛钢构在线配置器：旧版已停用，新版尚未对外开放。',
    landingContact: { before: '报价与技术支持仍可通过', link: '联系页面', after: '获取。', href: '/zh/contact/' },
  },
  en: {
    cta: 'Online Configurator',
    landingBody: 'The previous configurator has been discontinued; the new online configurator is not yet publicly available.',
    homeNote: 'The previous configurator has been discontinued; the new online configurator is not yet publicly available.',
    homeHint: 'Not yet available',
    noscript: 'The online configurator is not yet publicly available.',
    landingH1: 'Online Configurator',
    metaDescription:
      'ZhongSai Steel Structure online configurator: the previous version has been discontinued; the new one is not yet publicly available.',
    landingContact: { before: ' Pricing and technical support remain available via the ', link: 'contact page', after: '.', href: '/en/contact/' },
  },
};

export type ConfiguratorCopyResolved = ConfiguratorCopy & {
  landingContact?: ConfiguratorOffCopy['landingContact'];
  /**
   * 首页 S8T 说明段的联系兜底句（2026-12-23 产品经理定稿）。
   * 与落地页 lead 用同一份文案：只写一次（`CONFIGURATOR_OFF_COPY[lang].landingContact`），
   * 这里按语言取同一个对象 —— 首页与落地页从此不可能再分叉出两个版本。
   * 仅关闭态有；开启态为 undefined，调用方据此省略整句。
   */
  homeContact?: ConfiguratorOffCopy['landingContact'];
};

/** 唯一取文案入口：开启态原样返回；关闭态按五槽覆盖。所有入口都读这里，不再直接读 CONFIGURATOR_COPY。 */
export function configuratorCopy(lang: ConfiguratorLang): ConfiguratorCopyResolved {
  const base = CONFIGURATOR_COPY[lang];
  if (CONFIGURATOR_ENABLED) return { ...base };
  const off = CONFIGURATOR_OFF_COPY[lang];
  return { ...base, ...off, homeContact: off.landingContact };
}

export const CONFIGURATOR_COPY: Record<ConfiguratorLang, ConfiguratorCopy> = {
  zh: {
    nav: '在线配置器',
    homeLabel: '在线配置器',
    homeH2: '先在线配一版，再谈报价。',
    homeNote: '点下方按钮，在新窗口打开我们的在线配置器。在浏览器里直接用，无需下载或安装。',
    cta: '打开在线配置器',
    homeHint: '将在新窗口打开',
    noscript: '在线配置器在新窗口打开，需要启用 JavaScript。',
    landingH1: '在线配置器已升级',
    landingBody: '旧版配置器已停用。点下方按钮，在新窗口打开新的在线配置器；在浏览器里直接用，无需安装。',
    metaDescription: '中赛钢构在线配置器已升级。在浏览器里直接打开，无需下载或安装。',
  },
  en: {
    // EN 导航词条缩到 12 字符（组长 2026-12-22 裁定）：缩词是版面杠杆、与开关状态无关，
    // 必须落在基座而不是关闭态覆盖里，否则开关一打开就长回 17 字符、顶栏溢出；
    // 桌面与抽屉同源取 copy.nav，homeLabel / homeH2 仍不跟随。
    nav: 'Configurator',
    homeLabel: 'Online Configurator',
    homeH2: 'Configure first. Quote second.',
    homeNote:
      'Click the button below to open our online configurator in a new window. It runs in your browser, with nothing to download or install.',
    cta: 'Open Online Configurator',
    homeHint: 'Opens in a new window',
    noscript: 'The online configurator opens in a new window and needs JavaScript enabled.',
    landingH1: 'Our Online Configurator Has Been Upgraded',
    landingBody: 'The previous configurator is no longer available. Click the button below to open the new one in a new window. It runs in your browser, with nothing to download or install.',
    metaDescription:
      'Our online configurator has been upgraded. Open it in a new window. It runs in your browser, with nothing to download or install.',
  },
};
