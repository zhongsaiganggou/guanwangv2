# 国际标准知识集群 · 落地实施说明

> 阶段：第三阶段 P1 ｜ 核验日期：2026-11-30
> 现状结论：**本轮未新建线上标准页**；本文记录落点规划、章节槽位、内链归属与合规边界，作为下一阶段隔离 Preview 实装的施工规格。基线 `b586e95`，Production 未改动。

## 1. 建设原则（沿用 SOP 第三节）
- 在现有 Resources 资源中心内建设，**不照搬 LISUN 导航、不新建重复的一级导航体系**。
- 优先复用现有 URL 与内容资产；确有独立搜索需求才在独立分支建新页，并记录新增理由与关键词归属。
- 标准介绍≠企业认证；未核验版本号/参数不得写成确定设计结论；不转载受版权保护的完整技术标准。
- 中英页面分别做搜索意图适配，不得机械翻译。

## 2. 三个标准主题落点

| 主题 | 现有关联资产 | 规划页面（Preview 候选） | 关键词归属 | 状态 |
|---|---|---|---|---|
| ASTM A36 / A572 / A992 结构钢材 | 现挂 `/en/components/fabricated-steel-beams-columns/`（partial） | `/en/resources/standards/astm-structural-steel-grades/`；zh 对应 `/zh/...` | GSC 真实词 `astm a572 grade 50 supplier philippines` | 草稿已成（`drafts/standard-astm-steel-grades-draft.md`），待实装 |
| AWS D1.1 / D1.1M 焊接规范 | 关联 `/en/manufacturing-quality/` | `/en/resources/standards/aws-d1-1-welding/`；zh 对应 `/zh/...` | 焊接规范采购/工艺核查类 | 草稿已成，待实装；**规范非企业认证** |
| 马来西亚 CIDB 合规枢纽 | 聚合现有三篇博客：`cidb-coa-imported-steel-structures`、`cidb-contractor-registration-steel-building-malaysia`、`ibs-score-steel-building-malaysia`；关联 `/en/markets/malaysia/` | `/en/resources/standards/cidb-malaysia-steel-projects/`；zh 对应 `/zh/...` | 马来西亚钢结构项目注册/进口合规 | 枢纽只做导航总览，细节复用三篇博客，不重复 |

## 3. 标准页必备章节槽位（SOP 第三节）
1. 标准名称及编号
2. 发布机构
3. 已核实适用版本（未核验则写"以现行有效版本为准，下单时核验"，不臆造年份）
4. 首段直接回答核心问题
5. 适用范围及限制
6. 对钢结构采购的影响
7. 对设计、制造及质量检验的影响
8. 客户需要核查的文件（MTC/工艺规程/检验记录等）
9. 常见采购误区
10. 相关标准及区别（如 ASTM 管材料 / AISC 360 管设计 / AWS D1.1 管焊接）
11. 工程采购检查清单
12. FAQ
13. 官方权威资料来源 + 最后核验日期
14. 相关解决方案内链
15. 真实案例（有充分证据时；无证据不写）
16. 项目询价 CTA（A/B 类入口）

## 4. 合规边界（硬约束）
- ISO 9001、CIDB 注册：负责人确认但**证书原件 PENDING、`public_allowed=false`**，标准页不得宣称已取得对应认证。
- EN 1090、CSA CWB、ISO 3834：继续锁定 PENDING，不写 CE 标志/认证编号/扩大范围。
- AWS D1.1 是焊接技术规范、FORM E 是优惠原产地证明，**均不得作为企业体系认证展示**。
- 材料牌号力学性能（如 A36 屈服 ≥250 MPa、A572 Gr.50/A992 ≥345 MPa）属公开规范常识，可作一般参考；具体工程设计以所在地规范、荷载与专业设计为准。
- 不新增未证明认证编号、不使用虚构证书/标志、不宣称已完成证书原件核验。

## 5. 内链与 Schema 规划
- 内链：标准 ↔ 对应组件页/制造质量页/方案页/相关博客；仅链真实存在页面，上线前死链扫描。
- Schema：复用 `BaseLayout` 自动注入的 Organization + BreadcrumbList；标准知识页按页面类型补 Article/Article Schema 槽位，**不虚构 Review、Rating、Product 价格、认证或作者身份**。
- hreflang/canonical：新页纳入既有 SEOHead 体系，成对 en/zh；URL 变更与 noindex 走独立风险审查。

## 6. 本轮未实装原因与下一阶段前提
- 浏览器/桌面自动化通道在本机不可用，无法完成三断点真机截图、Console 错误读取与 Lighthouse 实测；按 SOP 第十一节，不得仅凭本地 build 通过即宣称页面验收通过。
- 下一阶段前提：① 可用真机/浏览器验收通道；② 隔离 Preview 可访问并防索引；③ 三篇 CIDB 博客与组件/质量页内链存活复核；④ 标准版本号与适用范围再核一遍官方来源。
- 实装后须跑：Astro 完整构建 → `seo:check` → 中英对应关系核对 → 内链/Schema/图片 ALT 检查 → 隔离 Preview 证据留存。
