# 05｜SEO 关键词及搜索意图研究

- 日期：2026-12-25
- 状态：**完成（定性 + 真实 GSC/GA4 数据；量化关键词数据为 DATA GAP）**

## 结论摘要

真实数据不支持“在线设计工具”已有高需求或现成排名机会：GSC 90 天内设计类英文查询曝光低且 0 点击，`/en/configurator/` 90 天仅 1 曝光 / 0 点击，`/zh/configurator/` 无数据；GA4 标准报表 `configurator_click` 0 行。SERP 定性观察显示英文与中文“在线设计/配置器”主要被厂商自助 3D 配置器、配置器软件商与专业结构设计软件占据，缺少“钢结构制造出口商”的轻量概念引导页。因此本轮关键词策略是：**避开工程软件/FEM/施工图/价格词，锁定“概念规划 + 配置工具 + 制造询价”长尾意图**，先补齐页面实体内容与结构化数据，上线后再用 GSC 验证。

## 实际完成

### 1. 真实数据摘录

| 数据源 | 指标 | 结果 | 解读 |
|---|---|---|---|
| GSC 90 天 | `steel detailing 3d drawings` | 176 曝光 / 0 点击 / 平均排名 58.8 | 偏详图深化词，意图不是在线配置器，排名远 |
| GSC 90 天 | `/en/configurator/` | 1 曝光 / 0 点击 | 页面几乎无搜索存在感 |
| GSC 90 天 | `/zh/configurator/` | 无数据 | 中文页无搜索信号 |
| GA4 35 天 | `page_view` 5602、`session_start` 3221、`scroll` 932、`click` 101、`project_form_start` 38、`contact_whatsapp_click` 19、`form_start` 18、`form_submit` 3、`generate_lead` 3、`drawing_upload` 2 | 真实事件基线 | 站内询盘链路存在但量小；设计类事件未见 |
| GA4 标准报表 | `configurator_click`（2026-11-20 至 12-24） | 0 行 | 没有已采集的入口点击证据 |
| GA4 Realtime | `configurator_click` 3 条 | 2026-12-25 早先 WEB-DESIGN-01 验收测试点击 | 非真实用户行为，不引用为需求证据 |

- 以上仅引用数值；未获取或推断任何关键词搜索量、KD、CPC、竞争度（**DATA GAP**）。
- `gsc-configurator-page-queries-90d.json` 过滤条件疑似失效，只留档不引用。

### 2. SERP 定性观察（2026-12-25）

- 英文 `steel building configurator online design tool`：结果为厂商自助 3D 配置器（Nuecosystems、Maverick、Boyers、metal-buildings.org）与配置器软件商（HiStruct、confBuild）；头部页面普遍主动说明“工具用于方案对齐/不是报价或工程计算”。
- 英文 `steel structure design tool 3D steel building designer`：偏专业结构软件（CalcSteel、SAFI、SkyCiv、Dlubal、ACCA、GRAITEC），涉及 FEM 与规范验算。
- 中文 `钢结构 在线设计 厂房 配置工具`：配置器软件商（Simplio3D、confBuild）与结构软件（YJK/PKPM/SteelFrameLAB）为主；缺少制造出口商轻量概念引导页，但用户也容易把“设计”理解为结构计算/施工图。
- 完整记录见 `evidence/serp-observations-2026-12-25.md`。

### 3. 关键词簇与意图映射（用于页面文案与 Title/Desc，不用于承诺排名）

| 簇 | 示例词（中/英） | 搜索意图 | 对应页面/板块 | 竞争/风险 |
|---|---|---|---|---|
| 概念配置工具 | 钢结构在线配置工具 / steel building configurator online | 想快速看建筑大致样子/尺寸可能性 | `/zh/configurator/`、`/en/configurator/` 首屏与工具说明 | 不争夺“全功能 3D 配置器/价格计算器” |
| 前期方案/建厂想法 | 没图纸 怎么规划钢结构厂房 / plan steel building without drawings | 早期规划、需要引导 | 首页 Hero A、配置页“无图纸 3 步” | 教育型，转化中低 |
| 已有图纸询价 | 钢结构厂房报价 需要什么图纸 / steel structure quote drawings BOQ | 高意向询盘 | `/steel-structure-quote/`、配置页“已有图纸清单” | 直接承接转化，不抢设计词 |
| 制造与出口边界 | 钢结构设计 制造 出口 分工 / steel structure fabrication export | 找能落地的供应商 | 配置页“制造出口 6 步 + 中赛/当地责任边界” | 与现有首页/产品页协同 |
| 概念 vs 正式设计 | 概念设计 和 施工图 区别 / concept design vs construction drawings | 怕被误导、想划清边界 | 配置页对比表与限制 | 建立信任，非流量词 |
| 固定不变 | 钢结构厂房/仓库/夹层/马来西亚市场 | 产品/市场采购 | 既有产品与市场页 | 本轮只加场景 promo，不重写 |

### 4. 本轮实际落地的关键词/文案决策

- Title/Desc 去除“免费设计 / Free Online Tool”，改为“在线钢结构建筑配置工具｜概念方案示意｜中赛钢构”与 “Online Steel Building Configurator | Concept Planning | ZhongSai”。
- H1 用“在线配置钢结构建筑初步方案 / Configure Your Steel Building Concept Online”，明确“初步/概念”。
- 正文覆盖：工具是什么/不是什么、6 类用途、可调参数与边界、4 步使用、无图纸 3 步、已有图纸清单、概念 vs 正式设计 6 行对比、6 条限制、制造出口 6 步与责任边界、8 条 FAQ。
- 不出现：免费设计、免费在线设计、免费开始设计、Free Online Tool、价格/每㎡单价、节省比例、排名/客户/面积/吨位等无依据数字。
- 锚文本：首页/模块/配置页 CTA 统一为自然行动词（“开始设计我的建筑 / Start Designing Your Building”），不堆砌关键词。

## 未完成

- 未获得搜索量/KD/竞争度/CPC 数据（无授权关键词工具）。
- 未做上线后的 GSC 收录/排名验证（需部署 Production 后 4–8 周）。
- 未做竞品页面逐个词频/外链定量对比。

## 技术限制与数据缺口

- GSC 样本极小、90 天设计类词 0 点击，不能证明“无需求”，只能说明“当前没有可依赖的自然搜索入口”。
- SERP 结果随地域/账号/时间变化；本轮只做页面类型与公开表述的定性记录。
- 关键词数值：**DATA GAP**。
- GA4 标准报表 `configurator_click` 0 行可能是事件尚未在正式 GTM 容器发布/配置，不能据此推断入口无人点击。

## 证据

- `evidence/gsc-queries-28d-2026-12-24.json`、`gsc-queries-90d-2026-12-24.json`、`gsc-pages-90d-2026-12-24.json`、`gsc-configurator-page-queries-90d.json`（仅留档）
- `evidence/ga4-events-35d-2026-12-24.json`、`ga4-configurator-click-2026-11-20_2026-12-24.json`、`ga4-configurator-click-dimensions.json`、`ga4-realtime-2026-12-25.json`
- `evidence/serp-observations-2026-12-25.md`
- 构建页元数据：`evidence/build-inspect.json`、`evidence/preview-verify.json`

## 风险与影响

- 若业务负责人预期“上线在线设计页即可带来搜索流量”，会与真实数据不符；本轮应以入口曝光/点击/询盘辅助为主指标。
- 中文“在线设计”可能吸引想找结构计算软件/施工图的用户，页面已前置“不替代正式工程设计、结构计算与当地审批”，但仍可能有跳出。
- 不发布 GTM 配置就无法在正式 GA4 看到 `configurator_click`，上线后无法评估入口效果；本轮未改生产 GTM（任务禁止）。

## 需业务负责人确认事项

1. 确认“不争夺工程软件/FEM/施工图/价格词，只做概念规划与制造询盘”的关键词边界。
2. 上线后是否安排 GTM 容器发布，使 `configurator_click` 进入正式 GA4 标准报表。
3. 是否提供关键词工具数据，用于上线后 4–8 周的优先级复盘。