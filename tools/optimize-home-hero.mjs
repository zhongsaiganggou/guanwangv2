// tools/optimize-home-hero.mjs
// ------------------------------------------------------------------
// Build-time optimizer for the HomeV3 hero background (WEB-INTEGRATION-01).
// Source: public/images/home-v3/hero-1536.jpg (1536x864, also keeps the
// original JPG files for legacy/fallback use).
// Emits responsive AVIF + WebP + JPG variants into
// public/images/optimized/hero-v3/ (recreated on every build).
// ------------------------------------------------------------------
import sharp from 'sharp';
import { mkdir, stat } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const PUB = join(ROOT, 'public');
const OUT = join(PUB, 'images', 'optimized', 'hero-v3');
const SRC = 'images/home-v3/hero-1536.jpg';
const WIDTHS = [640, 960, 1280, 1536];
const FORMATS = ['avif', 'webp', 'jpg'];

async function emit(width) {
  const input = join(PUB, SRC);
  try {
    await stat(input);
  } catch {
    throw new Error(`Missing home hero source image: ${SRC}`);
  }
  for (const fmt of FORMATS) {
    const out = join(OUT, `hero-${width}.${fmt}`);
    await mkdir(dirname(out), { recursive: true });
    let pipe = sharp(input).rotate().resize({ width, withoutEnlargement: true });
    if (fmt === 'avif') {
      pipe = pipe.avif({ quality: 48, effort: 5, chromaSubsampling: '4:2:0' });
    } else if (fmt === 'webp') {
      pipe = pipe.webp({ quality: 72, effort: 5 });
    } else {
      pipe = pipe.jpeg({ quality: 76, mozjpeg: true });
    }
    const info = await pipe.toFile(out);
    const rel = out.slice(ROOT.length).replace(/\\/g, '/');
    console.log(`  ${rel}  ${(info.size / 1024).toFixed(0)}KB  ${info.width}x${info.height}`);
  }
}

async function main() {
  console.log('[optimize-home-hero] generating responsive hero AVIF/WebP/JPG ...');
  for (const width of WIDTHS) {
    await emit(width);
  }
  console.log('[optimize-home-hero] done.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});