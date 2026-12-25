import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
const src = 'docs/WEB-DESIGN-02/assets/v2-originals';
const out = 'public/images/design-tool/v2';
await mkdir(out, { recursive: true });
for (const key of ['exterior','frame','xray']) {
  for (const w of [1600, 1000, 640]) {
    const h = Math.round(w * 1152 / 2047);
    const base = sharp(`${src}/${key}.png`).resize(w, h, { fit: 'cover' });
    await base.clone().avif({ quality: 58, effort: 5 }).toFile(`${out}/${key}-${w}.avif`);
    await base.clone().webp({ quality: 82, effort: 5 }).toFile(`${out}/${key}-${w}.webp`);
  }
}
console.log('done');
