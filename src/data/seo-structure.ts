// seo-structure.ts - 技术SEO集中配置（Organization / BreadcrumbList / Sitemap）
// 正式生产域名唯一来源。Preview (*.pages.dev) 不得进入 canonical / sitemap / schema。
import { projects } from './projects-data';

export const SITE_URL = 'https://zhongsai-steelstructure.com';

export interface Crumb {
  name: string;
  // 相对路径；中间级若无对应页面则省略（不制造 404），最后一级 current 也省略
  href?: string;
}

type Lang = 'zh' | 'en';

// 静态内容页面包屑（文字必须与页面可见面包屑完全一致）
const STATIC_BREADCRUMBS: Record<string, { en: Crumb[]; zh: Crumb[] }> = {
  // 2026-12-24 WEB-DESIGN-01：/zh|/en/configurator/ 为智能设计台（3D 在线设计）落地页，
  // 面包屑文字与落地页可见面包屑逐字一致（两边都读 data/configurator-link 的 copy.nav）
  configurator: {
    en: [{ name: 'Home', href: '/en/' }, { name: '3D Building Designer' }],
    zh: [{ name: '首页', href: '/zh/' }, { name: '在线设计' }],
  },
  'project-planning': {
    en: [{ name: 'Home', href: '/en/' }, { name: 'Project Planning' }],
    zh: [{ name: '首页', href: '/zh/' }, { name: '项目前期方案' }],
  },
  products: {
    en: [{ name: 'Home', href: '/en/' }, { name: 'Products' }],
    zh: [{ name: '首页', href: '/zh/' }, { name: '产品' }],
  },
  'products/custom-engineering': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: 'Products', href: '/en/products/' },
      { name: 'Custom Engineering & Fabrication' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '产品', href: '/zh/products/' },
      { name: '定制工程与按图加工' },
    ],
  },
  components: {
    en: [{ name: 'Home', href: '/en/' }, { name: 'Components & Materials' }],
    zh: [{ name: '首页', href: '/zh/' }, { name: '构件与材料' }],
  },
  'components/fabricated-steel-beams-columns': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: 'Components', href: '/en/components/' },
      { name: 'Steel Beams & Columns' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '构件与材料', href: '/zh/components/' },
      { name: '钢梁与钢柱' },
    ],
  },
  'components/roof-wall-cladding-systems': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: 'Components', href: '/en/components/' },
      { name: 'Roof & Wall Cladding Systems' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '构件与材料', href: '/zh/components/' },
      { name: '屋面与墙面围护系统' },
    ],
  },
  'manufacturing-quality': {
    en: [{ name: 'Home', href: '/en/' }, { name: 'Manufacturing' }],
    zh: [{ name: '首页', href: '/zh/' }, { name: '制造能力' }],
  },
  'steel-workshop': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: 'Products', href: '/en/products/' },
      { name: 'Industrial Workshop' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '产品', href: '/zh/products/' },
      { name: '工业厂房与车间' },
    ],
  },
  'steel-warehouse': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: 'Products', href: '/en/products/' },
      { name: 'Steel Warehouse' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '产品', href: '/zh/products/' },
      { name: '钢结构仓库' },
    ],
  },
  'services/structural-steel-detailing': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: 'Structural Steel Detailing' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '钢结构深化设计' },
    ],
  },
  'engineering-design': {
    en: [{ name: 'Home', href: '/en/' }, { name: 'Engineering Design' }],
    zh: [{ name: '首页', href: '/zh/' }, { name: '工程设计' }],
  },
  about: {
    en: [{ name: 'Home', href: '/en/' }, { name: 'About ZhongSai' }],
    zh: [{ name: '首页', href: '/zh/' }, { name: '关于中赛' }],
  },
  contact: {
    en: [{ name: 'Home', href: '/en/' }, { name: 'Contact' }],
    zh: [{ name: '首页', href: '/zh/' }, { name: '联系我们' }],
  },
  'export-delivery': {
    en: [{ name: 'Home', href: '/en/' }, { name: 'Export Delivery' }],
    zh: [{ name: '首页', href: '/zh/' }, { name: '出口交付' }],
  },
  'export-delivery/shipments': {
    en: [{ name: 'Home', href: '/en/' }, { name: 'Export Delivery', href: '/en/export-delivery/' }, { name: 'Recent Shipments' }],
    zh: [{ name: '首页', href: '/zh/' }, { name: '出口交付', href: '/zh/export-delivery/' }, { name: '近期发货记录' }],
  },
  privacy: {
    en: [{ name: 'Home', href: '/en/' }, { name: 'Privacy Policy' }],
    zh: [{ name: '首页', href: '/zh/' }, { name: '隐私政策' }],
  },
  terms: {
    en: [{ name: 'Home', href: '/en/' }, { name: 'Terms of Use' }],
    zh: [{ name: '首页', href: '/zh/' }, { name: '使用条款' }],
  },
  projects: {
    en: [{ name: 'Home', href: '/en/' }, { name: 'Projects' }],
    zh: [{ name: '首页', href: '/zh/' }, { name: '项目案例' }],
  },

  'steel-mining-factory': {
    en:
    [
      { name: 'Home', href: '/en/' },
      { name: 'Products', href: '/en/products/' },
      { name: 'Mining & Heavy Industry' },
    ],
    zh:
    [
      { name: '首页', href: '/zh/' },
      { name: '产品', href: '/zh/products/' },
      { name: '矿业与重工业' },
    ],
  },
  'agricultural-steel-buildings': {
    en:
    [
      { name: 'Home', href: '/en/' },
      { name: 'Products', href: '/en/products/' },
      { name: 'Agriculture & Livestock' },
    ],
    zh:
    [
      { name: '首页', href: '/zh/' },
      { name: '产品', href: '/zh/products/' },
      { name: '农业与养殖' },
    ],
  },
  'commercial-public-steel-buildings': {
    en:
    [
      { name: 'Home', href: '/en/' },
      { name: 'Products', href: '/en/products/' },
      { name: 'Commercial & Public Buildings' },
    ],
    zh:
    [
      { name: '首页', href: '/zh/' },
      { name: '产品', href: '/zh/products/' },
      { name: '商业与公共建筑' },
    ],
  },
  'transportation-infrastructure-steel': {
    en:
    [
      { name: 'Home', href: '/en/' },
      { name: 'Products', href: '/en/products/' },
      { name: 'Transportation & Infrastructure' },
    ],
    zh:
    [
      { name: '首页', href: '/zh/' },
      { name: '产品', href: '/zh/products/' },
      { name: '交通与基础设施' },
    ],
  },
  'special-custom-steel-structures': {
    en:
    [
      { name: 'Home', href: '/en/' },
      { name: 'Products', href: '/en/products/' },
      { name: 'Special & Custom Structures' },
    ],
    zh:
    [
      { name: '首页', href: '/zh/' },
      { name: '产品', href: '/zh/products/' },
      { name: '特殊与定制钢结构' },
    ],
  },
  'installation-guidance': {
    en:
    [
      { name: 'Home', href: '/en/' },
      { name: 'Installation Guidance' },
    ],
    zh:
    [
      { name: '首页', href: '/zh/' },
      { name: '安装技术指导' },
    ],
  },
  resources: {
    en:
    [
      { name: 'Home', href: '/en/' },
      { name: 'Resources' },
    ],
    zh:
    [
      { name: '首页', href: '/zh/' },
      { name: '技术资源' },
    ],
  },
  'resources/rfq-checklist': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: 'Resources', href: '/en/resources/' },
      { name: 'RFQ Checklist' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '技术资源', href: '/zh/resources/' },
      { name: '询价核对清单' },
    ],
  },
  blog: {
    en:
    [
      { name: 'Home', href: '/en/' },
      { name: 'Resources', href: '/en/resources/' },
      { name: 'Blog' },
    ],
    zh:
    [
      { name: '首页', href: '/zh/' },
      { name: '技术资源', href: '/zh/resources/' },
      { name: '博客' },
    ],
  },
  'components/steel-trusses': {
    en:
    [
      { name: 'Home', href: '/en/' },
      { name: 'Components', href: '/en/components/' },
      { name: 'Steel Trusses' },
    ],
    zh:
    [
      { name: '首页', href: '/zh/' },
      { name: '构件与材料', href: '/zh/components/' },
      { name: '钢桁架' },
    ],
  },
  'components/steel-purlins': {
    en:
    [
      { name: 'Home', href: '/en/' },
      { name: 'Components', href: '/en/components/' },
      { name: 'Steel Purlins' },
    ],
    zh:
    [
      { name: '首页', href: '/zh/' },
      { name: '构件与材料', href: '/zh/components/' },
      { name: '钢檩条' },
    ],
  },
  'blog/how-to-choose-steel-structure-supplier': {
    en:
    [
      { name: 'Home', href: '/en/' },
      { name: 'Resources', href: '/en/resources/' },
      { name: 'How to Choose a Steel Structure Supplier' },
    ],
    zh:
    [
      { name: '首页', href: '/zh/' },
      { name: '技术资源', href: '/zh/resources/' },
      { name: '如何选择钢结构供应商' },
    ],
  },
  'blog/how-to-import-steel-structure-from-china-complete-guide': {
    en:
    [
      { name: 'Home', href: '/en/' },
      { name: 'Resources', href: '/en/resources/' },
      { name: 'Import Steel Structure from China' },
    ],
    zh:
    [
      { name: '首页', href: '/zh/' },
      { name: '技术资源', href: '/zh/resources/' },
      { name: '从中国进口钢结构' },
    ],
  },
  'blog/how-to-import-steel-structure-from-china-to-africa': {
    en:
    [
      { name: 'Home', href: '/en/' },
      { name: 'Resources', href: '/en/resources/' },
      { name: 'Import Steel Structure to Africa' },
    ],
    zh:
    [
      { name: '首页', href: '/zh/' },
      { name: '技术资源', href: '/zh/resources/' },
      { name: '出口非洲钢结构' },
    ],
  },
  'blog/shipping-cost-steel-structure-from-china': {
    en:
    [
      { name: 'Home', href: '/en/' },
      { name: 'Resources', href: '/en/resources/' },
      { name: 'Shipping Cost Guide' },
    ],
    zh:
    [
      { name: '首页', href: '/zh/' },
      { name: '技术资源', href: '/zh/resources/' },
      { name: '运输成本指南' },
    ],
  },
  'blog/steel-structure-container-loading-guide': {
    en:
    [
      { name: 'Home', href: '/en/' },
      { name: 'Resources', href: '/en/resources/' },
      { name: 'Container Loading Guide' },
    ],
    zh:
    [
      { name: '首页', href: '/zh/' },
      { name: '技术资源', href: '/zh/resources/' },
      { name: '装柜指南' },
    ],
  },
  'blog/steel-structure-installation-mistakes': {
    en:
    [
      { name: 'Home', href: '/en/' },
      { name: 'Resources', href: '/en/resources/' },
      { name: 'Installation Mistakes' },
    ],
    zh:
    [
      { name: '首页', href: '/zh/' },
      { name: '技术资源', href: '/zh/resources/' },
      { name: '安装常见错误' },
    ],
  },
  'blog/steel-structure-installation-process-guide': {
    en:
    [
      { name: 'Home', href: '/en/' },
      { name: 'Resources', href: '/en/resources/' },
      { name: 'Installation Process Guide' },
    ],
    zh:
    [
      { name: '首页', href: '/zh/' },
      { name: '技术资源', href: '/zh/resources/' },
      { name: '安装流程指南' },
    ],
  },
  'blog/steel-warehouse-cost-complete-guide': {
    en:
    [
      { name: 'Home', href: '/en/' },
      { name: 'Resources', href: '/en/resources/' },
      { name: 'Steel Warehouse Cost Guide' },
    ],
    zh:
    [
      { name: '首页', href: '/zh/' },
      { name: '技术资源', href: '/zh/resources/' },
      { name: '钢结构仓库成本指南' },
    ],
  },
  'blog/steel-workshop-cost-factory-building-price': {
    en:
    [
      { name: 'Home', href: '/en/' },
      { name: 'Resources', href: '/en/resources/' },
      { name: 'Steel Workshop Cost Guide' },
    ],
    zh:
    [
      { name: '首页', href: '/zh/' },
      { name: '技术资源', href: '/zh/resources/' },
      { name: '钢结构厂房造价指南' },
    ],
  },
  'blog/gangjiegou-changfang-zaojia-zhinan': {
    en:
    [
      { name: 'Home', href: '/en/' },
      { name: 'Resources', href: '/en/resources/' },
      { name: 'Steel Workshop Cost Guide' },
    ],
    zh:
    [
      { name: '首页', href: '/zh/' },
      { name: '技术资源', href: '/zh/resources/' },
      { name: '钢结构厂房造价指南' },
    ],
  },
  'blog/gangjiegou-gongchang-xuanze-zhinan': {
    en:
    [
      { name: 'Home', href: '/en/' },
      { name: 'Resources', href: '/en/resources/' },
      { name: 'Steel Factory Selection Guide' },
    ],
    zh:
    [
      { name: '首页', href: '/zh/' },
      { name: '技术资源', href: '/zh/resources/' },
      { name: '钢结构厂家选择指南' },
    ],
  },
  faq: {
    en: [{ name: 'Home', href: '/en/' }, { name: 'FAQ' }],
    zh: [{ name: '首页', href: '/zh/' }, { name: '常见问题' }],
  },
  solutions: {
    en: [{ name: 'Home', href: '/en/' }, { name: 'Solutions' }],
    zh: [{ name: '首页', href: '/zh/' }, { name: '解决方案' }],
  },
  'markets/uae': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: 'Markets', href: '/en/markets/' },
      { name: 'United Arab Emirates' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '市场', href: '/zh/markets/' },
      { name: '阿联酋' },
    ],
  },
  'steel-supermarket-mall': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: 'Products', href: '/en/products/' },
      { name: 'Commercial & Public Buildings' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '产品', href: '/zh/products/' },
      { name: '商业与公共建筑' },
    ],
  },
  // 2026-11-16 全站体检补充：以下页面此前缺 BreadcrumbList 结构化数据
  markets: {
    en: [{ name: 'Home', href: '/en/' }, { name: 'Markets' }],
    zh: [{ name: '首页', href: '/zh/' }, { name: '市场' }],
  },
  'markets/indonesia': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: 'Markets', href: '/en/markets/' },
      { name: 'Indonesia' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '市场', href: '/zh/markets/' },
      { name: '印尼' },
    ],
  },
  'markets/malaysia': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: 'Markets', href: '/en/markets/' },
      { name: 'Malaysia' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '市场', href: '/zh/markets/' },
      { name: '马来西亚' },
    ],
  },
  'markets/singapore': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: 'Markets', href: '/en/markets/' },
      { name: 'Singapore' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '市场', href: '/zh/markets/' },
      { name: '新加坡' },
    ],
  },
  'markets/tanzania': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: 'Markets', href: '/en/markets/' },
      { name: 'Tanzania' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '市场', href: '/zh/markets/' },
      { name: '坦桑尼亚' },
    ],
  },
  'markets/thailand': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: 'Markets', href: '/en/markets/' },
      { name: 'Thailand' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '市场', href: '/zh/markets/' },
      { name: '泰国' },
    ],
  },
  'markets/saudi-arabia': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: 'Markets', href: '/en/markets/' },
      { name: 'Saudi Arabia' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '市场', href: '/zh/markets/' },
      { name: '沙特阿拉伯' },
    ],
  },
  'markets/australia': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: 'Markets', href: '/en/markets/' },
      { name: 'Australia' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '市场', href: '/zh/markets/' },
      { name: '澳大利亚' },
    ],
  },
  'markets/vietnam': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: 'Markets', href: '/en/markets/' },
      { name: 'Vietnam' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '市场', href: '/zh/markets/' },
      { name: '越南' },
    ],
  },
  'markets/philippines': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: 'Markets', href: '/en/markets/' },
      { name: 'Philippines' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '市场', href: '/zh/markets/' },
      { name: '菲律宾' },
    ],
  },
  'markets/brazil': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: 'Markets', href: '/en/markets/' },
      { name: 'Brazil' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '市场', href: '/zh/markets/' },
      { name: '巴西' },
    ],
  },
  'markets/mexico': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: 'Markets', href: '/en/markets/' },
      { name: 'Mexico' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '市场', href: '/zh/markets/' },
      { name: '墨西哥' },
    ],
  },
  'markets/chile': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: 'Markets', href: '/en/markets/' },
      { name: 'Chile' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '市场', href: '/zh/markets/' },
      { name: '智利' },
    ],
  },
  'markets/nigeria': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: 'Markets', href: '/en/markets/' },
      { name: 'Nigeria' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '市场', href: '/zh/markets/' },
      { name: '尼日利亚' },
    ],
  },
  'markets/kenya': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: 'Markets', href: '/en/markets/' },
      { name: 'Kenya' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '市场', href: '/zh/markets/' },
      { name: '肯尼亚' },
    ],
  },
  'markets/peru': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: 'Markets', href: '/en/markets/' },
      { name: 'Peru' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '市场', href: '/zh/markets/' },
      { name: '秘鲁' },
    ],
  },
  '3d-steel-building-configurator': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: '3D Steel Building Configurator' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '3D 钢结构建筑配置器' },
    ],
  },
  'projects/singapore': {
    en: [
      { name: 'Home', href: '/en/' },
      { name: 'Projects', href: '/en/projects/' },
      { name: 'Singapore' },
    ],
    zh: [
      { name: '首页', href: '/zh/' },
      { name: '项目案例', href: '/zh/projects/' },
      { name: '新加坡' },
    ],
  },
  'steel-structure-quote': {
    en: [{ name: 'Home', href: '/en/' }, { name: 'Get a Quote' }],
    zh: [{ name: '首页', href: '/zh/' }, { name: '获取报价' }],
  },
};

// 根据当前路径返回面包屑（与可见面包屑一致）；首页/未知页返回 null
export function getBreadcrumbs(pathname: string): Crumb[] | null {
  const trimmed = pathname.replace(/\/+$/, '');
  const m = pathname.match(/^\/(en|zh)\/projects\/([^/]+)\/?$/);
  if (m) {
    const lang = m[1] as Lang;
    const slug = m[2];
    const proj = projects.find((x) => x.slug === slug);
    if (!proj) return null;
    return [
      { name: lang === 'zh' ? '首页' : 'Home', href: `/${lang}/` },
      { name: lang === 'zh' ? '项目案例' : 'Projects', href: `/${lang}/projects/` },
      { name: proj.name[lang] },
    ];
  }
  const sm = pathname.match(/^\/(en|zh)\/(.+?)\/?$/);
  if (sm) {
    const lang = sm[1] as Lang;
    const key = sm[2].replace(/\/$/, '');
    const entry = STATIC_BREADCRUMBS[key];
    if (entry) return entry[lang];
  }
  return null;
}

export function buildBreadcrumbJsonLd(pathname: string) {
  const crumbs = getBreadcrumbs(pathname);
  if (!crumbs) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => {
      const el: Record<string, unknown> = {
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
      };
      if (c.href) {
        el.item = `${SITE_URL}${c.href}`;
      } else {
        // 所有缺少href的item（包括最后一级）都使用本页绝对 URL
        el.item = `${SITE_URL}${pathname.endsWith('/') ? pathname : pathname + '/'}`;
      }
      return el;
    }),
  };
}

// Organization 实体（全站只在首页输出，语言无关，每页至多 1 个）
export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'ZhongSai Steel Structure',
    legalName: '深圳市中赛钢结构进出口有限公司',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/images/logo-official-transparent-cropped.png`,
    description:
      'A China-based steel structure manufacturer and exporter with its manufacturing bases in Guangdong, providing detailing support, fabrication, structural steel component supply, packing, container loading, export coordination and overseas installation technical guidance.',
    email: 'zb@zhongsai-steelstructure.com',
    telephone: '+86 131 1327 0408',
    sameAs: [
      'https://www.facebook.com/ZhongSaiSteelStructure/reels/',
      'https://www.instagram.com/zhongsaisteel/reels/',
      'https://www.tiktok.com/@zhongsai_steelstructure',
      'https://www.youtube.com/@ZhongSaiSteel',
    ],
  };
}

// ---- WebSite 实体：仅首页输出，支撑 Google 搜索结果中的网站名称展示 ----
export function buildWebSiteJsonLd(lang: 'zh' | 'en' = 'en') {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: 'ZhongSai Steel Structure',
    alternateName: '中赛钢构',
    url: `${SITE_URL}/`,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: lang === 'zh' ? 'zh-CN' : 'en',
  };
}

// ---- Sitemap：仅包含可上线的正式内容页（排除占位页 / test / 根重定向） ----
const SITEMAP_SECTIONS = [
  '', // 首页
  'products',
  'products/custom-engineering',
  'components',
  'components/fabricated-steel-beams-columns',
  'components/roof-wall-cladding-systems',
  'components/steel-trusses',
  'components/steel-purlins',
  'manufacturing-quality',
  'steel-workshop',
  'steel-warehouse',
  'steel-mining-factory',
  'agricultural-steel-buildings',
  'commercial-public-steel-buildings',
  'transportation-infrastructure-steel',
  'special-custom-steel-structures',
  'installation-guidance',
  'engineering-design',
  'export-delivery',
  'export-delivery/shipments',
  'about',
  'contact',
  'resources',
  'resources/rfq-checklist',
  // 不再列 'blog'：/en/blog/ 与 /zh/blog/ 没有实际页面，线上 301 到 resources，旧 sitemap 因此含 2 条跳转 URL
  'privacy',
  'terms',
  'projects',
  // 2026-11-16 全站体检补充：以下为可索引正式页面，此前漏出 sitemap
  'faq',
  'solutions',
  'steel-structure-quote',
  'services/structural-steel-detailing',
  // 2026-12-12 P1 获客改造：项目前期方案落地页（zh/en 各一条，由 SITEMAP_SECTIONS 双语循环生成）
  'project-planning',
  // 2026-12-18 配置器页：/zh/configurator/ 与 /en/configurator/ 各一条，同样由双语循环生成
  // 2026-12-21：旧配置器下线后这两条 URL 仍保留为落地页（已收录、middleware 历史 301 仍指向此处），继续留在 sitemap
  'configurator',
];

// 仅英文的 Legacy Blog 页面（无对应中文版本）
const SITEMAP_EN_ONLY = [
  'blog/how-to-import-steel-structure-from-china-complete-guide',
  'blog/how-to-import-steel-structure-from-china-to-africa',
  'blog/shipping-cost-steel-structure-from-china',
  'blog/steel-structure-container-loading-guide',
  'blog/steel-warehouse-cost-complete-guide',
  'blog/steel-workshop-cost-factory-building-price',
  'blog/how-to-choose-steel-structure-supplier',
  // 2026-11-16 全站体检补充
  'blog/steel-structure-installation-mistakes',
  'blog/steel-structure-installation-process-guide',
];

// 仅中文的 Blog 页面（无对应英文版本）
const SITEMAP_ZH_ONLY = [
  'blog/gangjiegou-changfang-zaojia-zhinan',
  'blog/gangjiegou-gongchang-xuanze-zhinan',
  // 2026-11-16 全站体检补充
  'blog/steel-structure-installation-mistakes',
  'blog/steel-structure-installation-process-guide',
];

// 双语市场页与市场总览页（EN + ZH 页面同时存在）
const SITEMAP_MARKETS_BILINGUAL = [
  'markets',
  'markets/uae',
  'markets/indonesia',
  'markets/malaysia',
  'markets/singapore',
  'markets/tanzania',
  'markets/thailand',
  'markets/saudi-arabia',
  'markets/australia',
  'markets/vietnam',
  'markets/philippines',
  'markets/brazil',
  'markets/mexico',
  'markets/chile',
  'markets/nigeria',
  'markets/kenya',
  'markets/peru',
  '3d-steel-building-configurator',
];

export function buildSitemapPaths(): string[] {
  const urls: string[] = [];
  for (const lang of ['en', 'zh'] as Lang[]) {
    for (const section of SITEMAP_SECTIONS) {
      urls.push(`/${lang}/${section ? section + '/' : ''}`);
    }
    for (const proj of projects) {
      urls.push(`/${lang}/projects/${proj.slug}/`);
    }
    // Country/region pages
    urls.push(`/${lang}/projects/singapore/`);
    // Bilingual market pages (only where both EN + ZH pages exist)
    for (const market of SITEMAP_MARKETS_BILINGUAL) {
      urls.push(`/${lang}/${market}/`);
    }
  }
  for (const blog of SITEMAP_EN_ONLY) {
    urls.push(`/en/${blog}/`);
  }
  for (const blog of SITEMAP_ZH_ONLY) {
    urls.push(`/zh/${blog}/`);
  }
  return urls;
}
