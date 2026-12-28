// analytics-gtm.test.mjs
// 回归测试：确保全站统一走 GTM-KTPL3HPN，消除直连 gtag/js 双加载，并隔离内部/自动化测试流量。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

test('Analytics.astro 不再直连加载 gtag/js 或重复调用 gtag(config)', () => {
  const analytics = read('src/components/Analytics.astro');
  assert.doesNotMatch(analytics, /googletagmanager\.com\/gtag\/js/);
  assert.doesNotMatch(analytics, /gtag\(\s*['"]config['"]/);
});

test('Analytics.astro 支持内部流量标记并保护 generate_lead 不被测试流量污染', () => {
  const analytics = read('src/components/Analytics.astro');
  assert.match(analytics, /zs_internal_traffic/);
  assert.match(analytics, /navigator\.webdriver/);
  assert.match(analytics, /traffic_type:\s*['"]internal['"]/);
  assert.match(analytics, /qa_form_submit/);
  assert.match(analytics, /\[data-wx-open\]/);
});

test('BaseLayout 与 HomeExperience 均通过 GTM-KTPL3HPN 且挂载统一 Analytics 组件', () => {
  for (const rel of ['src/layouts/BaseLayout.astro', 'src/designs/HomeExperience.astro']) {
    const content = read(rel);
    assert.match(content, /!isPreview && <script[^>]*gtm\.js\?id=GTM-KTPL3HPN/);
    assert.match(content, /<Analytics \/>/);
  }
});
