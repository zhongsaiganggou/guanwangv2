// sitemap.xml.ts - 构建时静态生成正式 Sitemap
// 包含固定页面 + CMS发布的文章；排除draft/test/noindex页面
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_URL, buildSitemapPaths } from '../data/seo-structure';

function escapeXml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export const prerender = true;

export const GET: APIRoute = async () => {
  // 1. 获取固定页面路径
  const fixedPaths = buildSitemapPaths();
  
  // 2. 获取CMS发布的文章
  const blogPosts = await getCollection('blog', ({ data }) => {
    return data.status === 'published' && data.noindex !== true;
  });
  
  // 2.1 从id中提取slug（去掉en/或zh/前缀）
  // Astro content collection中，blog/en/post.md的id是"en/post"
  // 需要提取"post"作为slug，并用post.data.language构建URL
  const validBlogPosts = blogPosts.map((post) => {
    let slug = post.id || '';
    // 去掉语言前缀
    if (slug.startsWith('en/')) {
      slug = slug.substring(3);
    } else if (slug.startsWith('zh/')) {
      slug = slug.substring(3);
    }
    // 去掉.md后缀（如果有）
    if (slug.endsWith('.md')) {
      slug = slug.slice(0, -3);
    }
    return { ...post, slug };
  }).filter((post) => {
    // 排除空slug和测试文章
    return post.slug && post.slug !== 'cms-publishing-test';
  });
  
  // 3. 构建CMS文章URL列表
  const cmsUrls = validBlogPosts.map((post) => ({
    path: `/${post.data.language}/blog/${post.slug}/`,
    language: post.data.language,
    translationKey: post.data.translationKey,
    lastmod: post.data.updatedAt || post.data.publishedAt || new Date().toISOString().slice(0, 10),
    coverImage: post.data.coverImage || null,
  }));
  
  // 4. 按translationKey分组，识别双语对应
  const translationGroups = new Map<string, typeof cmsUrls>();
  for (const url of cmsUrls) {
    if (url.translationKey) {
      const group = translationGroups.get(url.translationKey) || [];
      group.push(url);
      translationGroups.set(url.translationKey, group);
    }
  }
  
  const today = new Date().toISOString().slice(0, 10);
  
  // 5. 生成固定页面XML
  // 存在性感知（existence-aware）：仅当对应语言版本真实存在于固定路由清单时，
  // 才输出跨语言 alternate，避免对 EN-only / ZH-only 页面机械生成指向
  // 404 / 301 / 非等价页面的 hreflang。
  // x-default：站点默认语言为 EN（边缘 `/` 也 301 到 `/en/`），统一指向 EN 对应页；
  // 只有中文版的固定页没有 EN 对应页，x-default 指向自身——不能指向 sitemap 之外
  // 的 URL，否则会触发 check_sitemap_hreflang 的 dangling 判据。
  const fixedPathSet = new Set(fixedPaths);
  const fixedUrlsXml = fixedPaths
    .map((path) => {
      const loc = `${SITE_URL}${path}`;
      const isEn = path.startsWith('/en/');
      const altPath = isEn
        ? path.replace('/en/', '/zh/')
        : path.replace('/zh/', '/en/');
      const enPath = isEn ? path : altPath;
      const zhPath = isEn ? altPath : path;
      const lines = [
        '  <url>',
        `    <loc>${escapeXml(loc)}</loc>`,
      ];
      if (fixedPathSet.has(enPath)) {
        lines.push(`    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(`${SITE_URL}${enPath}`)}"/>`);
      }
      if (fixedPathSet.has(zhPath)) {
        lines.push(`    <xhtml:link rel="alternate" hreflang="zh-CN" href="${escapeXml(`${SITE_URL}${zhPath}`)}"/>`);
      }
      const defaultPath = fixedPathSet.has(enPath) ? enPath : path;
      lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(`${SITE_URL}${defaultPath}`)}"/>`);
      lines.push(`    <lastmod>${today}</lastmod>`);
      lines.push('  </url>');
      return lines.join('\n');
    })
    .join('\n');
  
  // 6. 生成CMS文章XML
  const cmsUrlsXml = cmsUrls
    .map((url) => {
      const loc = `${SITE_URL}${url.path}`;
      const lines = ['  <url>', `    <loc>${escapeXml(loc)}</loc>`];
      // 图片站点地图扩展（2026-12-11 SEO 差距清单 P2）：博客封面进入 Google 图片搜索
      if (url.coverImage) {
        lines.push(`    <image:image><image:loc>${escapeXml(`${SITE_URL}${url.coverImage}`)}</image:loc></image:image>`);
      }
      
      // 只有存在双语对应时才添加hreflang
      if (url.translationKey && translationGroups.has(url.translationKey)) {
        const group = translationGroups.get(url.translationKey)!;
        const enPost = group.find((p) => p.language === 'en');
        const zhPost = group.find((p) => p.language === 'zh');
        
        if (enPost) {
          lines.push(`    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(`${SITE_URL}${enPost.path}`)}"/>`);
        }
        if (zhPost) {
          lines.push(`    <xhtml:link rel="alternate" hreflang="zh-CN" href="${escapeXml(`${SITE_URL}${zhPost.path}`)}"/>`);
        }
        // x-default
        const defaultPost = enPost || zhPost;
        if (defaultPost) {
          lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(`${SITE_URL}${defaultPost.path}`)}"/>`);
        }
      } else {
        // 单语文章（无 translationKey 或未配对）：x-default 指向自身，
        // 保证每条 <url> 都携带 x-default，且永远不指向 sitemap 之外的 URL。
        lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(loc)}"/>`);
      }
      
      lines.push(`    <lastmod>${url.lastmod}</lastmod>`);
      lines.push('  </url>');
      return lines.join('\n');
    })
    .join('\n');
  
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${fixedUrlsXml}
${cmsUrlsXml}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
