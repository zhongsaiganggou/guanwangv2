// tools/optimize-d-home-images.mjs
// Build-time derivatives for the Phase 23-C concept-D homepage and project visuals.
// Sources stay in /public (single source of truth); variants are generated into
// /public/images/optimized/design-d on every build.
import sharp from 'sharp';
import { mkdir, stat } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const PUB = join(ROOT, 'public');
const OUT = join(PUB, 'images', 'optimized', 'design-d');

const IMAGES = [
  { src: 'images/logo-horizontal-white-clean.png', name: 'logo-horizontal-white', widths: [360, 720] },
  { src: 'images/design/d/hero-manufacturing-base.jpg', name: 'hero-manufacturing-base', widths: [768, 1280, 1800] },
  { src: 'images/design/d/mfg-workshop-wide.jpg', name: 'mfg-workshop-wide', widths: [640, 960, 1600] },
  { src: 'images/design/d/mfg-loading.jpg', name: 'mfg-loading', widths: [480, 800, 1200] },
  { src: 'images/design/d/mfg-cutting.jpg', name: 'mfg-cutting', widths: [480, 800, 1200] },
  { src: 'images/design/d/mfg-welding.jpg', name: 'mfg-welding', widths: [480, 800, 1200] },
  { src: 'images/design/d/mfg-inspection.jpg', name: 'mfg-inspection', widths: [480, 800, 1200] },
  { src: 'images/design/d/project-cnpc-cracking-furnace.jpg', name: 'project-cnpc-cracking-furnace', widths: [480, 800, 1055] },
  { src: 'images/design/d/project-cnooc-pr6-pipe-rack.jpg', name: 'project-cnooc-pr6-pipe-rack', widths: [480, 800, 955] },
  { src: 'images/design/d/project-singapore-t2-kingpost.jpg', name: 'project-singapore-t2-kingpost', widths: [480, 855] },
  { src: 'images/design/d/project-singapore-t2-kingpost-detail.jpg', name: 'project-singapore-t2-kingpost-detail', widths: [480, 855] },
];

const FORMATS = ['avif', 'webp', 'jpg'];

async function emit(srcRel, outName, width) {
  const input = join(PUB, srcRel);
  try {
    await stat(input);
  } catch {
    throw new Error(`Missing concept-D image: ${srcRel}`);
  }
  for (const fmt of FORMATS) {
    const out = join(OUT, `${outName}-${width}.${fmt}`);
    await mkdir(dirname(out), { recursive: true });
    let pipe = sharp(input).rotate().resize({ width, withoutEnlargement: true });
    if (fmt === 'avif') pipe = pipe.avif({ quality: 52, effort: 5, chromaSubsampling: '4:2:0' });
    else if (fmt === 'webp') pipe = pipe.webp({ quality: 74, effort: 5 });
    else pipe = pipe.jpeg({ quality: 78, mozjpeg: true });
    const info = await pipe.toFile(out);
    const rel = out.slice(ROOT.length).replace(/\\/g, '/');
    console.log(`  ${rel}  ${(info.size / 1024).toFixed(0)}KB  ${info.width}x${info.height}`);
  }
}

async function main() {
  console.log('[optimize-d-home-images] generating responsive concept-D images ...');
  for (const image of IMAGES) {
    for (const width of image.widths) await emit(image.src, image.name, width);
  }
  console.log('[optimize-d-home-images] done.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
