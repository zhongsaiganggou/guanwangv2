// analytics-gtm.test.mjs
// 回归测试：确保全站通过 Analytics.astro 单源直连加载 gtag/js（移除 GTM-KTPL3HPN 独占模式），
// 保持单次 page_view、自定义事件完整上报，并隔离内部/自动化测试流量。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

test('Analytics.astro 仅在生产 allow 判定后单源直连加载 gtag/js 并调用 gtag(config)', () => {
  const analytics = read('src/components/Analytics.astro');
  assert.match(analytics, /if \(allow && build\.measurementId\)/);
  assert.match(analytics, /googletagmanager\.com\/gtag\/js\?id=/);
  assert.match(analytics, /window\.gtag\(\s*['"]config['"],\s*build\.measurementId/);
  assert.match(analytics, /transport_type:\s*['"]beacon['"]/);
});

test('Analytics.astro 支持内部流量标记并保护 generate_lead 不被测试流量污染', () => {
  const analytics = read('src/components/Analytics.astro');
  assert.match(analytics, /zs_internal_traffic/);
  assert.match(analytics, /navigator\.webdriver/);
  assert.match(analytics, /traffic_type:\s*['"]internal['"]/);
  assert.match(analytics, /cfg\.traffic_type\s*=\s*['"]internal['"]/);
  assert.match(analytics, /qa_form_submit/);
  assert.match(analytics, /\[data-wx-open\]/);
});

test('BaseLayout 与 HomeExperience 不再加载 GTM-KTPL3HPN 且均挂载统一 Analytics 组件', () => {
  for (const rel of ['src/layouts/BaseLayout.astro', 'src/designs/HomeExperience.astro']) {
    const content = read(rel);
    assert.doesNotMatch(content, /gtm\.js\?id=GTM-KTPL3HPN/);
    assert.doesNotMatch(content, /ns\.html\?id=GTM-KTPL3HPN/);
    assert.match(content, /<Analytics \/>/);
  }
});

test('configurator-track.js 在 dataLayer push 后同步调用 window.trackEvent 上报', () => {
  const track = read('src/scripts/configurator-track.js');
  assert.match(track, /window\.trackEvent\(\s*payload\.event/);
});
