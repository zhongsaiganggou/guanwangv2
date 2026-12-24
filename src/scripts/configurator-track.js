// configurator_click — 全站统一捕获设计台外链点击（首页 HomeV3 与 BaseLayout 内页共用）
// 仅向 dataLayer 推独立事件，不调用 generate_lead / Meta Lead，也不与询盘统计混用。
import { buildConfiguratorClickPayload } from './configurator-track-core.mjs';

if (!window.__configuratorTrackBound) {
  window.__configuratorTrackBound = true;
  document.addEventListener(
    'click',
    function (e) {
      const target = e.target instanceof Element ? e.target : e.target && e.target.parentElement;
      const link = target && target.closest ? target.closest('a[data-configurator-link]') : null;
      if (!link || !link.getAttribute('href')) return;
      const payload = buildConfiguratorClickPayload({
        source: link.getAttribute('data-configurator-source'),
        ctaText: link.textContent || '',
        href: link.href,
        pagePath: location.pathname,
        pageLanguage: document.documentElement.lang || '',
      });
      try {
        (window.dataLayer = window.dataLayer || []).push(payload);
      } catch (err) {
        /* 埋点失败不影响外链打开 */
      }
    },
    true
  );
}