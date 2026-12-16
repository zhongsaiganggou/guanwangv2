// src/data/workshopPhotos.ts
// ------------------------------------------------------------------
// 车间实拍图目录的读取与响应式 srcset 构造。
//
// 源图（30 张）放在 /public/images/manufacturing/workshop/；
// 变体由 tools/optimize-workshop-images.mjs 在构建期生成到
// /public/images/optimized/workshop/（该目录 git-ignored，每次构建重建）。
//
// 变体命名是确定性的：<slug>-<profile>-<width>.<avif|webp|jpg>，
// 因此这里不需要读取 manifest 就能拼出 srcset。
// ------------------------------------------------------------------
import catalog from './workshop-photos.json';

export type PhotoProfile = {
  widths: number[];
  aspect?: number;
  upscale?: boolean;
};

export type WorkshopPhoto = {
  slug: string;
  file: string;
  group: string;
  width: number;
  height: number;
  profiles: Record<string, PhotoProfile>;
  zh: { alt: string; caption: string };
  en: { alt: string; caption: string };
};

type Catalog = {
  source: string;
  groups: Record<string, { zh: string; en: string }>;
  photos: WorkshopPhoto[];
};

type PhotoRow = Omit<WorkshopPhoto, 'profiles'> & { profiles?: Record<string, PhotoProfile> };

const raw = catalog as unknown as Catalog & {
  photos: PhotoRow[];
  /** 横幅专用条目：独立于 photos，不计入 workshopPhotos.length / 分组迭代 */
  banners?: PhotoRow[];
};

const DEFAULT_PROFILES: Record<string, PhotoProfile> = {
  grid: { widths: [400, 800] },
};

export const workshopSourceDir: string = raw.source;
export const workshopGroups = raw.groups;

export const workshopPhotos: WorkshopPhoto[] = raw.photos.map((p) => ({
  ...p,
  profiles: p.profiles ?? DEFAULT_PROFILES,
}));

export const workshopBanners: WorkshopPhoto[] = (raw.banners ?? []).map((p) => ({
  ...p,
  profiles: p.profiles ?? DEFAULT_PROFILES,
}));

// 横幅条目单独成表，只并入按 slug 的查找索引；不并进 workshopPhotos，
// 因此制造与质量页的「共 N 张」与分组网格张数不受横幅条目影响。
const bySlug = new Map([...workshopPhotos, ...workshopBanners].map((p) => [p.slug, p]));

export function getWorkshopPhoto(slug: string): WorkshopPhoto {
  const photo = bySlug.get(slug);
  if (!photo) throw new Error(`Unknown workshop photo slug: ${slug}`);
  return photo;
}

export function workshopPhotosInGroup(group: string): WorkshopPhoto[] {
  return workshopPhotos.filter((p) => p.group === group);
}

export type WorkshopImage = {
  width: number;
  height: number;
  avifSrcset: string;
  webpSrcset: string;
  jpgSrcset: string;
  src: string;
};

const OUT_DIR = '/images/optimized/workshop';

function variantName(slug: string, profile: string, width: number, ext: string): string {
  return `${slug}-${profile}-${width}.${ext}`;
}

/** 构造某个 slug 在指定 profile 下的响应式图源集合。 */
export function getWorkshopImage(slug: string, profile = 'grid'): WorkshopImage {
  const photo = getWorkshopPhoto(slug);
  const spec = photo.profiles[profile];
  if (!spec) throw new Error(`Photo ${slug} has no profile "${profile}"`);
  const widths = [...spec.widths].sort((a, b) => a - b);
  const aspect = spec.aspect ?? photo.width / photo.height;
  const largest = widths[widths.length - 1];
  const height = Math.round(largest / aspect);
  return {
    width: largest,
    height,
    avifSrcset: widths
      .map((w) => `${OUT_DIR}/${variantName(slug, profile, w, 'avif')} ${w}w`)
      .join(', '),
    webpSrcset: widths
      .map((w) => `${OUT_DIR}/${variantName(slug, profile, w, 'webp')} ${w}w`)
      .join(', '),
    jpgSrcset: widths
      .map((w) => `${OUT_DIR}/${variantName(slug, profile, w, 'jpg')} ${w}w`)
      .join(', '),
    src: `${OUT_DIR}/${variantName(slug, profile, largest, 'jpg')}`,
  };
}
