# 内容集群地图 v1（客户决策知识体系）

编制：2026-12-12 · 依据：`docs/SEO_GEO_CONTENT_PLAYBOOK.md` v1.1、`docs/publish-baseline.md`、`docs/published-topics.md`、`docs/gsc-history/gsc-queries-2026-11-02.json`、仓库实际文章盘点
范围：EN 122 篇 / ZH 121 篇（`src/content/blog`），另有 9 个 `src/pages/en/blog/*` 旧版 Astro 页与 4 个 ZH 旧版页

---

## 0. 五条结论

1. **24 个候选方向里，20 个已有页面承接**，其中 8 个只是"薄页侧写"（600–1100 词、0 表 0 GEO 0 内链），不是内容缺口，是质量缺口。
2. **真正缺的新页只有 3 个**（8 维 ≥32）：无图纸启动、设计优化与用钢量、材料清单完整性；另有 1 个 31 分（投标支持包）暂不建。
3. **最大结构性问题是资源中心**：`/en/resources/` 把 122 篇平铺成一张卡片墙，且硬编码了 7 条旧版页链接；`/zh/resources/` 只有 CMS 文章，旧版 4 页（造价、选厂、安装流程、安装错误）在 ZH 侧没有对应入口。
4. **存在 3 组"旧版 Astro 页 vs 新版 markdown 页"同意图竞争**（供应商选择、安装流程/错误、装柜、造价），两组都已经同时进入 sitemap。URL Freeze 禁止合并，只能做"意图分工 + 双向内链"。
5. **建议排期：先 7 轮升级薄页 → 1 轮资源中心重构 → 3 轮新建 → 1 轮蚕食裁决**，不并行堆新 URL。

---

## 1. 现状盘点（关键数字）

| 项 | 数值 |
|---|---|
| EN 文章 | 122 篇（EN 均值约 1,340 词） |
| ZH 文章 | 121 篇（`cms-publishing-test` 无 ZH 配对） |
| 旧版 Astro 独立博客页（EN） | 9 个：supplier、import-complete、import-africa、shipping-cost、container-loading、installation-mistakes、installation-process、warehouse-cost、workshop-cost |
| 旧版 ZH | 4 个：厂房造价、工厂选择、安装错误、安装流程 |
| 旧版页是否进 sitemap | 是（`<loc>` 372 中含上述 EN 页） |
| ≥2000 词的"厚页" | 约 40 篇 |
| ≤1100 词的"薄页" | 约 45 篇，多数 0 表 / 0 GEO / 0 内链 |
| 最新 GSC 数据 | `gsc-queries-2026-11-02.json`，窗口 2026-10-06→11-02（已 40 天未更新） |

薄页的典型形态（本轮实测）：`how-to-steel-structure-cost` 1053 词、`import-steel-from-china-cost` 1117 词，两页 H2 都是模板化的 `Part 1…Part 6 + Conclusion`，0–1 张表、0 内链、0 GSC 点击；`steel-structure-factory-audit-checklist` 738 词、0 表 0 GEO 0 内链；`import-steel-building-vs-build-locally` 578 词。

---

## 2. 24 个方向 × 现有承接页

判定口径：**COVERED** 现有页已覆盖该意图 70% 以上（不新建）；**THIN** 有页但内容不足以支撑排名（升级）；**PARTIAL** 只覆盖一个侧面（补章或建 hub）；**GAP** 没有承接页。

### 第一类：项目规划与设计

| # | 方向 | 现有承接页（词数 / 表 / GEO / 内链） | 判定 |
|---|---|---|---|
| A1 | 有土地没图纸，如何开始建厂房 | `steel-structure-rfq-quotation-checklist`（622/0/0/0，含 "What If You Don't Have Complete Drawings?" 一节）、`steel-structure-project-timeline-drawing-to-delivery`（897/1/0/1） | **GAP**（只有侧面章节，无主线页） |
| A2 | 没有图纸为什么报价不准 | `steel-structure-quotation-reading-guide`（2007/4/3/5）、`steel-structure-quotation-validity-price-changes`（1015/2/0/1） | COVERED |
| A3 | 建厂前要准备哪些资料 | `steel-structure-rfq-quotation-checklist`（622）、`steel-building-procurement-specification-guide`（758/3/0/1） | **THIN** → 升级 RFQ 页为"资料清单"权威页 |
| A4 | 如何规划布局与建筑尺寸 | `steel-structure-column-grid-bay-spacing-guide`（1013）、`steel-structure-eave-height-clear-height-planning`（1529）、`steel-structure-doors-openings-guide`（1186）、`warehouse-loading-dock-design-guide`（2560） | COVERED（分散，靠内链聚合） |
| A5 | 建筑图 / 结构图 / 深化图的区别 | `how-to-read-steel-structure-drawings`（900/2/0/1，46 曝光 @6.6，标题已是 GA/Shop/Erection）、`steel-structure-detailing-shop-drawings-guide`（2157/2/4/7）、`steel-structure-metric-vs-imperial-drawings`（2274/6/7/5） | **THIN** → 升级读图页 |
| A6 | 从建设想法到采购的步骤 | `steel-structure-project-timeline-drawing-to-delivery`（897/1/0/1，tk0） | **THIN** → 升级为阶段门流程页 |

### 第二类：采购成本与预算

| # | 方向 | 现有承接页 | 判定 |
|---|---|---|---|
| B1 | 为什么不同供应商报价差别很大 | `steel-structure-quotation-reading-guide` 首节 "Why the same building gets different totals"；`how-to-steel-structure-cost`（1053，模板腔） | COVERED（70–80%）→ 不新建，改由报价页做 hub |
| B2 | 如何比较两份报价 | `steel-structure-quotation-reading-guide` §"How to compare two quotations on the same basis" | COVERED |
| B3 | 综合到岸成本怎么算 | `import-steel-from-china-cost`（1117/0/1/0）、`steel-structure-cargo-insurance-import-guide`（915）、`steel-structure-port-demurrage-detention`（818）、`steel-structure-hs-code-classification`（2543） | **THIN** → 升级到岸成本拆解（含成本项表） |
| B4 | 设计优化如何影响用钢量 | `steel-structure-theoretical-vs-actual-weight-guide`（1048）、`steel-structure-steel-sections-guide`（1480）、`box-beam-vs-portal-frame-steel-buildings`（2506） | **GAP**（无用钢量优化主线页） |
| B5 | 装柜方案如何降运费 | `steel-structure-packing-list-container-loading-plan-guide`（2110/2/13/8）、`steel-structure-shipping-container-vs-breakbulk`（1061）、`how-steel-structures-packed-loaded-export`（900/1/5/0，旧版另有 container-loading 页） | COVERED（第三篇薄，建议降级为补充） |
| B6 | 中国采购 vs 当地采购 | `import-steel-building-vs-build-locally`（**578**/2/0/1，结构最薄） | **THIN（最严重）** → 高优先升级 |

### 第三类：总包与工程采购

| # | 方向 | 现有承接页 | 判定 |
|---|---|---|---|
| C1 | 投标前供应商要提供什么 | `steel-structure-export-documents-guide`（662）、`steel-structure-fabrication-drawings-documents-required`（2203/4/1/0）、`steel-structure-rfq-quotation-checklist` | **PARTIAL**（无"投标支持包"视角，8 维粗评 31） |
| C2 | 已有建筑图如何推进深化 | `steel-structure-detailing-shop-drawings-guide`（2157）、`steel-structure-fabrication-drawings-documents-required`（2203）、`steel-structure-design-change-order-management`（893） | COVERED |
| C3 | 如何审核制造供应商 | `steel-structure-factory-audit-checklist`（**738/0/0/0**）、`how-to-choose-steel-structure-manufacturer-china`（959/0/5/0）、旧版 `how-to-choose-steel-structure-supplier`（1733 词 Astro，已在 sitemap） | **THIN + 双页蚕食** → 最高优先 |
| C4 | 材料清单是否完整 | `steel-structure-packing-list-container-loading-plan-guide`（2110）、`steel-structure-mill-test-certificate-guide`（1779）、`steel-structure-theoretical-vs-actual-weight-guide`（1048） | **GAP**（无 BOM/MTO 完整性核查方法） |
| C5 | 如何减少构件遗漏 | `steel-assembly-marking-match-marks`（2606）、`steel-structure-erection-marks-guide`（1873，与前者互蚕）、`steel-structure-packing-list-container-loading-plan-guide` | PARTIAL（有肉但两页蚕食未裁决） |
| C6 | 如何管理制造与交付进度 | `steel-structure-project-timeline-drawing-to-delivery`（897）、`steel-structure-pre-shipment-inspection-guide`（1701/**0 表**/6/8） | **THIN** → 升级进度管理页 |

### 第四类：中间商与长期供应

| # | 方向 | 现有承接页 | 判定 |
|---|---|---|---|
| D1 | 为海外客户找中国制造商 | `how-to-choose-steel-structure-manufacturer-china`（959）、`steel-structure-factory-audit-checklist`（738）、旧版 supplier 页（1733） | **THIN + 蚕食** |
| D2 | 客户没图纸，贸易商怎么推进 | 无专属页，仅 `rfq-quotation-checklist` 一节 | GAP，但与 A1 重叠约 70% → **并入 A1，不单独建** |
| D3 | 评估供应商综合采购成本 | `how-to-steel-structure-cost`（1053）、`import-steel-from-china-cost`（1117） | PARTIAL → 并入 B3 升级，不单独建 |
| D4 | 长期合作该考察哪些能力 | 无 | GAP，8 维粗评 24 → **本轮不建** |
| D5 | 出口订单质量与装柜管理 | `pre-shipment-inspection`、`packing-list-container-loading`、`factory-audit-checklist` | COVERED |

**汇总：COVERED 8 / THIN 7 / PARTIAL 4 / GAP 5（其中 2 个应并入他页，实建 3）。**

---

## 3. 蚕食清单（旧版 Astro 页 vs 新版 markdown 页）

URL Freeze 不允许合并或重定向，处置原则：**保留旧版做"宽泛入口"，新版做"决策专题"，双向内链 + 首段互相指认分工。**

| 意图 | 旧版页（EN / ZH） | 新版页 | 风险 | 处置 |
|---|---|---|---|---|
| 选中国供应商 | `how-to-choose-steel-structure-supplier`（1733，EN-only，在 sitemap） | `how-to-choose-steel-structure-manufacturer-china`（959） | 高（同 sitemap 同意图） | 新版升级为"评估框架+审计清单"专题，旧版首段加"深度核查见…"，加双向链 |
| 安装流程 / 安装错误 | `steel-structure-installation-process-guide`（EN 2362 / ZH 363）、`steel-structure-installation-mistakes`（EN 2640 / ZH 315） | `steel-structure-installation-guide`（1317）、`steel-structure-erection-mistakes-guide`（668） | 中高 | 新版合并升级为"海外安装 8 阶段 + 责任边界"，旧版保留概览并互链 |
| 装柜 | `steel-structure-container-loading-guide`（948，EN-only） | `steel-structure-packing-list-container-loading-plan-guide`（2110） | 中 | 旧版首段指向新版，新版回链旧版做"装柜流程简版" |
| 造价 | `steel-warehouse-cost-complete-guide`（2223）、`steel-workshop-cost-factory-building-price`（2851）（均 EN-only） | `how-to-steel-structure-cost`（1053）、`import-steel-from-china-cost`（1117） | 中 | 旧版是当前最强造价页，新版模板腔需重写并互链，避免两套口径 |
| 编号 / 标记 | `steel-structure-erection-marks-guide`（1873，277 曝光） | `steel-assembly-marking-match-marks`（2606） | 高（GSC 查询簇约 177 曝光） | 按"编号体系（GA 层面）" vs "配对标记（构件层面）"分工，两页互链，不再各自扩写 |

---

## 4. 新建候选与 8 维评分

| 候选 | Search | SEO | GEO | Commercial | Evidence | Intent | Gap | Cannibal | 合计 | 结论 |
|---|---|---|---|---|---|---|---|---|---|---|
| G1 无图纸启动：土地→厂房怎么立项 | 3 | 4 | 5 | 5 | 4 | 5 | 4 | 3 | **33** | 建，作为 Cluster A 的 hub |
| G2 设计优化与用钢量 | 3 | 4 | 4 | 5 | 4 | 5 | 5 | 3 | **33** | 建（严禁编节省比例） |
| G4 材料清单完整性核查（BOM/MTO） | 3 | 4 | 4 | 4 | 5 | 4 | 5 | 3 | **32** | 建，压在 32 线 |
| G3 投标支持包 | 3 | 3 | 4 | 5 | 4 | 4 | 5 | 3 | 31 | 暂缓，先升级 `fabrication-drawings-documents-required` |
| G5 长期供应合作能力 | 2 | 3 | 3 | 4 | 3 | 3 | 4 | 2 | 24 | 不建 |

无 GSC 数据支撑，全部标 SEARCH DEMAND = UNCONFIRMED；上线后 4–6 周看曝光再决定是否扩系列。

---

## 5. 结构重组：资源中心（不改 URL）

现状问题：
- `/en/resources/` 顶部硬编码 7 条链接（6 条旧版 Astro 页 + 1 条 CMS 页），且 7 条在 ZH 侧全部没有对应入口；正文把 122 篇平铺成 40+ 行卡片墙，无分组、无入口层级。
- `/zh/resources/` 只渲染 CMS 文章，ZH 侧的 4 个旧版页（厂房造价、工厂选择、安装流程、安装错误）零入口。

重构方案（同一 URL，仅改页面组织）：
1. **四个分区**，各一个锚点，每区 6–10 张卡：
   - Planning & Design（规划与设计）：G1 hub、读图、深化、尺寸/柱网、檐高、时间线
   - Cost & Procurement（成本与采购）：报价对比、到岸成本、用钢量、装柜成本、目标价
   - Fabrication & Delivery（制造与交付）：制造流程、公差、QC、包装装柜、发运前检验
   - Supplier & Export（供应商与出口）：供应商评估、工厂审计、出口单据、付款条款、责任边界
2. **"全部文章"** 折叠区放剩余文章，按 `category` 排序，避免 122 张卡平铺。
3. 每个分区补一句 Direct Answer 式导语（GEO 可引用），并链到对应能力页（engineering-design / manufacturing-quality / export-delivery / installation-guidance）。
4. ZH 侧同步四个分区，补 4 个旧版页入口。
5. 移动端：单列、卡片内文字 ≤2 行，分区标题 sticky 关闭。

---

## 6. 12 轮排期（与每日 09:00 自动发文合流）

| 日期 | 轮次 | 交付单元 | 类型 |
|---|---|---|---|
| 12-13 日 | 周日 | `factory-audit-checklist` 738→2000+ 词（审计表 + GEO + 内链），同步做 FB 周汇总与索引回检 | 升级 |
| 12-14 | 常规 | `project-timeline-drawing-to-delivery` 897→2000+ 词（阶段门 + 责任边界表） | 升级 |
| 12-15 | 常规 | `import-steel-building-vs-build-locally` 578→2000 词（决策表 + 隐藏成本） | 升级 |
| 12-16 | 常规 | `import-steel-from-china-cost`（去模板腔，做到岸成本拆解表） | 升级 |
| 12-17 | 常规 | `how-to-read-steel-structure-drawings`（GA/结构/深化/加工图四类对照） | 升级 |
| 12-18 | 常规 | `pre-shipment-inspection-guide`（补表 + 进度节点） | 升级 |
| 12-19 | 常规 | `rfq-quotation-checklist` 622→1800 词（资料清单 12 项 + 无图纸分支） | 升级 |
| 12-20 日 | 周日 | **资源中心四分区重构（EN/ZH）+ 旧版页入口补齐** | 结构 |
| 12-21 | 常规 | **新建 G1**：无图纸启动（Cluster A hub） | 新建 |
| 12-22 | 常规 | **新建 G2**：设计优化与用钢量 | 新建 |
| 12-23 | 常规 | **新建 G4**：材料清单完整性核查 | 新建 |
| 12-24 | 常规 | 蚕食裁决轮：供应商 / 安装 / 编号 三组互链与分工句 | 结构 |

排期原则：先补质量、再补缺口、最后动结构；结构轮不新建 URL，避免 sitemap 同时变动。

---

## 7. 明确不做

- 不为 24 个方向逐条建页（会与现有 20 页正面蚕食）。
- 不做"为什么报价差别大"独立页（已被 `quotation-reading-guide` 覆盖 70–80%）。
- 不为贸易商单建"没图纸怎么推进"（并入 G1）。
- 不合并旧版与新版页面（需 redirect，URL Freeze 禁止）。
- 不在文章里写用钢量节省百分比、价格区间、交期承诺（playbook 禁止编造）。
- 不改资源中心 URL、不新增分类路由页（只改页面内组织与锚点）。
