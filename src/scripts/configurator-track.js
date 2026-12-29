// configurator_click — 全站统一捕获设计台外链点击（首页 HomeV3 与 BaseLayout 内页共用）
// 仅向 dataLayer 推独立事件，不调用 generate_lead / Meta Lead，也不与询盘统计混用。
// 点击前按 QuoteForm 同款归因字段，把合法 UTM / 广告参数合并到设计台地址。
import {
  buildConfiguratorClickPayload,
  mergeConfiguratorAttribution,
  CONFIGURATOR_ATTRIBUTION_PARAMS,
} from './configurator-track-core.mjs';

function readAttributionParams() {
  const params = new URLSearchParams(location.search);
  try {
    const match = document.cookie.match(/(?:^|;\s*)zs_utm_data=([^;]+)/);
    if (!match) return params;
    const stored = JSON.parse(decodeURIComponent(match[1]));
    for (const key of CONFIGURATOR_ATTRIBUTION_PARAMS) {
      const value = stored && stored[key];
      if (!params.get(key) && typeof value === 'string' && value) params.set(key, value);
    }
  } catch (err) {
    /* cookie 不可读时仅使用当前页 URL 参数 */
  }
  return params;
}

function applyAttribution(link) {
  const href = link.getAttribute('href');
  if (!href) return;
  const merged = mergeConfiguratorAttribution(href, readAttributionParams());
  if (merged !== href) link.setAttribute('href', merged);
}

if (!window.__configuratorTrackBound) {
  window.__configuratorTrackBound = true;

  const enhanceAll = () => {
    document.querySelectorAll('a[data-configurator-link][href]').forEach(applyAttribution);
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', enhanceAll);
  } else {
    enhanceAll();
  }

  document.addEventListener(
    'click',
    function (e) {
      const target = e.target instanceof Element ? e.target : e.target && e.target.parentElement;
      const link = target && target.closest ? target.closest('a[data-configurator-link]') : null;
      if (!link || !link.getAttribute('href')) return;
      applyAttribution(link);
      const payload = buildConfiguratorClickPayload({
        source: link.getAttribute('data-configurator-source'),
        href: link.href,
        pagePath: location.pathname,
        language: document.documentElement.lang || '',
      });
      try {
        (window.dataLayer = window.dataLayer || []).push(payload);
        if (typeof window.trackEvent === 'function') {
          window.trackEvent(payload.event, {
            source_page: payload.source_page,
            entry_position: payload.entry_position,
            language: payload.language,
            destination: payload.destination,
            transport_type: 'beacon',
          });
        }
      } catch (err) {
        /* 埋点失败不影响外链打开 */
      }
    },
    true
  );
}