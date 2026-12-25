// Explicit language pairs where the EN and ZH slugs intentionally differ.
// Keep this list small and only add pairs that have a real, indexable counterpart.
export const EXPLICIT_LANGUAGE_PAIRS: Record<string, string> = {
  '/zh/blog/steel-warehouse-cost-guide/': '/en/blog/steel-warehouse-cost-complete-guide/',
  '/en/blog/steel-warehouse-cost-complete-guide/': '/zh/blog/steel-warehouse-cost-guide/',
  // WEB-INTEGRATION-01：两组真实双语但历史 slug 不同的文章，补齐双向 hreflang
  '/en/blog/how-to-choose-steel-structure-supplier/': '/zh/blog/gangjiegou-gongchang-xuanze-zhinan/',
  '/zh/blog/gangjiegou-gongchang-xuanze-zhinan/': '/en/blog/how-to-choose-steel-structure-supplier/',
  '/en/blog/steel-workshop-cost-factory-building-price/': '/zh/blog/gangjiegou-changfang-zaojia-zhinan/',
  '/zh/blog/gangjiegou-changfang-zaojia-zhinan/': '/en/blog/steel-workshop-cost-factory-building-price/',
};

export function alternateLanguagePath(pathname: string, lang: 'zh' | 'en'): string {
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const explicit = EXPLICIT_LANGUAGE_PAIRS[normalized];
  if (explicit) return explicit;
  const other = lang === 'zh' ? 'en' : 'zh';
  return normalized.replace(`/${lang}/`, `/${other}/`);
}
