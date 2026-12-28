# 09 技术 SEO 修复报告

- 日期：2026-12-25
- 基线：`docs/WEB-GROWTH-01/evidence/site-audit-2026-12-25.json`（374 页审计）
- 最终构建证据：`evidence/seo-check-final.log`、`evidence/build-inspect-integration.json`、`evidence/final-internal-link-counts.json`、`evidence/final-preview-cdp-smoke.json`

## 1. 修复与关闭情况

| 问题（GROWTH-01 审计） | 数量 | 本轮处理 | 最终状态与证据 |
|---|---:|---|---|
| `hreflang_incomplete` | 10 页 | 4 页（2 组真实中英配对）补双向 hreflang 与语言切换；6 页 EN-only 保留 self + x-default，不伪造中文配对 | **关闭**：`seo:check` 配对 374、单语 0、dangling alternates 0 |
| `internal_link_target_missing`（安装指南内链指向不存在旧路径） | 2 页（EN/ZH 同一文章） | 改为真实存在的 `/en|zh/blog/how-steel-structures-packed-loaded-export/`；不新建重复页 | **关闭**：构建审核全站 26,820 站内锚点仅剩 1 个设计系统内部缺锚点（见下） |
| `internal_links_lt_2` | 8 页（4 对中英） | 为 contact / shipments / quote 每页补 2 条内容区唯一内链；configurator 由 DESIGN-02 重建后自带 8 条 | **关闭**：8 页内容区唯一内链均为 2–8（`final-internal-link-counts.json`） |
| `page_thin_under_180`（configurator） | 2 页 | DESIGN-02 重建配置页（13 H2、8 FAQ、介绍/限制/责任/联系） | **关闭**：构建与最终 Preview 复核 |
| `cta_not_detected`（ZH configurator） | 1 页 | 随配置页重建补齐 CTA/联系路径 | **关闭** |
| `certification_wording_check` | 38 页 | 见报告 03 统一治理；EXC1 仅保留 6 篇标准知识白名单 | **关闭/受控**：EXC1=6、CSA CWB/Donghong/东弘=0；第三方证书免责声明人工复核 |
| `title_under_20` / `desc_under_60` | 30 / 61 页 | 不在本轮范围，未批量改写 | **遗留 backlog**（见 §4） |
| `title_over_65` / `desc_over_170` | 2 / 3 页 | 配置页重建后未再触发；其余未批量改 | **部分遗留** |
| `banned_superlative_check` | 17 页 | 不在本轮范围；教育/技术语境保留，不冒充资质 | **遗留待内容复审** |

## 2. hreflang 修复明细

### 2.1 新增的 2 组真实中英配对（4 页）

- `how-to-choose-steel-structure-supplier` ↔ `gangjiegou-gongchang-xuanze-zhinan`
- `steel-workshop-cost-factory-building-price` ↔ `gangjiegou-changfang-zaojia-zhinan`

实现：`src/data/language-pairs.ts` 增组；`BaseLayout.astro` 按 `EXPLICIT_LANGUAGE_PAIRS` 输出双向 `alternate` 及语言切换链接。最终 Preview 实测 `/en/blog/how-to-choose-steel-structure-supplier/` 与 `/zh/blog/gangjiegou-gongchang-xuanze-zhinan/` 双向 hreflang 正确（`evidence/preview-deploy-final.log` 后冒烟记录）。

### 2.2 6 页 EN-only 文章/市场页（不强行配对）

- `/en/blog/how-to-import-steel-structure-from-china-complete-guide`
- `/en/blog/how-to-import-steel-structure-from-china-to-africa`
- `/en/blog/shipping-cost-steel-structure-from-china`
- `/en/blog/steel-structure-container-loading-guide`
- `/en/blog/steel-structure-vs-concrete-comparison`
- `/en/markets/saudi-arabia`

以上无对应的中文页面，正确输出仅 `en` 自身 + `x-default`，不再输出指向不存在中文页的 dangling alternate 或语言切换。审计原先把“单语页缺 alternate”标记为问题，本轮按真实性原则关闭，不为凑配对制造空壳中文页。

## 3. 内链与页面内容修复明细

### 3.1 坏链修复

文章 `steel-structure-installation-process-guide`（EN/ZH）中指向 `/blog/packing-loading-steel-export/` 的链接改为真实文章 `/blog/how-steel-structures-packed-loaded-export/`（中英对应路径）；目标文章在构建与 Preview 均 200，未创建重复页面。

### 3.2 原 8 个低内链页

| 页面（EN / ZH） | 内容区唯一内链数 | 新增内容区链接（每页） |
|---|---:|---|
| `/en|zh/contact/` | 3 | 首页（面包屑）+ `/configurator/` + 包装装柜文章 |
| `/en|zh/export-delivery/shipments/` | 2 | `/export-delivery/` 总览 + 包装装柜文章 |
| `/en|zh/steel-structure-quote/` | 3 | 首页（面包屑）+ 报价解读文章 + `/engineering-design/` |
| `/en|zh/configurator/` | 8 | DESIGN-02 新版自带（首页、报价、厂房、仓库、农业、商业公共、矿业、特殊定制） |

证据：`evidence/final-internal-link-counts.json`；`evidence/final-preview-cdp-smoke.json` 在最终 Preview 实测可见主内容内链数：contact 3、shipments 2、quote 3、home 12（跨语种对应各自语种页面）。新增链接均使用正文自然上下文，不堆砌关键词，未改变交易页的无推广 D 级定位。

### 3.3 已知剩余锚点

全站构建内链审核共 26,820 个站内锚点，仅 1 个缺失：`/design/d/en/`（设计对照页内部链接）。该链接位于冻结的 Design System 对照页，不属于本轮可改范围；不影响生产主站公开路由，作为低优先级 backlog 记录，不谎报“全站 0 缺链”。

## 4. 未在本轮处理的 GROWTH-01 backlog

- 30 页 title <20 字符、61 页 description <60 字符、3 页 description >170、2 页 title >65：主要是既有产品/市场/中文页，批量改标题描述可能影响已有排名与点击，建议按 GSC 表现逐页优化，不在联合整合轮批量动。
- 17 页 `banned_superlative_check`：含技术/教育语境（如解释标准或引用行业说法），需逐篇人工复审，不机械替换。
- 2 页 `page_thin_under_180` 中的 configurator 已解决；如审计仍含其他页以最新构建审核为准（本轮已针对配置页重构）。
- `publish` 侧未能进行真实 GSC 提交/索引监测（无 Search Console 写入操作），发布后由业务侧按常规观察。

## 5. 门禁结果

- `npm run seo:check` 退出码 0：sitemap `<loc>` 374、url blocks 374、single-language 0、paired en/zh 374、dangling alternates 0、redirect 71、`SHADOWED_WRONG_TARGET` 0。
- 构建 384 页（`check-en-cjk` PASS、`generate-routes: 383`），未改 URL、canonical、redirect、路由结构。
- 结论：本轮范围内技术 SEO 问题已处理并验证；标题/描述长度与教育性用语属后续内容优化待办，不阻塞本轮联合 Preview 业务验收。