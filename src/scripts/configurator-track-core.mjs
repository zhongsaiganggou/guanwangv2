// 纯函数：configurator_click 事件载荷构造（供浏览器脚本与 Node 回归测试共用）
export const CONFIGURATOR_EVENT_NAME = 'configurator_click';

export const CONFIGURATOR_SOURCES = [
  'home_module',
  'hero',
  'nav',
  'footer',
  'product',
  'planning',
  'contact',
  'landing',
  'other',
];

export function normalizeConfiguratorSource(value) {
  return CONFIGURATOR_SOURCES.includes(value) ? value : 'other';
}

/**
 * 只生成独立事件 configurator_click，不携带 generate_lead / lead 相关字段。
 * 测试与 QA 以 dataLayer 中是否出现 generate_lead 校验点击设计台不会污染询盘转化。
 */
export function buildConfiguratorClickPayload({ source, ctaText, href, pagePath, pageLanguage }) {
  const cleanText = String(ctaText || '')
    .trim()
    .replace(/\s+/g, ' ')
    .slice(0, 100);
  return {
    event: CONFIGURATOR_EVENT_NAME,
    configurator_source: normalizeConfiguratorSource(source),
    cta_text: cleanText || 'Design tool',
    link_url: String(href || ''),
    page_path: String(pagePath || '/'),
    page_language: String(pageLanguage || ''),
  };
}