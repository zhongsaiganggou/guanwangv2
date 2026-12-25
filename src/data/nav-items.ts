// nav-items.ts — 全站主导航唯一事实源（走查 P0-1）
//
// 设计定稿（设计师评论 7719619911122685188）：桌面导航 6 项、中英各一组、顺序锁定。
// 桌面 Header / DesktopNav / MobileNav / 首页 S0 导航 / 首页抽屉 全部从这里取词条，
// 避免四处各写一套以后再次分叉。
//
// 红线：href 一律沿用既有路由，不新增、不改写任何 URL。
// 豁免（2026-12-21）：老板指令「把新在线配置器单独开一个导航栏页面」，主导航新增第 7 项
// 「在线配置器 / Online Configurator」指向站外新应用 —— 属上条 href 红线的显式豁免（来源：老板 2026-12-21 指令）。
// 该条 href 是外链（见下方 CONFIGURATOR_COPY / configuratorHref），不参与站内当前页判定。

import { configuratorCopy, configuratorHref } from './configurator-link';

export type NavLeaf = {
  label: string;
  href: string;
  /** 解决方案下拉里的 01–07 编号（首页 S7 七张卡的唯一工业目录感） */
  idx?: string;
};

export type NavColumn = {
  /** 第二列的分组小标（如「构件与围护系统」）；不给则不渲染 */
  label?: string;
  items: NavLeaf[];
};

export type NavDropdown = {
  kind: 'dropdown';
  label: string;
  /** 触发器的 href：内页是 `#`，首页可指到 S7 段落 */
  href: string;
  columns: NavColumn[];
};

export type NavLink = {
  kind: 'link';
  label: string;
  href: string;
  /**
   * 站外链接（如智能设计台）：渲染时新窗口打开并断 opener，
   * 且永远不参与「当前页高亮」判定（isCurrent 对外链恒为 false）。
   */
  external?: boolean;
  /**
   * 设置后渲染为 data-configurator-link + data-configurator-source（configurator_click 事件来源）。
   * 目前只有顶部导航的智能设计台入口使用 'nav'。
   */
  configuratorSource?: string;
};

export type NavItem = NavDropdown | NavLink;

const CATEGORY_PATHS = [
  'steel-workshop/',
  'steel-warehouse/',
  'steel-mining-factory/',
  'agricultural-steel-buildings/',
  'commercial-public-steel-buildings/',
  'transportation-infrastructure-steel/',
  'special-custom-steel-structures/',
];

const COMPONENT_PATHS = [
  'components/fabricated-steel-beams-columns/',
  'components/steel-trusses/',
  'components/steel-purlins/',
  'components/roof-wall-cladding-systems/',
];

const CATEGORY_LABELS: Record<'zh' | 'en', string[]> = {
  zh: [
    '工业厂房与生产建筑', // 01（原内页「工业与制造建筑」并入此条，同名同址）
    '仓储与物流建筑',
    '矿业、能源与重工业结构',
    '农业与养殖建筑',
    '商业与公共建筑',
    '交通与基础设施钢结构',
    '特种与定制钢结构',
  ],
  en: [
    'Industrial Plants & Production Buildings',
    'Warehousing & Logistics',
    'Mining, Energy & Heavy Industry',
    'Agriculture & Livestock',
    'Commercial & Public Buildings',
    'Transport & Infrastructure',
    'Special & Custom Steelwork',
  ],
};

const COMPONENT_LABELS: Record<'zh' | 'en', string[]> = {
  zh: ['钢梁钢柱构件', '钢桁架', '钢檩条', '屋面墙面围护系统'],
  en: ['Fabricated Beams & Columns', 'Steel Trusses', 'Steel Purlins', 'Roof & Wall Cladding'],
};

/** 主导航，顺序即设计定稿顺序：解决方案 / 制造与质量 / 项目案例 / 资源中心 / 在线设计 / 关于中赛 / 联系我们
 *
 * 6 项 → 7 项（2026-12-21）：第 5 位插入在线设计入口（2026-12-24 WEB-DESIGN-01 改为独立子域名智能设计台，
 * 中文「在线设计」/ 英文「3D Building Designer」），插在「资源中心」之后、「关于中赛」之前。
 * 开关关闭时 href 为空串（外部标记仍在），渲染为无 href、aria-disabled 的关闭态。
 */
export function mainNav(lang: 'zh' | 'en', solutionsHref = '#'): NavItem[] {
  const base = `/${lang}/`;
  const categories: NavLeaf[] = CATEGORY_LABELS[lang].map((label, i) => ({
    label,
    href: base + CATEGORY_PATHS[i],
    idx: String(i + 1).padStart(2, '0'),
  }));
  const components: NavLeaf[] = COMPONENT_LABELS[lang].map((label, i) => ({
    label,
    href: base + COMPONENT_PATHS[i],
  }));

  return [
    {
      kind: 'dropdown',
      label: lang === 'zh' ? '解决方案' : 'Solutions',
      href: solutionsHref,
      columns: [
        { items: categories },
        { label: lang === 'zh' ? '构件与围护系统' : 'Components & Envelope', items: components },
      ],
    },
    { kind: 'link', label: lang === 'zh' ? '制造与质量' : 'Manufacturing & Quality', href: base + 'manufacturing-quality/' },
    { kind: 'link', label: lang === 'zh' ? '项目案例' : 'Projects', href: base + 'projects/' },
    { kind: 'link', label: lang === 'zh' ? '资源中心' : 'Resources', href: base + 'resources/' },
    // 第 5 项（2026-12-25 WEB-DESIGN-01 FINAL 补充）：智能设计台外链 —— 新窗口打开、按页面语言带 ?lang=、点击只记 configurator_click
    {
      kind: 'link',
      label: configuratorCopy(lang).nav,
      href: configuratorHref(lang),
      external: true,
      configuratorSource: 'nav',
    },
    { kind: 'link', label: lang === 'zh' ? '关于中赛' : 'About', href: base + 'about/' },
    { kind: 'link', label: lang === 'zh' ? '联系我们' : 'Contact', href: base + 'contact/' },
  ];
}

/** 当前页判定：用于铜色下划线（首页本身不在 7 项内，因此不会误标） */
export function isCurrent(href: string, currentPath: string, lang: 'zh' | 'en'): boolean {
  if (!href) return false;   // 关闭态 href 是空串，空串 startsWith 恒真
  // 站外链（http(s)/协议相对，如新在线配置器）永远不是「当前页」：
  // 否则 startsWith 会把外链和任何路径误判成命中，导航就会给外链挂上当前页下划线。
  if (/^https?:|^\/\//i.test(href)) return false;
  const home = `/${lang}/`;
  if (href === home) return currentPath === home;
  const noHash = currentPath.split('#')[0];
  return noHash === href || noHash.startsWith(href);
}
