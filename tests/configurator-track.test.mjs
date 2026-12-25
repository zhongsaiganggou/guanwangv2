import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONFIGURATOR_EVENT_NAME,
  CONFIGURATOR_SOURCES,
  normalizeConfiguratorSource,
  buildConfiguratorClickPayload,
  mergeConfiguratorAttribution,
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
test('configurator href keeps single lang and merges only whitelisted attribution params', () => {
  const href = 'https://design.zhongsai-steelstructure.com/workbench?lang=zh';
  const merged = new URL(
    mergeConfiguratorAttribution(
      href,
      'utm_source=google&utm_medium=cpc&utm_campaign=steel&utm_content=hero&utm_term=factory&gclid=abc123&fbclid=fb456&cta_source=nav&email=user%40example.com&phone=8613800138000&name=Alice&message=hello&lang=en'
    )
  );
  assert.equal(merged.hostname, 'design.zhongsai-steelstructure.com');
  assert.equal(merged.pathname, '/workbench');
  assert.deepEqual(merged.searchParams.getAll('lang'), ['zh']);
  assert.equal(merged.searchParams.get('utm_source'), 'google');
  assert.equal(merged.searchParams.get('utm_medium'), 'cpc');
  assert.equal(merged.searchParams.get('utm_campaign'), 'steel');
  assert.equal(merged.searchParams.get('utm_content'), 'hero');
  assert.equal(merged.searchParams.get('utm_term'), 'factory');
  assert.equal(merged.searchParams.get('gclid'), 'abc123');
  assert.equal(merged.searchParams.get('fbclid'), 'fb456');
  assert.equal(merged.searchParams.get('cta_source'), 'nav');
  for (const key of ['email', 'phone', 'name', 'message']) {
    assert.equal(merged.searchParams.has(key), false, key);
  }
});

test('configurator href does not overwrite existing attribution params and returns original when none', () => {
  const href = 'https://design.zhongsai-steelstructure.com/workbench?lang=en&utm_source=existing';
  const merged = new URL(
    mergeConfiguratorAttribution(href, 'utm_source=new&utm_campaign=launch')
  );
  assert.equal(merged.searchParams.get('utm_source'), 'existing');
  assert.equal(merged.searchParams.get('utm_campaign'), 'launch');
  assert.deepEqual(merged.searchParams.getAll('lang'), ['en']);
  assert.equal(
    mergeConfiguratorAttribution(href, 'email=user%40example.com'),
    href
  );
  assert.equal(mergeConfiguratorAttribution('', 'utm_source=google'), '');
});
