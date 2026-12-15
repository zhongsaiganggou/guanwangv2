// nav-items.ts — 全站主导航唯一事实源（走查 P0-1）
//
// 设计定稿（设计师评论 7719619911122685188）：桌面导航 6 项、中英各一组、顺序锁定。
// 桌面 Header / DesktopNav / MobileNav / 首页 S0 导航 / 首页抽屉 全部从这里取词条，
// 避免四处各写一套以后再次分叉。
//
// 红线：href 一律沿用既有路由，不新增、不改写任何 URL。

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

/** 6 项主导航，顺序即设计定稿顺序：解决方案 / 制造与质量 / 项目案例 / 资源中心 / 关于中赛 / 联系我们 */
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
    { kind: 'link', label: lang === 'zh' ? '关于中赛' : 'About', href: base + 'about/' },
    { kind: 'link', label: lang === 'zh' ? '联系我们' : 'Contact', href: base + 'contact/' },
  ];
}

/** 当前页判定：用于铜色下划线（首页本身不在 6 项内，因此不会误标） */
export function isCurrent(href: string, currentPath: string, lang: 'zh' | 'en'): boolean {
  const home = `/${lang}/`;
  if (href === home) return currentPath === home;
  const noHash = currentPath.split('#')[0];
  return noHash === href || noHash.startsWith(href);
}
