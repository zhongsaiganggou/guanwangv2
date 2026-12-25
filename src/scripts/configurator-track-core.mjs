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

function destinationHost(href) {
  try {
    return new URL(String(href || '')).hostname;
  } catch {
    return String(href || '');
  }
}

/**
 * 最终事件口径（WEB-DESIGN-01 补01）：
 * source_page / entry_position / language / destination，均不带 PII。
 * 只生成独立事件 configurator_click，不携带 generate_lead / lead 相关字段。
 */
export function buildConfiguratorClickPayload({ source, href, pagePath, language }) {
  return {
    event: CONFIGURATOR_EVENT_NAME,
    source_page: String(pagePath || '/'),
    entry_position: normalizeConfiguratorSource(source),
    language: String(language || ''),
    destination: destinationHost(href),
  };
}