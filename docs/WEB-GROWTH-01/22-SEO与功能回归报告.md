# 22 SEO 与功能回归报告

日期：2026-12-25　工作区 `D:\zhongsai-worktrees\web-growth-01`（`feature/web-growth-01`）；依据 `evidence/{build,test,seo-check}-baseline.log`、`evidence/{build-after-batch1,test-after-batch1,seo-check-after-batch1,build-production-mode-verify,seo-check-production-mode}.log`、`evidence/site-audit-preview-batch1.json`

## 1. 回归结果总表

| 检查 | 基线（改动前） | 改动后（Preview 模式） | 生产模式本地验证 | 证据 |
|---|---|---|---|---|
| 构建 | exit 0（384 HTML、sitemap 374） | exit 0（384 HTML、sitemap 374） | exit 0 | `build-baseline.log`、`build-after-batch1.log`、`build-production-mode-verify.log` |
| 测试 | exit 0 | exit 0：tests 17 / pass 17 / fail 0 | — | `test-baseline.log`、`test-after-batch1.log` |
| `npm run seo:check` | exit 0 PASS | exit 0 PASS；sitemap-hreflang 374/374 paired、redirect-shadows PASS（2 条良性同目标提示，0 wrong target） | exit 0 PASS | `seo-check-baseline.log`、`seo-check-after-batch1.log`、`seo-check-production-mode.log` |
| HTML/路由数 | 384 HTML、sitemap 374 | 384/374 | 384/374 | 构建日志 |
| 目标页 FAQPage（生产模式） | — | Preview noindex 构建不注入生成 FAQ（预期） | 12 目标页中 10 页含 FAQPage（2 篇锚栓博客无 FAQ 属预期）；全站 42 页含 FAQPage | `build-production-mode-verify.log` |
| noindex | 生产 0 | Preview 374 页均 noindex（`PUBLIC_IS_PREVIEW=true` 预期） | 生产模式构建无 noindex | 审计 JSON / 构建验证 |

## 2. 改动后全站审计对比（生产基线 → Preview 审计）

- Preview 审计（`AUDIT_BASE=https://59590205.zhongsai-website-v2.pages.dev`，修正脚本 fetchUrl 后重跑）issueCounts 除 `robots_noindex: 374`（预期）外：
  - `desc_under_60` 61 → **59**（G1 ZH 制造页 159→65、G3 ZH 农业 53→69、G4 ZH 桁架 156→70、G5 ZH 泰国 53→60、G6 ZH 锚栓 153→64 等越过 60 阈值；G6 EN 142→153 等不改变该项）；
  - `title_under_20` 30 → **28**（G1 ZH 制造页 title 19→25、G6 ZH 锚栓 17→23）；
  - 其余 issue（hreflang 10、internal_link_target_missing 2、internal_links_lt_2 8、page_thin 2、desc_over_170 3、title_over_65 2、cta_not_detected 1、certification 38、banned 17）与基线相同，**无新增问题**。
- 12 目标页 units/title/desc 前后数据见 20 号报告；抽样 Preview 页面 200 且 HTML 含新内容（制造页 FAQ、泰国页扩写、锚栓指南短答）。
- 已知未变项：`/en|/zh/configurator` 薄页与 CTA 问题属 WEB-DESIGN-02 避让页；`/zh/configurator` 仍 `cta_not_detected`；证书措辞 P0 未改；全站 10 页 hreflang、2 页坏内链未在本批修。

## 3. Schema 与内容回归

- `node tools/generate-faq-schema.mjs` 输出 36 routes / 230 questions（`src/data/faq-schema.json` 已更新为生成物，需随源文件提交）；本地生产模式构建确认 12 目标页中 10 页含 FAQPage（制造/详图/农业/桁架/泰国各 2 页 = 10 页；锚栓 2 篇无 FAQ 属预期）。全站含 FAQPage 的 HTML 共 **42 页**：基线为 38 页（19 组中英），本轮新增 `/en|/zh/manufacturing-quality` 与 `/en|/zh/markets/thailand` 4 页；详图/农业/桁架原已有 FAQ，本轮更新 FAQ 内容；Preview 审计中详图/农业/桁架/制造/泰国均未见 FAQPage，是因为 Preview 的 `effectiveNoindex` 抑制 generated schema（硬编码 FAQ 页除外），并非生产构建缺失。
- 事实/合规：G3 去除 CE marking/高性价比等无依据措辞后，未引入禁用词与未核实数字；G5 泰国页未新增价格/交期/认证/当地办公室承诺；G2 明确“不替代当地注册工程师设计/盖章”；G1 保留原证书展示与 Note 声明（P0 仍待业务确认）。
- 责任边界、内链、CTA 未破坏既有导航/页脚/表单/API；本轮未改 URL、路由、canonical、hreflang、redirect、GA4、DNS、D1/R2/CRM。

## 4. 构建环境注意点

- `PUBLIC_IS_PREVIEW=true npm run build` 产出的 Preview 带 noindex，且 `BaseLayout` 的 `effectiveNoindex` 会抑制 generated FAQ schema；因此**不能**用 Preview 的 noindex/FAQPage 数量判断生产状态；生产模式本地构建（不带 PUBLIC_IS_PREVIEW）已验证 schema 正常。
- Preview 部署的是较早的 `PUBLIC_IS_PREVIEW=true` 构建（`preview-deploy.log`）；之后本地 `dist` 被生产模式验证构建覆盖，**未重新部署**，两者不要混淆；若需更新 Preview，需重新执行 Preview 模式构建 + wrangler 部署并重跑 QA。
- 构建曾改 `functions/_routes.js`、`src/data/hero-manifest.json`（生成/行尾变化），非本任务改动，提交前需还原，不纳入 commit。

## 5. 结论

本轮代码/内容改动在 Preview 模式与生产模式本地构建均通过：build exit 0、tests 17/17 pass、`seo:check` PASS（sitemap 374 paired、redirect shadows PASS），无新增审计问题；Preview 上真实 Chrome 7 视口与交互 QA 通过（见 21）。**未完成/未验证项**：P0 认证口径、全站技术债（hreflang/坏链/内链/薄 configurator）、Lighthouse 性能、真实表单提交/上传/Turnstile 与生产上线；不宣称已发布。