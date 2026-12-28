# 14 GEO 与 AEO 优化报告

日期：2026-12-25　目标：让搜索引擎与 AI 助手/生成式搜索更易理解、摘录并引用中赛的页面，同时保持事实与责任边界可核验。

## 1. 现状资产

- `public/llms.txt` 已存在：包含品牌摘要、关键事实（钢结构 20 年、出口 15 年、东莞/惠州制造基地、服务范围、责任边界、联系邮箱/WhatsApp）、英文/中文页面索引；本轮未修改该文件。
- `public/robots.txt`：`User-agent: * Allow: /` + sitemap 指向 `https://zhongsai-steelstructure.com/sitemap.xml`。
- 全站 Schema（生产基线）：Organization 374、BreadcrumbList 370、ListItem 370、FAQPage 38、BlogPosting 255、Article 8、CreativeWork 38、WebSite 2；本轮改造后本地生产模式构建中 FAQPage 增至 42 页（12 目标页中 10 页有 FAQ，中英锚栓指南 2 篇无 FAQ 属预期）。
- 自动发文 v3 已要求：Direct Answer（首段约 100 字）、≥1 决策/对比表、≥1 清单/步骤、5–8 FAQ、3–5 个 GEO Answer Block、责任边界、内链 4–7 个（执行审计见 13）。

## 2. 本轮已落地的 GEO/AEO 改动

| 页面 | 改动 | GEO/AEO 价值 |
|---|---|---|
| `/en|/zh/manufacturing-quality` | 动态 FAQ 改静态可索引 `.faq-item` 按钮（8 条/语言）；新增“发货质量记录”“第三方检验”FAQ；title/desc 重写 | 让“发货提供什么质量记录/能否第三方检验”成为可摘录的问答；静态 HTML 对无 JS 的抓取器/AI 更友好 |
| `/en|/zh/services/structural-steel-detailing` | 新增 2 条 FAQ：交付物清单；不替代当地注册工程师设计/盖章 | 明确“服务包含/不包含什么”，降低 AI 摘要误判与询盘错配 |
| `/en|/zh/agricultural-steel-buildings` | 去掉无依据 CE marking 等承诺与 cost-effective/fast-to-erect/高性价比 表述；desc 优化 | 去除不可核验宣称，避免 AI/搜索因夸大而降权或不采信 |
| `/en|/zh/markets/thailand` | 整页扩写：支持范围、应用、气候/防腐、标准与审批边界、报价资料、交付流程、责任分界、资料交接、6 条 FAQ | 国别问题可直接从首答/小标题摘录；内容从 322/356 units 提升到 1066/1132 |
| `/en|/zh/blog/steel-structure-anchor-bolt-installation-guide` | 开头加 `Short answer / 简短回答`；title/meta/updatedAt 更新 | 直接回答 setting out/grouting/tolerances；提升 SERP/AI 摘录概率 |

## 3. GEO 页面检查清单（下一批执行）

| 要素 | 当前状态 | 缺口/行动 |
|---|---|---|
| Direct Answer（首段 2–4 句） | v3 新文要求；旧文参差（本轮锚栓指南已补） | 给 05 报告高曝光低 CTR 页统一补短答（先人工核对事实） |
| 可引用答案块 | 新文有要求；旧页未系统审计 | 在选定的 5 个集群 pillar/高价值页加“Answer Block（问题为 H2/H3 + 2–4 句回答 + 条件说明）” |
| 表格/步骤/清单 | 新文要求；本轮制造/泰国 FAQ 补强 | 给 conveyor gallery、silo、中文造价页补决策表/清单；移动端横向滚动或卡片化 |
| FAQ 与 FAQPage schema | 本地生产模式构建 42 页含 FAQPage；4 篇 blog 或硬编码 FAQ 未覆盖 | 统一 FAQ 组件/格式（`.faq-item` + `<details>` 或现有组件），确保进入 `generate-faq-schema.mjs`；发布后抽查 JSON-LD 不含 Preview noindex 抑制 |
| 实体一致性 | Organization 全站注入；`llms.txt` 有品牌/联系/基地/责任边界；法定名 深圳市中赛钢结构进出口有限公司 | 核对 Organization 的 name/legalName/url/contactPoint/sameAs 与页脚、about、llms.txt 一致；不新增未核实 sameAs/认证 |
| 作者/来源与更新日期 | BlogPosting 255、Article 8；部分文章有 `updatedAt`（本轮锚栓=2026-12-25） | 旧文补真实 updatedAt 与作者（仅真实信息）；不伪造专家身份/审稿人 |
| 事实密度与条件表述 | 本轮已去除无依据承诺；工程参数仍较多泛化 | 参数统一用“取决于图纸/荷载/当地规范/用途/吊车/防腐/防火/运输”，并给可核验的变量清单；不编造数字 |
| 外部引用/权威链接 | 本轮未新增外链引用 | CIDB/标准类内容需引用官方来源（带日期），避免二手自媒体；站内政策/资料用正式名称 |
| AI 爬虫可访问性 | robots 允许全站；无 Cloudflare AI bot 拦截证据（本轮未查 CDN 配置，不编造） | 上线后检查 Cloudflare 安全设置是否误拦 GPTBot/PerplexityBot 等（需业务确认策略）；Preview 是 noindex 不用于 AI 收录评估 |
| llms.txt 维护 | 已存在且含关键事实/责任边界 | 新增重大页面/事实更新后同步维护；不夸大、不列未确认认证；更新时保留中英关键信息 |
| 内链与信息架构 | 374 页、42 案例、255 blog；审计 `internal_links_lt_2` 8 页、坏链 2 页 | 修复坏链；在关键文章/方案/市场/案例之间补语义内链，利于爬虫与 LLM 理解实体关系 |

## 4. GEO Answer Block 模板（供内容轮使用）

```
<h2>What does <topic> depend on?</h2>
<p>Short 2–3 sentence answer. State the main variables (drawings, loads, local code, use, crane, corrosion, fire, transport) and the scope boundary where relevant.</p>
<ul><li>Variable 1: how it changes the decision (no invented numeric promises).</li>...</ul>
```
- 中文同构：`<h2><主题>取决于哪些因素？</h2><p>2–3 句直答...</p><ul>...</ul>`。
- 结尾责任边界（英文）：“ZhongSai handles engineering coordination/detailing, fabrication/QC, marking/packing/container loading, export coordination, and installation technical guidance. Local permits, registered-engineer design/stamping, foundations/civil works, local labour, physical erection, and authority submissions remain with the local team.”
- 中文：“中赛负责工程协调/深化、制造与质检、编号/包装/装柜、出口协调、安装技术指导；当地许可、注册工程师设计/盖章、基础土建、当地劳务与现场安装、政府报批由当地团队负责。”

## 5. 验收与监测

1. 发布后 24h 抽查 12 个目标页：FAQ 是否可静态抓取、JSON-LD 是否含 FAQPage（生产模式本地构建已验证；Preview 为 noindex 不注入属预期）、首答是否在正文第一屏。
2. 7–14d 看 GSC 页面点击/均位、AI Assistant 渠道 sessions（28d 38 sessions/18 engaged，作为辅助观察，不夸大）。
3. 90d 看带 FAQ/Answer Block 页面与未改页的 CTR/停留/询盘差异；不在本轮编造 GEO 排名或 AI 引用数据。
4. 不为了 GEO 堆砌隐藏文本/虚假 FAQ/未核实认证；所有内容先过事实口径与合规检查。