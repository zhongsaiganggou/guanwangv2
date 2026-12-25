# 16 技术 SEO 审计

日期：2026-12-25　依据：`evidence/site-audit-2026-12-25.json/.csv`、`evidence/production-http-2026-12-25.json`、`evidence/seo-check-baseline.log`、`evidence/seo-check-after-batch1.log`、`evidence/seo-check-production-mode.log`

## 1. 基础设施与可索引性

| 检查项 | 结果 | 说明 |
|---|---|---|
| sitemap URL 总数 | 374 | 全部 GET 200（`production-http-2026-12-25.json`） |
| 中英 paired / dangling alternate | 374 paired，无 dangling | `seo:check` baseline 与改造后均 PASS（374/374） |
| 生产页 canonical 非自指 | 0 | 全部自指（含尾部斜杠规范由站点生成） |
| 生产页 robots noindex | 0 | 生产可索引；Preview 构建带 noindex 属预期 |
| title 重复 / description 重复 | 0 / 0 | 审计按全站归一化比对 |
| robots.txt | Allow / + sitemap 指向生产 sitemap | 本轮未改 |
| llms.txt | 存在，含品牌事实/服务范围/责任边界/联系/页面索引 | 本轮未改，见 14 |
| redirect shadows | 2 条良性提示（`/countries/...` L9/L10 同目标） | `seo:check` 输出 PASS，无实际冲突 |
| 本地构建与门禁 | `PUBLIC_IS_PREVIEW=true npm run build` exit 0（384 HTML、sitemap 374）；`npm test` exit 0；`npm run seo:check` exit 0；生产模式本地构建 exit 0、`seo:check` PASS | 证据日志在 `evidence/` |

## 2. 页面级技术问题清单（生产基线）

| 问题 | 页数 | 明细/示例 | 优先级 | 处理方案 |
|---|---:|---|---|---|
| `hreflang_incomplete` | 10 | `/en/blog/how-to-choose-steel-structure-supplier`、`/en/blog/how-to-import-steel-structure-from-china-complete-guide`、`/en/blog/how-to-import-steel-structure-from-china-to-africa`、`/en/blog/shipping-cost-steel-structure-from-china`、`/en/blog/steel-structure-container-loading-guide`、`/en/blog/steel-structure-vs-concrete-comparison`、`/en/blog/steel-workshop-cost-factory-building-price`、`/en/markets/saudi-arabia`、`/zh/blog/gangjiegou-changfang-zaojia-zhinan`、`/zh/blog/gangjiegou-gongchang-xuanze-zhinan` | P1（技术） | 逐页补齐 en/zh/x-default 三向 hreflang 与 canonical 对齐；不保留未配对 alternate；修改后跑 `seo:check`。本轮未改动这些页 |
| `internal_link_target_missing` | 2 | `/en|/zh/blog/steel-structure-installation-process-guide` 内链指向不存在的 `/en|/zh/blog/packing-loading-steel-export/` | P1（技术） | 改为现有 packing/loading 文章真实 slug（先查 `src/content/blog` 确认，如 `steel-structure-container-loading-guide` 或对应 packing 文）；不改 URL/路由；本分支不碰该页，进 Backlog |
| `desc_under_60` | 61 | 例：`/zh/agricultural-steel-buildings` 53（本轮已修）、`/zh/markets/malaysia` 53、`/zh/markets/tanzania` 53、`/zh/markets/thailand` 53（本轮已修 60）、等 | P1/P2 | 先修高曝光/高优先级页（05/20）；不一次性机械改写 61 页；保持与正文一致 |
| `title_under_20` | 30 | 例：`/zh/manufacturing-quality` 19（本轮改为 25）、`/zh/blog/steel-grades-explained-q235-q345` 34（非此项）等；`/zh/configurator` 等 | P1/P2 | 同 desc，优先高价值页；中文标题补品牌/主题/关键限定，不堆词 |
| `desc_over_170` | 3 | `/en/about` 232、`/en/blog/malaysia-indonesia-steel-building-parameters-checklist` 244、`/en/configurator` 185 | P2 | 压到 150–165 字符内，保留主词与差异点；`/en/about` 等修改需同 P0 证书口径一起做 |
| `title_over_65` | 2 | `/en/blog/malaysia-indonesia-steel-building-parameters-checklist` 76、`/en/configurator` 66 | P2 | 同上；`/en/configurator` 属避让页由设计侧统一处理 |
| `page_thin_under_180` | 2 | `/en/configurator` 83 units、`/zh/configurator` 91 units | P1（设计侧） | 属 WEB-DESIGN-02 避让页；建议设计侧补介绍/FAQ/示例/CTA，本轮不碰 |
| `internal_links_lt_2` | 8 | `/en|/zh/configurator`、`/en|/zh/contact`、`/en|/zh/export-delivery/shipments`、`/en|/zh/steel-structure-quote` | P1 | 在 contact/quote/shipments 正文补上下文内链（方案、技术文、案例）；configurator 由设计侧处理 |
| `cta_not_detected` | 1 | `/zh/configurator` | P2（设计侧） | 设计侧统一 CTA，不重复 |
| `certification_wording_check` | 38 | 见 15 报告 P0 清单 | P0（合规） | 需业务确认后再改；本轮未改 about/home 等 |
| `banned_superlative_check` | 17 | 多为教育性反面语境（如“cheapest/最便宜”），非都违规 | P2（复核） | 逐条人工复核，保留合理教育语境；公司自我宣传禁用词保留清零 |

## 3. 结构化数据与抓取

- JSON-LD 生产基线含 Organization/BreadcrumbList/WebSite/FAQPage/BlogPosting/Article/CreativeWork；FAQPage 38 页（本轮本地生产模式构建为 42 页）。
- 首页有 WebSite schema（2 页）；无 `SearchAction` 证据，不判断缺失；未发现无效 JSON-LD 统计（审计按可解析脚本统计）。
- 抓取层面：生产 374 全 200；站内无死链除 2 页内链坏目标；Preview 部署为 `feature/web-growth-01` 分支（`https://59590205.zhongsai-website-v2.pages.dev`），带 noindex，不可用于搜索收录评估。
- **未做/不编造**：本轮未跑 CrUX/Lighthouse/真实用户 CWV；未查 Cloudflare 缓存/安全/ bot 策略；未查 Google Search Console 索引覆盖率（API 仅取 performance 数据）。这些列入 25 Backlog。

## 4. 优先级与回归要求

1. **P0**：认证/事实口径业务确认；未确认前不扩写 about/home/projects 等敏感页。
2. **P1 技术修复（下一批独立改动）**：修 2 页坏内链、10 页 hreflang、8 页内链不足（不含 configurator），改完必须 `npm run seo:check` + `AUDIT_BASE` 复跑审计。
3. **P2**：按曝光/点击排序批量修 title/desc；处理 `/en/about` 描述过长；configurator 交由 WEB-DESIGN-02。
4. **发布门禁**：任何官网改动先本地 build + `npm test` + `npm run seo:check`，部署隔离 Preview 供用户确认后才 Production/GitHub；本分支当前未 commit、未合并、未部署 Production、未推 main。