// 纯函数：configurator_click 事件载荷构造（供浏览器脚本与 Node 回归测试共用）
export const CONFIGURATOR_EVENT_NAME = 'configurator_click';

// 与 QuoteForm 现有归因字段保持一致；仅白名单参数可随设计台外链传递，不包含联系方式等隐私字段
export const CONFIGURATOR_ATTRIBUTION_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'gclid',
  'gbraid',
  'wbraid',
  'fbclid',
  'cta_source',
];

/**
 * 将合法的 UTM / 广告归因参数合并进设计台地址。
 * 目标地址已有参数优先保留；不重复或改写 lang；不携带白名单外的查询参数。
 */
export function mergeConfiguratorAttribution(href, sourceParams) {
  const raw = String(href || '');
  if (!raw) return raw;
  let target;
  try {
    target = new URL(raw);
  } catch {
    return raw;
  }
  const source = sourceParams instanceof URLSearchParams ? sourceParams : new URLSearchParams(sourceParams || '');
  let changed = false;
  for (const key of CONFIGURATOR_ATTRIBUTION_PARAMS) {
    const value = source.get(key);
    if (!value || target.searchParams.has(key)) continue;
    target.searchParams.set(key, value);
    changed = true;
  }
  return changed ? target.toString() : raw;
}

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