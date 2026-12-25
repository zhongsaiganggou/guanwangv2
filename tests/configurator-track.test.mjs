import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONFIGURATOR_EVENT_NAME,
  CONFIGURATOR_SOURCES,
  normalizeConfiguratorSource,
  buildConfiguratorClickPayload,
} from '../src/scripts/configurator-track-core.mjs';

test('configurator_click payload carries final four parameters', () => {
  const payload = buildConfiguratorClickPayload({
    source: 'home_module',
    href: 'https://design.zhongsai-steelstructure.com/workbench',
    pagePath: '/zh/',
    language: 'zh-CN',
  });
  assert.equal(payload.event, CONFIGURATOR_EVENT_NAME);
  assert.equal(payload.event, 'configurator_click');
  assert.equal(payload.source_page, '/zh/');
  assert.equal(payload.entry_position, 'home_module');
  assert.equal(payload.language, 'zh-CN');
  assert.equal(payload.destination, 'design.zhongsai-steelstructure.com');
});

test('unknown or missing source falls back to other; all expected sources are accepted', () => {
  assert.equal(normalizeConfiguratorSource('unknown-source'), 'other');
  assert.equal(normalizeConfiguratorSource(undefined), 'other');
  for (const source of ['home_module', 'hero', 'nav', 'footer', 'product', 'planning', 'contact', 'landing']) {
    assert.ok(CONFIGURATOR_SOURCES.includes(source), source);
    assert.equal(normalizeConfiguratorSource(source), source);
  }
});

test('configurator click payload has exact keys and never carries lead/conversion fields', () => {
  const payload = buildConfiguratorClickPayload({
    source: 'hero',
    href: 'https://design.zhongsai-steelstructure.com/workbench',
    pagePath: '/en/',
    language: 'en',
  });
  assert.deepEqual(Object.keys(payload).sort(), [
    'destination',
    'entry_position',
    'event',
    'language',
    'source_page',
  ]);
  assert.equal('generate_lead' in payload, false);
  assert.equal('lead_source' in payload, false);
  assert.equal(JSON.stringify(payload).includes('generate_lead'), false);
  assert.equal(JSON.stringify(payload).includes('lead_source'), false);
});