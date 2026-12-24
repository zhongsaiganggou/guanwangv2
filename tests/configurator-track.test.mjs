import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONFIGURATOR_EVENT_NAME,
  CONFIGURATOR_SOURCES,
  normalizeConfiguratorSource,
  buildConfiguratorClickPayload,
} from '../src/scripts/configurator-track-core.mjs';

test('configurator_click payload carries source, text, URL and page context', () => {
  const payload = buildConfiguratorClickPayload({
    source: 'home_module',
    ctaText: '  免费开始设计我的建筑 \n ',
    href: 'https://design.zhongsai-steelstructure.com/workbench',
    pagePath: '/zh/',
    pageLanguage: 'zh-CN',
  });
  assert.equal(payload.event, CONFIGURATOR_EVENT_NAME);
  assert.equal(payload.event, 'configurator_click');
  assert.equal(payload.configurator_source, 'home_module');
  assert.equal(payload.cta_text, '免费开始设计我的建筑');
  assert.equal(payload.link_url, 'https://design.zhongsai-steelstructure.com/workbench');
  assert.equal(payload.page_path, '/zh/');
  assert.equal(payload.page_language, 'zh-CN');
});

test('unknown or missing source falls back to other; all expected sources are accepted', () => {
  assert.equal(normalizeConfiguratorSource('unknown-source'), 'other');
  assert.equal(normalizeConfiguratorSource(undefined), 'other');
  for (const source of ['home_module', 'hero', 'nav', 'footer', 'product', 'planning', 'contact', 'landing']) {
    assert.ok(CONFIGURATOR_SOURCES.includes(source), source);
    assert.equal(normalizeConfiguratorSource(source), source);
  }
});

test('configurator click payload never carries lead/conversion fields', () => {
  const payload = buildConfiguratorClickPayload({
    source: 'hero',
    ctaText: '免费3D设计我的建筑',
    href: 'https://design.zhongsai-steelstructure.com/workbench',
    pagePath: '/zh/',
    pageLanguage: 'zh-CN',
  });
  assert.deepEqual(Object.keys(payload).sort(), [
    'configurator_source',
    'cta_text',
    'event',
    'link_url',
    'page_language',
    'page_path',
  ]);
  assert.equal('generate_lead' in payload, false);
  assert.equal('lead_source' in payload, false);
  assert.equal(JSON.stringify(payload).includes('generate_lead'), false);
  assert.equal(JSON.stringify(payload).includes('lead_source'), false);
});