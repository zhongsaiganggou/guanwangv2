// Cloudflare Pages middleware
// ------------------------------------------------------------------
// Runs BEFORE static assets and the static `_redirects` file.
//
// Responsibilities:
//   1. Protect every real static route via the build-generated ROUTES allowlist
//      (functions/_routes.js). Genuine pages are always served and never shadowed
//      by a wildcard — this fixes the earlier directory-splat regression.
//   2. Normalize trailing slash and `.html` for real routes.
//   3. Redirect legacy/old URLs. The static `_redirects` file is capped at ~100
//      rules (extra rules are silently ignored), so the remaining legacy paths are
//      handled here in code (no rule cap, Git-versioned).
//   4. Return 410 for removed generated content.
//   5. Keep preview hosts (*.pages.dev) out of search indexes.
import { ROUTES } from './_routes.js';

// Paths that are permanently removed with no redirect target.
// Empty as of 2026-11-16: every previously "gone" URL now has a live
// same-language equivalent and 301s from EXACT instead. The branch is kept so a
// genuinely retired page can still be marked 410 here without new code.
//   retired from this list:
//     /en/blog/how-much-does-steel-structure-warehouse-cost/   -> EN cost guide
//     /zh/blog/gangjiegou-cangku-zaojia-2026/                  -> ZH cost guide
//     /zh/projects/china-huarun-center/                        -> /zh/projects/dongguan-huarun-center/
//     /zh/projects/china-qianhai-dreamfactory/                 -> /zh/projects/qianhai-dreamfactory/
//     /zh/projects/china-cnooc-pipe-rack/                      -> /zh/projects/cnooc-pr6-pipe-rack/
const GONE_URLS = new Set([]);

// 2b) Keep a real 404 for URLs with no approved same-language equivalent.
// Explicit 404 (not next()) so the static _redirects weak fallback can never
// catch these. Added 2026-10-07 (GSC 404 P1 recovery).
// Empty as of 2026-11-26: the former entry
//   /zh/blog/how-to-import-steel-structure-from-china-to-africa/
// now 301s (via EXACT) to its live English equivalent instead of a hard 404.
const KEEP_404_URLS = new Set([]);

// Exact legacy redirects, keyed by NORMALIZED path (extensionless paths and
// `.html` paths both resolve to a directory form ending with '/').
// A value may be a string or an ordered candidate array (first real route wins).
const EXACT = new Map([
  // Root (no language prefix) -> English defaults
  // Root (no language prefix) -> English defaults
  ['/about/', '/en/about/'],
  ['/contact/', '/en/contact/'],
  ['/faq/', '/en/faq/'],
  ['/landing/', '/en/'],
  ['/privacy/', '/en/privacy/'],
  ['/terms/', '/en/terms/'],
  ['/projects/', '/en/projects/'],
  ['/solutions/', '/en/solutions/'],
  // Legacy root-level hub pages (old HTML site) that were falling through to 404.
  // Added 2026-11-16 after GSC coverage audit (`/products.html`, `/shipments.html`
  // both returned 404 with recorded impressions).
  ['/products/', '/en/products/'],
  ['/shipments/', '/en/export-delivery/'],
  ['/blog/how-to-choose-steel-structure-manufacturer-china/',
    '/en/blog/how-to-choose-steel-structure-manufacturer-china/'],
  ['/steel-buildings/', '/en/solutions/'],
  ['/services/steel-structure-export/', '/en/export-delivery/'],
  ['/services/structural-steel-detailing/', '/en/services/structural-steel-detailing/'],
  // English
  ['/en/landing/', '/en/'],
  ['/en/shipments/', '/en/export-delivery/shipments/'],
  ['/en/steel-workshop-processing/', '/en/steel-workshop/'],
  ['/en/blog/how-to-verify-china-steel-structure-manufacturer-audit-checklist/',
    '/en/blog/steel-structure-rfq-quotation-checklist/'],
  ['/en/blog/steel-structure-cost-per-square-meter/',
    '/en/blog/how-to-steel-structure-cost/'],
  ['/en/projects/china-huarun-center/', '/en/projects/dongguan-huarun-center/'],
  ['/en/projects/china-qianhai-dreamfactory/', '/en/projects/qianhai-dreamfactory/'],
  // P1 Lead Stop-Loss — high-value exact redirects (audit §19, 2026-10)
  ['/en/blog/steel-structure-corrosion-protection-guide/',
    '/en/blog/steel-structure-corrosion-protection-coating-guide/'],
  ['/en/blog/steel-structure-design-standards-guide/',
    '/en/blog/steel-structure-design-codes-comparison/'],
  ['/en/blog/prefab-steel-factory-building-cost-guide/',
    '/en/blog/steel-warehouse-cost-complete-guide/'],
  // Retired cost article (was 410) — live same-intent guide exists, recover the equity.
  ['/en/blog/how-much-does-steel-structure-warehouse-cost/',
    '/en/blog/steel-warehouse-cost-complete-guide/'],
  // Root (no language prefix) variant of the same retired cost article -> EN guide.
  ['/blog/how-much-does-steel-structure-warehouse-cost/',
    '/en/blog/steel-warehouse-cost-complete-guide/'],
  // Cost cluster consolidation (2026-11-16): the shorter EN cost page was retired
  // and its unique sections (cost-share table, kg/m2 benchmarks, responsibility
  // matrix, quotation checklist) were merged into the complete guide.
  ['/en/blog/steel-warehouse-cost-guide/',
    '/en/blog/steel-warehouse-cost-complete-guide/'],
  ['/en/countries/indonesia/', '/en/markets/indonesia/'],
  ['/en/projects/tanzania-grain-storage-warehouse/', '/en/markets/tanzania/'],
  ['/en/steel-hospital-building/', '/en/commercial-public-steel-buildings/'],
  ['/en/blog/prefab-steel-building-roof-systems-comparison/',
    '/en/components/roof-wall-cladding-systems/'],
  ['/en/blog/steel-structure-supplier-thailand-guide/', '/en/markets/thailand/'],
  ['/en/steel-warehouse-logistics/', '/en/steel-warehouse/'],
  // Chinese
  ['/zh/landing/', '/zh/'],
  ['/zh/shipments/', '/zh/export-delivery/shipments/'],
  ['/zh/blog/', '/zh/resources/'],
  ['/zh/blog/gangjiegou-anzhuang-zhinan-haiwai/',
    '/zh/blog/steel-structure-installation-process-guide/'],
  ['/zh/blog/gangjiegou-chukou-feizhou-quanliucheng/',
    ['/zh/blog/how-to-import-steel-structure-from-china-to-africa/', '/zh/resources/']],
  // This ZH Africa-import URL has no Chinese page; 301 to the live EN article
  // (replaces the former hard 404 in KEEP_404_URLS).
  ['/zh/blog/how-to-import-steel-structure-from-china-to-africa/',
    '/en/blog/how-to-import-steel-structure-from-china-to-africa/'],
  ['/zh/blog/how-to-choose-steel-structure-supplier/', '/zh/resources/'],
  ['/zh/blog/steel-structure-building-installation-guide-overseas/',
    '/zh/blog/steel-structure-installation-process-guide/'],
  ['/zh/blog/steel-structure-cost-per-square-meter/',
    '/zh/blog/gangjiegou-changfang-zaojia-zhinan/'],
  // SEO Growth Sprint — cost cluster: correct generic Resources fallback (2026-10)
  ['/zh/blog/steel-workshop-cost-factory-building-price/',
    '/zh/blog/gangjiegou-changfang-zaojia-zhinan/'],
  ['/zh/blog/gangjiegou-cangku-zaojia-duoshaoqian/',
    '/zh/blog/steel-warehouse-cost-guide/'],
  ['/zh/blog/gangjiegou-cangku-zaojia-2026/',
    '/zh/blog/steel-warehouse-cost-guide/'],
  ['/zh/blog/gangjiegou-vs-hunningtu-chengben-duibi/',
    '/zh/blog/gangjiegou-changfang-zaojia-zhinan/'],
  ['/zh/blog/steel-structure-vs-concrete-comparison/',
    '/zh/blog/gangjiegou-changfang-zaojia-zhinan/'],
  ['/zh/blog/steel-structure-supplier-indonesia-guide/', '/zh/markets/indonesia/'],
  ['/zh/blog/steel-structure-supplier-mexico-guide/', '/zh/markets/'],
  // P1-1B Container Loading — ZH legacy blog URL belongs to the ZH export-delivery
  // page (mirrors static _redirects intent; EXACT outranks the /zh/blog/ pattern
  // fallback so users land on real packing/loading content, not the generic hub).
  ['/zh/blog/steel-structure-container-loading-guide/', '/zh/export-delivery/'],
  // Retired ZH project slugs (old `china-` prefix). Live ZH pages exist under the
  // new slugs, so these 301 instead of 410 — 410 was throwing away what little
  // ranking signal the old URLs still carried (2026-11-16 GSC 404/410 audit).
  ['/zh/projects/china-huarun-center/', '/zh/projects/dongguan-huarun-center/'],
  ['/zh/projects/china-qianhai-dreamfactory/', '/zh/projects/qianhai-dreamfactory/'],
  ['/zh/projects/china-cnooc-pipe-rack/', '/zh/projects/cnooc-pr6-pipe-rack/'],
  // Saudi Arabia market page only exists in EN; send ZH visitors to the ZH hub
  // rather than a dead 404 (the old ZH URL had no recorded impressions).
  ['/zh/markets/saudi-arabia/', '/zh/markets/'],
  ['/zh/products/materials/fasteners/', '/zh/components/'],
  // P1 Lead Stop-Loss — high-value exact redirects (audit §19, 2026-10)
  ['/zh/blog/steel-structure-corrosion-protection-guide/',
    '/zh/blog/steel-structure-corrosion-protection-coating-guide/'],
  ['/zh/blog/steel-structure-design-standards-guide/',
    '/zh/blog/steel-structure-design-codes-comparison/'],
  ['/zh/blog/prefab-steel-building-roof-systems-comparison/',
    '/zh/components/roof-wall-cladding-systems/'],
  // C7 legacy exact redirects: these used to fall through to broad product/blog
  // patterns and land on generic hubs (or the wrong language). Exact wins first.
  ['/en/products/privacy/', '/en/privacy/'],
  ['/en/products/materials/privacy/', '/en/privacy/'],
  ['/en/products/materials/terms/', '/en/terms/'],
  ['/en/products/terms/', '/en/terms/'],
  ['/en/products/zh/shipments/', '/en/export-delivery/'],
  ['/zh/products/materials/privacy/', '/zh/privacy/'],
  ['/zh/products/materials/terms/', '/zh/terms/'],
  ['/zh/products/materials/coating-system/', '/zh/manufacturing-quality/'],
  ['/zh/steel-building-solutions/blog/index/', '/zh/resources/'],
  // Directory form of the same legacy zh blog (mirrors _redirects L30 intent).
  ['/zh/steel-building-solutions/blog/', '/zh/resources/'],
  ['/zh/projects/privacy/', '/zh/privacy/'],
  ['/zh/projects/terms/', '/zh/terms/'],
  ['/zh/projects/contact/', '/zh/contact/'],
  ['/en/blog/gangjiegou-chukou-feizhou-quanliucheng/',
    '/en/blog/how-to-import-steel-structure-from-china-to-africa/'],
  ['/en/blog/gangjiegou-anzhuang-zhinan-haiwai/',
    '/en/blog/steel-structure-installation-process-guide/'],
  ['/zh/blog/prefab-steel-building-installation-guide/',
    '/zh/blog/steel-structure-installation-process-guide/'],
  ['/zh/blog/steel-structure-export-packaging-container-loading-guide/',
    '/en/blog/steel-structure-container-loading-guide/'],
  ['/en/products/materials/fasteners/', '/en/components/'],
  ['/en/products/index/', '/en/products/'],
  ['/zh/products/index/', '/zh/products/'],
  ['/zh/products/steel-workshop/', '/zh/steel-workshop/'],
  ['/en/products/steel-workshop/', '/en/steel-workshop/'],
  ['/zh/blog/top-10-steel-structure-manufacturers-in-china/',
    '/zh/blog/steel-structure-rfq-quotation-checklist/'],
  ['/zh/blog/zhongguo-gangjiegou-changjia-paiming/',
    '/zh/blog/steel-structure-rfq-quotation-checklist/'],
  ['/zh/blog/how-to-buy-steel-buildings-from-china/',
    '/zh/blog/steel-structure-rfq-quotation-checklist/'],
  ['/zh/blog/steel-structure-supplier-philippines-guide/', '/zh/markets/'],
  ['/zh/blog/shipping-cost-steel-structure-from-china/', '/zh/export-delivery/'],
  ['/zh/blog/how-to-verify-china-steel-structure-manufacturer-audit-checklist/',
    '/zh/blog/steel-structure-rfq-quotation-checklist/'],
  ['/zh/blog/how-to-import-steel-structure-from-china-complete-guide/', '/zh/export-delivery/'],
  ['/zh/blog/steel-structure-installation-cost-overseas/', '/zh/installation-guidance/'],
]);

// Pattern rules, evaluated after EXACT and ONLY for non-real routes (real routes
// are returned above, so these can never shadow a genuine page). [regex, target]
const PATTERNS = [
  // Projects: mining-related legacy -> mining factory; otherwise listing
  [/^\/en\/projects\/.*mining/i, '/en/steel-mining-factory/'],
  [/^\/zh\/projects\/.*mining/i, '/zh/steel-mining-factory/'],
  [/^\/en\/projects\//, '/en/projects/'],
  [/^\/zh\/projects\//, '/zh/projects/'],
  [/^\/projects\//, '/en/projects/'],
  // Products
  [/^\/en\/products\//, '/en/solutions/'],
  [/^\/zh\/products\/.*livestock/i, '/zh/agricultural-steel-buildings/'],
  [/^\/zh\/products\/.*mining/i, '/zh/steel-mining-factory/'],
  [/^\/zh\/products\//, '/zh/solutions/'],
  // Blog
  [/^\/en\/blog\//, '/en/resources/'],
  [/^\/zh\/blog\/gangjiegou-chukou/i,
    ['/zh/blog/how-to-import-steel-structure-from-china-to-africa/', '/zh/resources/']],
  [/^\/zh\/blog\//, '/zh/resources/'],
  // Legacy nested solutions
  [/^\/en\/solutions\/agriculture/i, '/en/agricultural-steel-buildings/'],
  [/^\/zh\/solutions\/agriculture/i, '/zh/agricultural-steel-buildings/'],
  // Services
  [/^\/en\/services\//, '/en/services/structural-steel-detailing/'],
  // Legacy steel-building-solutions — anchored + language-aware.
  // The former unanchored /steel-building-solutions\// regex swept /zh/ paths to
  // /en/solutions/ and ran BEFORE the static _redirects, defeating the zh exact
  // rule (blog -> /zh/resources/) and the zh solutions wildcard.
  [/^\/(en\/)?steel-building-solutions\/agriculture/i, '/en/agricultural-steel-buildings/'],
  [/^\/zh\/steel-building-solutions\/agriculture/i, '/zh/agricultural-steel-buildings/'],
  [/^\/(en\/)?steel-building-solutions\/energy/i, '/en/steel-mining-factory/'],
  [/^\/zh\/steel-building-solutions\/energy/i, '/zh/steel-mining-factory/'],
  [/^\/(en\/)?steel-building-solutions\//, '/en/solutions/'],
  [/^\/zh\/steel-building-solutions\//, '/zh/solutions/'],
  // Top-level legacy steel-* (real steel-workshop/warehouse/mining/supermarket are
  // directory routes already returned via ROUTES)
  [/^\/en\/steel-/, '/en/solutions/'],
  [/^\/zh\/steel-/, '/zh/solutions/'],
  // Root (no lang) nested solutions
  [/^\/solutions\/agriculture/i, '/en/agricultural-steel-buildings/'],
  [/^\/solutions\/mining/i, '/en/steel-mining-factory/'],
];

const GONE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Page No Longer Available | ZhongSai Steel Structure</title>
<meta name="robots" content="noindex, follow">
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 40px 20px; background: #f8f9fa; color: #333; text-align: center; }
  .container { max-width: 600px; margin: 0 auto; }
  h1 { font-size: 28px; color: #1a365d; margin-bottom: 16px; }
  p { font-size: 16px; line-height: 1.6; color: #4a5568; margin-bottom: 24px; }
  .buttons { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }
  .btn { display: inline-block; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 14px; }
  .btn-primary { background: #1a365d; color: #fff; }
  .btn-secondary { background: #e2e8f0; color: #1a365d; }
</style>
</head>
<body>
<div class="container">
  <h1>This Page is No Longer Available</h1>
  <p>The page you are looking for has been permanently removed. This content was generated legacy material and is not a verified ZhongSai project case.</p>
  <div class="buttons">
    <a href="/en/projects/" class="btn btn-primary">View Verified Projects</a>
    <a href="/en/" class="btn btn-secondary">Back to Home</a>
  </div>
</div>
</body>
</html>`;

function langOf(raw) {
  return raw.startsWith('/zh/') ? 'zh' : 'en';
}

// Resolve a target (string or candidate list) to a route that really exists,
// guaranteeing we never redirect to another 404. Falls back per language.
function resolveTarget(value, lang) {
  const candidates = Array.isArray(value) ? value : [value];
  for (const c of candidates) {
    if (ROUTES.has(c)) return c;
  }
  const fallback =
    lang === 'zh' ? ['/zh/resources/', '/zh/', '/en/'] : ['/en/resources/', '/en/'];
  for (const c of fallback) {
    if (ROUTES.has(c)) return c;
  }
  return '/';
}

function redirect(target) {
  return new Response(null, {
    status: 301,
    headers: {
      Location: target,
      'Cache-Control': 'public, max-age=3600',
    },
  });
}

function gone() {
  return new Response(GONE_HTML, {
    status: 410,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
      'X-Robots-Tag': 'noindex, follow',
    },
  });
}

export async function onRequest(context) {
  const { request, next } = context;
  const url = new URL(request.url);
  const raw = url.pathname;

  // Legacy API endpoint -> shipment evidence
  if (raw === '/api/youtube-playlist') {
    return redirect(resolveTarget('/en/export-delivery/shipments/', 'en'));
  }
  // Language-prefixed sitemap variants -> canonical sitemap
  if (raw === '/en/sitemap.xml' || raw === '/zh/sitemap.xml') {
    return redirect('/sitemap.xml');
  }
  // Root domain -> English home. Real edge-level HTTP 301, replacing the previous
  // client-side redirect (meta refresh + window.location) from src/pages/index.astro.
  if (raw === '/' || raw === '/index.html') {
    return redirect('/en/');
  }

  const hasDot = raw.includes('.');

  // Normalize to a directory form for matching:
  //  /en/about.html      -> /en/about/
  //  /en/steel-workshop  -> /en/steel-workshop/
  let norm = raw;
  if (hasDot && raw.endsWith('.html')) {
    norm = raw.slice(0, -5) + '/';
  } else if (!hasDot && !raw.endsWith('/')) {
    norm = raw + '/';
  }

  // 0) Legacy configurator hosts/paths -> live localized configurators.
  // `/c12/` was the old artifact-only host, `/configurator/` the pre-localization
  // path. Only exact prefixes are matched, and only for extensionless paths or
  // `.html` documents: the live shells load `src="/c12/bundle.js"`, so a `/c12/*`
  // wildcard here would 301 that script and blank both configurator pages.
  // Checked before ROUTES so a future stale `/c12/` page can never be served.
  if (!hasDot || raw.endsWith('.html')) {
    if (norm.startsWith('/c12/')) {
      return redirect('/zh/configurator/');
    }
    if (norm.startsWith('/zh/c12/')) {
      return redirect('/zh/configurator/');
    }
    if (norm.startsWith('/en/c12/')) {
      return redirect('/en/configurator/');
    }
    if (norm === '/configurator/' || norm === '/configurator/index/') {
      return redirect('/en/configurator/');
    }
  }

  // 1) Real route: serve it (normalizing the URL when needed).
  if (ROUTES.has(norm)) {
    if (norm === raw) {
      return addPreviewHeader(request, await next());
    }
    return redirect(norm);
  }

  // 2) Permanently removed.
  if (GONE_URLS.has(norm)) {
    return gone();
  }

  // 2b) Keep a real 404 for URLs with no approved same-language equivalent.
  // Explicit 404 (not next()) so the static _redirects weak fallback can never
  // catch these. Added 2026-10-07 (GSC 404 P1 recovery).
  if (KEEP_404_URLS.has(norm)) {
    return new Response(null, {
      status: 404,
      headers: { 'Cache-Control': 'public, max-age=3600' },
    });
  }

  // 3) Exact legacy redirect.
  if (EXACT.has(norm)) {
    return redirect(resolveTarget(EXACT.get(norm), langOf(raw)));
  }

  // 4) Pattern legacy redirect (non-real routes only).
  for (const [re, target] of PATTERNS) {
    if (re.test(norm)) {
      return redirect(resolveTarget(target, langOf(raw)));
    }
  }

  // 5) Unmanaged file (images, css, other xml, ...) or unknown path -> static layer.
  return addPreviewHeader(request, await next());
}

// Preview hosts must not be indexed. Production custom domain is unaffected.
// Also inject visitor country code for auto-selecting phone country code.
async function addPreviewHeader(request, response) {
  const host = request.headers.get('host') || '';
  const isPreviewHost = host.endsWith('.pages.dev');
  const path = new URL(request.url).pathname;
  const isHtmlNavigation =
    request.method === 'GET' &&
    !path.startsWith('/api/') &&
    !path.includes('.');

  // Get visitor country from Cloudflare edge
  const visitorCountry = request.cf?.country || '';

  // Clone response and inject country script into <head>
  if (isHtmlNavigation && visitorCountry) {
    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('text/html')) {
      const originalBody = await response.text();
      const scriptTag = `<script>window.__VISITOR_COUNTRY__="${visitorCountry}";</script>`;
      // Insert right after <head>
      const modifiedBody = originalBody.replace(/<head[^>]*>/i, (match) => `${match}${scriptTag}`);
      const newHeaders = new Headers(response.headers);
      newHeaders.set('Content-Length', new TextEncoder().encode(modifiedBody).length.toString());
      const newResponse = new Response(modifiedBody, {
        status: response.status,
        statusText: response.statusText,
        headers: newHeaders,
      });
      if (isPreviewHost) {
        newResponse.headers.set('X-Robots-Tag', 'noindex, nofollow');
      }
      return newResponse;
    }
  }

  if (isPreviewHost && isHtmlNavigation) {
    const previewResponse = new Response(response.body, response);
    previewResponse.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return previewResponse;
  }
  return response;
}
