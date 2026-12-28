# 10 CTA 与转化路径审计

日期：2026-12-25　数据源：`evidence/site-audit-2026-12-25.json`（CTA/内链/转化页）、`evidence/ga4-extra-2026-12-25.json`、`evidence/data-summary-2026-12-25.json`、`evidence/preview-qa-matrix.json`

## 1. 现有转化入口盘点

| 入口 | 站内位置 | 现状/口径 | 数据事件 | 问题 |
|---|---|---|---|---|
| 项目表单（RFQ/project form） | contact、steel-structure-quote、方案页、文章 CTA | 双路径：有图纸/BOQ 或 无图纸/需求描述；含图纸上传 | `project_form_start`、`project_form_submit`、`generate_lead`、`drawing_upload`、`form_error` | 28d 20 start→1 submit；7d 全 0；需验证事件去重与表单错误 |
| 3D 配置器/设计器 | 首页、configurator 页、方案页 promo | 设计台 `design.zhongsai-steelstructure.com/workbench?lang=zh|en`；本轮未改共享设计组件 | `configurator_click`（GA4 0 行） | DATA GAP：生产 GTM 未发布该事件配置；`/zh/configurator` 审计未识别到明确 CTA 且内容薄 |
| WhatsApp | 悬浮/联系入口 | 统一直达 `wa.me/8613192007378` | WhatsApp 点击（28d 17、90d 50） | 需保证各端可点、事件带 page_location；不写微信替代 |
| 企业邮箱 | 联系/页脚 | `zb@zhongsai-steelstructure.com` | email 点击（28d 7、90d 11） | 禁止个人 Gmail；正文不写微信 |
| 电话（90d 有 28 次点击） | 悬浮/联系 | 需与官网公开号码一致 | phone 点击 | 检查移动端快捷栏遮挡与号码一致性 |
| 微信（历史事件） | 现有悬浮/联系（历史） | GA4 28d 15、90d 38 点击 | 与“正文不写微信”口径有张力 | 需业务确认是否保留悬浮微信入口；至少不新增正文微信文案 |

## 2. 审计发现

- `cta_not_detected` 仅 1 页：`/zh/configurator`（91 units，设计器入口页，归 WEB-DESIGN-02 避让范围，本轮未改）。
- `internal_links_lt_2` 8 页：`/en|/zh/configurator`、`/en|/zh/contact`、`/en|/zh/export-delivery/shipments`、`/en|/zh/steel-structure-quote`——其中 contact/quote 是核心转化页，内链不足会减少权重与上下文引导，建议下一批在正文补“相关方案/技术文章/案例”内链（不改变 URL/表单/API）。
- 首批改造页面已补/保留明确 CTA：制造页、detailing 页、农业页、桁架页、泰国页、锚栓指南均保留或新增强调 CTA/资料链接；泰国页新增 FAQ 与责任边界、内链由 3 增至 4。
- 交互验收（Preview）：contact 页第二个 tab 点击后 `aria-selected=true`，切换正常（未提交表单）；manufacturing FAQ 按钮、Thailand details、mobile menu 均真实点击有效。

## 3. 漏斗数据诊断

| 环节 | 28d 当前 | 28d 前周期 | 90d 当前 | 解读 |
|---|---:|---:|---:|---|
| sessions | 2900 | 1185 | 4817 | 总量增长受 Direct 主导，需去伪 |
| `project_form_start` | 20 | 71 | 174 | 开始填表骤降；检查页面流量结构与表单入口曝光 |
| `project_form_submit` | 1 | 9 | 18 | 提交率（start→submit）5.0%（前 12.7%、90d 10.3%） |
| `generate_lead` | 1 | 9 | 18 | 与 submit 同步，当前事件口径基本一致 |
| `drawing_upload` | 1 | 7 | 8 | 图纸上传事件量低，可能受表单路径/文件大小/用户意愿影响 |
| `form_error` | 1 | 6 | — | 量小但存在；需检查错误原因与提示 |

- 7d：sessions 1000，但所有 tracked lead/form 事件为 0；说明近一周没有有效表单转化，不能以 sessions 增长作为增长结论。
- 90d 联系点击高于表单：WhatsApp 50、WeChat 38、phone 28、email 11；说明即时沟通是真实成交路径之一，应保证可点与归因统一，同时用表单收集结构化项目资料。

## 4. 分阶段转化策略（对齐 02 矩阵）

| 阶段 | 主 CTA | 次 CTA | 落地页示例 |
|---|---|---|---|
| S1–S2 认知/方案 | 查看方案/尝试 3D 设计器 | 阅读指南 | 方案页、home、configurator（需内容/CTA 改进） |
| S3–S4 设计/深化 | 下载/阅读资料/发送图纸评审 | 提交项目条件 | detailing、manufacturing-quality、技术博客 |
| S5 报价/比较 | 提交项目资料获取报价条件 | WhatsApp 咨询 | steel-structure-quote、contact、market 页 |
| S6–S7 下单/生产 | 查看制造与质检流程 | 联系项目团队 | manufacturing-quality、export-delivery、shipments |
| S8 安装/复购 | 获取安装技术指导 | 再次询盘 | 安装类博客、FAQ、projects |

## 5. 建议行动与门禁

1. **先修数据再谈优化**：在 Preview/调试环境验证 `project_form_*`、`generate_lead`、`drawing_upload`、`form_error`、`configurator_click` 触发；生产 GTM 发布需业务授权，本轮不动生产 GTM/GA4。
2. **统一 UTM/来源**：WhatsApp/邮件/表单的点击事件带 page_location、button_position、page_language；Direct 流量增长需排查内部 IP/测试设备/机器人。
3. **报价页/联系页补内链与 FAQ**：解决 `internal_links_lt_2`，增加“需要准备什么资料/多久回复/是否可签 NDA（如不可承诺则不写）/能否处理图纸”等真实流程问答；所有时间承诺需业务确认，本轮不新增。
4. **不代填/不诱导**：不承诺“24 小时报价”等未确认时效；不写微信；不使用“best/cheap/world-class”；表单字段、API、Turnstile 均不在本任务改动范围。
5. **验收指标**：`project_form_start`、`project_form_submit`、`generate_lead`、`drawing_upload`、WhatsApp/email 点击的周环比；Organic Search sessions 与 GSC CTR；`configurator_click` 在 GTM 发布后单独看点击率与进入设计台转化。