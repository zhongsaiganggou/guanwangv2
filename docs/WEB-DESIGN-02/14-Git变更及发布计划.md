# 14｜Git 变更及发布计划

- 日期：2026-12-25
- 当前状态：**PREVIEW READY — PENDING USER APPROVAL**
- 分支：`web-design-02`（隔离 worktree `D:\zhongsai-worktrees\web-design-02`）
- 基线：`61a3af7de7d64adc8682dcbaea830e67a5df54a5`（main，未前进、未推送）

## 结论摘要

全部源码、素材、工具、证据与报告已提交到独立分支 `web-design-02`，**未合并 main、未推送 main、未部署 Production、未改智能设计系统源码/生产环境、未改 DNS/GA4/GTM/Turnstile/CRM**。代码提交为 `89c001a48779d94eddf6421fea7603b756f370ac`（214 文件，含 18 张 v2 图、工具、证据、截图）；15 份报告与最终证据在本提交之后的 docs 提交中。最终 Preview 从干净提交 `89c001a` 部署，唯一地址 `https://0382c53a.zhongsai-website-v2.pages.dev`，分支别名 `https://feat-web-design-02-design-en.zhongsai-website-v2.pages.dev`。

## 实际完成

### 1. 代码变更清单（相对 61a3af7）

| 类别 | 文件 | 变更 |
|---|---|---|
| 数据/文案 | `src/data/configurator-link.ts` | v2 素材、三模式双语、CTA 去“免费”、12 类 promo 配词、保留协议/开关 |
| 核心组件 | `src/components/DesignToolShowcase.astro` | 全重写：两列、三帧 `<picture>`、三 tab、键盘、aria-live、Reduced Motion、概念标注 |
| 首页 | `src/designs/HomeV3.astro`、`src/styles/home-v3.css` | Hero 双入口卡；Showcase 移至 Hero 后 S2 前；响应式样式 |
| 场景促销 | `src/components/DesignToolPromo.astro` | CTA/次链接/note/light 变体、12 类上下文 |
| 配置页 | `src/components/ConfiguratorLanding.astro`（新）、`src/pages/{zh,en}/configurator/index.astro` | 15 项内容长页；原 URL 薄包装；JSON-LD；8 FAQ |
| 布局 | `src/layouts/BaseLayout.astro`、`src/layouts/LegacyArticleLayout.astro` | 可选 `schema` prop；Legacy 文章 promos compact |
| 场景页 | `src/pages/{zh,en}/{steel-mining-factory,commercial-public-steel-buildings,special-custom-steel-structures,projects,markets/malaysia}/index.astro`（10 文件） | 加场景 promo |
| 博客 | `src/pages/{zh,en}/blog/[...slug]/index.astro` | 文章文末 compact promo |
| 素材 | `public/images/design-tool/v2/`（18 新文件） | 三模式 × 640/1000/1600 × AVIF/WebP |
| 文档/证据 | `docs/WEB-DESIGN-02/`（含 assets/evidence/screenshots/tools 与 15 报告） | 只增文档，不改站点运行时代码 |

- 未改：`functions/**`（API、middleware、路由生成物 `functions/_routes.js` 已还原）、`astro.config.*`、`src/content/**`、sitemap/redirect 配置、`public/_redirects`、`public/_headers`、`wrangler.toml`、`.git-credentials`、DNS、GA4/GTM、Turnstile、D1/R2/CRM、设计系统仓库/部署。
- 生成物 `functions/_routes.js`、`src/data/faq-schema.json`、`src/data/hero-manifest.json` 在构建中被工具触碰，已 `git checkout` 还原，不带入提交。

### 2. Git 记录

- 基线：`61a3af7de7d64adc8682dcbaea830e67a5df54a5`（main，`[CF-Pages-Skip] link: register update 2026-12-25 friday material-linkedin-cidb-contractor-registration`）。
- 代码提交：`89c001a48779d94eddf6421fea7603b756f370ac` — `feat(web-design-02): redesign configurator showcase, landing page and site-wide entries`（作者 ZhongSai Content Bot <content@zhongsaisteelstructure.com>）。
- 文档收口提交：包含本文件与 01–15 报告、更新后的 `preview-deployments.json` / `preview-verify.json` / `preview-deploy-final.log`（以 `git log --oneline -2` 为准）。
- 分支未 push 到远端；`main` 未动。

### 3. Preview 部署记录

| 项 | 值 |
|---|---|
| Cloudflare 项目 | `zhongsai-website-v2`（account `9af6fa79254dc65458026924d8698775`） |
| 部署命令 | `wrangler pages deploy dist --project-name=zhongsai-website-v2 --branch=feat/web-design-02-design-entry` |
| 最终部署 | `0382c53a`，2026-12-25T04:29:43Z，branch `feat/web-design-02-design-entry`，commit `89c001a487`，environment `preview` |
| 唯一地址 | `https://0382c53a.zhongsai-website-v2.pages.dev` |
| 分支别名 | `https://feat-web-design-02-design-en.zhongsai-website-v2.pages.dev` |
| 构建方式 | 本地 `PUBLIC_IS_PREVIEW=true npm run build` 后 Direct Upload；Wrangler 报告上传 0 个新文件（与此前 `7f4bcd8f` 内容一致） |
| 隔离证据 | Preview env：`PREVIEW_MODE=true`、`PUBLIC_IS_PREVIEW=true`；D1 `631b29f3-1bf3-47fa-9573-2a6e29ad75e1`（zhongsai-leads-preview）；R2 `zhongsai-lead-files-preview`（`evidence/preview-cloudflare-config.json`） |
| 最近 Production | `76684cc5`，2026-12-25T02:43:30Z，main `61a3af7`（早于本轮 Preview，非本轮部署；生产仍为旧配置页/首页） |

### 4. 发布计划（需业务负责人批准后执行，本轮不执行）

#### 阶段 0：业务验收（当前）

- 业务负责人在浏览器打开最终 Preview，验收中英首页（桌/手）、配置页、产品/联系/文章页与概念图标注。
- 确认三项业务决策：Hero 双入口优先级、275 页 promo 覆盖、是否保留联系/报价页 promo。

#### 阶段 1：发布前门禁（批准后）

1. 从干净分支 HEAD（`web-design-02`，含代码提交 + docs 提交）创建干净发布工作树或切到该分支，确认 `git status` 干净。
2. 生产模式构建：**不设置** `PUBLIC_IS_PREVIEW`，确认 `PUBLIC_DESIGN_TOOL_ENABLED` 不为 `false`；`npm run build`。
3. 审计生产构建：`zh/en` 首页与配置页 `noindex=false`、含 `GTM-KTPL3HPN`、`__GA_BUILD__` 为生产模式；`npm test`；`npm run seo:check`；`node tools/inspect-build.mjs`（生产构建产物；注意 `functions/_routes.js` 等生成物不提交）。
4. 生产构建可选先在 Preview 验证（严禁把 PUBLIC_IS_PREVIEW 产物当生产包）。
5. 业务负责人书面/消息确认发布 Production 与推送 GitHub（用户偏好：部署后默认推 GitHub；本任务明确不推 main，故等待确认后再执行）。

#### 阶段 2：Production 发布（批准后）

1. 备份当前线上状态：记录当前 Production 部署 ID（当前为 `76684cc5`，实际生效以 Cloudflare 后台/别名指向为准）与部署时间。
2. 按既有发布流程部署 Production（`wrangler pages deploy <生产 dist> --project-name=zhongsai-website-v2 --branch=main` 或项目既定发布命令），确认仅由批准后的干净生产构建产出。
3. 公网验收：`https://zhongsai-steelstructure.com/zh/`、`/en/`、`/zh/configurator/`、`/en/configurator/` 等返回 200、canonical/hreflang、无 noindex、生产 GTM/GA 正常加载；抽查 1440/390 截图与入口点击（生产 dataLayer 中 `configurator_click` 载荷正确）。
4. GTM 配置发布（**另行授权**）：在正式 GTM 容器配置 `configurator_click` 触发器/变量并用 GTM Preview + GA4 DebugView 验证，不改代码事件名/字段；未获授权则不发布，仅上线页面。

#### 阶段 3：GitHub 与观测

1. 经批准后推送 `main`（或按团队约定合并 `web-design-02` 后推送 main）；不打强推、不覆盖他人提交。
2. 上线 24h 回读：状态码、noindex/robots、GTM/GA 网络、入口可见性、询盘表单正常。
3. 上线 7/14/28 天复盘：GSC 收录/查询（`/configurator/`、首页）、GA4 `configurator_click`（如已发布）、`form_start`/`form_submit`/`generate_lead`/`drawing_upload`/`contact_whatsapp_click` 对比基线。

## 未完成

- 未合并/推送 `main`，未部署 Production（任务授权明确禁止）。
- 未推送 `web-design-02` 分支到远端。
- 未在生产模式重新构建/审计；未做 Production 上线后 GSC/GA4 观测。
- 未改 GTM 容器配置。

## 技术限制与数据缺口

- Cloudflare Direct Upload Preview 使用本地 `PUBLIC_IS_PREVIEW=true` 构建 + Cloudflare 项目 Preview 环境变量/绑定；`wrangler.toml [env.preview]` 为文档化配置，实际生效以 Cloudflare API 返回的 `deployment_configs.preview` 为准（已审计：PREVIEW_MODE/PUBLIC_IS_PREVIEW/D1/R2 正确）。
- 对比基线 `61a3af7` 为本地 main；远端 main 可能在本轮期间有新提交，推送前需 `git fetch` 确认并 rebase/合并（不覆盖）。
- 最终 Preview 唯一部署 `0382c53a` 与先前 `7f4bcd8f` 内容相同，浏览器 QA 矩阵跑在先前部署上；最终部署只重跑 HTTP 复核。证据差异已在 12 报告说明。
- 用户长期偏好“部署后默认推 GitHub”与任务“禁止推 main”冲突，本轮以任务授权为界；正式发布后是否立即推 GitHub 需明确确认。

## 证据

- `git log -2 --stat`（本地 worktree）
- `evidence/preview-deploy-final.log`、`evidence/preview-deployments.json`
- `evidence/preview-cloudflare-config.json`（生产 vs Preview 环境变量名/绑定/部署记录，敏感值不可见）
- `evidence/build-preview.log`、`evidence/test.log`、`evidence/seo-check.log`
- `evidence/qa-preview-report.json`、`evidence/preview-verify.json`
- `evidence/perf-compare.json`、`evidence/a11y-interaction-report.json`

## 风险与影响

- 若直接把 Preview 构建产物部署到 Production，会导致全站 noindex 且无分析脚本；必须在批准后执行生产模式构建并审计（阶段 1）。
- 若发布 GitHub 前未 `git fetch` 检查远端 main，可能覆盖/冲突；必须按仓库规则先 fetch/rebase，不强推。
- 上线后若未发布 GTM 配置，`configurator_click` 在标准报表仍为 0 行，容易误判入口无效；应同步安排或明确说明。
- Preview 链接为无密码 pages.dev 地址（带 noindex）；若不希望外部可见，业务验收完成后可通知维护侧在 Cloudflare 删除该预览部署或保留用于回看；本轮不删除。

## 需业务负责人确认事项

1. 验收最终 Preview 并明确回复是否批准：部署 Production、合并/推送 GitHub、发布 GTM `configurator_click` 配置（三项可分别批准/暂缓）。
2. 确认是否将 `web-design-02` 分支推送到远端留档。
3. 确认正式发布是否仍按“部署后同时推 GitHub”的默认偏好执行（本轮任务禁止推 main，需解除该限制）。