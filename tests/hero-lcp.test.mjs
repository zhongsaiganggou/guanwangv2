import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

function walk(dir) {
  const out = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else if (e.name.endsWith('.astro')) out.push(p);
  }
  return out;
}

test('inner heroes use HeroBg <img> instead of CSS background div', () => {
  for (const f of walk('src/pages')) {
    const txt = readFileSync(f, 'utf8');
    assert.ok(!/<div class="(?:detail|hub)-hero-bg"/.test(txt), `inline hero bg div left in ${f}`);
  }
  const comp = readFileSync('src/components/HeroBg.astro', 'utf8');
  assert.ok(comp.includes('fetchpriority="high"'));
  assert.ok(comp.includes('loading="eager"'));
  const sd = readFileSync('src/styles/site-d.css', 'utf8');
  assert.ok(/\.site-d \.detail-hero-bg,[\s\S]{0,200}?object-fit: cover;/.test(sd));
});
