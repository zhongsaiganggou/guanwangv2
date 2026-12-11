# PHASE 21.1-R — PRODUCTION RELEASE REPORT

- 项目：中赛钢构官网（Astro + Cloudflare Pages，project `zhongsai-website-v2`）
- 发布范围：Turnstile size 修复（`invisible` → `flexible`）+ GA4 生产环境隔离（DEFAULT DENY）
- 报告日期：2026-11-28
- 发布工作区：`D:\zhongsai-rc`（隔离 worktree，detached HEAD）
- **最终结论：LIVE & VERIFIED**

---

## 1. 版本与部署标识

| 项 | 值 |
|---|---|
| Release Commit SHA | `5e6e58f1595cf22cc2934766eec7a50683aceaea` |
| 父提交 | `b560e4f` |
| 最终 Production Deployment ID | `03305d3f-dee9-4641-a6ef-fafa03fc1be6` |
| 部署环境 / 分支 | Production / main |
| 部署 URL | https://03305d3f.zhongsai-website-v2.pages.dev |
| 生产自定义域名 | https://zhongsai-steelstructure.com |
| 中间部署（已被取代） | `54c9e730-74b4-4917-9993-d69eaae30a61` |
| 回滚基线部署 | `89da2deb-a522-4863-9973-799ba90c2f38`（基于 724ed48） |

> 说明：首次部署 `54c9e730` 因手动 wrangler 构建时漏设 `PUBLIC_GA_MEASUREMENT_ID`，产物 `measurementId` 为空，gtag 未注入。代码本身无缺陷。已按 `PRODUCTION_RELEASE_RULES.md` 标准流程补设环境变量后干净重建，最终部署 `03305d3f` 验证通过。两次部署源码同为 `5e6e58f`，无代码差异。

## 2. 本次发布的文件（6 个，精确路径暂存）

- `functions/_routes.js`（构建自动生成，补登 school-building 路由等）
- `package.json`
- `src/components/Analytics.astro`（受控初始化 + 非生产 no-op）
- `src/components/TurnstileWidget.astro`（size flexible 修复）
- `src/scripts/ga4-env.js`（新增，GA4 环境判定纯函数）
- `tests/ga4-env.test.mjs`（新增，12 项零依赖回归）

提交统计：6 files，+186 / −44。未使用 `git add .` / `git add -A`，暂存项核对正好 6 项无越界。

## 3. GA4 线上检查（真实浏览器，主 world 取证）

诊断方法学说明：自动化注入脚本运行在隔离 JS world，DOM 共享但 `window` 变量与页面主 world 隔离。初期"未加载"读数系隔离 world 观测假象；最终通过向主 world 注入脚本、将结果写入 DOM 属性回读取证。

生产域名 `zhongsai-steelstructure.com`：

| 检查项 | 结果 |
|---|---|
| `window.__GA_BUILD__` | object（存在） |
| `window.__GA4_ALLOWED__` | true |
| `window.gtag` | function |
| `window.dataLayer` | array，长度 4 |
| gtag 脚本 | 已加载，`gtag/js?id=G-KHMJM1QRCT` |
| `window.trackEvent` | function |

非生产域名 `03305d3f.zhongsai-website-v2.pages.dev`（隔离反向验证）：

| 检查项 | 结果 |
|---|---|
| `window.__GA4_ALLOWED__` | false |
| `window.__IS_PREVIEW__` | true |
| `window.gtag` | undefined |
| googletagmanager 脚本 | 未加载 |

结论：GA4 仅在生产精确主机名（`zhongsai-steelstructure.com` / `www.`）且构建期无任何非生产信号时加载；pages.dev 等非生产环境完全不加载，双向隔离符合 DEFAULT DENY 设计。

## 4. Turnstile 服务端验收

- 测试密钥经 Cloudflare 官方文档核实；真实 `siteverify` 端点客观返回确认 PASS / FAIL / SPENT 三种 secret 行为。
- 隔离验收脚本直接 import 真实 `functions/api/project-inquiry.js` 的 `onRequestPost`，使用纯内存 mock D1（不碰真实 D1/CRM），4 个用例断言：

| 用例 | 场景 | 结果 |
|---|---|---|
| T1 | 合法 dummy token + PASS secret | HTTP 201，写入 1 条 lead |
| T3 | 缺 token | 400 TURNSTILE_MISSING，0 lead |
| T4 | 无效 token + FAIL secret | 400 TURNSTILE_FAILED，0 lead |
| T5 | 重复/过期 + SPENT secret | 400 TURNSTILE_FAILED，0 lead |

**ASSERTIONS 4/4 PASS。** 验收脚本固化于 `docs/audits/phase21/12-Turnstile服务端隔离验收.mjs`。

客户端线上检查（contact 页）：`window.turnstile` 已加载，`turnstile.render` 成功（widgetId `cf-chl-widget-*`），无交互环境自动放行并生成完整 `cf-turnstile-response` token；容器 `size: flexible` 尺寸正常（537×72），无 console 报错。

## 5. 构建与 SEO

| 检查项 | 结果 |
|---|---|
| `npm test` | 12/12 PASS |
| `npm run build` | 379 pages，Complete |
| sitemap-hreflang | 372 `<loc>`，dangling alternates = 0，PASS |
| redirect-shadows | 71 rules，SHADOWED_WRONG_TARGET = 0，PASS |

## 6. 三断点与控制台

- 视口宽度 1440 / 768 / 390 下，首页与 contact 页 `scrollWidth ≤ innerWidth`，**无水平溢出**。
- 控制台无错误。唯一观察到的 `/favicon.ico` 404 为浏览器自动请求、全站既有基线现象（生产域名同样 404，页面未声明 icon link），与本次改动无关，不阻塞。

## 7. 回滚方案

如需回滚，将 Cloudflare Pages 生产流量回退至部署 `89da2deb-a522-4863-9973-799ba90c2f38`（https://89da2deb.zhongsai-website-v2.pages.dev）。回滚不涉及数据库 schema 变更，无数据迁移风险。

---

**PHASE 21.1-R 已正式发布到 Production 并通过线上验收：LIVE & VERIFIED。**
