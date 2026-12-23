// sitemap.xml.ts - 构建时静态生成正式 Sitemap
// 包含固定页面 + CMS发布的文章；排除draft/test/noindex页面
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_URL, buildSitemapPaths } from '../data/seo-structure';
import { alternateLanguagePath } from '../data/language-pairs';

function escapeXml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// 站点时区（北京/Asia-Shanghai）的"当天"日期，格式 YYYY-MM-DD。
// sitemap 的 lastmod 语义是"站点内容更新日"，必须按站点所在时区取日界；
// 用 new Date().toISOString().slice(0,10) 取的是 UTC 日期，北京 00:00–08:00
// 构建时会写成前一天（对爬虫是假的"昨天更新"，且每次构建都漂）。
function beijingDate(at: Date = new Date()): string {
  // en-CA 的短日期格式恰为 YYYY-MM-DD，且与 toISOString().slice(0,10) 同为 10 字节，
  // sitemap 总体字节数不因该处替换而改变。
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai' }).format(at);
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
    lastmod: post.data.updatedAt || post.data.publishedAt || beijingDate(),
    coverImage: post.data.coverImage || null,
  }));
  
  // 4. 配对统一走页面 HTML 同一套规则（src/data/language-pairs.ts 的
  // alternateLanguagePath：显式映射优先，其余按语言前缀互换）。此前 sitemap 按
  // translationKey 分组，与页面同slug互指的口径不一致：同 slug 的中英两版各自
  // 只输出自己那条 alternate，互不指认。存在性判据用「固定页 + CMS」全量路径集，
  // 只在对方语言版本真实是本 sitemap 的 <loc> 时才输出跨语言 alternate。
  const allPaths = new Set<string>([...fixedPaths, ...cmsUrls.map((u) => u.path)]);
  const pairHreflang = (path: string, current: 'en' | 'zh') => {
    const other = alternateLanguagePath(path, current);
    const en = current === 'en' ? path : other;
    const zh = current === 'zh' ? path : other;
    return {
      en: allPaths.has(en) ? en : null,
      zh: allPaths.has(zh) ? zh : null,
    };
  };
  
  // 5. 生成固定页面XML
  // 存在性感知（existence-aware）：仅当对应语言版本真实存在于本 sitemap 的路径集时，
  // 才输出跨语言 alternate，避免对 EN-only / ZH-only 页面机械生成指向
  // 404 / 301 / 非等价页面的 hreflang。配对规则与页面 HTML 同源（见上一条注释）。
  // x-default：站点默认语言为 EN（边缘 `/` 也 301 到 `/en/`），统一指向 EN 对应页；
  // 只有中文版的固定页没有 EN 对应页，x-default 指向自身——不能指向 sitemap 之外
  // 的 URL，否则会触发 check_sitemap_hreflang 的 dangling 判据。
  const fixedUrlsXml = fixedPaths
    .map((path) => {
      const loc = `${SITE_URL}${path}`;
      const currentLang: 'en' | 'zh' = path.startsWith('/zh/') ? 'zh' : 'en';
      const { en: enPath, zh: zhPath } = pairHreflang(path, currentLang);
      const lines = [
        '  <url>',
        `    <loc>${escapeXml(loc)}</loc>`,
      ];
      if (enPath) {
        lines.push(`    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(`${SITE_URL}${enPath}`)}"/>`);
      }
      if (zhPath) {
        lines.push(`    <xhtml:link rel="alternate" hreflang="zh-CN" href="${escapeXml(`${SITE_URL}${zhPath}`)}"/>`);
      }
      const defaultPath = enPath ?? path;
      lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(`${SITE_URL}${defaultPath}`)}"/>`);
      // 固定页停发 <lastmod>（2026-12-23 裁定）：固定页没有可靠的修改时间来源
      // （无 frontmatter 日期，git mtime 在构建环境不可靠），原先一律写构建日，
      // 等于每天宣称「今天更新过」，是不一致的 lastmod 信号；博客侧真实日期不变。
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
      
      // 与固定页同一套配对规则（alternateLanguagePath + 全量路径存在性）；
      // 同 slug 的中英两版因此互相指认，zh 侧 x-default 指向 EN 版。
      const currentLang: 'en' | 'zh' = url.language === 'zh' ? 'zh' : 'en';
      const { en: enPath, zh: zhPath } = pairHreflang(url.path, currentLang);
      if (enPath) {
        lines.push(`    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(`${SITE_URL}${enPath}`)}"/>`);
      }
      if (zhPath) {
        lines.push(`    <xhtml:link rel="alternate" hreflang="zh-CN" href="${escapeXml(`${SITE_URL}${zhPath}`)}"/>`);
      }
      // x-default 恒输出：有 EN 版指向 EN，纯中文版指向自身（永不指到 sitemap 之外）。
      lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(`${SITE_URL}${enPath ?? url.path}`)}"/>`);
      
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
