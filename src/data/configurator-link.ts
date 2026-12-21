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

/** 带 locale 的完整外链地址 */
export function configuratorHref(lang: ConfiguratorLang): string {
  return `${CONFIGURATOR_BASE}?locale=${LOCALE[lang]}`;
}

/** 外链统一打开方式：新窗口 + 断开 opener 引用（导航 / 首页 / 落地页共用一套属性） */
export const CONFIGURATOR_LINK_ATTRS = { target: '_blank', rel: 'noopener noreferrer' } as const;

export interface ConfiguratorCopy {
  /** 导航词条 */
  nav: string;
  /** 首页 S8T 小标签 */
  homeLabel: string;
  /** 首页 S8T 标题（按两行渲染，沿用 .cl 换行块） */
  homeH2: [string, string];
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
}

export const CONFIGURATOR_COPY: Record<ConfiguratorLang, ConfiguratorCopy> = {
  zh: {
    nav: '在线配置器',
    homeLabel: '在线配置器',
    homeH2: ['先配一版方案，', '再谈报价。'],
    homeNote: '点击下方按钮在新窗口打开我们的在线参数化配置器，浏览器里直接用，无需安装任何软件。',
    cta: '打开在线配置器',
    homeHint: '将在新窗口打开',
    noscript: '在线配置器在新窗口打开，需要启用 JavaScript。',
    landingH1: '在线配置器',
    landingBody: '我们的在线配置器已升级。在新窗口打开最新版本。',
  },
  en: {
    nav: 'Online Configurator',
    homeLabel: 'Online configurator',
    homeH2: ['Configure to size first,', 'quote second.'],
    homeNote:
      'Open our online parametric configurator in a new window — it runs in the browser, nothing to install.',
    cta: 'Open the configurator',
    homeHint: 'Opens in a new window',
    noscript: 'The online configurator opens in a new window and needs JavaScript enabled.',
    landingH1: 'Online configurator',
    landingBody: 'Our online configurator has been upgraded. Open the latest version in a new window.',
  },
};
