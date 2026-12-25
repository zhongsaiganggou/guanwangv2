# 08｜GEO 及 AEO 优化报告

- 日期：2026-12-25
- 状态：**完成（页面内容 + 结构化数据层面；生成式引擎实际引用效果未验证）**

## 结论摘要

GEO/AEO 本轮不新增概念页，而是在 `/zh/configurator/`、`/en/configurator/` 上把“概念配置工具”表达成**可被 AI 摘要/问答直接摘取的结构化事实**：先定义“是什么/不是什么”，再给适合人群、可调参数、步骤、对比表、限制、制造出口责任边界和 8 条 FAQ；同时补充 WebPage/WebApplication/FAQPage JSON-LD，并保持品牌法定名、认证、国家、联系方式口径与官网一致。没有编造统计数字、客户案例、价格或排名。

## 实际完成

### 1. Answer-first 与可摘录结构

- 开头回答“它是什么/不是什么”：在线探索钢结构建筑初步方案，不是结构计算软件、施工图或报价单；随后才是细节。
- 定义块：工具定位、适用客户、6 类建筑用途、6 类参数与边界（工程参数无依据处写取决于图纸/荷载/当地规范/用途/吊车/防腐/防火/运输）。
- 步骤块：4 步使用、无图纸 3 步、已有图纸资料清单、制造出口 6 步。
- 对比块：概念方案 vs 正式工程设计 6 行表。
- 限制块：6 条限制 + “不替代正式工程设计、结构计算与当地审批”。
- FAQ 块：中英各 8 条 `<details>` 问答，问题覆盖“免费吗/是否正式设计/需要注册吗/有图纸怎么办/哪些建筑/参数能改/数据准吗/下一步”等用户真实疑问（以页面为准）。
- 责任边界：中赛负责 engineering coordination/detailing、fabrication/QC、marking/packing/container loading、export coordination、installation technical guidance；当地负责 permits/registered engineer、foundations/civil、local labour/physical erection、authority submissions。

### 2. 结构化数据（与页面一致）

- `Organization`：中赛钢构 / ZhongSai Steel Structure，沿用既有 `@id` 与品牌信息。
- `BreadcrumbList`：首页 → 当前语言 → 配置器页。
- `WebPage`：名称与 Title 一致，URL 为生产页面 URL。
- `WebApplication`：名称、`url=https://design.zhongsai-steelstructure.com/workbench`、`isAccessibleForFree=true`；无 `aggregateRating`、无 `offers.price`、无下载量/用户数。
- `FAQPage`：8 组 Question/Answer，与页面 `<details>` 文本对应。
- 抽查 18 个关键页面：Home JSON-LD 仅 Organization/WebSite；配置页新增 WebPage/WebApplication/FAQPage；文章页仍为 Article/Organization/ImageObject/WebPage/BlogPosting/BreadcrumbList，无重复或损坏。

### 3. 实体与口径一致性

- 品牌事实只使用：钢结构 20 年、出口 15 年、年产 10 万吨、300+ 工人、CE EN 1090 / CSA CWB / CIDB、销往 40+ 国家；法定名 深圳市中赛钢结构进出口有限公司。
- 不写 own factory / 自有工厂、world-class / leading / No.1 / best / cheap、年销 1.3 亿、每㎡单价；不写微信（页面/悬浮联系既有渠道除外），企业邮箱 `zb@zhongsai-steelstructure.com` 保持原有位置。
- 全站 `preview-verify` 18 页检查 `containsFreeOnlineTool=false`、`containsRiskWords=false`；构建产物旧承诺词组（免费开始设计/免费在线设计/免费在线工具/Free Online Tool/free online design tool）命中 0 页。新 meta description 使用“免费使用 / free-to-use”客观描述工具可免费使用（与 FAQ“免费使用·无需注册”一致），不承诺免费设计/免费施工图。
- `robots.txt` 保持 Allow + Sitemap；`llms.txt` 既有文件本轮未修改、未新增未验证的 AI 抓取声明（是否补充配置页条目见待确认）。

### 4. AEO 问答与 FAQ 可读性

- 8 条 FAQ 用原生 `<details>/<summary>`，不依赖 JS，移动端可展开、无横向溢出（QA 7 视口验证）。
- 答案不使用绝对化承诺（如“保证通过审批/最低价/最快交期”）；涉及荷载、规范、审批时明确由当地注册工程师/主管部门确认。

## 未完成

- 未做 AI 搜索平台（ChatGPT/Perplexity/Google AI Overviews/豆包等）的实际引用测试或引用监控。
- 未修改 `llms.txt` 加入配置器页条目（避免在未确认 AI 抓取策略前变更站点级文件）。
- 未新增独立 `HowTo` schema；步骤以正文有序列表呈现，避免过度标记被判定为误导。

## 技术限制与数据缺口

- 生成式引擎是否引用/摘要页面不可控，无法保证展示；也没有工具可测“AI 引用率”。
- `FAQPage` 富结果展示受搜索引擎政策影响；`WebApplication` 是概念工具入口说明，并非可安装软件，故未标 `SoftwareApplication` 的下载/价格字段。
- 没有真实用户提问数据（无站内搜索日志/Chatbot 日志），FAQ 问题基于销售常见疑问与页面边界推断（业务确认项）。
- 关键词搜索量与 AI 平台流量：**DATA GAP**。

## 证据

- 源码：`src/components/ConfiguratorLanding.astro`、`src/layouts/BaseLayout.astro`
- `evidence/build-inspect.json`：zh/en 配置页 H2 结构（定义→适用→用途→参数→使用→无图纸→已有图纸→对比→限制→制造出口→FAQ→CTA），`ldTypes`、`faqDetails=8`
- `evidence/preview-verify.json`：18 页无 old free claim/risk words；配置页 JSON-LD 类型（Organization/BreadcrumbList/WebPage/WebApplication/FAQPage）
- `evidence/qa-preview-report.json`：FAQ 数量、schema 检查、移动端无溢出
- `screenshots/qa-preview/zh-config-1440.jpg`、`en-config-1440.jpg`、`zh-config-390.jpg`

## 风险与影响

- FAQ/边界文案较长，可能让希望“马上在线画图”的用户觉得限制多；这是有意做的预期管理，但对转化影响需上线后观察。
- 若未来设计台新增收费/注册/导出能力，当前 `isAccessibleForFree=true` 与“免费使用在线配置工具·无需注册登录”必须同步更新，否则构成信息不一致。
- `llms.txt` 未加入配置器页，AI 爬虫发现主要依赖正常站内链接与 sitemap；可在上线后观察是否需要补充。

## 需业务负责人确认事项

1. 确认 FAQ 问题与答案符合实际销售口径（尤其“是否免费/是否需要注册/能否导出图纸/是否能用于审批”）。
2. 是否同意后续更新 `llms.txt` 加入中英配置器页及工具边界说明。
3. 是否需要在 Production 上线后做一次 AI 搜索平台人工采样（记录是否被引用/描述是否准确），作为 GEO 复盘证据。