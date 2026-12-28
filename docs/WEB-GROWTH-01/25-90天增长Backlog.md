# 25 90 天增长 Backlog

日期：2026-12-25　说明：按优先级排序的可执行清单；“本轮状态”仅反映本任务实际完成情况，未完成项不标记为已完成。负责人中“业务”= 用户/中赛业务确认，“开发/发布”= 后续授权执行人，“内容”= 内容运营/自动发文任务，“设计侧”= WEB-DESIGN-02 或后续设计任务。

## P0（先做，未清零不扩写认证/案例）

| ID | 事项 | 负责 | 验收标准 | 本轮状态 |
|---|---|---|---|---|
| P0-1 | 业务确认证书/认证公开口径：CE EN 1090、ISO 3834-2、CSA CWB、CIDB 等持有人、法定主体、覆盖工厂/范围、有效期、可否公开；重点 `/zh/about` 证书编号/有效期、manufacturing-quality 证书持有人（惠州市东弘钢构有限公司 / CFS Trading & Construction Sdn. Bhd. / 惠州汇景工厂）及 Note | 业务 + 内容/开发 | 形成“可公开事实表”；38 页 `certification_wording_check` 逐页处置（保留合理教育引用/加条件/改写/删除）；不把合作方认证写成中赛自身 | 未开始（仅审计登记，未修改 about/home 等） |
| P0-2 | 核实品牌事实与对外数据：20 年/15 年/年产 10 万吨/300+ 工人/40+ 国家；制造基地表述；禁止恢复未经核实面积/产能/人数/年限/国家数 | 业务 | 唯一事实来源书面确认；所有页面/llms.txt 一致 | 未开始（本轮只沿用既有口径，不新增） |
| P0-3 | 核实项目可公开信息：42 个案例页参数、照片授权、客户名可公开性、竣工状态；重点 T2（~4,600 t/209 Kingposts 未确认） | 业务 | 项目事实表；不实/未授权项撤下或中性化；案例页只展示已确认内容 | 未开始（未改案例页/未扩散 T2 数字） |
| P0-4 | 统一联系方式与责任边界口径：企业邮箱 `zb@zhongsai-steelstructure.com`、WhatsApp `wa.me/8613192007378`；正文不写微信/不放个人 Gmail；保留悬浮微信入口需业务确认 | 业务 + 开发 | 页面/Schema/llms.txt 一致；客服不出现个人邮箱/微信导流 | 部分（本轮改造页遵守；全站巡检未做） |

## P1（30–60 天：技术 + 内容高价值）

| ID | 事项 | 负责 | 验收标准 | 依据/本轮状态 |
|---|---|---|---|---|
| P1-1 | 修 2 页坏内链（`/en|/zh/blog/steel-structure-installation-process-guide` → 不存在 `packing-loading-steel-export`） | 开发/发布 | 指向现有真实文章；`seo:check` + 构建审计 `internal_link_target_missing=0` | 16/17 报告；未开始（本轮未碰该文） |
| P1-2 | 补 10 页 hreflang 不完整（7 篇 EN 博客 + `/en/markets/saudi-arabia` + 2 篇 ZH 博客，见 16 明细） | 开发/发布 | 三向 hreflang 与 canonical 一致；`seo:check` 为 0 问题（除已声明） | 16 报告；未开始 |
| P1-3 | contact/quote/shipments 6 页补内链（满足 `internal_links_lt_2`）；configurator 2 页归设计侧补内容/CTA | 开发/发布 + 设计侧 | 每页 ≥2 条上下文内链且目标 200；configurator 内容/CTA 改善 | 16/17 报告；未开始 |
| P1-4 | 首批 6 组 12 页上线：用户验收 Preview → commit → 合并/Production → GitHub（按授权流程） | 用户 + 开发/发布 | 用户确认后部署；生产 12 URL 200、生产模式 FAQ schema 10/12、复跑 7 视口 QA | 本轮已完成 Preview QA；**等待用户确认，未 commit/未上线** |
| P1-5 | 高价值页 CTR 改造批次 2：conveyor gallery（787/14/7.3，含 structure/trestle 词）、storage silo（843/0）、中文仓库+厂房造价分工、CIDB 文章（417/10/5.7）、吊车梁（20/5.75）、中文钢材牌号（619/0/6.8） | 内容 + 开发/发布 | 每篇首答/表格/FAQ/内链/CTA；不新建蚕食页；上线后 24h/7–14d 回读 | 05/07/12 报告；本轮仅规划，未改这些页（锚栓已改） |
| P1-6 | 全站 title/desc 清理：desc_under_60 59（Preview 后）、title_under_20 28、desc_over_170 3、title_over_65 2 | 内容 + 开发/发布 | 按曝光/优先级分批修；新改页 100% 符合长度；剩余旧页有排期 | 16 报告；本轮修 5 页（desc）+2 页（title）相关项 |
| P1-7 | `configurator_click` GTM 配置：与 WEB-DESIGN-01 待发布配置对齐，先 Preview/调试验证，再经用户批准发布生产 GTM；补全表单/WhatsApp/email 事件与 UTM | 开发/运营 + 用户授权 | GA4 能查到 configurator_click；表单 start→submit→generate_lead 漏斗可归因；周报分渠道/语言 | 04/10 报告；未开始（DATA GAP，本轮不改生产 GTM/GA4） |
| P1-8 | 排查 Direct 79%（2301 sessions）与 Unassigned 101、China 1792、US 552：内部 IP/测试设备/机器人/丢失 UTM | 运营/开发 | 去伪后周报给出总流量与 Organic Search 双口径；识别异常并过滤 | 04 报告；未开始（仅分析） |

## P2（60–90 天：内容集群、国家页、信任与性能）

| ID | 事项 | 负责 | 验收标准 | 依据/本轮状态 |
|---|---|---|---|---|
| P2-1 | 马来西亚（CIDB）内容集群：扩写 CIDB COA 文章（官方来源/日期/FAQ/到港文件），市场页 EN/ZH 按泰国模板扩写，内链到进口/厂房/仓库页 | 内容 + 开发/发布 | 不承诺代办/包过；引官方来源；GSC 马来点击/曝光提升；不新建蚕食页 | 09/12 报告；未开始 |
| P2-2 | 其它国家页：印尼 EN/ZH、新加坡（用已核实案例增强）、坦桑尼亚 desc 修复、markets hub 补摘要与内链；UAE/沙特先做 P0/P1 | 内容 + 开发/发布 | 每页按 09 模板；内链 ≥4；事实合规；UAE 认证先解决 | 09 报告；本轮仅泰国页完成 |
| P2-3 | 制造/质检/详图集群深化：补真实质检记录清单、第三方检验边界、装柜/包装文章互链；修安装流程页责任边界块 | 内容 + 业务核实 | 不夸大认证/检验承诺；每页 3–5 FAQ；内链到 contact/quote/manufacturing | 11/12 报告；本轮制造/详图页已补 FAQ |
| P2-4 | 安装类文章责任边界统一块与图示（锚栓/编号/临时支撑/吊装/基础） | 内容 + 设计 | 每篇明确中赛 vs 当地责任；图示物理合理；移动端可读 | 11/12 报告；锚栓已更新短答（未加图） |
| P2-5 | 性能实测：Lighthouse/Chrome headless 跑 12 目标页 + home/产品/quote/contact，归档 LCP/CLS/INP/TBT；检查图片压缩/懒加载/字体 | 开发/发布 | 有真实基线数值与问题清单；优化另批且避让共享组件 | 18 报告；未开始（本轮不编造性能数值） |
| P2-6 | 建“全量主题索引/去重索引”（从 `src/content/blog/{en,zh}` 自动生成）+ 补齐 `published-topics.md`；发布前 lint：title/desc 长度、单 H1、FAQ schema、内链 200、EN/ZH 同构、禁用词/认证措辞 | 内容/开发 | 脚本可重复运行；不修改现有自动任务本身（先评审） | 13 报告；未开始 |
| P2-7 | 案例证据卡：用 P0-3 项目事实表改造 42 个案例页（模块化字段、图片说明、供货范围、责任边界、相关方案/国家页内链） | 内容 + 业务确认 | 所有参数有出处；未确认留空/写按项目规格；不编造吨位/面积/交期 | 11 报告；未开始 |
| P2-8 | 转化页 CRO：contact/quote 增加“需要准备什么资料/流程”FAQ 与内链；测试中文 CTA 交替（contact vs quote）与 WhatsApp 入口；不写未确认回复时效 | 内容 + 运营 | CRO 改动有前后数据；`generate_lead` 与联系点击可归因 | 10/19 报告；未开始 |
| P2-9 | 广告承接准备（仅在 P0/P1 完成且业务决定投放后）：落地页矩阵、UTM、转化事件、A/B 方案 | 运营 + 用户决策 | 不投未修页；广告承诺与落地页一致；有 CPL/合格线索口径 | 19 报告；未开始（本轮不投放） |

## P3（90 天外/视数据决定）

| ID | 事项 | 负责 | 验收标准 | 依据 |
|---|---|---|---|---|
| P3-1 | 新建候选：datacenter steel、logistics storage steel warehouse 等先查现有覆盖（grep 全部 blog），质量门 ≥32 且无 70–80% 蚕食才新建 | 内容 | 选题评分与去重证据留档；否则并入方案页/存量优化 | 12 报告 |
| P3-2 | 历史薄/低效页治理：90d 无曝光且无业务价值的页面合并/降权/重写建议（不直接改 URL，需单独审批） | 内容/开发 + 用户 | 决策清单；改 URL/301 必须单批审批 | 13/16 报告 |
| P3-3 | `llms.txt` 与实体 Schema 维护：字段核对、更新高价值页、无未核实 sameAs/认证 | 开发/内容 + 业务 | 与事实库一致；变更记录留档 | 14/15 报告 |
| P3-4 | 人工复核 17 页 `banned_superlative_check`（区分教育性反面语境与公司自我宣传）；清理 `/en/about` 过长 desc（232）与 checklist 页 title/desc 过长 | 内容 | 公司自我宣传禁用词为 0；合理教育语境保留；长度合规 | 16 报告 |
| P3-5 | 外链/社媒/广告与增长数据的整合复盘：外链引荐 GA4 Referral 28d 45 sessions/16 engaged、AI Assistant 38/18 作为辅助渠道观察 | 运营 | 月度渠道复盘；不为曝光买低质外链 | 04/24 报告 |

## 本轮已完成项（对照）

- 真实数据归档（7d/28d/90d GA4/GSC/Bing + daily report）、`ga4-extra`、`data-summary`。
- 生产全站只读审计 374/374 HTTP 200；审计脚本修复并产生产/Preview 审计与对比。
- `assets/keyword-library-2026-12-25.csv`（88 行）、`customer-stage-matrix.csv`（24 行）、`page-assets-2026-12-25.csv`。
- 首批 6 组 12 URL 源文件/内容改造；生成 FAQ schema（36 routes/230 questions）；Preview 模式构建/测试/SEO 门禁通过；生产模式本地构建验证 FAQ schema 10/12 目标页、全站 42 页。
- 隔离 Preview 部署（`https://59590205.zhongsai-website-v2.pages.dev`）；7 视口真实 Chrome QA 84 条记录 0 溢出/0 断图、21 张截图、4 类交互验收。
- `docs/WEB-GROWTH-01/01..25*.md` 25 份报告/资产 + assets + evidence + tools。
- 待收尾：移除临时脚本、还原生成物（`functions/_routes.js`、`src/data/hero-manifest.json`）、feature 分支 commit（不 push main、不部署 Production）、`D:\zhongsai-worktrees\REGISTRY.md` 追加 `web-growth-01`。