# WEB-GROWTH-02｜新版官网生产终验与 90 天商业增长专项综合报告

- 执行日期：2026-12-28（UTC+8）
- 最终状态：**WEB GROWTH BASELINE READY — COMMERCIAL OPTIMIZATION PREVIEW READY（PARTIAL：CRM 接收、Bing 完整 28 天、GA4 180 天及生产 GTM 变更待确认）**
- 生产站点：https://zhongsai-steelstructure.com/
- 生产版本：`main` = `5422f49`；Production = `e153936d-7457-4497-b6a3-b2c5a05ffa3d`
- 隔离工作区：`D:\zhongsai-worktrees\web-growth-02`（`feature/web-growth-02`，提交 `874f65d`）
- 最新隔离 Preview：https://613b7373.zhongsai-website-v2.pages.dev ；分支别名 https://preview-web-growth-02.zhongsai-website-v2.pages.dev
- 本轮只读生产：未 Push main、未部署 Production、未改生产 D1/R2/CRM、未发布生产 GTM、未改 DNS/邮箱/广告转化目标、未改智能设计台、未向生产提交测试询盘。

> 路径说明：任务书写作 `D:\zhongsai-website-v2`，实际主仓为 `D:\中赛钢构官网\zhongsai-website-v2`。本报告所有 Git/部署事实均在真实主仓与隔离 worktree 中核对。

---

## 0. 执行摘要

1. **生产基线和获客恢复修复已在正式站生效**：`21d9bb7`、`fdfd6c5` 不是当前 `main` 的 Git 祖先，但等价功能通过 `e5f99e0`、`3bdf2cc`、`99cc9dc`、`a226cd1` 进入 `main`；生产 `/en/steel-structure-quote/` 与 `/en/contact/`、`/zh/contact/` 已包含 `resetTurnstile`、`requiredContact` 与“at least one way to reach”规则。WA 号码已全站切换为 `wa.me/8613113270408`，抽样页 `waOld=0`。
2. **生产终验通过可访问性与响应式基础项**：18 个中英文关键页面真实浏览器桌面（1440×900）与手机（390×844）均无横向溢出、无 JS 异常、LOGO/语言切换/CTA/微信二维码/表单入口存在；抽样图片资源 HTTP 200。`/zh/tx-quote/` 为 `noindex, follow`（付费/专项落地页，保持现状）。
3. **A2 发现一项待业务确认的政策差异**：`/zh/tx-quote/` 当前显示“微信号（可选）”，联系规则是 WhatsApp/电话/邮箱/微信至少一种，并非“微信必填”。按任务要求未擅自统一修改，列入待批准事项。
4. **A4 已修复并验证**：`tests/visual-02b.test.mjs` 不再读取未跟踪的 `docs/WEB-EXPERIENCE-02B/evidence/project-card-map.json`，改为直接解析 `zh/steel-workshop` 的 `related-projects` 4 张卡片；干净 `git archive` 导出中执行 `npm test` = **26/26 PASS**。
5. **GSC 基线**：28 天（2026-11-29→12-26）152 点击 / 25,423 曝光 / CTR 0.598% / 均位 15.59；上一等长周期 131 / 18,872 / 0.694% / 15.38。曝光同比 +34.7%，点击仅 +16.0%，CTR 下滑，说明“曝光增长未转为点击”是当前首要问题。商业页面 74 个页面维度行合计 12 点击 / 3,311 曝光（上一周期 23 / 2,760）。
6. **GA4/GTM 真实状态**：生产 GTM 容器仍为 `326876399`，仅 2 个 tag（`__googtag` GA4 config、`__gaawe` `configurator_click`）；其余自定义事件由 `Analytics.astro` 直连 gtag 发送。抽样生产页仅发出 1 次 `page_view` collect，未观察到重复 `page_view`，但 GTM 与 `Analytics.astro` 各加载一次 `gtag/js`，存在重复初始化脆弱性。`project_form_start`、`contact_whatsapp_click` 等事件在 12 月上旬后明显断档；`configurator_click` 46 次中 33 次参数为 `(not set)`，且 43 次集中在 12-25，疑似内部/测试流量污染。详见第 4 节事件字典与待批准 GTM 变更清单。
7. **真实有效询盘基线**：D1 共 51 条，`test_record=0` 41 条、`test_record=1` 10 条，非测试且 webhook 成功 38 条。2026-12 非测试 3 条：12-07（Guinea，工业厂房，有图纸）、12-20（Malaysia，260 tonnes I-Beam，规划阶段，无图纸）、12-28（中国，`/zh/contact/`，工业厂房，有图纸）。12-20 记录真实存在于 D1，但业务员/CRM 是否已实际接收 `NOT VERIFIED`；12-28 记录是否为业务负责人本次接收测试 `NOT VERIFIED`；CRM 未访问，整体标 `PARTIAL`。
8. **首批 8 组中英文商业页面（16 页）已在 Preview 完成优化**：重写/修正 16 页 title/meta description；新增 `src/data/buyer-guides.ts` 与 `src/components/BuyerGuide.astro`，每页新增“3 个采购问题 + 3 条按项目阶段选择的下一步路径 + 3 个相关能力内链”，共新增 48 个上下文内链；未新增 URL、未改 canonical/hreflang/路由/表单。
9. **验证门禁**：Astrom build 384 页；`check-en-cjk` PASS；`seo:check`（sitemap 374、hreflang 374 对、0 dangling、0 wrong redirect）PASS；`npm test` 26/26 PASS（干净导出同样 PASS）；Preview 16 个商业页面 + 中英文联系页在桌面与手机端均显示 BuyerGuide、元数据、表单、新 WA，无横向溢出，`robots=noindex, follow`、`gtm=False`（Preview 正确隔离分析）。
10. **需要业务负责人批准才能进入生产的内容**：本报告与 Preview 改动合入 main、部署 Production、Push GitHub；生产 GTM 变更清单与 GA4 关键事件；`/zh/tx-quote/` 微信政策；12-28 D1 记录归类与 12-20 线索 CRM 对账。

---

## 1. 阶段 A：生产上线最终收口

### A1. 获客恢复修复是否已进入正式站

| 检查项 | 结论 | 证据 |
|---|---|---|
| `21d9bb7` 报价表单联系方式修复 | 不是 `main` 祖先，但等价功能已通过 `e5f99e0` 进入 `main` | `git merge-base --is-ancestor 21d9bb7 HEAD` = false；`git log -- src/components/QuoteFormLight.astro` 显示 `e5f99e0 fix(lead-form): QuoteFormLight contact rule - WeChat no longer mandatory, at-least-one of WhatsApp/phone/WeChat/email + enforce project type` |
| `fdfd6c5` Turnstile 失败后 Token 重置 | 不是 `main` 祖先，但功能已通过 `3bdf2cc` 进入 `main` | `3bdf2cc fix(lead-form): reset Turnstile token after failed submit on QuoteFormLight`；后有 `99cc9dc` 懒加载 Turnstile、`a226cd1` 内联脚本纯 JS 修复 |
| 生产页面实际代码 | 已生效 | 生产 `/en/steel-structure-quote/` HTML 同时出现 `requiredContact` 与 `resetTurnstile`；生产 `/en/contact/`、`/zh/contact/` 出现 `at least one way to reach` 规则文案 |
| 本次业务成功测试记录 | **PARTIAL / NOT VERIFIED** | 业务负责人已口头确认能收到询盘，未再提交生产测试；无法确认对应 Lead ID、实际接收渠道和收件人。D1 候选记录见第 3 节 `dcfc71bd…`，仅为时间/页面吻合的候选，不直接认定为该次测试 |

### A2. 联系方式政策与表单功能

- **英文联系/报价表单**：支持 Email、WhatsApp/电话、WeChat 至少一种；`/en/contact/` 与国家选择、图纸上传字段存在；生产 `/en/steel-structure-quote/` 含 Turnstile 失败重置逻辑。**符合“不强制微信、至少一种有效联系方式”原则。**
- **中文联系/报价表单**：`/zh/contact/` 与 `/en/contact/` 共用兼容规则（至少一种联系方式），字段含 email、phone、wechat、country、drawings；图纸上传 accept 支持 `.pdf,.dwg,.dxf,.jpg,.jpeg,.png,.xls,.xlsx`。
- **`/zh/tx-quote/` 海外华人专项表单**：生产实际内容为“微信号（可选）”，副标题“请留下 WhatsApp/电话、邮箱或微信号，我们24小时内联系您出报价”，即“至少一种联系方式”，**不是微信必填**。`robots=noindex, follow`，`hreflang=2`。按任务要求未统一修改；如业务确认该页必须微信必填，需单独批准后改页面/校验逻辑。
- **重试机制**：`QuoteFormLight` 历史提交链含 Turnstile reset；本轮未向生产提交任何新测试，因此未做生产端失败重试实测。隔离 Preview 表单使用同一源码，未配置生产收件 Webhook 测试。
- **风险备注**：`/en/steel-structure-quote/` title 使用 “Factory-Direct in 24h”，`/zh/tx-quote/` title 使用 “24小时工厂直供”，与品牌口径“禁止 own factory/自有工厂，使用 our manufacturing bases/中赛制造基地”存在潜在冲突；因不在首批 8 组和本轮禁止扩大改写范围，未改动，建议后续统一审核。

### A3. 正式站视觉与功能终验

**方法**：无头 Chrome（`block_analytics=True`，桌面 1440×900、手机 390×844），逐页步进滚动加载图片；另用只读 HEAD 检查 HTTP 状态；未提交任何表单或测试数据。证据：`tools/web-growth-02-data/production-qa.json`、`production-http-status.txt`、`screenshots/`。

| 检查范围 | 结果 |
|---|---|
| 18 个关键 URL HTTP 状态 | 全部 200（`/en/`、`/zh/`、`/en/steel-workshop/`、`/zh/steel-workshop/`、`/en/steel-warehouse/`、`/zh/steel-warehouse/`、`/en/engineering-design/`、`/zh/engineering-design/`、`/en/manufacturing-quality/`、`/zh/manufacturing-quality/`、`/en/projects/`、`/en/markets/malaysia/`、`/zh/markets/malaysia/`、`/en/contact/`、`/zh/contact/`、`/en/steel-structure-quote/`、`/zh/tx-quote/`、`/en/blog/steel-column-base-anchor-bolt-design-guide/`） |
| 中英文首页 | 导航、CTA、设计台入口、微信二维码、LOGO 可见；桌面/手机无横向溢出；无 JS 异常；`waNew=3`、`waOld=0` |
| 工业厂房、仓库、工程设计、制造与质量 | 表单 `#quote form` 存在；`requiredContact=True`；新 WA=3、旧 WA=0；微信二维码存在；无横向溢出；无 JS 异常 |
| 项目案例、国家市场（马来西亚中英文） | 正常渲染；国家页图片资源正常；新 WA=5、旧 WA=0；无溢出 |
| 联系页、英文报价页 | 表单/联系规则/图纸字段正常；`robots=index, follow`；canonical/hreflang 正常；新 WA=4、旧 WA=0 |
| 技术文章（锚栓设计指南） | 正常渲染、无 JS 异常、无横向溢出；此页面存在已知历史 meta/描述问题，列入后续修复但不属于首批 8 组 |
| 索引性 | 除 `/zh/tx-quote/`（设计为 `noindex, follow`）外，抽样页面均 `index, follow`，canonical 自指，配对页 hreflang=3（含 x-default） |
| 图片 | 抽样资源（如 `/images/manufacturing/real/workshop-overview-wide-9815.jpg`、`/images/design-tool/v2/exterior-1000.webp`、`/images/contact/wechat-qr-iris.png`、`/images/logo-zs-dark-bg.svg`）HEAD 均 200；快速程序化滚动时部分懒加载图未在采样窗口内完成解码，不视为缺图或 404 |
| 3D/动态交互 | 生产未执行会写入线索或触发转化的交互测试；首页与内页存在设计台/动态展示入口并正常渲染。完整视觉与交互验收在隔离 Preview 上进行（见第 13 节） |

**终验结论**：未发现生产 P0 级页面故障或索引事故；上线可访问性、SEO 基础标签、响应式、联系入口与 WhatsApp 更新正常。视觉与动态的细粒度验收受“不污染生产 GA4、不提交测试询盘”约束，标 `PARTIAL`。

### A4. 修复测试自包含性（已完成）

- 根因：`tests/visual-02b.test.mjs` 读取未跟踪文件 `docs/WEB-EXPERIENCE-02B/evidence/project-card-map.json`，干净克隆不存在。
- 修复：改为直接解析 `src/pages/zh/steel-workshop/index.astro` 的 `<section id="related-projects">`，校验 4 张 `.project-card` 的标题与图片一一对应（仍保留全部 4 组标题−图片断言，不删断言、不跳过）。
- 验证：`git archive` 导出到临时干净目录（确认 `docs/WEB-EXPERIENCE-02B/evidence/project-card-map.json` 不存在）后执行 `npm test`，**26/26 PASS**。

---

## 2. 阶段 B：获客数据基线

### B1. 口径与日期

- 发布节点：**2026-12-28**。
- 完整基线周期：**2026-11-29→2026-12-26（28 天）**；对比周期：**2026-11-01→2026-11-28（28 天）**。
- GSC/GA4 7 天：12-20→12-26；90 天：09-28→12-26；180 天：06-30→12-26。GA4 180 天不完整（见下）。
- 时区：GSC/GA4 API 日期按站点/Property 时区口径；D1 记录原始为 UTC。本报告将 D1 时间同时标注 UTC 与 UTC+8，避免跨日错位。
- 有效询盘口径：`test_record=0`、非内部测试、有项目需求信息、D1 持久化成功且可追溯接收状态；GA4 的 `generate_lead` 等事件只作为行为事件，不等同真实客户数。

### B2. 自然搜索（GSC，真实数据）

| 周期 | 点击 | 曝光 | CTR | 平均排名 | 对比周期点击/曝光/CTR/排名 |
|---|---:|---:|---:|---:|---|
| 7d（12-20→12-26） | 35 | 7,963 | 0.440% | 13.29 | 35 / 5,154 / 0.679% / 16.35 |
| 28d（11-29→12-26） | 152 | 25,423 | 0.598% | 15.59 | 131 / 18,872 / 0.694% / 15.38 |
| 90d（09-28→12-26） | 380 | 51,943 | 0.732% | 15.88 | 43 / 3,700 / 1.162% / 19.35（previous 实际仅约 37 天，GSC 历史边界） |
| 180d（06-30→12-26） | 423 | 55,643 | 0.760% | 16.11 | previous 0 行（无对比数据） |

- 28d 语言：EN 100 点击 / 16,940 曝光 / 0.590% / 均位 19.92；ZH 52 / 9,450 / 0.550% / 7.06（上一轮周报口径，保留两位；与本轮站点总曝光口径差异来自查询匿名化/维度汇总，不在不同维度间强行相加）。
- 28d 国家 Top（countries 维度）：`mys` 21 点击 / 903 曝光 / 2.33% / 11.53；`usa` 17 / 8,842 / 0.19% / 16.13；`ind` 16 / 1,673 / 0.96% / 9.46。美国曝光大但 CTR 极低，说明存在大量非商业/信息型曝光或标题不匹配。
- **商业页面页面维度汇总**（排除 `/en/blog/`、`/en/projects/`、首页与 `/resources/` 等 74 个页面行）：当前 12 点击 / 3,311 曝光；上一周期 23 / 2,760。曝光 +20.0%，点击 -47.8%，CTR 从约 0.83% 降到约 0.36%。页面维度行合计可能含匿名化查询造成的页面级重复，绝对数与站点级 25,423 不同，只用于同口径趋势比较。
- 28d 商业/技术查询样本（完整文件 `tools/web-growth-02-data/commercial-keywords.json`）：
  - `steel assembly marking` 537 曝光 / 0 点击 / 均位 24.4，落 `/en/blog/steel-structure-erection-marks-guide/`；
  - `steel detailing shop drawings` 137 / 0 / 84.9、`steel detailing fabrication drawings` 131 / 0 / 89.4、`steel detailing drawings` 120 / 0 / 80.3，全部落 `/en/blog/steel-structure-detailing-shop-drawings-guide/`，而商业页 `/en/services/structural-steel-detailing/` 28d 仅 29 曝光 / 1 点击 / 均位 32.7；
  - `steel structure for mining equipment in china` 23 / 0 / 26.2、`china steel structure for mining equipment` 19 / 0 / 17.1、`industrial steel structure for mining equipment` 16 / 0 / 16.6、`steel structure for mining equipment supplier` 12 / 0 / 14.9，落 `/en/steel-mining-factory/`；
  - `steel workshop` 14 / 0 / 24.5、`steel structure workshop` 13 / 0 / 29.7、`steel structure workshop manufacturer` 8 / 0 / 18.0，落 `/en/steel-workshop/`；
  - `logistics storage steel warehouse` 9 / 0 / 7.2、`...loading docks for industrial storage` 7 / 0 / 3.4，落 `/en/steel-warehouse/`；`steel warehouse` 5 / 0 / 29.6。
- 8–18 名机会词（28d，曝光≥3，已剔除 `(not set)`/噪声，31 词合计 205 曝光）：Top 为 `china steel structure for mining equipment` 19 曝光第 17.1、`industrial steel structure for mining equipment` 16 / 16.6、`guxin steel structures safety standards` 15 / 8.5、`datacenter steel` 15 / 11.1、`storage silo steel` 12 / 9.2、`steel and concrete design` 12 / 12.1、`steel structure for mining equipment supplier` 12 / 14.9、`steel structure workshop manufacturer` 8 / 18.0、`overseas custom steel structure` 5 / 12.8。完整 199 词 / 574 曝光清洗清单见 `tools/google-growth-data/reports/weekly-seo-2026-12-28.md`，该文件为上一周报输入，本轮未修改。

### B3. GA4 流量与转化基线

| 周期 | Sessions | Engaged | Engagement rate | Organic Search sessions | Direct sessions | AI Assistant sessions |
|---|---:|---:|---:|---:|---:|---:|
| 7d 当前 | 1,059 | 215 | 20.30% | 110 | 866 | 18 |
| 7d 上期 | 1,100 | 165 | 15.00% | 119 | 910 | — |
| 28d 当前 | 3,286 | 583 | 17.74% | 364 | 2,616 | 35 |
| 28d 上期 | 1,232 | 348 | 28.25% | 240 | 886 | 32 |
| 90d 当前 | 5,342 | 1,285 | 24.05% | 786 | 4,006 | 98 |
| 90d 上期 | 506 | 223 | 44.07% | 46 | 425 | 25 |
| 180d 当前 | 5,857 | 1,510 | 25.78% | 833 | 4,444 | 123 |

- 180d 数据仅约 110 天日粒度（该 Property 数据实际从 2026-09-08 起），`ga4-daily-180d.json` 只有 110 行；180 天完整对比 **不可用 / PARTIAL**。
- 28d `first_visit` 2,879 / 3,286 sessions（约 87.6%），Direct 占 79.6%，engaged rate 仅 17.74%；高 Direct + 高 first_visit + 低 engaged 组合提示存在内部访问、自动化/测试或归因缺失污染，**不能把 GA4 session 直接当真实客户数**。
- 28d 自定义事件关键值：`page_view` 5,545；`configurator_click` 46；`contact_whatsapp_click` 13；`project_form_start` 13；`form_start` 11；`contact_wechat_click` 5；`contact_email_copy` 2；`contact_facebook_click` 1；`drawing_upload` 1；`form_error` 1；`generate_lead` 1；`project_form_submit` 1；`contact_whatsapp_click` 在 12-11 后为 0。
- 12 月每日关键事件：`generate_lead`/`project_form_submit` 仅 12-07 各 1 次，之后为 0；`drawing_upload` 12-07=1；`form_error` 12-08=1；`project_form_start` 12-01→12-08 有约 10 次、12-09 起为 0；`form_start` 12-12 后仍有零星 1–5 次（12-17=5、12-28=3）；`configurator_click` 12-25=43、12-26=3、12-27=1、12-28=1；`contact_whatsapp_click` 12-02=2、12-03=2、12-05=1、12-08=5、12-09=1、12-10=1。12-28 当日已有部分事件，未纳入完整 28d 基线。

### B4. Bing Webmaster 基线

来源：`tools/google-growth-data/reports/bing-latest.json`（本轮运行 `python -m scripts.fetch_bing`，抓取于 2026-12-28 12:34:26，`bing-webmaster`；脚本返回 `rows=776`，当前周期查询行 376，快照 `reports/snapshots/2026-12-28_123426`）。

| 周期 | 点击 | 曝光 | CTR | 平均排名 | 数据天数 |
|---|---:|---:|---:|---:|---:|
| 28d（11-29→12-26） | 68 | 822 | 8.27% | 6.08 | 4 |
| previous 28d | 20 | 428 | 4.67% | 5.11 | 4 |

- Bing 数据为查询级、按周（周一）更新，**28 天窗口内只有 4 个有数据的天**，`data_coverage`：`first_day=2026-08-28`、`last_day=2026-12-25`；不能与 GSC/GA4 混算。
- Top 查询：`檩条` 152 曝光 / 0 点击 / 9.0 / 1 天；`钢檩条` 20 / 0 / 5.85 / 3 天；`purlins` 10 / 0 / 7.0 / 2 天；`purlin` 8 / 0 / 8.75 / 3 天；`steel structure design code` 7 / 0 / 7.57 / 3 天；`中赛钢构` 6 / 2 / 5.33；`钢结构深化加工图` 6 / 0 / 2.0；`pipe rack structure china` 5 / 0 / 4.0。周批次 12-04 11/136、12-11 13/171、12-18 18/189、12-25 26/326，近四周点击/曝光呈上升。
- 结论：Bing 体量小但 CTR 高、品牌与中文檩条词已有前 10 位；本轮已执行 `python -m scripts.fetch_bing` 成功，结果与 11:24 导出一致（68 点击 / 822 曝光 / 8.27% CTR），标 `PARTIAL（4 个数据日）`。

### B5. D1 真实询盘与 CRM 对账

只读查询命令：`npx wrangler d1 execute zhongsai-leads --remote --json --command "SELECT ..."`（仅 SELECT）。

- 总量：51 条；`test_record=0` 41 条；`test_record=1` 10 条；非测试且 `webhook_status=success` 38 条（即有 3 条非测试历史上 webhook 失败，与旧恢复报告“3 条真实线索 webhook HTTP 404 失败”一致）。
- 月度：2026-09 21 条（全非测试，webhook ok 19）；2026-10 21 条（非测试 11、测试 10、webhook ok 10）；2026-11 6 条（全非测试、webhook ok 6）；2026-12 3 条（全非测试、webhook ok 3）。
- 12 月明细：

| 时间（UTC / UTC+8） | Lead ID 前缀 | 语言/页面 | 国家/用途 | 图纸/阶段 | 标记与接收 |
|---|---|---|---|---|---|
| 2026-12-07 11:50:36 / 19:50 | `4a131fbd…` | EN / `/en/contact/` | Guinea / Industrial Factory & Workshop | 有图纸 / — | `test=0`，webhook success，`utm_source=chatgpt.com`；CRM/业务实际接收 **NOT VERIFIED** |
| 2026-12-20 00:59:47 / 08:59 | `1275987d…` | EN / `/en/contact/` | Malaysia / Other | 无图纸 / planning | `test=0`，webhook success，`utm_source=chatgpt.com`，message=`260 tonnes I-Beam`；CRM/业务实际接收 **NOT VERIFIED** |
| 2026-12-28 03:05:03 / 11:05 | `dcfc71bd…` | ZH / `/zh/contact/` | 中国 / 工业厂房与车间 | 有图纸 / drawing_in_progress | `test=0`，webhook success，turnstile_verified=1，`submission_status=complete`，`customer_type=工程公司/承包商`，message 空；**是否为业务负责人测试询盘 NOT VERIFIED** |

- **矛盾核对（12-20 有真实询盘 vs 12-11 后无新询盘）**：
  1. D1 确实存在 2026-12-20 00:59 UTC 的非测试记录 `1275987d…`，因此“12-20 存在真实询盘（提交记录）”成立。
  2. “12-11 后无新询盘”与可观测事件流吻合：GA4 `contact_whatsapp_click`、`generate_lead`、`project_form_submit` 在 12-11 后为 0，12 月 D1 在 12-08→12-19 无记录；但 D1 在 12-20 有一条提交，说明该说法只能理解为“12-11 后无经 GA4 归因的有效询盘事件”，不能表述为“12-11 后没有任何表单提交”。
  3. 统一口径后：**2026-12 非测试 D1 提交 = 3 条**（12-07、12-20、12-28 候选待确认）；**已由提交记录证实具备项目信息的真实项目线索 = 2 条**（12-07 有图纸、12-20 Malaysia 260 吨型钢）；**业务/CRM 实际接收确认 = 0 条**（未取得 CRM/邮箱/业务员回执）。
- **CRM**：本轮未获得 CRM API/导出权限，业务员真实接收未核查，整体标 `PARTIAL / NOT VERIFIED`。不得把 D1 记录数直接当“已接收有效客户数”。

### B6. 改版前基线看板（以 28 天完整期为准）

| 指标 | 改版前基线（11-29→12-26） | 数据源与备注 |
|---|---:|---|
| 自然搜索点击 | 152（28d） | GSC 站点级 |
| 商业页面自然搜索点击 | 12（74 个页面行汇总） | GSC 页面维度，排除博客/案例/首页/resources |
| 商业关键词曝光 | 商业页面 3,311（页面行汇总）；站点级 25,423 | GSC；查询级商业筛选见第 5 节 |
| 商业关键词 CTR | 商业页面汇总约 0.36%；站点级 0.598% | GSC |
| 目标国家自然流量 | GA4 Organic Search 364 sessions / 28d；GSC 国家点击 Top：Malaysia 21、USA 17、India 16 | GA4 渠道无国家交叉表；国家明细待后续拉取 |
| 有效项目询盘 | 2 条已证实 D1 真实项目提交（12-07、12-20）+ 1 条 12-28 待确认；CRM 接收未核实 | D1 只读 |
| 联系入口点击 | contact_whatsapp_click 13、contact_wechat_click 5、contact_email_copy 2、contact_facebook_click 1（28d） | GA4；存在断档，只作观测 |
| 表单开始 | project_form_start 13、form_start 11（28d） | GA4；口径重叠待统一 |
| 表单成功 | generate_lead 1、project_form_submit 1（28d） | GA4；不等于 D1 实际询盘数 |
| 表单失败 | form_error 1（28d） | GA4；样本过小 |
| 设计台入口点击 | configurator_click 46（28d；33 次无参数，43 次集中 12-25） | GA4；疑似测试污染，增长基线需清洗后重算 |
| D1 新增非测试询盘 | 2026-12：3 条（12-07、12-20、12-28 候选） | D1 |
| CRM 接收 | NOT VERIFIED | 缺少 CRM 权限/对账 |

---

## 3. 阶段 C：GA4 与 GTM 真实统计能力

### C1. 当前生产配置（实测）

- 生产页面加载 `GTM-KTPL3HPN`；`Analytics.astro` 另行加载一次 `gtag/js?id=G-KHMJM1QRCT`；GTM 内 `__googtag` 也配置 GA4 `G-KHMJM1QRCT`。
- 无头 Chrome 实测生产 `/en/steel-warehouse/`、`/en/steel-workshop/`：GA4 只发出 **1 次 `page_view` collect**（`tid=G-KHMJM1QRCT`、`en=page_view`、`_s=1`），未观察到重复 `page_view`；`window.__GA4_ALLOWED__=True`。
- 线上 GTM 容器版本实测 `326876399`，仅 2 个 tag：
  1. `__googtag`：GA4 config `G-KHMJM1QRCT`，`gtm.init` 触发（因此与直连 `Analytics.astro` 形成双加载源）。
  2. `__gaawe`：`configurator_click`，参数 `source_page`、`entry_position`、`page_language`、`destination`。
- GTM 未配置 `project_form_start`、`project_form_submit`、`generate_lead`、`form_error`、`drawing_upload`、`contact_whatsapp_click` 等 tag；这些事件全部依赖 `Analytics.astro` 直连 `gtag`。`trackEvent` 仅在 `window.__GA4_ALLOWED__ && typeof gtag==='function'` 时发送；`trackLeadConversion` 以 `lead_id` 去重后触发 `generate_lead`、`project_form_submit`，并按条件触发 `drawing_upload`。
- GA4 Property `553028259` 两个数据流：`中赛官网`（`G-KHMJM1QRCT`，`https://zhongsai-steelstructure.com`，创建 2026-09-08）与 `官方网站2`（`G-1JYNFF3SWQ`，`https://zs-steelstructure.com/`，创建 2026-12-10）。不要把第二数据流数据混入官网主口径。
- 自定义维度仅 4 个：`source_page`、`entry_position`、`page_language`、`destination`（均为 EVENT 级，服务 `configurator_click` 归因）。

### C2. 事件字典（真实事件数来自 `ga4-events-all.json` 与 `ga4-daily-events-dec.json`）

| 事件名 | 触发条件（代码/部署现状） | 主要参数 | 28d | 90d | 业务意义 | 关键事件建议 | 去重规则 |
|---|---|---|---:|---:|---|---|---|
| `page_view` | GA4 config 自动/`Analytics.astro` 初始化 | page_location 等 | 5,545 | 8,882 | 页面浏览 | 否 | 一次页面加载只发 1 次；实测未重复；后续统一 GTM 后仅保留单一 config |
| `configurator_click` | GTM `__gaawe` 监听设计台入口 dataLayer | source_page, entry_position, page_language, destination | 46 | 46 | 设计台兴趣点击 | 否（观察指标） | 每次点击 1 次；同 session 可多次；需过滤内部/测试；当前 33/46 参数缺失、12-25 单日 43 次疑似测试 |
| `project_form_start` | 项目表单首次填写/开始 | 表单/页面/语言（以现网实现为准） | 13 | 172 | 项目表单意向 | 否 | 每表单会话首次触发；12-09 后断档需核查 |
| `form_start` | 通用表单开始（另一套口径） | 表单标识 | 11 | 76 | 表单开始 | 否 | 与 `project_form_start` 口径重叠，需合并成单一事件；不可相加 |
| `drawing_upload` | 上传图纸动作/成功后触发 | 文件类型/项目字段 | 1 | 8 | 高意向信号 | 否（可作次级关键事件） | 每询盘/每上传会话一次；需与 `generate_lead` 关联 |
| `form_error` | 提交校验/网络/服务端失败 | 错误类型/字段 | 1 | 7 | 表单摩擦 | 否 | 每次失败尝试一次，允许重试多次；按提交尝试 ID 去重 |
| `project_form_submit` | 表单内提交动作（非最终线索） | 表单/项目字段 | 1 | 18 | 提交动作 | 否 | 每次提交尝试一次；不等于有效线索 |
| `generate_lead` | 后端确认有效线索后由 `trackLeadConversion` 触发 | lead_id 等 | 1 | 18 | 有效询盘转化 | **是（主关键事件）** | 以 `lead_id` 去重；测试/QA 排除；与 D1 `webhook_status=success` 对齐 |
| `contact_whatsapp_click` | 点击 WhatsApp 联系入口 | 页面/位置/语言 | 13 | 50 | 联系入口意向 | 否（可作微转化） | 每次点击一次；按 session+CTA 组合观测；12-11 后为 0 需排查事件部署 |
| `contact_wechat_click` | 点击微信入口/二维码 | 页面/位置 | 5 | 38 | 联系入口意向 | 否 | 每次点击一次 |
| `contact_email_copy` | 复制邮箱 | 页面/位置 | 2 | 2 | 联系意向 | 否 | 每次复制一次 |
| `contact_facebook_click` | 点击 Facebook 入口 | 页面/位置 | 1 | 1 | 社媒联系 | 否 | 每次点击一次 |
| `contact_email_click` / `phone_click` | 点击邮箱/电话入口（90d 口径） | 页面/位置 | 未进 28d Top | 11 / 28 | 联系入口意向 | 否 | 与 `contact_*` 命名并存，需统一 |
| `wechat_click` / `whatsapp_click` / `email_click` / `form_submit` / `qa_form_submit` | 旧版或 QA/重复命名 | 旧参数 | 0（28d 未进 Top） | 13 / 10 / 1 / 5 / 3 | 旧事件/QA 隔离 | 否；QA 永不进入关键事件 | 映射到新事件名后保留历史不回溯；后续禁发旧名 |

> 关键结论：**当前不能直接用 GA4 事件数判断真实客户数**。28d `generate_lead`/`project_form_submit` 各 1，而 D1 12 月非测试提交 3 条，二者不一致说明漏记/时间窗口/去重或测试隔离仍有问题；`project_form_start`（13）与 `form_start`（11）口径不同，不能相加当“表单开始次数”。

### C3. 已识别问题与根因判断

| 问题 | 证据 | 判断 |
|---|---|---|
| 自定义事件漏记 | 12-09 后 `project_form_start` 为 0；12-11 后 `contact_whatsapp_click` 为 0；12 月 `generate_lead` 仅 12-07 一次 | 生产页面模板/入口事件绑定/`__GA4_ALLOWED__` 条件或 GTM 依赖切换导致；需逐入口核查 dataLayer 与事件部署，不是“客户突然不点” |
| 同一页面重复初始化 GA4 风险 | 页面同时有 GTM `__googtag` 与 `Analytics.astro` 的 `gtag.js?id=G-KHMJM1QRCT`；实测只 1 次 page_view | 双加载是结构性风险；如未来同时触发 config 或重复加载，可能造成重复 page_view；应统一由 GTM 管理 |
| 设计台点击被误计为有效询盘 | 主要转化 `generate_lead` 与 `configurator_click` 独立；`configurator_click` 46 次中 33 次无参数、12-25 单日 43 次 | 目前无直接证据显示设计台点击计入 `generate_lead`，但事件参数缺失+测试污染会误导运营；必须清洗、内部流量排除 |
| 表单开始与真实会话混淆 | `project_form_start` 与 `form_start` 并存且计数不同（13 vs 11） | 两套事件口径重叠；统一为 `project_form_start`，`form_start` 作为旧事件停用/映射 |
| 内部测试污染 | 28d Direct 79.6%、first_visit 87.6%、`configurator_click` 12-25 单日 43 次 | 需 GA4 内部流量过滤、Preview `noindex+不加载 GTM`、测试记录 `test_record=1` 且不发关键事件 |
| 联系入口归因不完整 | `contact_whatsapp_click` 12-11 后为 0，而页面 WA 入口仍存在；`contact_*` 与 `wechat_click/whatsapp_click` 旧命名并存 | 部分入口未绑定新版事件或参数未传；需逐类入口回归测试 |
| UTM/归因缺口 | 12 月 D1 线索 `utm_source=chatgpt.com` 说明 UTM 有落库，但事件级归因不完整 | D1 的 UTM 捕获可保留；GA4 需统一 UTM 解析与首/末次归因说明 |
| Preview 隔离 | Preview 构建 `gtm=False`、`robots=noindex, follow`（本轮 18 页实测） | 隔离有效；生产访问验收使用 `block_analytics=True` 防污染 |

### C4. 统一由 GTM 管理分析事件的变更清单（待业务批准，未发布）

1. 在 GTM 容器创建新版本：保留单个 `__googtag`（GA4 config `G-KHMJM1QRCT`），增加所有自定义事件 tag（`configurator_click`、`contact_*`、`project_form_start`、`form_error`、`drawing_upload`、`generate_lead`、`project_form_submit`）与对应 dataLayer 触发器；变量命名统一 `event` 数据层字段。
2. 从 `Analytics.astro` 移除直连 `gtag/js` 与 `gtag('config')`，仅保留 dataLayer 推入与 `trackLeadConversion` 的 `lead_id` 去重桥接（或把转换事件改为 dataLayer push，由 GTM 转发）；`window.__GA4_ALLOWED__` 保留为隐私/同意控制。
3. 定义 GA4 关键事件：主关键事件 `generate_lead`（按 `lead_id` 去重）；次级关键事件 `drawing_upload`；`project_form_submit`、`form_start`、`configurator_click`、`contact_*` 仅作为非关键行为指标，不进入广告主要转化目标。
4. 配置 GA4 内部流量过滤（公司 IP/设备、`traffic_type=internal`）与测试隔离（QA 使用 `qa_form_submit`，不触发 `generate_lead`）；设置 `utm_source/medium/campaign/content/term` 解析说明。
5. 统一事件名与参数表（上表），停发旧名 `wechat_click`/`whatsapp_click`/`email_click`/`form_submit`；后台历史数据不改写。
6. 变更前在 GTM Preview + 隔离站点验证：`page_view` 每页 1 次、`generate_lead` 每次有效线索 1 次、所有联系入口点击有 `source_page/entry_position/page_language`；验证通过后由业务负责人批准发布并记录 GTM 版本号。
7. 不修改现有广告优化目标/主要转化设置；如后续要改，单独审批。

---

## 4. 阶段 D：商业关键词体系 2.0

### D1. 说明

- 下表的 GSC 曝光/点击/排名来自 28d（2026-11-29→12-26）真实数据；**搜索量列统一标 `UNKNOWN`**，因为 GSC 不提供关键词搜索量，Bing 仅提供站点曝光且 4 个数据日，不能用工具估算值冒充真实搜索量。
- 目标国家列为“运营目标/页面面向市场”，不是查询级国家实测（未拉取 query×country 交叉表，标 `PARTIAL`）。
- 优先级按“影响 × 商业价值 ÷ 难度”初评：P0 立即改、P1 本月、P2 观察/择机、P3 needs_more_data。

### D2. 六类需求阶段关键词矩阵（真实 GSC 样本 + 研究候选）

| 阶段 | 关键词/研究方向 | 来源 | 意图 | 当前曝光/点击/排名（28d） | 目标国家/市场 | 对应页面 | 现有内容 | 商业价值 | 搜索量 | 优先级 |
|---|---|---|---|---:|---|---|---|---|---|---|
| 1 寻找供应商 | steel structure workshop manufacturer | GSC | 找中国厂房制造商 | 8 / 0 / 18.0 | 全球/东南亚 | `/en/steel-workshop/` | 产品页+新增 BuyerGuide | 高 | UNKNOWN | P1（补证言/产能证据+内链） |
| 1 | steel structure for mining equipment supplier | GSC | 矿业钢结构供应商 | 12 / 0 / 14.9 | 矿业国家 | `/en/steel-mining-factory/` | 矿业产品页 | 高 | UNKNOWN | P1 |
| 1 | china steel structure for mining equipment | GSC | 中国采购 | 19 / 0 / 17.1 | 英语市场 | `/en/steel-mining-factory/` | 同上 | 高 | UNKNOWN | P1（8–18 边缘，优先） |
| 1 | industrial steel structure for mining equipment | GSC | 工业矿业结构 | 16 / 0 / 16.6 | 英语市场 | `/en/steel-mining-factory/` | 同上 | 高 | UNKNOWN | P1 |
| 1 | structural steel supplier singapore | GSC | 新加坡供应商 | 5 / 0 / 84.8 | 新加坡 | `/en/markets/singapore/` | 国家页 | 中高 | UNKNOWN | P2（排名过远，needs_more_data） |
| 1 | Steel structure manufacturer China / Structural steel fabricator China / Steel building supplier / Prefabricated steel building manufacturer / Steel structure exporter / Industrial steel structure manufacturer | 待研究（竞品/关键词工具） | 供应商发现 | UNKNOWN | 全球 | 对应产品页与 About/Manufacturing | 已有页面但未取得查询级数据 | 高 | UNKNOWN | P2（先建监测，不新建页） |
| 2 确定方案 | steel workshop | GSC | 厂房方案 | 14 / 0 / 24.5 | 英语市场 | `/en/steel-workshop/` | 产品页+BuyerGuide | 高 | UNKNOWN | P1 |
| 2 | steel structure workshop | GSC | 钢结构厂房 | 13 / 0 / 29.7 | 英语市场 | `/en/steel-workshop/` | 同上 | 高 | UNKNOWN | P1 |
| 2 | warehouse steel solutions | GSC | 仓储方案 | 4 / 0 / 14.2 | 英语市场 | `/en/steel-warehouse/` | 产品页+BuyerGuide | 中高 | UNKNOWN | P2 |
| 2 | commercial farming steel livestock rebar | GSC | 养殖方案 | 4 / 0 / 8.0 | 农业市场 | `/en/agricultural-steel-buildings/` | 产品页+BuyerGuide | 中 | UNKNOWN | P2 |
| 2 | Steel factory building design / Steel warehouse design / Industrial building design / Steel building layout / Factory building planner / Steel warehouse configurator | 待研究 | 设计/规划工具意图 | UNKNOWN | 全球 | DesignToolPromo / configurator / project-planning | 已有设计台与规划页 | 高 | UNKNOWN | P1（G 专项） |
| 3 采购预算 | steel structure building cost / steel warehouse cost / steel factory building price / steel structure quotation / Import steel buildings from China | 待研究 | 预算/比价 | GSC 查询级被匿名化或样本不足；现有造价文章有历史曝光但本月未进入查询 Top | 全球 | 造价博客 + `/en/steel-warehouse/`、`/en/steel-workshop/`、`/en/steel-structure-quote/` | 有 `steel-warehouse-cost-complete-guide`、`steel-workshop-cost-factory-building-price`、`import-steel-from-china-cost` 等 | 高 | UNKNOWN | P2（needs_more_data；不编造成本数字） |
| 3 | logistics storage steel warehouse | GSC | 物流仓储采购 | 9 / 0 / 7.2 | 物流项目 | `/en/steel-warehouse/` | 已优化 meta | 高 | UNKNOWN | P1（前 10 边缘，强化装卸月台/物流证据） |
| 3 | logistics distribution center steel structure warehouse building construction with loading docks for industrial storage | GSC | 长尾采购 | 7 / 0 / 3.4 | 物流项目 | `/en/steel-warehouse/` | 同上 | 高 | UNKNOWN | P1（前 3 位，CTR 0 需查标题/摘要匹配） |
| 4 图纸深化 | steel detailing shop drawings | GSC | 深化加工图服务 | 137 / 0 / 84.9 | 英语市场 | 当前落 `/en/blog/steel-structure-detailing-shop-drawings-guide/`；目标商业页 `/en/services/structural-steel-detailing/` | 博客强、商业页弱 | 高 | UNKNOWN | P0（商业页承接与内链，见阶段 E） |
| 4 | steel detailing fabrication drawings | GSC | 加工图 | 131 / 0 / 89.4 | 英语市场 | 同上 | 同上 | 高 | UNKNOWN | P0 |
| 4 | steel detailing drawings | GSC | 深化图纸 | 120 / 0 / 80.3 | 英语市场 | 同上 | 同上 | 高 | UNKNOWN | P0 |
| 4 | structural detailing services | GSC | 深化服务 | 10 / 0 / 82.7 | 英语市场 | `/en/services/structural-steel-detailing/` | 商业服务页 | 高 | UNKNOWN | P1（新增内链后观察） |
| 4 | Structural steel detailing / Steel fabrication shop drawings / Custom structural steel fabrication / Steel structure fabrication from drawings / Structural steel BOQ quotation | 待研究 | 专业采购/深化 | UNKNOWN | 全球 | detailing/custom-engineering/engineering-design | 有服务页+BuyerGuide | 高 | UNKNOWN | P1 |
| 5 具体用途 | steel structure for mining equipment in china | GSC | 矿业设备钢结构 | 23 / 0 / 26.2 | 矿业国家 | `/en/steel-mining-factory/` | 矿业产品页+BuyerGuide | 高 | UNKNOWN | P1 |
| 5 | what is steel structure for mining equipment | GSC | 信息调研 | 27 / 0 / 20.2 | 矿业国家 | `/en/blog/mining-equipment-steel-structure-guide/` | 矿业博客 | 中 | UNKNOWN | P2（信息意图→产品页 CTA） |
| 5 | china mining pipe rack | GSC | 矿业管廊 | 4 / 0 / 11.5 | 矿业国家 | `/en/steel-mining-factory/` | 产品页+BuyerGuide | 高 | UNKNOWN | P2（样本小） |
| 5 | steel structure for mining equipment exporter | GSC | 出口商 | 10 / 0 / 40.9 | 矿业国家 | `/en/steel-mining-factory/` | 同上 | 高 | UNKNOWN | P2 |
| 5 | Industrial factory / Warehouse & logistics / Commercial buildings / Agricultural buildings / Mining steel structure / Industrial mezzanine platform / Transportation & custom engineering | 待研究 | 按建筑用途采购 | UNKNOWN | 全球 | 对应 7 个用途产品页 | 已有页面与 BuyerGuide | 高 | UNKNOWN | P1（逐个补应用证据） |
| 6 国家市场 | Malaysia / Indonesia / Thailand / Vietnam / Hong Kong / Australia / Middle East / Africa / Latin America | 待研究；当前 GSC 国家点击 Top：Malaysia 21、USA 17、India 16；Bing 有 `jiangsu steel structure exporter australia nz certified` 等 | 海外本地采购 | 国家页多为 UNKNOWN/低样本；`/en/markets/malaysia/` 本次未进 28d 商业页 Top | 目标国家 | `/en/markets/*`、`/zh/markets/*` | 已有国家页，部分内容偏薄 | 高 | UNKNOWN | P2（先补马来西亚/印尼/沙特当地采购信息，不批量新建页） |

### D3. 8–18 名机会词 Top 动作建议（来自 28d 真实数据）

| 查询词 | 曝光/点击/排名 | 页面 | 可执行动作 | 优先级 |
|---|---|---|---|---|
| china steel structure for mining equipment | 19 / 0 / 17.1 | `/en/steel-mining-factory/` | 已在 Preview 增加 BuyerGuide（不含图纸也能开始、成本驱动、设计与合规责任），继续在正文补“中国采购→图纸/BOQ→检验→装柜”段落；从 `/en/blog/mining-equipment-steel-structure-guide/` 与 `/en/engineering-design/` 加内链；外链选矿业/散料设备行业目录或展会资讯页，不买链接 | P1 |
| industrial steel structure for mining equipment | 16 / 0 / 16.6 | 同上 | 同一段落覆盖“mining equipment steel structure”，增加设备平台/输送廊道/BOM 清单；保持单一主词，不新开页 | P1 |
| guxin steel structures safety standards | 15 / 0 / 8.5 | `/en/blog/steel-structure-design-standards-guide` | 已近前 10 但 CTR 0：正文补“Guxin/体系标准适用范围”澄清与引用真实标准；标题/摘要测试品牌+标准词；needs_more_data（疑似品牌词噪声） | P3 |
| datacenter steel | 15 / 0 / 11.1 | `/en/blog/data-center-steel-structure-guide/` | 补数据中心钢结构荷载/防火/建造周期段落；从 `/en/steel-warehouse/` 或工程页加内链；外链选数据中心建设媒体 | P2 |
| storage silo steel / industrial steel silos | 12 / 0 / 9.2；4 / 0 / 9.0 | `/en/blog/steel-storage-silo-guide/` | 已在 8–10 位但 0 点击：补“silo 与 steel building 的边界/中赛能做哪些钢结构”CTA；避免把筒仓主体虚构成中赛能力 | P2 |
| steel structure for mining equipment supplier | 12 / 0 / 14.9 | `/en/steel-mining-factory/` | 强化 supplier/exporter 资质、制造基地、出口国家证据；来自工程页与案例页内链 | P1 |
| steel structure workshop manufacturer | 8 / 0 / 18.0 | `/en/steel-workshop/` | 新增 BuyerGuide 已覆盖；补制造业客户案例与制造/装柜证据，title 已前置 Manufacturer in China | P1 |
| overseas custom steel structure | 5 / 0 / 12.8 | `/en/products/custom-engineering/` | meta 已更新；补“custom fabrication from drawings”流程和图纸清单；从 detailing 服务页互链 | P2 |

**外链策略**：结合现有 `docs/link-building` 台账（本轮未修改），优先行业目录、商会/展会、真实项目合作方引用、可核验的工程媒体；禁止批量低质目录和虚假背书。8–18 名机会词单期曝光小（多数 <20），P3/needs_more_data 优先观察，不因单期波动大改页面。

---

## 5. 阶段 E：页面与商业关键词承接地图

| 页面组 | 主职责 | 主要意图/主词 | 现有承接与问题 | 本轮/后续动作 |
|---|---|---|---|---|
| 首页 EN/ZH | 品牌实体 + 信任入口 | 中赛钢构 / ZhongSai Steel Structure | 品牌词点击正常（ZH 官网 28d 81 曝光/13 点击/6.6）；设计台入口多但点击归因缺失 | 保持；G 阶段规范设计台事件与入口层级 |
| 工业厂房 EN/ZH | 产品/解决方案 | steel workshop / 钢结构厂房 | 28d EN 211 曝光/0/15.2；ZH 100/0/5.9；EN 查询多在 24–30 位；page 0 点击但均位 15.2（非纯标题问题） | Preview：重写 meta、新增 3 问 3 步 BuyerGuide、3 个相关内链；后续补真实厂房案例与起重/工艺布局证据 |
| 钢结构仓库 EN/ZH | 产品/解决方案 | steel warehouse / logistics warehouse | EN 310 曝光/0/12.0，含第 3 位长尾物流查询但 0 点击；ZH 49/0/6.3 | Preview 已优化 meta + BuyerGuide；P1 针对物流月台/仓储布局补正文与案例；该页是当前最大商业机会页 |
| 农业养殖 EN/ZH | 建筑解决方案 | agricultural steel buildings / poultry house | EN 253 曝光/1 点击/8.3（前 10 低 CTR）；ZH 93/1/7.0 | Preview 更新 meta（Poultry & Livestock）+ BuyerGuide（气候/卫生/防腐）；后续补真实养殖项目方案（不虚构参数） |
| 矿业钢结构 EN/ZH | 建筑解决方案 | mining equipment steel structure | EN 139 曝光/1/25.4；查询多 16–26 位；ZH 17/0/7.3；商业价值高 | Preview 更新 meta + BuyerGuide；P1 强化 mining/supplier/exporter 与管廊/平台内容；从矿业博客加内链 |
| 工程设计 EN/ZH | 服务/技术采购 | steel structure design / detailing | EN 65 曝光/0/16.5；ZH 54/0/9.5；设计意图强 | Preview 修 meta 截断 + BuyerGuide（从已有图纸/无图纸开始）+ 内链到深化服务 |
| 制造与质量 EN/ZH | 制造信任/供应商审核 | manufacturing quality control | EN 31 曝光/0/7.1；ZH 24/0/8.2；信任页但曝光偏小 | Preview 重写 meta + BuyerGuide（图纸评审/焊接/检验/包装）；从所有产品页/案例页补内链；认证持有人关系按第 8 节标注 |
| 定制工程 EN/ZH | 采购/按图加工 | custom structural steel fabrication | EN 74 曝光/1/11.2；ZH 26/0/7.8 | Preview 重写 meta + BuyerGuide（图纸/BOQ/可行性评审）+ 内链到 detailing/engineering |
| 深化服务 EN/ZH | 专业服务/加工图 | structural steel detailing | EN 29 曝光/1/32.7、ZH 37 曝光/0/5.3；**严重问题：高曝光 detailing 查询（106–137 曝光）全落博客页，商业服务页未承接** | Preview 重写 meta + BuyerGuide + 从 engineering/manufacturing 页新增定向内链；后续在博客页增加明确“Shop drawings service”商业 CTA（不删博客、不改 URL） |
| 博客技术文章（detailing/erection marks 等） | 技术知识/信息意图 | steel detailing drawings / steel assembly marking | 122 篇 EN 博客；detailing 博客排名 55–90 位却占据商业词曝光；`steel assembly marking` 双页竞争：match-marks 276 曝光/0/4.38 vs erection-marks 951/2/22.92（上一周报口径） | 保留历史页；P1 在 detailing 博客补商业服务 CTA 与内链；P2 评估 `steel assembly marking` 双页 canonical/内容分工（需单独批准，不在本轮改 URL） |
| 国家市场页 | 海外本地采购 | country + steel structure supplier | 马来西亚中英文正常；新加坡 query 排名 84.8；坦桑尼亚 90d 75/9/11.8、印尼 43/3/12.8、沙特 35/2/27.9（90d 口径）；多数国家页缺当地采购流程/物流/法规表述 | 不批量新建国家页；优先马来西亚/印尼/沙特补“当地规范/运输/安装衔接 depends on local code”与案例；避免虚假本地地址 |
| 资源/方案中心 | 内容聚合/内链枢纽 | steel structure resources | `/en/resources/` 233 曝光/0/27.8；`/zh/resources/` 205/2/11.8 | 作为博客→商业页内链枢纽，补“按采购阶段”导航；不做关键词堆砌 |
| 案例页 | 工程证明 | steel structure projects | 项目详情页曾出现坏 description（`ZhongSai\``、`-`），本轮未改 | 单独修复批次（P1）：修 3 个项目页坏 meta；用真实案例反哺产品页信任块 |
| 联系/报价页 | 询盘转化 | contact / quote | EN `/en/contact/` 27 曝光/7.8；ZH `/zh/contact/` 37/7.7；`/zh/tx-quote` noindex | 不改路由/表单结构；C 阶段统一事件；A2 政策待确认 |
| 智能设计台入口 | 获客工具 | steel warehouse configurator 等 | 入口主要在首页 hero/nav；产品页 promo 有但 GA4 归因无点击（33/46 无参数） | G 阶段：增加产品/国家/文章页“无图纸”场景 CTA，但只使用已确认语言与参数，不新建独立设计系统 |

**承接判断**：
- 最严重的意图抢占是 **detailing 技术博客抢占商业深化服务页**；不删除历史 SEO 页面、不改 slug，采用“博客保留信息意图 + 商业 CTA + 商业服务页承接服务意图”的分工。
- 多个商业页并非标题问题而是排名靠后（EN 厂房 15.2、矿业 25.4、资源 27.8、安装指导 51.4）；按 CTR 评估纪律，**排名 >10 的页面优先做排名/内容/内链，不把低 CTR 主要归因于标题**。
- 中文核心页（`/zh/steel-workshop/` 5.9、`/zh/steel-warehouse/` 6.3、`/zh/agricultural/` 7.0）已在前 10 但 CTR 极低，属于“排名尚可但标题/摘要与搜索意图匹配弱”，本轮已同步改中文 meta，需观察 28 天。

---

## 6. 阶段 F：首批 8 组中英文商业页面优化结果（隔离 Preview）

### F1. 选页依据

覆盖“工业厂房、钢结构仓库、农业养殖、矿业钢结构、工程设计、制造质量、定制工程、深化服务”8 组高商业价值页面；每组中英文成对。入选依据：GSC 有曝光但 0/低点击（仓库 310 曝光 0 点击、厂房 211 曝光 0 点击、农业 253 曝光 1 点击、矿业 139 曝光 1 点击）；或高商业价值但内容/内链弱（深化服务 29/37 曝光且被博客抢占）；或存在明显 meta 缺陷（`en/engineering-design` 截断、`zh/steel-mining-factory`/`zh/engineering-design` 160 字长描述）。

### F2. 优化内容（全部已实现于 `feature/web-growth-02` 提交 `874f65d`）

1. **Meta 体系**：修复截断（省略号结尾）、清除 160 字正文式 description、补 CTA（Send drawings / 发送图纸获取评估）与主词前置；中英文各 8 页，共 16 页。
2. **买家下一步模块（BuyerGuide）**：每页新增一个“下一步行动”section：
   - 3 个采购常见问题卡：聚焦“没有完整图纸能否报价”“成本/方案由什么决定”“设计与当地合规谁负责”等真实决策问题；
   - 3 条按客户阶段选择的路径（有完整图纸/有初步想法/只有场地或用途），不同路径给不同 CTA，不统一“获取报价”；
   - 3 个相关能力内链，共 48 个上下文内链，重点补强 `/en/services/structural-steel-detailing/`、`/zh/services/structural-steel-detailing/`、工程设计与制造质量页。
3. **工程参数口径**：BuyerGuide 中成本、设计、合规相关表述统一写“depends on drawings/loads/local code/use/crane/corrosion/fire/transport”或中文等价口径，不给无依据尺寸/单价/认证承诺。
4. **不改动**：URL、canonical、hreflang、路由、表单、API、CSS 全局设计、图片与历史 SEO 页面。

### F3. 每组优化前后对照与业务承接

| 组 | 页面（EN/ZH） | 基线（28d，EN/ZH 曝光/点击/均位） | 主关键词/意图 | 目标客户与购买动机/阶段 | 中赛能力与信任证据 | 优化前缺口 | 本轮改动（前后差异） | CTA 与下一步 | 优先级 |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `/en/steel-workshop/`、`/zh/steel-workshop/` | 211/0/15.2；100/0/5.9 | steel workshop / 钢结构厂房；找制造商/方案 | 制造企业主、总包、贸易商；有场地/工艺需求，规划或比价阶段 | 20 年钢结构、15 年出口、年产 10 万吨、300+ 工人、CE EN 1090 / CSA CWB / CIDB、40+ 国家 | EN meta 截断；无“无图纸/比价”分流；无问答；排名 15 位 | EN title 前置 `Steel Structure Workshop Manufacturer in China`，新 desc 151 字符含动作；ZH 保留主词优化 desc；新增 3 问 3 步 + 内链工程/制造/出口 | 有图纸→发送图纸评估；无图纸→发送用途尺寸/设计台；比价→制造与质量证据 | P1 |
| 2 | `/en/steel-warehouse/`、`/zh/steel-warehouse/` | 310/0/12.0；49/0/6.3 | steel warehouse / 钢结构仓库；物流仓储方案 | 物流地产、电商仓储、制造企业；规划/预算阶段 | 同上；仓库适用物流中心、配送仓库、带行车仓储 | EN meta 截断；最大曝光页 0 点击；物流长尾第 3 位但 0 CTR；无月台/仓储流程问答 | EN title 前置 `Steel Structure Warehouse Manufacturer in China`，新 desc 含 layout review/export packing；ZH 优化 desc；BuyerGuide 覆盖无图纸、成本、布局；内链工程/制造/出口 | 物流项目→发送尺寸/图纸；需要布局→工程评审；出口→装柜计划 | P0（曝光最高） |
| 3 | `/en/agricultural-steel-buildings/`、`/zh/agricultural-steel-buildings/` | 253/1/8.3；93/1/7.0 | agricultural steel buildings / poultry & livestock；养殖场方案 | 养殖企业、农业工程商；规划或扩建阶段 | 农业/养殖钢结构方案（家禽、牛舍、猪场、农场仓储） | 处于前 10 但 CTR 极低；Title 未突出 poultry/livestock；缺气候/卫生/防腐问答 | EN title 含 `Poultry & Livestock`；中英文 desc 补气候、通风、保温、防腐与行动；BuyerGuide 覆盖热带气候、防腐方案、报价前问题；内链厂房/制造/出口 | 场地尺寸+用途→方案建议；需要养殖布局→工程评审 | P1 |
| 4 | `/en/steel-mining-factory/`、`/zh/steel-mining-factory/` | 139/1/25.4；17/0/7.3 | mining equipment steel structure / 矿业与重工业钢结构 | 矿业 EPC、工业总包、矿业业主；项目前期/图纸阶段 | 矿业厂房、加工设施、输送系统、设备平台；按项目图纸与适用规范 | EN 排名 25.4；ZH desc 为 160 字正文且无 CTA；核心词 supplier/exporter 均 14–41 位 | EN title 升级 `Mining & Heavy Industry`；ZH desc 改为 60–70 字 meta；BuyerGuide 覆盖无图纸、设备布局/成本、设计合规；内链工程/制造/出口 | 有图纸/BOQ→技术评审；只有设备布置→发送用途；出口→装柜/检验 | P1 |
| 5 | `/en/engineering-design/`、`/zh/engineering-design/` | 65/0/16.5；54/0/9.5 | steel structure design & detailing / 钢结构设计与深化 | 已有初步图纸或方案的业主/总包；设计深化阶段 | 图纸审核、结构协调、加工图深化、节点详图、制造文档衔接 | EN meta 截断；ZH desc 160 字且 title 过长；无“已有图纸 vs 无图纸”路径 | EN title `Design & Detailing Services`；中英文 desc 60–70 字，加 CTA；BuyerGuide 3 问 3 步；新增内链至深化服务/定制制造/项目规划 | 发送图纸或项目简报→技术评审；无图纸→项目规划/设计台 | P1 |
| 6 | `/en/manufacturing-quality/`、`/zh/manufacturing-quality/` | 31/0/7.1；24/0/8.2 | manufacturing & quality control / 制造与质量控制 | 需要审核供应商能力、质量计划的海外总包/业主；定标/验厂阶段 | 图纸评审、切割、焊接、尺寸检验、涂层、编号、出口包装；认证持有人关系见第 8 节 | EN/ZH 曝光偏小，desc 缺 CTA；有曝光排名 7–8 但 0 点击；无“如何验厂/资料核对”下一步 | EN/ZH desc 改为 60–70 字，列制造工序与 Send drawings；BuyerGuide 3 问 3 步（含 ITP/焊缝/包装）；内链深化/定制/案例 | 发送图纸→制造评审；验厂/质量计划→质量文件清单；看案例→项目页 | P1 |
| 7 | `/en/products/custom-engineering/`、`/zh/products/custom-engineering/` | 74/1/11.2；26/0/7.8 | custom structural steel fabrication / 按图定制加工 | 有图纸/BOQ 的海外总包、设备商、贸易商；采购/比价阶段 | 按图加工钢梁、钢柱、桁架及定制构件；包装装柜出口 | EN desc 过于泛泛；ZH 缺“图纸/BOQ 评估”与深化服务互链；内链偏少（此前 19 处） | EN title 保留并优化 desc（feasibility review/itemized pricing/QC/export packing）；ZH desc 补按图纸/深化图/BOQ 加工范围；BuyerGuide + 内链工程/深化/制造 | 发送图纸或 BOQ→可行性评审与分项报价；只有构件清单→深化/工程评审 | P2 |
| 8 | `/en/services/structural-steel-detailing/`、`/zh/services/structural-steel-detailing/` | 29/1/32.7；37/0/5.3 | structural steel detailing & shop drawings / 钢结构深化加工图 | 需要加工图/深化服务的钢结构加工厂、总包、设计方；施工图完成后阶段 | 依据批准结构设计提供加工图、制造图、构件与节点详图、图纸审核协调、构件编号 | 商业服务页排名 32.7，高曝光 detailing 查询（106–137 曝光）落博客；内链仅 4/3 处；ZH title 过长 | EN title 明确 `Detailing & Shop Drawings`；ZH title 缩短为 26 字；中英文 desc 补范围与 Send drawings；BuyerGuide；从工程设计与制造质量页新增定向内链 | 发送图纸包→深化范围评估；需要加工图→发图纸；需要制造→定制加工页 | P1 |

### F4. 16 页 Meta 修改清单

| 页面 | 新 title（字符数） | 新 description 要点（长度） |
|---|---|---|
| en/steel-workshop | Steel Structure Workshop Manufacturer in China \| ZhongSai（57） | 制造/加工/行车厂房；图纸或尺寸→工程评审、分项报价、出口交付（158） |
| en/steel-warehouse | Steel Structure Warehouse Manufacturer in China \| ZhongSai（58） | 物流/仓储/行车；图纸或尺寸→布局评审、分项报价、出口包装（151） |
| en/agricultural-steel-buildings | Agricultural Steel Buildings \| Poultry & Livestock \| ZhongSai（61） | 家禽舍、牛舍、猪场、农场仓储；尺寸用途→布局选项、报价、出口计划（155） |
| en/steel-mining-factory | Steel Structures for Mining & Heavy Industry \| ZhongSai（55） | 矿业厂房、输送廊道、管廊、设备平台；图纸/BOQ→工程评审与分项报价（159） |
| en/engineering-design | Steel Structure Design & Detailing Services \| ZhongSai（54） | 设计、图纸审核、加工图深化；图纸或简报→技术评审（157） |
| en/manufacturing-quality | Steel Structure Manufacturing & Quality Control \| ZhongSai（58） | 图纸评审、下料、焊接、尺寸、涂层、编号、包装；Send drawings（157） |
| en/products/custom-engineering | Custom Structural Steel Fabrication in China \| ZhongSai（55） | 按图定制；图纸/BOQ→可行性、分项报价、QC、出口包装（158） |
| en/services/structural-steel-detailing | Structural Steel Detailing & Shop Drawings \| ZhongSai（53） | 加工图、节点详图、图纸审核协调、编号；Send drawings（154） |
| zh/steel-workshop | 钢结构厂房厂家｜工业厂房设计、制造与出口｜中赛钢构（25） | 设计深化、制造、装柜出口、安装技术指导；发送图纸/尺寸（68） |
| zh/steel-warehouse | 钢结构仓库厂家｜物流仓储建筑设计、制造与出口｜中赛钢构（27） | 物流中心/配送仓库/带行车仓储；发送图纸/尺寸获取评估（68） |
| zh/agricultural-steel-buildings | 农业与养殖钢结构｜家禽、牛舍及农场建筑｜中赛钢构（24） | 家禽场/牛舍/猪场/农场仓储；气候、通风、保温、防腐；发送尺寸用途（66） |
| zh/steel-mining-factory | 矿业与重工业钢结构｜设计深化、制造与出口｜中赛钢构（25） | 替换原 160 字正文式描述；矿业加工、输送廊道、设备平台、管廊；发图纸/BOQ（67） |
| zh/engineering-design | 钢结构设计与深化｜加工图与工程技术支持｜中赛钢构（24） | 替换原 160 字正文式描述；图纸审核、结构协调、加工图、节点详图；发图纸或简报（60） |
| zh/manufacturing-quality | 钢结构制造与质量控制｜出口项目加工与检验｜中赛钢构（25） | 图纸评审、下料、组立焊接、尺寸检验、表面处理、编号、出口包装（65） |
| zh/products/custom-engineering | 海外项目钢结构按图加工与定制制造 \| 中赛钢构（23） | 按图纸/深化图/BOQ 加工钢梁、钢柱、桁架及定制构件；包装装柜；发图纸/BOQ（78） |
| zh/services/structural-steel-detailing | 钢结构深化设计｜加工图、节点详图与图纸审核｜中赛钢构（26） | 依据批准结构设计提供加工图、制造图、构件节点详图、审核协调、构件编号（65） |

### F5. 优化结果定义

- 本轮“优化结果”是**隔离 Preview 中已实现并通过构建/SEO/测试/真实浏览器检查的页面改动**；尚未发布生产，因此没有 28 天后排名/CTR 结果。上线后按 90 天考核表观察 7/28/56/90 天。
- 预期机制：修复截断与低质 meta 提升前 10 页（仓库、农业、制造质量）的 SERP 摘要匹配；BuyerGuide 为高曝光低点击但排名 12–25 的页面补“无图纸/有图纸/比价”分流与内链，提升停留/转化路径，不直接承诺排名增长。

---

## 7. 阶段 G：智能设计台商业增长方案

### G1. 定位与边界

- 官网仍以钢结构制造与出口为核心定位；智能设计台是差异化获客工具，**不替代已有图纸客户直接询价路径，不改独立智能设计系统，不新增未交付功能宣传**。
- 只使用已确认的语言与归因参数（`source_page`、`entry_position`、`page_language`、`destination`）；不新造尺寸/模板/方案编号参数；如需新事件/配置提交接口，走业务需求交接给设计台团队。

### G2. 真实入口数据（GA4 `configurator_click`，28d=90d=46）

| 来源页面 | 入口位置 | 语言 | 次数 | 备注 |
|---|---|---|---:|---|
| `(not set)` | `(not set)` | `(not set)` | 33 | 参数缺失，无法归因；疑似旧页面/GTM 变量未命中测试点击 |
| `/zh/` | nav | zh-CN | 7 | 首页导航 |
| `/en/` | hero | en | 2 | 首页首屏 |
| `/zh/` | hero | zh-CN | 2 | 首页首屏 |
| `/en/` | nav | zh-CN | 1 | 语言标记异常，需排查 |
| `/zh/` | other | zh-CN | 1 | 首页其他位置 |

- 数据结论：**有参数的 click 全部来自首页（EN 3、ZH 10），产品页/国家页/文章页 0 条被归因**；12-25 单日 43 次且 33 次无参数，高度疑似内部验收/GTM 测试；不能把 46 次当作真实客户兴趣基数。
- 现有入口：首页 hero/nav；工业厂房/仓库/工程设计/定制等页有 `DetailToolPromo`（banner/compact）；部分农业/制造质量页无 promo；本次 16 页 BuyerGuide 未新增设计台按钮（避免打断已有图纸客户直接询价）。

### G3. 入口优先级与下一步行动

| 优先级 | 页面/场景 | 客户状态 | 建议 CTA（只使用已确认入口与参数） | 不做什么 |
|---|---|---|---|---|
| P1 | 首页 hero/nav（现有） | 探索型、无明确图纸 | 保留“在线设计/开始配置”入口；进入设计台后提供返回/继续询价路径 | 不改设计台代码；同一页面只保留 1 个主设计台入口，避免抢“获取报价”主 CTA |
| P1 | 工业厂房/仓库产品页（已有 promo） | 有想法、无图纸或需布局 | 在“没有图纸如何开始”段落放 1 个设计台次级 CTA；主 CTA 仍为发送图纸/需求给工程团队 | 不为已有图纸客户弹窗拦截或强制跳设计台 |
| P2 | 国家市场页（马来/印尼/沙特等） | 有土地/项目但方案未定 | 在“当地项目前期”段落放“先看布局概念，再发图纸给工程团队评估”入口，语言随页 | 不承诺本地审批/合规自动通过；不写当地法规保证 |
| P2 | 技术文章（无图纸/布局/成本类） | 信息调研阶段 | 仅在“无图纸阶段指南”类文章正文中段放 1 个设计台入口，文末保留询价 CTA | 不在每篇技术博客堆设计台链接 |
| P3 | 农业/矿业等重工业页 | 需要设备/工艺输入 | 先补“适用边界”说明，再评估设计台是否支持该建筑类型；不支持则不放入口 | 不宣传未交付的农业/矿业模板 |

### G4. 归因中断与事件修复要求（交接清单）

1. 所有设计台入口统一通过同一 dataLayer 推送 `configurator_click`（含 `source_page`、`entry_position`、`page_language`、`destination`）；排查 33 次 `(not set)` 来源（旧页面？GTM tag 直接触发？入口缺少参数？）。
2. 设计台进入后回跳/返回官网时，保留来源页与归因参数；检查“设计台点击→回官网询价”路径是否有断点（设计台落地页的“联系/询价”链接是否带 `utm_source/cta_source/source_page`）。
3. 内部测试点击不进入 GA4 客户基线；Preview 不加载 GTM；生产验收用 `block_analytics`。
4. 验证“设计台点击不被算作有效询盘”：`generate_lead` 仅在 D1 保存成功且后端确认后触发，按 `lead_id` 去重；`configurator_click` 永不作为关键事件/广告转化。
5. 月度看板：按 `source_page/entry_position/page_language` 拆分设计台点击、点击到回访/询价比例；若连续 28 天清洗后仍只有首页来源，再考虑新增页面入口。

---

## 8. 阶段 H：后续 30 天内容排期（2026-12-29→2027-01-27）

**资源分配（每日 1 篇 SEO+GEO 双语文章，不新增人工逐篇审核门禁）**：商业采购与产品需求 35%（11 天）、国家市场与工程应用 25%（8 天）、专业技术/GEO/AEO 25%（8 天）、真实工程案例与制造信任 15%（4 天）——因 30 天取整为 11/8/8/3，案例类可在第 30 天由真实素材到位后追加，不虚构案例。选题前由现有自动流程检查：中赛业务范围、独立搜索意图、既有 122 篇 EN 博客/对应中文文章、与 8 组商业页关键词蚕食；与商业页主词重叠 >70–80% 的选题落选。以下主题已避开现有博客标题的高重叠方向，发布前仍需跑自动查重。

| 日期 | 类型 | 方向/暂定选题（中英双语） | 主要意图/阶段 | 目标承接页面与 CTA | 备注/查重 |
|---|---|---|---|---|---|
| 12-29 | 商业采购 | 没有图纸的钢结构项目如何开始：业主需准备的 8 项基础信息 | 方案/采购前期 | `/en/project-planning/`、`/zh/project-planning/` + 工业厂房/仓库页；CTA 发尺寸或试设计台 | 不承诺设计台出施工图 |
| 12-30 | 国家应用 | 马来西亚工业厂房钢结构：从中国采购的物流、现场协调与资料清单 | 马来西亚采购 | `/en/markets/malaysia/`、`/zh/markets/malaysia/`；CTA 发项目简报 | 避与现有 CIDB 两篇同角度；法规写 depends local code |
| 12-31 | 技术 GEO | 钢结构深化模型与加工图有什么区别：业主、总包、加工厂各自需要什么 | 深化/技术 | `/en/services/structural-steel-detailing/`、`/zh/services/structural-steel-detailing/`；CTA 发图纸包评估 | 承接 detailing 服务页，不重复博客 shop drawings 指南 |
| 01-01 | 商业采购 | 如何比较两份钢结构报价：范围、图纸责任、检验与包装差异 | 比价/采购 | `/en/steel-workshop/`、`/zh/steel-workshop/` + `/en/steel-warehouse/`；CTA 发图纸/BOQ | 不写具体单价或节省比例 |
| 01-02 | 国家应用 | 印尼工业厂房钢结构：雨季运输、现场堆放与安装衔接要点 | 印尼/应用 | `/en/markets/indonesia/`、`/zh/markets/indonesia/`；CTA 项目简报 | 工程参数只写取决于项目条件 |
| 01-03 | 技术 GEO | 海外钢结构项目资料包：图纸、BOQ、规范与检验文件如何整理 | 采购/技术 | `/en/engineering-design/`、`/zh/engineering-design/`；CTA 发送资料清单 | 引用真实标准编号需核验 |
| 01-04 | 商业采购 | 钢结构仓库项目：月台、消防与装卸空间如何影响方案与报价 | 仓储方案 | `/en/steel-warehouse/`、`/zh/steel-warehouse/`；CTA 发送尺寸/用途 | 与现有 warehouse loading dock 文章区隔：本篇偏采购提问清单 |
| 01-05 | 技术 GEO | 钢结构 WPS、WQT 与 NDT 报告如何对应：海外项目资料核对指南 | 质量/技术 | `/en/manufacturing-quality/`、`/zh/manufacturing-quality/`；CTA Send drawings | 不做虚假认证承诺 |
| 01-06 | 国家应用 | 沙特工业项目钢结构：高温、风沙环境下的防腐与维护沟通要点 | 沙特/应用 | `/en/markets/saudi-arabia/`；CTA 项目简报 | 防腐方案写按环境/项目条件确认 |
| 01-07 | 商业采购 | 从中国进口钢结构：装柜、海运与现场卸货的责任分界 | 采购/物流 | `/en/export-delivery/`、`/zh/export-delivery/` + 定制工程页；CTA 发 BOQ | 与现有 container loading 文章区分：责任分界与询价清单 |
| 01-08 | 技术 GEO | 钢结构图纸里的“待确认项”如何处理：RFI、设计澄清与变更沟通 | 工程/深化 | `/en/engineering-design/`、`/zh/engineering-design/`；CTA 发送图纸评审 | 与现有 change-order 文章角度区分 |
| 01-09 | 商业采购 | 业主、总包、贸易商在钢结构采购中的角色与职责分工 | 商业认知/采购 | `/en/about/`、`/zh/about/` + custom engineering；CTA 联系团队 | 不写不实客户名称 |
| 01-10 | 国家应用 | 越南仓储物流钢结构项目：运输尺寸与现场吊装计划清单 | 越南/应用 | `/en/markets/vietnam/`、`/zh/markets/vietnam/`；CTA 项目简报 | 无对应国家页则不新建页，先内链仓库页（发布前核对） |
| 01-11 | 商业采购 | 钢结构厂房与仓库共用场地：如何按业务增长选择方案 | 方案/采购 | `/en/steel-workshop/`、`/en/steel-warehouse/` 互链；CTA 发场地用途 | 不重复通用对比文 |
| 01-12 | 技术 GEO | 海外沿海项目钢结构涂层体系：C1–C5 环境沟通与运输保护区别 | 防腐/技术 | `/en/blog/steel-structure-corrosion-protection-coating-guide/` → 制造质量页；CTA 发项目环境 | 引用 ISO 12944 时核验标准内容 |
| 01-13 | 国家应用 | 非洲矿业项目钢结构：远程技术沟通与现场安装协同清单 | 非洲/矿业 | `/en/steel-mining-factory/`、`/zh/steel-mining-factory/`；CTA 发送设备布置/图纸 | 不承诺现场派驻，按项目确认 |
| 01-14 | 商业采购 | 小型仓库 vs 大型厂房：采购决策中的 7 个关键差异 | 方案/预算 | `/en/steel-warehouse/`、`/en/steel-workshop/`；CTA 发送尺寸 | 不给无依据造价数字 |
| 01-15 | 技术 GEO | 钢结构第三方检验：见证点、资料核对与放行流程清单 | 质量/采购 | `/en/manufacturing-quality/`、`/en/export-delivery/`；CTA Send drawings | 与现有 pre-shipment inspection 文章区分：第三方检验视角 |
| 01-16 | 国家应用 | 泰国工业厂房钢结构：图纸、许可资料与工程配合清单 | 泰国/应用 | `/en/markets/thailand/`、`/zh/markets/thailand/`；CTA 项目简报 | 法规部分写取决于当地规范/审批 |
| 01-17 | 商业采购 | 钢结构项目询价前，如何整理用途、荷载与场地条件 | 采购前期 | `/en/project-planning/`、`/en/steel-workshop/`；CTA 发需求 | 与现有 RFQ checklist 区分：本篇讲“用途到参数” |
| 01-18 | 技术 GEO | 什么是结构钢加工图、制造图与安装图：三者用途与交付关系 | 深化/技术 | `/en/services/structural-steel-detailing/`；CTA 发图纸包 | 不重复既有 shop drawings 指南，用术语问答结构 |
| 01-19 | 制造信任 | 中赛制造基地工序解读：从下料、组立、焊接到涂层检验的真实流程 | 制造信任 | `/en/manufacturing-quality/`、`/zh/manufacturing-quality/`；CTA 预约/发图纸 | 只用真实工厂照片与工序事实 |
| 01-20 | 商业采购 | 海外项目钢结构变更：哪些变更影响价格、哪些只影响排产 | 采购/合同 | `/en/products/custom-engineering/`、`/zh/products/custom-engineering/`；CTA 发 BOQ/变更清单 | 与现有 change-order 文章差异化：影响分类 |
| 01-21 | 国家应用 | 澳大利亚矿业钢结构项目：运输尺寸、表面处理与资料要求清单 | 澳洲/矿业 | `/en/markets/australia/`（若无页内链矿业/出口页，不新建）；CTA 项目简报 | 标准引用需真实可核验 |
| 01-22 | 技术 GEO | 中赛智能设计台能做什么、不能做什么：项目前期沟通工具说明 | 设计台/ GEO | `/en/configurator/`、`/zh/configurator/` + 首页；CTA 试设计台/发图纸 | 只写已确认支持的语言/功能，不宣传未交付能力 |
| 01-23 | 商业采购 | 从询盘到装柜：出口钢结构项目资料交接清单 | 采购/交付 | `/en/export-delivery/`、`/zh/export-delivery/`；CTA 发图纸/BOQ | 与现有 project timeline 文章区分：资料交接清单 |
| 01-24 | 国家应用 | 香港钢结构工程采购：进口加工、文件与交付衔接要点 | 香港/应用 | `/en/markets/hong-kong/` 或现有香港页（发布前核对）；CTA 项目简报 | 法规写取决于当地要求 |
| 01-25 | 技术 GEO | 钢结构防火保护：涂料、板包覆与使用场景如何影响采购 | 防火/技术 | `/en/blog/steel-structure-fire-protection-guide/` → 制造质量/工程页；CTA 发需求 | 与现有防火文章区分：采购选型问答 |
| 01-26 | 制造信任 | 出口钢结构装柜现场：构件编号、包装、装箱单如何核对 | 制造/出口信任 | `/en/export-delivery/`、`/en/manufacturing-quality/`；CTA 发 BOQ | 只用真实装柜照片/事实，不虚构客户 |
| 01-27 | 制造信任 | 真实工程案例复盘：工业厂房项目从图纸评审到交付的 5 个节点 | 案例/信任 | 现有真实项目页 + `/en/manufacturing-quality/`；CTA 发类似项目需求 | 仅在业务提供可公开事实/照片后发布；否则替换为“海外项目远程安装支持常见问题” |

> 说明：以上日期为排期建议，实际执行仍由现有每日自动发文机制运行；不新增人工逐篇审核门禁。所有文章禁止虚构客户案例、参数、节省比例、认证与审批结果；涉及标准/法规引用必须真实可核验。

---

## 9. 阶段 I：GEO 与品牌权威建设计划

1. **第一方可信内容优先**：
   - 真实工程案例：完善现有项目页（修复 3 个坏 description：`en/projects/dongguan-huarun-center`、`en/projects/luohu-mixc`、`en/projects/yixian-biotech-manufacturing`），每个案例补“项目类型/规模（仅已确认）、中赛范围、制造与检验要点、交付资料”，不编造客户评价。
   - 制造工序与质量：以 `/en/manufacturing-quality/`、`/zh/manufacturing-quality/` 为枢纽，补图纸评审、下料、组立焊接、尺寸检验、表面处理、编号、包装的真实照片与工序说明（与新增 BuyerGuide 呼应）。
   - 工程深化能力：深化服务页与工程设计页互链，补“输入图纸→输出加工图/节点详图/构件编号”的范围边界与资料清单。
   - 出口交付经验：装柜、包装、装箱单、海运资料，只引用真实流程与可核验文件类型。
2. **品牌实体一致性**：
   - 法定名：**深圳市中赛钢结构进出口有限公司**；品牌：**中赛钢构 / ZhongSai Steel Structure**；网址、Logo、Email `zb@zhongsai-steelstructure.com`、地址/制造基地信息在全站与结构化数据保持一致。
   - 企业邮箱/电话：当前生产 `privacy/terms` 的 `Phone` 字段及全站结构化数据 `telephone`/`seo-structure.ts` 仍为旧号 `+86 131 9200 7378`，而 WhatsApp 链接已更新为 `8613113270408`；建议业务确认后统一（本轮未改，避免扩大范围）。
3. **认证与持有人关系（不得把合作方证书冒充中赛自身证书）**：
   - EN 1090-1 CE (EXC2) 证书号 `1381-CPR-902`，持有人 `PEAKKONG SPECIAL STEEL TECHNOLOGY (GUANGDONG) CO., LTD. (Dongguan Xiegang)`；状态以原件为准（conditional）。
   - ISO 3834-2 证书号 `24/1028-3834`，同一持有人，有效期 2024-01-10→2027-01-09。
   - CIDB IBS 注册号 `IBS231/039`，持有人 `CFS TRADING & CONSTRUCTION SDN. BHD. (1582006-U)`，注册工厂 `HUIZHOU HUIJING STEEL STRUCTURE CO., LTD. (Boluo, Huizhou)`，有效期 2026-01-23→2027-01-23。
   - 所有对外页面/报告需用“集团/制造基地/合作持有人证书，具体以证书原件与项目适用性为准”的准确表述，不冒充中赛法人自身持有。
4. **权威引用**：优先引用真实可查的 ISO/EN/ASTM/当地建筑规范原文、大学/协会公开资料、真实项目业主公开信息；每条引用附可核验来源，不编造研究报告、不购买虚假媒体背书、不批量生成低质第三方外链。
5. **AI 搜索可见性度量**：
   - 观测指标：GA4 `AI Assistant` 渠道 sessions（7d 18、28d 35、90d 98、180d 123，真实数据），Bing 品牌词（`中赛钢构` 6 曝光 2 点击 pos 5.33），Google 品牌/商业查询排名，以及每月人工抽查 AI 回答是否引用官网并核对引用事实。
   - 不将 AI 引用数量作为承诺 KPI；先保证事实准确、页面可理解、证据充分。

---

## 10. 阶段 J：获客监控与告警方案

### J1. 复用现有能力，不新建独立 CRM/大型数仓

- 复用：现有每日 SEO 定时任务、`tools/google-growth-data` 脚本、Cloudflare Worker/表单 Webhook、D1、GA4/GSC/Bing 只读连接器、已有通知渠道。
- 本轮新增只读审计资产在 `tools/web-growth-02-data/`（分析脚本与 JSON 证据），不安装新的管理员级定时任务、不修改生产通知配置。

### J2. 每日监控字段

| 字段 | 数据源 | 采集频率 | 备注 |
|---|---|---|---|
| 生产部署版本/时间 | Cloudflare Pages deployment list / Git main | 每日 | 记录 Production deployment id、Source SHA；意外变更触发 P0 |
| 主要页面可用性（首页/中英文联系/8 组商业页） | HTTP HEAD/GET | 每日 1 次 | 状态码、canonical、robots、title |
| GSC 点击/曝光/CTR/均位 | GSC API | 每日（数据延迟 1–2 天） | 7d/28d 滚动；按商业页/博客页分组 |
| 商业关键词变化 | GSC query×page | 每周 | 8–18 名机会词、前 10 核心词 CTR |
| 商业页面点击 | GSC pages | 每日/周 | 商业页集合固定，避免维度漂移 |
| GA4 自然搜索会话 | GA4 | 每日 | 渠道 `Organic Search`，记录 (not set) 情况 |
| 表单开始/失败 | GA4 自定义事件 | 每日 | `project_form_start`、`form_error`；先修事件漏记 |
| 表单成功 | GA4 `generate_lead` + D1 | 每日对账 | GA4 与 D1 差异 >30% 告警（排除测试） |
| D1 新增非测试询盘 | D1 `zhongsai-leads` | 每日 | 只读 SELECT；`test_record=0`；记录 webhook_status |
| CRM 接收情况 | CRM 导出/API | 每日/周 | 当前权限缺失，先人工对账，后续补自动 |
| 通知失败记录 | 现有 Worker/邮件日志 | 每日 | 无失败通知日志本身需可观测 |
| 设计台入口点击 | GA4 `configurator_click` | 每日 | 按 source_page/entry_position/language，剔除测试 |

### J3. 告警规则（必须附实际数据与证据）

| 级别 | 触发条件（建议阈值） | 证据要求 | 首要动作 |
|---|---|---|---|
| P0 | 表单后端持续异常：连续 2 次探测失败或 Worker 5xx 比例 >20%（≥5 分钟） | HTTP 状态、Worker 日志、时间窗 | 立即通知业务负责人；检查 Worker/D1；暂停渠道投放（需授权） |
| P0 | 真实询盘保存 D1 后无法送达：任何 `test_record=0` 且 `webhook_status!=success` | Lead ID、提交时间、webhook 响应 | 立即人工补送并修复通知；不得等日报 |
| P0 | 企业邮箱明确退信/收信故障 | 邮箱退信/系统告警 | 立即通知；切换备用通知渠道（需批准） |
| P0 | 重要商业页面不可用（8 组商业页/联系页 4xx/5xx 连续 2 次） | URL、状态码、截图/时间 | 回滚/检查部署；通知负责人 |
| P0 | 正式站意外 `noindex` 或错误部署（生产 main 意外变更） | robots meta、部署 ID、Git SHA | 立即核查并回滚（按发布流程） |
| P1 | 商业搜索流量明显下降：7d 商业页点击较前 4 周同口径均值下降 ≥40% 且持续 3 天；或 GSC 整站点击下降 ≥40% 持续 3 天 | GSC 分组数据、日期、对比基线 | 排查索引/排名/部署/算法波动；不盲目改页面 |
| P1 | 表单转化事件突然归零：`generate_lead` 连续 7 天为 0 且 D1 同期新增非测试=0；或事件在页面明确有提交时仍为 0 | GA4 事件、D1 记录、页面实测 | 排查事件部署/漏记，不先归因于“无客户” |
| P1 | 高价值关键词排名大幅下降：目标词 28d 均位下滑 ≥10 位（如前 10 跌出前 20） | 关键词、前后排名、页面 | 检查页面索引/canonical/内容变更/竞争 |
| P1 | 有足够真实访问样本（如 28d ≥200 次商业页会话）但询盘长期异常（连续 14 天 0 有效） | GA4、GSC、D1 | 检查转化路径/表单/政策 |
| P1 | 通知渠道重复失败 ≥3 次/24h | 失败日志 | 修复通知通道并人工兜底 |
| 观察 | 低流量期间连续数日无询盘 | 记录样本量与基线 | **不据此认定网站故障**；标注 `needs_more_data` |

---

## 11. 90 天增长考核表（以 28 天完整基线为起点）

基线：2026-11-29→2026-12-26（发布前最后一个完整 28 天）。复盘节点：第 7 天（2027-01-04）、第 28 天（2027-01-25）、第 56 天（2027-02-22）、第 90 天（2027-03-28）。以下为运营目标，非结果保证；绝对量与相对变化同时报告。

| KPI | 基线（28d） | +目标 | 第 7 天 | 第 28 天 | 第 56 天 | 第 90 天 | 口径/备注 |
|---|---:|---:|---|---|---|---|---|
| 自然搜索点击 | 152 | +30% → ≥198/28d | 功能稳定性/无异常下跌 | ≥170 | ≥185 | ≥198 | GSC 站点级；滚动 28d |
| 商业页面自然搜索点击 | 12（74 页汇总） | +30% → ≥16/28d | 点击不异常归零 | ≥14 | ≥15 | ≥16 | GSC 页面维度固定集合；上期 23，先恢复至上期水平再超 30% 以基线 12 计 |
| 商业关键词曝光 | 3,311（商业页汇总） | 观察性 +20%（非硬目标） | 无异常下跌 | 记录 | 记录 | 记录 | 曝光受季节/算法影响，不单一归因 |
| 商业关键词 CTR | 0.36%（商业页汇总） | 回到/超过 0.60% | 检查 meta 上线后摘要 | 记录 | 记录 | 记录 | 前 10 页优先标题，11 位后优先排名 |
| 设计台有效入口点击率 | 基線待清洗（当前 46 中 33 无参数、12-25 疑似测试） | +30%（清洗后） | 完成事件清洗与基线重算 | 基线重算 | +15% | +30% | 先修 GTM/归因，不拿 46 当有效基线 |
| 真实有效询盘率 | 基线待 CRM 确认：D1 12 月非测试 3 条 / 28d 访客/表单会话 | +25% | CRM 对账完成 | 记录 | 记录 | ≥+25% | 需 CRM 接收确认；剔除测试/重复/机器人 |
| 真实有效项目询盘数量 | 2 条已证实 D1 项目提交（12-07、12-20）+1 待确认；CRM 接收 0 已核实 | +30% → 28d ≥3 条有效（按 2 条基数） | 确认 12-20/12-28 状态 | 记录 | 记录 | 28d ≥3 条且 CRM 可追溯 | 基数低，必须同时报绝对数；不以 GA4 事件替代 |
| AI Assistant sessions（GEO 观察） | 35（28d） | 观察 | 记录 | 记录 | 记录 | 记录 | 作为 GEO 辅助指标，不纳入硬承诺 |

**询盘分类口径（需 CRM 配合打标）**：普通询盘、真实项目需求（有明确用途/地点/时间）、有图纸项目、前期设计需求（无图纸）、总包及贸易合作机会、无效线索（广告推销/机器人/重复/测试）。测试询盘、重复事件、机器人流量永不计入增长成果。当前 CRM 未接入，先以 D1 字段 + 业务员人工标注为过渡，标 `PARTIAL`。

---

## 12. 隔离 Preview 验证结果

- 部署：Cloudflare Pages Preview，部署 ID `613b7373-ac8d-40f5-925c-84be8321419d`，分支 `preview-web-growth-02`，Source `874f65d`；链接 https://613b7373.zhongsai-website-v2.pages.dev （别名 https://preview-web-growth-02.zhongsai-website-v2.pages.dev ）。
- 构建：Astro 384 页；`check-en-cjk` PASS；`generate-routes` 383 routes -> `functions/_routes.js`；`seo:check`：sitemap 374 URL、374 paired hreflang、0 dangling、0 wrong target；`npm test` 26/26 PASS；干净 `git archive` 导出同样 26/26 PASS。
- 真实浏览器（`preview-qa.json`，桌面 1440×900 + 手机 390×844，18 页）：
  - 16 个商业页全部 `buyer-guide=True`，EN 文本约 1,848–2,065 字符、ZH 约 542–617 字符（中文信息密度更高）；`#quote form=True`；`requiredContact=True`；`waNew=3`、`waOld=0`；
  - 联系页 `waNew=4`、`waOld=0`、`requiredContact=True`；英文/中文页面均无横向溢出；`robots=noindex, follow`、`gtm=False`（Preview 隔离 GA/GTM）；
  - 桌面/手机 BuyerGuide 截图人工查看：三列卡片（桌面）/单列（手机）正常，标题、问答、右侧快捷联系栏与移动底栏显示正常；步进滚动后所有可见图片 `broken=[]`；
  - 预览截图存 `tools/web-growth-02-data/screenshots/`：`desktop-guide-en-steel-workshop.png`、`mobile-guide-zh-agricultural-steel-buildings.png`、`desktop-guide-zh-steel-workshop.png`、`mobile-guide-en-steel-mining-factory.png` 等。
- 未做：Preview 表单真实提交（避免产生外部询盘/测试数据）、真实广告转化链路、移动端全站所有历史页面回归；标 `PARTIAL`。

---

## 13. 未解决问题与需要业务负责人批准的事项

### 需要业务确认/批准（按优先级）

1. **Preview 合入与发布**：是否将 `feature/web-growth-02`（`874f65d`）合入 main、Push GitHub、部署 Production。按偏好本轮只部署了隔离 Preview，未执行上述动作。
2. **GTM/GA4 变更清单**：第 3 节 C4 的 GTM 统一管理方案涉及发布生产 GTM、调整 GA4 关键事件；需明确批准后才执行，且不得改现有广告主要转化目标（如要改另批）。
3. **`/zh/tx-quote/` 微信必填政策**：当前为“微信可选 + 至少一种联系方式”，与“中文/海外华人专项表单微信必填”的描述不一致；请老板确认该页应保持可选还是改为必填（若改，只改该页校验与文案，不统一其他表单）。
4. **D1 12-28 `dcfc71bd…` 归类**：是否为业务负责人本次接收测试？请提供 Lead ID/时间/接收渠道（邮箱/企业微信/CRM），以便记录成功测试证据并决定是否从有效询盘基线剔除。
5. **D1 12-20 `1275987d…` 实际接收**：业务员/CRM 是否已收到并跟进？请确认后把“有效项目线索”从 2 条更新为真实已接收数量；如未收到，需检查通知/企业邮箱（不补录历史真实询盘，不修改 CRM 数据）。
6. **CRM 对账权限/导出方式**：需业务提供 CRM 导出/只读权限，才能完成 B 阶段完整基线（当前 `PARTIAL / NOT VERIFIED`）。
7. **旧电话号码统一**：全站结构化数据/隐私条款仍为 `+86 131 9200 7378`，与 WhatsApp 新号 `+86 1311 3270 408` 不一致；请确认是否统一为同一业务号码（涉及电话字段/schema，需单独小改）。
8. **报价页品牌措辞**：`/en/steel-structure-quote/`、`/zh/tx-quote/` 的 “Factory-Direct/工厂直供” 与禁用 `own factory/自有工厂` 口径存在潜在冲突，请确认是否改为 “manufacturing bases/中赛制造基地” 口径。

### 其他待办（不需要先批准，但应排期）

- 修复 3 个项目详情页坏 description（`dongguan-huarun-center` 为 `ZhongSai\``，`luohu-mixc`、`yixian-biotech-manufacturing` 为 `-`）。
- 修复仍以省略号结尾或过长的英文 description（`en/roof-wall-cladding`、`en/installation-guidance`、`en/products`、`en/projects`、`en/special-custom-steel-structures`、`en/about`、`en/markets/thailand`、`en/markets/indonesia` 等）。
- `steel assembly marking` 双页竞争与 detailing 博客→商业页 CTA：需单独立项评估，不改历史 URL/不删页。
- Bing 查询数据仅 4 个数据日，待下周一更新后再评估趋势；GA4 180 天历史不完整，待后续数据积累。
- 生产 `invoice`/`tx-quote` 等专项页未在 8 组商业页内；`zh/tx-quote` 保持 `noindex`，不擅自改为 index。

---

## 14. Git 与 Production 发布计划

### 当前 Git 状态（已核实）

- 主仓（`D:\中赛钢构官网\zhongsai-website-v2`）：`main` = `5422f49`，工作区有既有未跟踪文档/临时文件（`docs/WEB-DESIGN-01/`、`docs/WEB-EXPERIENCE-02B/`、`docs/WEB-GROWTH-RECOVERY-01/`、`docs/google-api-access.md`、`scripts/google-service-account-token.ps1`、`tmp/` 等），未被本轮修改/提交。
- 隔离 worktree（`D:\zhongsai-worktrees\web-growth-02`）：分支 `feature/web-growth-02`，提交 `874f65d`（`feat(web-growth-02): add commercial buyer guides and refresh meta for 8 page pairs`），包含 19 个文件变更、新增 `BuyerGuide.astro`/`buyer-guides.ts`/`tests/visual-02b.test.mjs` 修复；尚未 Push。
- 当前 Production 仍为 `e153936d-7457-4497-b6a3-b2c5a05ffa3d`（Source `5422f49`）；Preview 为 `613b7373`（Source `874f65d`）。

### 建议发布步骤（需批准后执行）

1. 业务负责人在 Preview 抽查 8 组中英文页面（优先 `/en/steel-warehouse/`、`/en/agricultural-steel-buildings/`、`/en/steel-mining-factory/`、`/zh/steel-workshop/`）的 BuyerGuide 与 meta 显示，确认无文案/口径问题。
2. 批准后：将 `feature/web-growth-02` 合并到 `main`（先 rebase/merge 最新 main，运行 `npm test`、生产构建、`seo:check`）；提交并 Push `main` 到 GitHub。
3. 本地生产构建后部署 Cloudflare Pages Production（按现有成功做法：`npm run build` 后 `npx wrangler pages deploy dist --project-name=zhongsai-website-v2 --branch=main`；如 GitHub 自动构建恢复可在后台确认，避免重复构建不可控）。
4. 部署后验证：生产 18 个关键 URL 200、robots/canonical/hreflang、16 页新 meta/BuyerGuide 可见、`wa.me/8613113270408`、表单无回归；记录新 Production deployment ID 与时间。
5. 上线 24h 后开始按第 10 节监控；第 7/28/56/90 天复盘；任何 GTM 变更单独发布并记录版本。
6. 若需回滚：Cloudflare Pages 回滚至 `e153936d-7457-4497-b6a3-b2c5a05ffa3d`，Git `main` 回退到 `5422f49`（仅经批准）。

---

## 15. 数据缺口与报错（如实记录）

| 项目 | 状态 | 说明 |
|---|---|---|
| CRM 记录/业务员真实接收 | PARTIAL / NOT VERIFIED | 未取得 CRM API/导出；12-07、12-20 线索实际接收未核实 |
| 12-28 成功测试字段 | NOT VERIFIED | 业务已口头确认收到，但 Lead ID、实际接收渠道、收件人未确认；D1 `dcfc71bd…` 是候选记录，是否同一测试待确认 |
| GA4 180 天完整历史 | PARTIAL | Property 数据约从 2026-09-08 起，日粒度仅 110 行；previous 180d 无行，无法做等长对比 |
| Bing Webmaster 28 天完整数据 | PARTIAL | 查询级周更，28d 内仅 4 个数据日；未编造/补零 |
| GA4 事件漏记/断档 | 未修复（需批准 GTM 变更） | 12-09 后 `project_form_start` 为 0、12-11 后 `contact_whatsapp_click` 为 0；`configurator_click` 33/46 参数缺失且 12-25 疑似测试污染 |
| GTM 生产配置 | 只读审计完成，变更未发布 | 容器 `326876399` 仅 2 tags；完整变更清单在第 3 节 C4，待批准 |
| 生产 GSC 查询级汇总差异 | 已解释 | GSC 查询维度行因匿名化只汇总到 2 点击/5,636 曝光（28d），站点级以 countries/devices/dates 汇总 152/25,423 为准；页面级汇总 26,394 曝光与站点级 25,423 略有差异，不混用不同维度做算术 |
| 生产表单真实提交回归 | 未执行（按要求） | 业务负责人已完成一次真实接收测试，本轮不再提交生产测试询盘；失败/重试机制以代码与生产 HTML 只读核验 + 历史提交记录为证 |
| 生产 3D/动态细粒度回归 | PARTIAL | 未在生产执行会触发事件/写入的交互；在 Preview 做了 BuyerGuide/表单/响应式/图片实测 |
| `/zh/tx-quote/` 微信政策 | 待业务确认 | 当前为微信可选 + 至少一种联系方式；未擅自统一 |
| `npm run build` 完整链路在 worktree 的图片优化耗时 | 已绕过说明 | 隔离 worktree 复用主仓 node_modules 与已优化图片后，图片优化脚本重新生成耗时超时；最终采用已存在的同源优化图资源并执行 `astro build` + 检查脚本，产物 384 页、SEO/测试通过；未改动主仓图片 |

---

## 16. 本轮数据资产与证据索引

路径均为 `D:\中赛钢构官网\zhongsai-website-v2\tools\web-growth-02-data\`（主仓未提交目录）或 worktree：

- GSC/GA4 原始导出：`gsc-7d.json`、`gsc-28d.json`、`gsc-90d.json`、`gsc-180d.json`、`ga4-7d.json`、`ga4-28d.json`、`ga4-90d.json`、`ga4-180d.json`、`ga4-daily-180d.json`、`ga4-events-all.json`、`ga4-daily-events-dec.json`、`ga4-custom-dimensions.json`、`ga4-data-streams.json`。
- 分析产物：`commercial-keywords.json`（商业查询清洗库，含真实曝光/点击/排名/页面）、`ga4-configurator-breakdown.json`（设计台点击细分）、`production-qa.json`、`production-http-status.txt`、`preview-qa.json`。
- 脚本：`analyze_queries.py`、`cdp_audit.py`、`production_qa.py`、`preview_qa.py`、`preview_visual.py`；构建/部署日志：`preview-build.log`、`preview-astro-build.log`、`preview-deploy.log`；截图：`screenshots/`。
- worktree 代码：`D:\zhongsai-worktrees\web-growth-02`（提交 `874f65d`）；报告副本写入 worktree `docs/WEB-GROWTH-02/` 与主仓 `docs/WEB-GROWTH-02/`（主仓仅新增未跟踪报告，不污染 main）。
- 参考只读：`tools/google-growth-data/reports/weekly-seo-2026-12-28.md`、`gsc-query-page-2026-12-28.json`、`bing-latest.json`、`docs/WEB-GROWTH-RECOVERY-01/WEB-GROWTH-RECOVERY-01-综合报告.md`。

---

**最终判定：WEB GROWTH BASELINE READY — COMMERCIAL OPTIMIZATION PREVIEW READY（PARTIAL：CRM 接收、Bing 4 个数据日、GA4 180 天历史、生产 GTM/GA4 变更与 `zh/tx-quote` 微信政策待业务确认）。**