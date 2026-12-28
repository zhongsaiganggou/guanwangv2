# 06 SEO 及 GEO 关键词边界

- 日期：2026-12-25
- 关键词基线：`docs/WEB-GROWTH-01/assets/keyword-library-2026-12-25.csv`（88 行，本轮未改动）
- 结构化检查：`evidence/seo-check-final.log`、`evidence/build-inspect-integration.json`

## 1. 边界总原则

1. **一个查询意图只设一个主承接页**：设计工具页只承接“在线配置/概念规划/设计工具”意图；首页承接品牌与“钢结构制造商/出口商”；产品页承接建筑类型与采购词；博客承接信息型问题。避免配置页与首页、产品页、博客在“steel structure design / 钢结构设计”类词上互相蚕食。
2. **设计相关词不等于“工程设计服务”**：配置页关键词与文案限定为概念方案、初步选型、在线配置；`engineering-design` / `project-planning` 商业页仍承接可付费的工程协调与深化服务意图，两者通过锚文本与 CTA 明确区分。
3. **URL 冻结**：本轮未新增/删除/改 canonical/改 hreflang 路径/改 redirect；构建 384 页、sitemap 374 个 URL（`<loc>` 374，url blocks 374，单语 0，配对 374，dangling alternates 0，redirect 71）。
4. **GEO（生成式引擎优化）以可抽取事实与清晰边界为先**：答案前置、FAQ 一问一答、明确实体名称/角色/能力/限制；不制造客户证言、评分、排名、奖项或“免费工程设计”等可被引用的错误事实。

## 2. 关键词集群与页面归属

| 集群 | 主承接页（EN / ZH） | 目标意图示例 | 禁止/让给其他页面的词 |
|---|---|---|---|
| 品牌与制造商 | `/`、`/zh/` | ZhongSai Steel Structure、中赛钢构、steel structure manufacturer/exporter、钢结构厂家 | “free steel building design software”“online configurator”等工具词让给配置页 |
| 在线配置工具 | `/en/configurator/`、`/zh/configurator/` | online steel building configurator、steel building configurator、钢结构在线配置、钢结构建筑配置工具、概念方案 | “steel structure design service / 钢结构设计服务 / 施工图设计 / 结构计算 / engineering design quote”让给工程服务页 |
| 工程与项目前期 | `/en/engineering-design/`、`/en/project-planning/` 及 ZH 对应页 | steel structure engineering design、project planning、深化设计、设计协调 | “online configurator / free tool / 在线配置”让给配置页 |
| 产品/建筑类型 | `steel-workshop`、`steel-warehouse`、`agricultural-steel-buildings`、`commercial-public-steel-buildings`、`steel-mining-factory`、`special-custom-steel-structures` 及 ZH 对应页 | steel workshop/warehouse building、厂房钢结构、仓库钢结构等采购/方案词 | “如何选型/造价/流程”等信息词让给博客 |
| 报价与联系 | `/en|zh/steel-structure-quote/`、`/en|zh/contact/` | steel structure quote、钢结构报价、询盘 | 本轮已移除设计台 banner/compact 推广，避免交易意图被分流 |
| 信息型博客 | `/en|zh/blog/<slug>/` | how to、cost、guide、comparison、standard、CIDB 等 | 不抢商业页交易词；文中推荐工具只用与意图匹配的 A/B/C 级链接 |

## 3. 配置页 SEO/GEO 落地要点

- **Title / Meta / H1**：均含“概念 / 在线 / 配置”限定词，见报告 05；不写“free engineering design”“instant quote”“certified design”等误导词。
- **首屏答案句**：说明“在线输入概念、即时示意、仅概念阶段、不代替注册工程师”；匹配 AI 搜索对“What is a steel building configurator?”类问题的直接回答偏好。
- **FAQ（8 条）**：集中回答免费范围、是否需要登录、是否可下载图纸/计算书、能否用于审批、与正式设计关系、数据是否保存等；每问首句直接回答，不绕圈。
- **实体与责任边界**：中赛角色（engineering coordination/detailing、制造/QC、包装装柜、出口协调、安装技术指导）与当地角色（许可、注册工程师、基础土建、本地人工吊装、审批）写清，便于生成式引擎正确抽取。
- **Schema**：配置页保留 WebApplication 与 FAQ 相关结构化数据；`seo:check` 通过，未报 schema/JSON-LD 解析错误。
- **内链与锚文本**：配置页 8 个站内链接指向首页、报价与 6 类建筑；其他页面按 A/B/C/D 分级指向配置页，锚文本分别用 `configurator` / `concept planning` / `配置工具` 等自然变体，不堆砌统一精确匹配锚文本。
- **GEO 禁止项**：不得在配置页或博客里虚构使用人数、项目案例数、客户 logo、评分、认证（如“免费生成盖章施工图”“AI 自动通过审批”）；所有免责声明与第三方证书口径按报告 03。

## 4. 门禁与证据

| 检查 | 结果 | 证据 |
|---|---|---|
| 构建与单语检查 | PASS，384 pages built，`check-en-cjk` PASS | `evidence/preview-build-final.log` |
| SEO 门禁 | PASS，single-language 0、paired en/zh 374、dangling alternates 0、SHADOWED_WRONG_TARGET 0、redirect 71 | `evidence/seo-check-final.log` |
| 内链唯一数量 | 8 个原低内链页面内容区唯一内链 2–8；`/en|zh/configurator/` 各 8 | `evidence/final-internal-link-counts.json` |
| 设计台推广 | A8 / B80 / C21 / D168 / none105，`promoViolations=0` | `evidence/build-inspect-integration.json` |
| 旧 275 页推广范围 | CSV 277 行；contact/quote 已改 D 无推广 | `04-275页设计推广分级清单.csv` |
| 关键词库 | 88 行保留，不新增/不删减词条 | `docs/WEB-GROWTH-01/assets/keyword-library-2026-12-25.csv` |

## 5. 遗留与后续边界维护

- GROWTH-01 审计中未处理的标题/描述长度项（如 61 页 description 偏短、30 页 title 偏短、3 页 description>170、2 页 title>65）未在本轮批量改写；属后续内容优化 backlog，不应以本轮关键词边界治理名义批量改标题导致排名波动。
- `configurator_click` 事件目前 GA4 全周期为 0，无法验证点击行为与关键词转化关系（报告 07）；在 GTM 核对完成前，不把配置页当“已验证高转化”案例对外汇报。
- 后续若新增设计工具类文章，须先在此边界表登记主承接页，确保不与配置页/工程服务页形成 70–80% 意图重叠，再进入发布流程。