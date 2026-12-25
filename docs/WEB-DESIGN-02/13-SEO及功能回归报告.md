# 13｜SEO 及功能回归报告

- 日期：2026-12-25
- 状态：**完成（本地构建、单测、SEO 门禁、Preview HTTP 与功能回归全部通过）**

## 结论摘要

`PUBLIC_IS_PREVIEW=true npm run build` 成功产出 **384 个 HTML 页面**（382 个 `index.html` + 2 个其他 HTML），与基线页面数量一致；未新增/删除路由文件、未改 `src/content` 文章与重定向规则。`npm test` **17/17 PASS**；`npm run seo:check` **PASS**（sitemap `<loc>` 374、paired en/zh 374、dangling alternates 0；redirects 71、错误目标 0）。Preview 18 个代表页面 HTTP 200，canonical/hreflang/H1 正常，18 个 v2 资源全部 200/206；Preview 18/18 `X-Robots-Tag: noindex, nofollow` + meta `noindex, follow`，无分析网络请求；Production 未改动。

## 实际完成

### 1. 构建与测试门禁

| 检查 | 命令/工具 | 结果 |
|---|---|---|
| 构建 | `PUBLIC_IS_PREVIEW=true npm run build` | 成功，384 HTML（见 `evidence/build-preview.log`） |
| 单元测试 | `npm test` | 17/17 pass、0 fail（`evidence/test.log`） |
| SEO 门禁 | `npm run seo:check` | PASS（`evidence/seo-check.log`） |
| 构建产物检查 | `node docs/WEB-DESIGN-02/tools/inspect-build.mjs` | 配置页/首页结构、promo 275 页、旧免费文案 0、旧图引用 0（`evidence/build-inspect.json`） |
| Preview 公网 HTTP | `node tools/preview-verify.mjs --preview=...` | 18 页全部 200、18 资源全部 200/206、链接参数全对 |

- sitemap 检查：`<loc> 374`、`<url> 374`、single-language 0、paired en/zh 374、dangling alternates 0 → PASS。
- 重定向检查：规则 71（静态 50、动态 21）、2 个 benign shadow（既有 `/countries/index.html`、`/countries/en/index.html` 与通配规则同目标 `/en/markets/`）、承认延后 0、错误目标 0 → PASS。
- 页面 URL 集合不变：相对于基线 `61a3af7`，`src/pages` 只修改既有 `index.astro`（其中 configurator 两页改薄包装），无新增页面文件；`src/content` 无改动；新增组件 `ConfiguratorLanding.astro` 被两页引用。

### 2. SEO 回归

- 抽查 18 个 Preview 页面（中英首页、中英配置页、中英厂房/仓库/联系/项目/马来西亚/商业公共建筑、安装流程中英文章）：
  - 全部 HTTP 200、单 H1、canonical 指向生产 URL、hreflang 3 个（en/zh-CN/x-default）；
  - Title/Description 长度正常（英文 config desc 215 字符；中文 config desc 70 字符；中文页面按字符计）；
  - 仅配置页 Title/H1/Description 按新定位改写；首页 Title 与生产一致（`中赛钢构｜钢结构设计、深化、制造与出口交付` / `ZhongSai Steel Structure | Design, Fabrication & Export`）；其他被加 promo 的页面 Title/H1 不变。
  - 配置页 JSON-LD：Organization、BreadcrumbList、WebPage、WebApplication（`isAccessibleForFree: true`，无评分/价格）、FAQPage（8 条）；首页仅 Organization/WebSite；文章页保留 Article/BlogPosting 等。
- 旧文案清除：构建产物扫描正则 `免费开始设计|免费在线设计|免费在线工具|Free Online Tool|free online design tool` 命中页面 0（`legacyStrings={}`）；`preview-verify` 18 页 `containsFreeOnlineTool=false`、`containsRiskWords=false`。**口径说明**：新配置页 meta description 使用“免费使用中赛钢构在线建筑配置工具…” / “free-to-use online steel building configurator…” 描述工具可免费使用（与页面“免费使用在线配置工具·无需注册登录”一致，不属于“免费设计/免费施工图”承诺）；若业务要求 meta description 也去掉“免费”字样，需在正式发布前调整并重跑 `seo:check`。
- 旧图片清除：v2 目录外 `/images/design-tool/` 的 HTML 引用 0；旧图片文件仍保留在 `public/images/design-tool/`（未删除历史文件）。
- Preview 限制生效：18/18 页 `X-Robots-Tag: noindex, nofollow`，meta `robots` 含 `noindex`；`robots.txt` 仍 Allow + Sitemap（索引由 noindex 控制，符合 Preview 需要）。
- 生产未改：Production `/zh/`、`/en/` Title 未变，`/zh/configurator/` 仍为旧标题 “3D 在线设计｜免费设计您的钢结构建筑｜中赛钢构”，`/en/configurator/` 仍为 “3D Building Designer | Design Your Steel Building in 3D | ZhongSai”，Production 首页仍含 GTM 字面（`GTM-KTPL3HPN`）。
- Cloudflare 部署记录（`evidence/preview-deployments.json`）：本轮到 2026-12-25T04:29Z 仅新增 2 次 Preview（首次 `7f4bcd8f` 脏树、最终 `0382c53a` 干净提交 `89c001a`）；最近 Production 仍为 `02:43Z` 的 `76684cc5`（早于本轮部署，未由本轮触发）。

### 3. 功能回归

- 表单与上传：`zh-contact@1440` QuoteForm 字段 33 个（projectType/name/email/phone/wechat/country/customerType/projectStage/drawings/length/width/height/intendedUse/hasCrane/windLoad/snowLoad/seismicRequirement/craneCapacity/equipmentLoad/message/website/utm_*/cta_source/landing_page/referrer/source_page/language/active_path/cf-turnstile-response），fileInput 存在，`drawings` 与 `nodrawings` 路径均在；未提交。
- 转化保护：首页 `forms=0` 与生产基线一致；配置页 `forms=0` 且保留既有 `BaseLayout` 悬浮联系（WhatsApp/微信/邮箱）与移动快捷栏；产品/联系/报价页 `forms=1` 保留；悬浮联系可见；移动快捷栏在 390/430/360 可见。
- 语言切换：中英页头切换存在且链接对应；配置页、首页、产品页设计台链接按页语言带 `?lang=zh|en`。
- 新交互：三模式切换、键盘方向键/Home/End、`aria-pressed`/`aria-live`、Reduced Motion、暗色/白底 promo 变体、文章 compact promo 均通过 QA。
- 无新分析事件：未新增生产 GA4/GTM 事件；Preview 无 GTM/GA 脚本加载与网络请求（0 条）。`configurator_click` 精确 5 键、`destination=design.zhongsai-steelstructure.com`、无 `generate_lead`。
- API/路由未改：未修改 `functions/api/*`、`astro.config`、sitemap/redirect 配置、`public/_redirects`、DNS、GA4/GTM、Turnstile 配置或站点代码中与表单/上传相关逻辑（除 `LegacyArticleLayout` 加 promo 与 `BaseLayout` 加可选 schema prop 外无布局逻辑改动）。

## 未完成

- 未在生产模式（不带 `PUBLIC_IS_PREVIEW`）重新构建并审计 `noindex=false` 与 GTM/GA 信号；按发布门禁应在业务批准后、发布前执行（本轮不部署 Production、不推 main）。
- 未做全站 384 页逐页抓取对比（仅 18 个代表页面 HTTP + 构建产物全量字符串/结构检查 + seo:check 全量 sitemap/redirect 检查）。
- 未做真实表单提交/Turnstile 端到端回归（避免写入任何数据）。

## 技术限制与数据缺口

- Preview HTML 存在内联 `gtag()` 桩函数（仅把参数推入本地 `window.dataLayer`），不含 GTM/GA 脚本加载器与测量 ID；`preview-verify` 的 `gtmLeaks` 字段会把 `gtag(` 字面量误计为命中。真实隔离结论应以 `qa-preview-report.json` 的 `analyticsRequests=[]` 与 `preview-verify.json` 中无 `googletagmanager/GTM-KTPL3HPN/G-KHMJM1QRCT/google-analytics` 为准。
- 未在 Preview 触发后端 API，所以 D1/R2/CRM 无写入是“未执行 + 环境绑定独立 + 代码 isTest 保护”的组合结论，而非通过提交后查询数据库验证。
- GSC 尚未提交新 URL/请求索引；上线后收录需等待。

## 证据

- `evidence/build-preview.log`、`evidence/test.log`、`evidence/seo-check.log`、`evidence/build-inspect.json`
- `evidence/preview-verify.json`、`evidence/preview-verify-run.log`
- `evidence/preview-cloudflare-config.json`、`evidence/preview-deployments.json`、`evidence/preview-deploy-final.log`
- `evidence/qa-preview-report.json`（表单、链接、JSON-LD、GTM 隔离、语言）
- `evidence/production-audit.json`（生产基线对照）

## 风险与影响

- 生产模式构建若误带 `PUBLIC_IS_PREVIEW=true` 或 `PUBLIC_DESIGN_TOOL_ENABLED=false`，会出现全站 noindex 或入口关闭；正式发布必须重新执行生产构建并核验（已列入 14 报告门禁）。
- Preview 部署 `0382c53a` 是 PUBLIC_IS_PREVIEW 构建，不能直接作为生产包使用；生产必须重新构建。
- 配置页 Title/Desc 改动后需观察索引与点击，避免新标题与搜索意图不匹配导致原极低曝光进一步下降（影响很小）。
- 全站 275 页 promo 的 HTML 增量未逐页做性能/视觉回归；已通过构建字符串检查与 8 页 × 7 视口 QA。

## 需业务负责人确认事项

1. 确认本轮只交付 Preview、不部署 Production、不推 main 的边界；正式发布需另行批准并执行生产模式构建门禁。
2. 确认配置页新 Title/H1/Desc 可上线。
3. 上线后是否授权运维发布 GTM `configurator_click` 配置并补做正式 GA4 验证。