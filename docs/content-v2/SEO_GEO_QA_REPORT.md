# SEO / GEO 技术 QA 报告

> 阶段：第三阶段 P1 ｜ 核验日期：2026-11-30 ｜ 基线：隔离分支 `phase-3-content`（`b586e95`），Production 未改动

## 1. 本轮可离线核验项（已执行）
| 检查项 | 结果 | 证据 |
|---|---|---|
| Astro 完整构建 | PASS | `astro build` 379 页，29.42s，无报错 |
| seo:check（sitemap/hreflang） | PASS | 372 URL 块，323 成对 en/zh，0 dangling alternates，10 单语言自引用 |
| seo:check（redirect shadows） | PASS | 71 条规则，错误目标 0；2 条良性同目标遮蔽，1 条已知延后遮蔽 |
| 站点单元测试 | PASS | 25 项全绿（含新增门禁/评分 13 项） |

## 2. 新增/修改页面必须满足的 SEO/GEO 清单（下一阶段实装逐项核对）
- **页面元信息**：Title、Meta Description、H1/H2/H3 层级、URL、Canonical、hreflang、Breadcrumb。
- **内容结构**：首段直接回答核心问题、FAQ、对比表、工程采购清单、相关内链、CTA。
- **媒体**：图片 ALT 与机位说明、真实素材标注、封面与段落图不重复。
- **结构化数据**：按真实页面类型选用 Schema；复用 BaseLayout 的 Organization + BreadcrumbList；页面级 Article/CreativeWork 按需自注入。**不虚构** Review、Rating、Product 价格、认证、作者身份或项目数据。
- **可信度信号**：作者/审核主体、内容更新时间、权威资料引用（官方标准机构来源）。
- **GEO/AEO**：定义明确、问答与清单化、术语可被 AI 检索引用；区分搜索曝光、AI 品牌提及、AI 引用、来源访问、询盘、有效线索，不混淆。

## 3. 本轮未采集 / 未量化项（如实标注）
- 浏览器/桌面自动化通道在本机不可用：未采集真实页面 Console 错误、Lighthouse LCP/CLS、首屏速度与移动端排版实测。
- GSC/GA4/AI 搜索本轮未拉取新报表；第十节数据驱动选题（高曝光低点击、排名 4–20、高商业价值词、AI 引用主题、243 篇博客重复风险）待下一轮接入真实数据后复核。
- robots.txt 与爬虫访问配置本轮未改动；不擅自调整访问策略。

## 4. 合规红线（SEO 文案不得触碰）
- 不新增未证明认证编号、不扩大认证范围、不宣称已完成证书原件核验、不使用虚构证书/标志。
- 不写固定单价/每㎡承诺/固定交期；不使用绝对化、虚假紧迫感、站外个人导流（Gmail/微信）等表述。
- URL 变更、301、Canonical 调整、Noindex 操作继续执行独立风险审查。

## 5. 既有站点基线观察（备查）
- 博客存量：en 122 / zh 121，合计 243 篇；重复意图与蚕食风险待接入 GSC 后按主题复核。
- 标准相关 GSC 真实词样本：`astm a572 grade 50 supplier philippines`（现挂构件页，状态 partial）。
