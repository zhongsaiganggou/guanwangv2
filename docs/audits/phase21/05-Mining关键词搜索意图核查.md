# 05 · Mining 关键词搜索意图核查

> 数据源：GSC 真实 query（当期 159 个 mining 相关词）+ 页面源码 src/pages/en/steel-mining-factory/index.astro。
> 目的：判断这些词是否符合中赛真实业务（钢结构制造 / 出口），识别错误意图。

## 1. 页面定位核查（合规）

- H1："Steel Structures for Mining, Energy and Heavy Industrial Projects"。
- 通篇定位为矿山 / 加工设施 / 输送 / 设备平台提供**钢结构支撑**（support structures for processing equipment、support frames for crushers），而非卖矿山机械。
- 第 493–505 行有明确"ZhongSai Does Not Directly Undertake"框，列出不承担：本地施工 / 安装、基础施工、矿山运营 / 选矿、local general contracting / EPC、**Mining equipment supply or process engineering**、Conveyor equipment manufacturing、报关、货代。
- 第 591 行再次声明不充当 local general contractor / EPC，本地土建由当地承包商负责。
- Grep 未发现 "we sell / supply / manufacture mining machine" 类不当措辞。

**结论：页面定位与中赛真实业务一致，边界声明清晰，未发现错误暗示。本批不改 Mining 页面。**

## 2. 真实 query 意图分类

| 类别 | 与中赛业务 | 代表词 | 排名 / 表现 |
|---|---|---|---|
| A. 矿山设备配套钢结构 | 高相关 | steel structure for mining equipment in china / exporter / supplier / in bulk | pos 5–10，曝光高但 0 点击 |
| B. 矿业加工设施 / 厂房 | 高相关 | steel structure for mining project、mining steel structure supplier/fabrication、industrial steel structure for mining equipment | pos 12–26 |
| C. 管廊 / 输送 / 设备平台 | 高相关 | mining pipe rack、conveyor gallery / trestle、industrial pipe rack、pipe rack in refinery | conveyor gallery 类 pos 3.7–9.6，有少量点击 |
| D. 储料 / 料仓结构 | 中相关 | storage silo、steel plate sand/gypsum/cement/clinker/petroleum coke silo | 大量 pos 40–100，意图混杂（成品料仓 / 设计标准 / 钢结构） |
| E. 无关 / 异常 | 排除 | "# directive…"、"# role you are an exact visual-grounding assistant…"、"more images"、theoretical weight meaning | 异常提示词泄漏 / 信息型，无商业价值 |

## 3. 商业相关性判断

- **高相关（A/B/C）**：含 "steel structure" + mining/pipe rack/conveyor + manufacturer/supplier/exporter/factory 的词，正是中赛目标客户搜索，且多个排在首页（pos 4–10），是优先承接对象。
- **中相关（D）**：料仓类中赛可做钢料仓结构，但搜索者意图在成品筒仓 / 设计标准 / 钢结构之间混杂，且排名靠后，需在页面 / 文章中区分承接范围，不宜盲目扩量。
- **排除（E）**：异常提示词（疑似把系统提示当搜索）与纯信息型词，无商业价值，不投入。

## 4. 关键机会与问题

- 高价值词排名靠前却 0 点击：如 steel structure for mining equipment in china（pos 8.7 / 54 曝光 / 0 点击）、china steel structure for mining equipment（pos 5.2 / 35 / 0）。
- 页面本身：en/steel-mining-factory 226 曝光 / 1 点击 / pos 13.9，CTR 偏低（约 0.44%），有排名但点击弱，存在标题 / 描述 CTR 优化空间。
- 对比：conveyor-gallery 文章 185 曝光 / 3 点击 / pos 7.2，说明输送类内容点击更健康。

## 5. 建议（本批不改页面，仅记录）
1. 保持页面"钢结构支撑、不做矿山设备"的边界，不新增任何设备供应 / EPC 措辞。
2. 针对 A/C 类 pos 4–10 但 0 点击的词，优化 title / meta description 与 H1，前置主词、明确"manufacturer / exporter / factory"，提升 CTR。
3. 料仓类（D）在对应文章中明确"提供钢料仓结构制造，不做本地安装 / 工艺设计"，过滤错误意图。
4. 异常提示词（E）不处理、不跟进，仅在数据层标注。
5. 后续按 GSC 持续跟踪点击与排名变化，避免与现有页面意图重叠。

## 6. 边界
本轮仅核查与分类，未修改 Mining 页面，未访问客户 PII，未 Git 操作、未部署。
