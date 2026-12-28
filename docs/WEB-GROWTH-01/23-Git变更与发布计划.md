# 23 Git 变更与发布计划

日期：2026-12-25　工作区：`D:\zhongsai-worktrees\web-growth-01`　分支：`feature/web-growth-01`　基线 `main`：`61a3af7de7d64adc8682dcbaea830e67a5df54a5`（`[CF-Pages-Skip] link: register update 2026-12-25 friday material-linkedin-cidb-contractor-registration`）

## 1. 当前 Git 状态（真实）

| 项 | 值 |
|---|---|
| 分支 | `feature/web-growth-01`（隔离 worktree，未合并 main） |
| 基线 main | `61a3af7de7d64adc8682dcbaea830e67a5df54a5` |
| 实现 + 首批报告提交 | `66ecfd82162ef5d678f41234a361b7bd8dde0158`（提交信息 `feat(web-growth-01): batch-1 page optimization and growth audit reports`） |
| 本报告（23） | 在 `66ecfd82162ef5d678f41234a361b7bd8dde0158` 之后单独 docs 提交；完整 HEAD 以 `git -C D:\zhongsai-worktrees\web-growth-01 log --oneline -2` 为准 |
| main 是否改动 | 否（未 commit main，未 push main，未部署 Production） |
| GitHub | 未推送（任务要求未经批准不推 main / 不部署 Production；feature 分支保留本地提交） |
| 隔离 Preview | 已部署（改动后 `PUBLIC_IS_PREVIEW=true` 构建）：`https://59590205.zhongsai-website-v2.pages.dev`，alias `https://feature-web-growth-01.zhongsai-website-v2.pages.dev` |
| 生成物还原 | `functions/_routes.js`、`src/data/hero-manifest.json` 已 `git checkout --` 还原，不在提交内 |
| 临时脚本 | `_manuf.mjs`、`_patch.cjs`、`_probe.cjs` 已删除，不在提交内 |
| 敏感文件 | 未提交 `.git-credentials`、服务账号 JSON、`config.local.json`、`bing-webmaster.env` 等；未打印 token/凭证 |

## 2. 提交内容清单（`66ecfd8`）

**源码/内容（14 个文件）**
- 博客 Markdown（2）：`src/content/blog/en/steel-structure-anchor-bolt-installation-guide.md`、`src/content/blog/zh/steel-structure-anchor-bolt-installation-guide.md`
- FAQ schema 生成物（1）：`src/data/faq-schema.json`（`tools/generate-faq-schema.mjs` 输出 36 routes/230 questions）
- 页面 Astro（10）：`src/pages/{en,zh}/manufacturing-quality/index.astro`、`src/pages/{en,zh}/services/structural-steel-detailing/index.astro`、`src/pages/{en,zh}/agricultural-steel-buildings/index.astro`、`src/pages/{en,zh}/components/steel-trusses/index.astro`、`src/pages/{en,zh}/markets/thailand/index.astro`
- 说明：`src/content/blog` 只改锚栓指南 2 篇的 frontmatter 与开头短答；未改共享 Layout/动态博客模板/避让清单文件（`ConfiguratorLanding`、`DesignToolPromo`、`DesignToolShowcase`、`configurator-link.ts`、`HomeV3.astro`、`BaseLayout.astro`、`LegacyArticleLayout.astro`、`blog/[...slug]/index.astro`、避让产品/首页页面、`home-v3.css`）。

**文档/资产/证据（`docs/WEB-GROWTH-01/`）**
- 报告：`01`–`22`、`24`、`25`（23 为本后续提交）；
- 资产：`assets/keyword-library-2026-12-25.csv`（88 行）、`assets/customer-stage-matrix.csv`（24 行）、`assets/page-assets-2026-12-25.csv`；
- 数据：`evidence/data-{7d,28d,90d}/*`、`ga4-extra-2026-12-25.json`、`data-summary-2026-12-25.json`；
- 审计/验证：`site-audit-2026-12-25.*`、`site-audit-preview-batch1.*`、`production-http-2026-12-25.json`、构建/测试/SEO/Preview/QA 日志、`preview-qa-matrix.json`、`screenshots/` 21 张；
- 工具：`tools/ga4-extra.py`、`analyze-data.mjs`、`fetch-production-status.mjs`、`audit-site.mjs`、`preview-browser-qa.mjs`（均为本任务只读取数/审计/QA 脚本，无凭证硬编码）。

## 3. 发布前门禁与当前结果

| 门禁 | 状态 | 证据 |
|---|---|---|
| 用户验收 Preview | **待用户确认**（本轮交付 PREVIEW READY — PENDING USER APPROVAL） | 21 报告、Preview URL |
| 本地构建（Preview 模式） | PASS exit 0（384 HTML、sitemap 374） | `build-after-batch1.log` |
| `npm test` | PASS（tests 17 / pass 17 / fail 0） | `test-after-batch1.log` |
| `npm run seo:check` | PASS（sitemap-hreflang 374/374 paired、redirect-shadows PASS） | `seo-check-after-batch1.log`、`seo-check-production-mode.log` |
| 生产模式本地构建 | PASS exit 0；FAQPage 10/12 目标页、全站 42 页；无 noindex | `build-production-mode-verify.log` |
| 真实浏览器 7 视口 QA | PASS（84/84 无溢出、无断图、21 截图、4 类交互） | `preview-qa-matrix.json` |
| P0 认证/事实口径 | **未完成**（待业务确认，不应带病上线敏感页改写） | 11/15 报告 |
| 生产 D1/R2/CRM/GA4/GTM/DNS | 本轮未改 | — |

## 4. 发布计划（待用户批准后执行，不在本轮）

1. **用户验收**：打开 Preview 检查 12 目标页（重点 `/en|/zh/manufacturing-quality`、`/zh/markets/thailand`、`/en|/zh/blog/steel-structure-anchor-bolt-installation-guide`）；确认内容/事实/设计无异议。
2. **若要求调整**：在本 worktree 分支继续改 → 重新 `PUBLIC_IS_PREVIEW=true npm run build` → wrangler 重新部署 Preview（注意会覆盖 dist；之后若需生产模式验证需再 build）→ 复跑 QA/审计。
3. **确认发布后（需另行授权）**：
   - 先解决/确认 P0 认证与项目事实口径（至少确认本轮改动页不含未核实自我认证；G1 制造页原证书展示与 Note 保持，G3 已去 CE；但全站 about/home 等仍待 P0）。
   - 从 `feature/web-growth-01` 整理提交（可按需要 squash/保持提交），合并到 main 前 `git pull --rebase origin main`，运行 `npm run build`（生产模式，不带 PUBLIC_IS_PREVIEW）、`npm test`、`npm run seo:check`；确认 384 HTML、sitemap 374、42 页 FAQPage、无 noindex。
   - 部署 Cloudflare Pages Production（按既有生产发布流程，本任务不执行）；部署后 12 URL 生产 200、FAQ schema 生效、复跑 7 视口 QA。
   - 推送 GitHub main（按用户偏好：经确认后同时推送 GitHub）；上传前核对不包含凭证/临时文件/dist。
4. **回滚**：保留 main 基线 `61a3af7` 与 feature 提交；如生产异常，按既有 Cloudflare Pages 部署回滚/回退合并提交，不重置工作区、不强推。

## 5. 风险与待确认

- **未 commit main / 未 push / 未部署 Production** 是任务要求；用户可能期望“已上线”，需在交付说明明确当前仅为隔离 Preview。
- Preview 是 `PUBLIC_IS_PREVIEW=true` 构建（带 noindex、抑制 generated FAQ schema）；生产模式本地构建已验证 schema，但未重新部署 Preview，两者不要混淆。
- `D:\zhongsai-worktrees\REGISTRY.md` 已追加 `web-growth-01` 行（创建 2026-12-25、分支、基线、隔离 Preview、未合并、未发布、回收条件）；回收需用户确认交付并归档后进行，不自行清理。
- 本任务产物存 D 盘 worktree（`D:\zhongsai-worktrees\web-growth-01\docs\WEB-GROWTH-01`），不是 C 盘桌面；符合用户偏好。