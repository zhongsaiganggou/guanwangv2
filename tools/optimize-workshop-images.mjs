// tools/optimize-workshop-images.mjs
// ------------------------------------------------------------------
// Build-time image pipeline for the 30 workshop / equipment photos.
//
// Source of truth: /public/images/manufacturing/workshop/*.jpg
// Catalogue:       src/data/workshop-photos.json  (slug, group, alt, profiles)
// Output:          /public/images/optimized/workshop/<slug>-<profile>-<w>.<fmt>
//                  (that folder is git-ignored and recreated on every build)
//
// Why a build-time script rather than Astro's image service: the rest of the
// site already ships committed JPEG sources under /public and generates AVIF +
// WebP derivatives during `npm run build` (see optimize-hero-images.mjs /
// optimize-home-images.mjs). Keeping the same pattern means the Cloudflare
// Pages build produces the variants, and the repository only stores originals.
//
// Every photo is non-LCP content on the pages that use it, so the component
// (src/components/WorkshopPhoto.astro) always renders loading="lazy".
// ------------------------------------------------------------------
import sharp from 'sharp';
import { mkdir, readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const PUB = join(ROOT, 'public');
const OUT = join(PUB, 'images', 'optimized', 'workshop');
const CATALOGUE = join(ROOT, 'src', 'data', 'workshop-photos.json');

const FORMATS = ['avif', 'webp', 'jpg'];

const ENCODE = {
  avif: { quality: 50, effort: 5, chromaSubsampling: '4:2:0' },
  webp: { quality: 72, effort: 5 },
  jpg: { quality: 76, mozjpeg: true },
};

async function fresh(outPath, srcPath) {
  try {
    const [o, s] = await Promise.all([stat(outPath), stat(srcPath)]);
    return o.size > 0 && o.mtimeMs >= s.mtimeMs;
  } catch {
    return false;
  }
}

async function emit(input, outPath, width, spec, fmt) {
  let pipe = sharp(input).rotate();
  if (spec.aspect) {
    // Deliberate crop + optional upscale for the wide banner slots: the
    // source photos are 800x600, so a 2.8:1 or 3.1:1 slot needs a centre
    // crop and an upscale. `position: attention` keeps the subject in frame.
    const height = Math.round(width / spec.aspect);
    // Crop anchor is declared per profile in the catalogue: 'attention' picks
    // the busiest region and pulled the roof trusses into a 3:1 slot, so wide
    // slots pin the anchor explicitly ('centre' / 'south').
    pipe = pipe.resize({ width, height, fit: 'cover', position: spec.position || 'attention' });
  } else {
    pipe = pipe.resize({ width, withoutEnlargement: true });
  }
  if (fmt === 'avif') pipe = pipe.avif(ENCODE.avif);
  else if (fmt === 'webp') pipe = pipe.webp(ENCODE.webp);
  else pipe = pipe.jpeg(ENCODE.jpg);
  await mkdir(OUT, { recursive: true });
  const info = await pipe.toFile(outPath);
  return info;
}

async function main() {
  const catalogue = JSON.parse(await readFile(CATALOGUE, 'utf8'));
  const photos = catalogue.photos || [];
  // banners 是横幅专用条目（photos 之外单独一组），走同一套变体生成与命名，
  // 但不计入 photos 张数、不参与制造页分组网格。
  const banners = catalogue.banners || [];
  const sources = [...photos, ...banners];
  if (sources.length === 0) throw new Error('No photos found in src/data/workshop-photos.json');

  let generated = 0;
  let skipped = 0;

  for (const photo of sources) {
    // `file` 可以是相对 catalogue.source 的文件名（30 张车间实拍），
    // 也可以是以 / 开头的绝对站内路径（例如复用的高分辨率成品图）。
    const srcRel = photo.file.startsWith('/')
      ? photo.file.replace(/^\//, '')
      : `${catalogue.source.replace(/^\//, '')}/${photo.file}`;
    const input = join(PUB, srcRel);
    try {
      await stat(input);
    } catch {
      throw new Error(`Missing workshop source image: /${srcRel}`);
    }

    const profiles = photo.profiles && Object.keys(photo.profiles).length
      ? photo.profiles
      : { grid: { widths: [400, 800] } };

    for (const [profileName, spec] of Object.entries(profiles)) {
      const largestTarget = Math.max(...spec.widths);
      if (largestTarget > photo.width) {
        console.warn(
          `  ! ${photo.slug}-${profileName}: target ${largestTarget}px exceeds source ` +
            `${photo.width}px — the variant will be interpolated and look soft`
        );
      }
      for (const width of [...spec.widths].sort((a, b) => a - b)) {
        for (const fmt of FORMATS) {
          const outPath = join(OUT, `${photo.slug}-${profileName}-${width}.${fmt}`);
          if (await fresh(outPath, input)) {
            skipped += 1;
            continue;
          }
          const info = await emit(input, outPath, width, spec, fmt);
          generated += 1;
          console.log(
            `  /images/optimized/workshop/${photo.slug}-${profileName}-${width}.${fmt}  ` +
              `${(info.size / 1024).toFixed(0)}KB  ${info.width}x${info.height}`
          );
        }
      }
    }
  }

  console.log(
    `[optimize-workshop-images] ${generated} generated, ${skipped} up-to-date, ` +
      `${photos.length} source photos + ${banners.length} banner(s)`
  );
}

main().catch((err) => {
  console.error('[optimize-workshop-images]', err.message);
  process.exit(1);
});
