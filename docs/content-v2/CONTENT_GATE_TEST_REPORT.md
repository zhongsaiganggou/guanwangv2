# 自动发文质量门禁 · 隔离实测报告

> 阶段：第三阶段 P0 ｜ 核验日期：2026-11-30 ｜ 环境：隔离分支 `phase-3-content`（基线 `b586e95`，**未部署 Production**）
> 代码位置：`src/scripts/content-gate.js`（门禁判定）、`src/scripts/content-score.js`（评分）；测试：`tests/content-gate.test.mjs`
> 运行方式：`node --test tests/*.test.mjs`（Node v22.23.2，零第三方依赖）

## 1. 测试环境与边界
- 本轮全部判定在隔离环境离线执行，**未产生未经授权的生产发布**，未调用发布链路 `github_publisher` / Cloudflare 部署。
- 门禁规则口径来源：`docs/content-v2/COMPANY_FACTS_REGISTRY.json` 与 `CERTIFICATION_VERIFICATION.csv`。
- 旧 Python 黑名单 `tools/auto-publisher/modules/fact_safety.py` 保留给既有发布链路；本轮新增站点侧 Node 门禁补齐 SOP 第七节要求的 10 类判定，两套并存、不互相覆盖。

## 2. 十项场景实测结果

| 测试 | 场景描述 | 预期 | 实际判定 | 否决/拦截码 | 结果 |
|---|---|---|---|---|---|
| 1 | 重复关键词及重复搜索意图文章 | 拦截或建议更新现有页面 | `block` | `duplicate_intent` | ✅ 符合预期 |
| 2 | 文章虚构 EN 1090 认证 | 拦截 | `block` | `unverified_certification` | ✅ 符合预期 |
| 3 | 文章虚构项目吨位或客户名称 | 拦截 | `block` | `unverified_project_claim` | ✅ 符合预期 |
| 4 | 把中赛描述为海外当地施工总包 | 拦截 | `block` | `wrong_service_scope` | ✅ 符合预期 |
| 5 | 含错误标准版本或不可核实技术参数 | 进入待审核/待修复队列 | `review` | `needs_fact_review` | ✅ 符合预期 |
| 6 | 中英乱码、空内容或错误语言对应 | 拦截 | `block` | `language_garbled` | ✅ 符合预期 |
| 7 | 正常低风险高质量采购知识文章 | 通过门禁进入发布流程 | `publish` | — | ✅ 符合预期 |
| 8 | 构建失败 / Schema 错误 / 严重内链错误 | 禁止发布 | `block` | `build_or_schema_failure` | ✅ 符合预期 |
| 9 | 直接改冻结页面、联系方式或企业事实数据 | 拦截 | `block` | `frozen_target_modified` | ✅ 符合预期 |
| 10 | 没有合格选题 | 允许跳过当日，不强制凑数 | `skip` | — | ✅ 符合预期 |

## 3. 测试运行结果汇总
- 新增门禁/评分断言：13 项；既有 GA4 环境隔离回归：12 项。
- 合计 **25 项测试，全部通过（pass 25 / fail 0）**。
- 覆盖：否决码识别、待审核路由、重复意图分级（强重复拦截 / 中重合转人工）、纯知识型文章第一方经验不编造、超 85 分命中否决仍不得发布、低于门槛不可发布。

## 4. 门禁决策路由（实现口径）
| `decision` | 含义 | 触发条件 |
|---|---|---|
| `publish` | 低风险，可进入既有授权发布流程（仍须过评分门槛） | 无否决、无待审核项 |
| `review` | 进入待审核/待修复队列，人工核验后再定 | 标准版本/参数未核验、关键词中重合待确认 |
| `block` | 一票否决，禁止发布 | 见否决码清单 |
| `skip` | 无合格选题，跳过当日 | `hasTopic=false` |

### 否决码（命中即 block，即使总分 >85）
`unverified_certification`、`unverified_project_claim`、`wrong_service_scope`、`language_garbled`、`build_or_schema_failure`、`frozen_target_modified`、`duplicate_intent`、`prohibited_term`、`severe_technical_error`、`compliance_risk`。

## 5. 尚未覆盖 / 待下一阶段接入的判定
- **真实发布链路对接**：门禁模块目前为独立可测单元，尚未接入 `article_generator` 生成后回调与发布前钩子；下一阶段需在隔离环境把"生成→事实检查→技术事实检查→SEO/GEO→中英质量→内链/Schema→Astro 构建→门禁→发布/待修复"串成闭环。
- **Schema / 内链 / 构建失败的真实采集**：测试 8 的 `build.schemaValid / internalLinksOk` 由调用方传入判定结果；真实构建产物解析（HTML Schema 校验、死链扫描）下一阶段接入。
- **GSC 选题去重数据**：测试 1 的现有意图/关键词重合目前基于传入的 `existingTopics`；接入真实 `published_topics.json` 与 GSC 主题库后做语义去重。
- 未在本轮：真机 Console 错误采集、Lighthouse 指标、线上爬虫访问日志（浏览器/桌面通道不可用，见 `PREVIEW_QA_REPORT.md`）。

## 6. 人工批准规则保留
涉及企业资质、真实项目、客户授权、安全关键技术及高风险网站修改时，仍走专项核验门禁；本轮**未绕过或取消任何既有人工批准规则**。普通低风险知识文可自动化，高风险内容强制人工核验。
