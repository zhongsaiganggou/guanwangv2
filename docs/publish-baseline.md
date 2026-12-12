# 发布基线（build 页数 / sitemap / 未索引观察名单）

> v3 任务用它做**相对值**校验，禁止在指令里写死绝对数字。每轮成功部署后由当轮任务更新本文件。

## 当前基线

| 项 | 值 | 更新时间 | 备注 |
|---|---|---|---|
| build 页数 | 380 | 2026-12-12 | 存量优化轮 `steel-structure-erection-crane-selection`；不新增 URL，页数 380、routes 379 与基线持平（上游 `/design/d/zh/` 页面维持） |
| sitemap `<loc>` | 372 | 2026-12-12 | 存量轮持平，dangling 0 |
| paired en/zh | 331 | 2026-12-12 | 存量轮持平；dangling 0 |
| benign SAME_TARGET | 2 | 2026-11-27 | 既有 `/countries`；另有 acknowledged shadow 1（`/zh/steel-building-solutions/blog`） |
| SHADOWED_WRONG_TARGET | 0 | 2026-11-27 | 必须恒为 0 |
| blog EN 篇数 | 122 | 2026-11-27 | 新建 school 篇 |
| blog ZH 篇数 | 121 | 2026-11-27 | 新建 school 篇（cms-publishing-test 无 ZH 配对） |
| 最近活动 | 2026-12-12 | 2026-12-12 | 存量优化 `steel-structure-erection-crane-selection`（正文 828→2267 词重建：四数字决策表、吊装重量构成表、载荷表六步读法、六类吊车对比表、吊装方法与编号包装对照表、7 步顺序、现场清单、6 类失手点、6 个 GEO 问答、5 条博客内链 + 安装指导能力页，ZH 同构；既有 5 图重新归位，未新增图片/路由）；最近新建仍为 2026-11-27 school 篇 |
| 最近部署别名 | `https://e80df7ee.zhongsai-website-v2.pages.dev` | 2026-12-12 | 上轮 `9e3353ef`；起手 HEAD `9b83381`（上游带入 SEO schema / llms.txt / email-copy 等提交） |
| 最近 commit | `de08cc0`（content: improve steel-structure-erection-crane-selection EN/ZH）+ baseline 回填提交 | 2026-12-12 | 存量轮：crane 两篇 md + weekly-log，无新增图片/路由 |

## 未索引观察名单（v3 §7A）

规则：最近 14 天发布的文章，发布满 14 天仍未被 GSC 索引 → 记入本表，并在后续 2 个选题轮避开同类主题；累计 ≥3 篇时在简报中建议降频，由用户决定。

| slug | 发布日期 | 观察天数 | 判定 |
|---|---|---|---|
| （暂无确认未索引的案例） | — | — | 2026-12-12：GSC 导出窗口仍止于 2026-11-02（已 40 天未更新，VM 直连 Google 不通）；11-15～12-10 发布/优化的文章均在窗口之后，导出中无展现不能判定未索引；满 14 天的 11-15～11-27 篇目待新导出复核，不写入名单 |

## 已知风险与待决

- 2026-11-25：WhatsApp 换号 24 文件已随 `8976842` 提交并部署 Production（`bd3d1928`）；WhatsApp 统一为 `+86 131 9200 7378`，电话接听保留 `+86 131 9200 7378`。风险关闭。
- 2026-11-25：`src/components/SEOHead.astro` 已加入 Meta 域名验证 meta（`wojphitbtsg2idw1pp1hq7e7f706lb`），主域名 `/` 301→`/en/` 后 HTML 可见，待 Meta Business 后台点“验证网域”。
- 2026-11-26：本轮 build/部署的 dist 只含本篇新增内容与已提交的站点代码，工作区起手即干净（`git status` 0 项），无「dist 含未提交改动」风险。
- 2026-11-27：起手 pull 带进 5 个他人提交（`5e5a381` 悬浮层改版与 301、`f0f8977` 恢复 4 入口、`4a31272` WhatsApp/Email 轮流分配、`10bc03d` 移动端隐藏悬浮层，另含认证图片高清替换与 `docs/link-building` 新增文档）。均未新增路由页，build 页数基线仍按 377→379 相对校验；本轮 dist 已包含这些已提交改动。
- 2026-11-28：存量优化轮，未新增 URL；起手 pull 带入 `1f2899e`（外链登记 11-27 目录复核）与 `724ed48`（制造证据表述修正、纠正工厂类表述）两个他人提交，均未新增路由页；build 379 / loc 372 / paired 323 与基线持平。NDT 页 dist 中 rt.jpg 为早期版本遗留未引用图片，本轮未删除（资产冻结）。
- 2026-11-29：周日存量优化轮，未新增 URL；起手 pull 带入 `5e6e58f`（GA4 仅生产环境加载 + Turnstile 尺寸修正 + 12 条回归测试）与 `f2f0162`（Changi T2 双语案例增强，仅改组件与 projects-data），均未新增路由页；build 379 / loc 372 / paired 323 与基线持平。equipment-foundations 页 `pit.jpg` 为早期版本遗留未引用图片，本轮未删除（资产冻结）。GSC 导出已 27 天未更新，索引判定待新导出。
- 2026-11-30：存量优化轮，未新增 URL；新文候选（substation/sugar mill/jetty/shipyard 等缺口池）无 GSC 信号、评分 24–27 低于 32 新建门槛，按质量门转存量优化。目标 `crane-runway-beam-guide`：GSC 页面 74 曝光 pos 29.9（runway beam 28 曝光 pos 45.9 等），原页 751 词、0 GEO、1 内链。build 379 / loc 372 / paired 323 与基线持平。GSC 导出仍止于 2026-11-02，已 28 天未更新。
- 2026-12-01：存量优化轮，未新增 URL；缺口池新文候选仍无 GSC 信号、评分低于 32 门槛，继续转存量优化。目标 `steel-structure-stairs-landings-guide`：GSC EN 60 曝光 pos 8.4 + ZH 34 曝光 pos 8.5（Tier A 区间、0 点击），原页 1098 词、0 GEO、1 内链。build 379 / loc 372 / paired 323 与基线持平。GSC 导出仍止于 2026-11-02，已 29 天未更新。
- 2026-12-02：存量优化轮，未新增 URL；缺口池新文候选仍无 GSC 信号、评分低于 32 门槛，继续转存量优化。目标 `steel-structure-steel-sections-guide`：GSC EN 78 曝光 pos 5.6 + ZH 18 曝光 pos 4.3（合计 96 曝光、Tier A 区间、0 点击），原页 1033 词、0 GEO、0 内链。build 379 / loc 372 / paired 323 与基线持平。GSC 导出仍止于 2026-11-02，已 30 天未更新。
- 2026-12-03：存量优化轮，未新增 URL；缺口池新文候选仍无 GSC 信号、评分低于 32 门槛，继续转存量优化。目标 `steel-structure-partition-walls`：GSC EN 84 曝光 pos 12.9 + ZH 5 曝光 pos 16.0（合计 89 曝光、0 点击），原页 843 词/1260 字、0 GEO、0 内链。build 379 / loc 372 / paired 323 与基线持平。GSC 导出仍止于 2026-11-02，已 31 天未更新。
- 2026-12-04：存量优化轮，未新增 URL；缺口池新文候选仍无 GSC 信号、评分低于 32 门槛，继续转存量优化。目标 `steel-structure-wind-load-design-guide`：GSC EN 126 曝光 pos 8.6（6 点击）+ ZH 62 曝光 pos 9.1，合计 188 曝光；原页 EN 769 词、0 GEO、0 内链、无输入表。本轮补 Direct Answer、输入决策表、责任边界表、采购清单、4 GEO 块、5 条内链、第 5 条 FAQ，并补 translationKey 修复 EN/ZH 配对（paired 323→325，非新增 URL）；删除原 ZH FAQ 中无依据的“高度不超过 15 米”固定值。build 379 / loc 372 持平，paired 325。GSC 导出仍止于 2026-11-02，已 32 天未更新。
- 2026-12-05：存量优化轮，未新增 URL；缺口池新文候选（substation/sugar mill/jetty/shipyard/flour-rice mill/sports hall/hospital/brewery/boiler house 等）仍无 GSC 信号、评分 24–27 低于 32 新建门槛，继续转存量优化。目标 `steel-structure-fabrication-tolerances-guide`：GSC EN 76 曝光 pos 7.5（3 点击）+ ZH 10 曝光 pos 7.2，合计 86 曝光；原页 3 表 8 FAQ 已齐，但 0 GEO 块、0 博客内链。本轮补 4 个 GEO 块、5 条博客内链（加工流程、加工图文件、锚栓安装、NDT、材质证明）+ 制造质量能力页链接；未新增图片、未改路由/元数据结构。build 379 / loc 372 / paired 325 持平。GSC 导出仍止于 2026-11-02，已 33 天未更新。
- 2026-12-06：周日存量优化轮，未新增 URL；缺口池新文候选仍无 GSC 信号、评分低于 32 新建门槛。目标 `steel-structure-corrosion-protection-coating-guide`：GSC EN 72 曝光 pos 17.0 + ZH 36 曝光 pos 10.7，合计 108 曝光；原页内容厚重（12 表），但缺 translationKey 导致 EN/ZH 未配对、0 博客内链、无独立 FAQ 与责任边界块，且存在无依据成本占比（8–15%）、节省倍数（2–5×、50–100%）与固定寿命（50–100 年/5–10 年）表述。本轮补责任边界表、5 条采购 FAQ、4 个 GEO 块、5 条博客内链 + 能力页链接，补 translationKey 修复配对（paired 325→327），删除/软化上述无依据参数；既有 12 表保留，未新增图片。build 379 / loc 372 持平。GSC 导出仍止于 2026-11-02，已 34 天未更新；§7A 回检无法判定索引状态。
- 2026-12-07：存量优化轮，未新增 URL；缺口池新文候选（substation/sugar mill/jetty/shipyard/rice-flour mill/sports hall/hospital/brewery/boiler house 等）仍无 GSC 信号、评分 21–24 低于 32 新建门槛。目标 `portal-frame-vs-truss-steel-building`：GSC 合计 57 曝光 pos 6.5，直查对比类 query「difference between portal frame and truss」；原页 668 EN 词/1022 字，缺 translationKey、0 FAQ、0 GEO、0 内链，且含固定跨度（30 m / 12–35 m）、固定吊车吨位（~10 t）与禁用词 best/cheap。本轮补责任边界表、6 条 FAQ、5 个 GEO 块、4 条博客内链 + 工程设计能力页，补 translationKey 修复配对（paired 327→329），固定参数改为定性 depends-on 表述；既有 2 图保留，未新增图片。build 380（上游 `/design/d/zh/` +1）、loc 372 持平。GSC 导出仍止于 2026-11-02，已 35 天未更新。
- 2026-12-08：存量优化轮，未新增 URL；缺口池新文候选仍无 GSC 信号、评分低于 32 新建门槛。目标 `steel-structure-welding-quality-control-guide`：GSC 页面 50 曝光 pos 10.5；原页缺 translationKey（EN/ZH 未配对）、0 博客内链、0 GEO 块、无责任边界表，meta 截断为省略号，封面字段缺失。本轮补责任边界表（5 行）、5 个独立 GEO 块、5 条博客内链（NDT、材质证明、加工公差、加工流程、螺栓 vs 焊接）+ 制造质量能力页、Related Resources 列表，补 translationKey 修复配对（paired 329→331），补 coverImage/coverImageAlt，meta 重写；软化焊工复评周期（不再写固定 6 个月–2 年）；既有 6 图保留，未新增图片/路由。build 380、loc 372 持平。GSC 导出仍止于 2026-11-02，已 36 天未更新。
- 2026-12-09：存量优化轮，未新增 URL；缺口池新文候选（substation/switchyard、sugar mill、jetty、shipyard、rice/flour mill、sports hall、hospital/clinic、brewery、boiler house、glass plant、automotive、paper mill、PEB 术语等）仍无 GSC 信号、评分 21–24 低于 32 新建门槛，继续转存量优化。目标 `steel-structure-eave-height-clear-height-planning`：GSC 页面 119 曝光 pos 6.6（query「eave height」23 曝光 pos 13.4），为存量页中信号最强之一；原页 2 表 8 FAQ 边界表已齐，但 0 独立 GEO 块、0 博客内链、无 Related Resources，ZH meta 偏短（66 字）。本轮补 5 个独立 GEO 块、6 条博客内链（吊车梁轨道、既有厂房加吊车、加建夹层、截面规格、风荷载、基础设计）+ 工程设计能力页、Related Resources，ZH meta 扩至 79 字；既有 4 图保留，未新增图片/路由。build 380 / loc 372 / paired 331 持平。GSC 导出仍止于 2026-11-02，已 37 天未更新。
- 2026-12-09：Cloudflare API Token 失效处置。旧 `CLOUDFLARE_API_TOKEN` 被服务端判 401 code 10000（whoami 9109 Invalid access token，冷却后仍 401，非限流/非抖动），本轮首轮部署被阻断、未部署未 push；后由用户提供新令牌，已替换 `credentials.env`（旧文件备份为 `credentials.env.bak-20261209`），wrangler whoami 解析账户 `9af6fa79254dc65458026924d8698775`，Pages 项目 `zhongsai-website-v2` 可见，部署成功别名 `2aa897a7`。注意：`/user/tokens/verify` 对 `cfat_` 前缀返回 code 1000 属格式校验差异，账户级接口（accounts/Pages）可正常鉴权。
- 2026-12-10：存量优化轮，未新增 URL；缺口池新文候选（substation/switchyard、sugar mill、jetty、shipyard、rice/flour mill、sports hall、hospital/clinic、brewery、boiler house、glass plant、automotive、paper mill、PEB 术语等）仍无 GSC 信号、评分 21–24 低于 32 新建门槛，继续转存量优化。目标 `steel-structure-foundation-design-guide`：GSC 页面 164 曝光 pos 7.9（Tier A，1 点击）；原页 4 表 6 FAQ 边界表已齐，但 0 独立 GEO 块、博客内链仅 2 条、无 Related Resources，且含固定公差（±2–3 mm）与禁用词 cheap/best 表述。本轮补 5 个独立 GEO 块、6 条博客内链（锚栓安装、设备基础、风荷载、吊车梁、檐高规划、安装指南）+ 工程设计能力页、Related Resources 列表，固定公差改为 depends-on 表述，ZH meta 64→112 字；既有 3 图保留，未新增图片/路由。build 380 / loc 372 / paired 331 持平。GSC 导出仍止于 2026-11-02，已 38 天未更新。
- 2026-12-11：存量优化轮，未新增 URL；缺口池新文候选（substation/switchyard、sugar mill、jetty、shipyard、rice/flour mill、sports hall、hospital/clinic、brewery、boiler house、glass plant、automotive、paper mill、PEB 术语等）仍无 GSC 信号、评分 21–24 低于 32 新建门槛，继续转存量优化。目标 `purlin-selection-c-vs-z`：GSC 页面 324 曝光、0 点击，是站点第二大曝光页；查询簇（z purlin 39、structural steel purlin 33、c purlin 22、steel z section purlins 15、purlin roof 13、purlins c section 13、what are z purlins used for 12、z section steel 10 等）排名集中在 pos 56–85。原页仅 791 词、2 表、1 条内链、0 独立 GEO 块。本轮按「决策页」重建：跨度条件决策表、檩条荷载表阅读表（8 列）、6 类选型错例、9 条询价清单、6 个 GEO 问答、9 条内链 + Related Resources，与 `steel-purlin-types-sizes-uses-guide`（定义/规格页）做意图分工而非合并（合并需改 redirect，URL Freeze 禁止）；既有 5 图重新归位，未新增图片/路由。build 380 / loc 372 / paired 331 持平。GSC 导出仍止于 2026-11-02，已 39 天未更新。
- 2026-12-11：连续第 12 轮未新建 URL（11-30 起均为存量优化）。按 v3 §2.4，连续 3 轮 <26 已应提「暂停新建 2 周做存量」；本轮为第 12 轮，建议由用户决定是否正式转为「存量页集群化改造」阶段，或放宽缺口池评分口径以恢复新建。
- 2026-12-12：存量优化轮（周六常规轮，非周日轮），未新增 URL。起手 pull 带入上游 8 个提交（`0e6a92a` llms.txt、`9378b8e` 联系页邮件复制、`da3c454` WhatsApp B 号统一与品牌合规、`9a91626` WebSite/Article/FAQPage schema 与 image sitemap、`9b83381` 首页 WebSite schema 等，581 文件）。先按上游 HEAD 做一次干净基线构建：build 380 / `<loc>` 372 / paired 331，与既有基线一致，说明上游改动未增删路由页。目标 `steel-structure-erection-crane-selection`：GSC 页面 77 曝光 / 平均排位 5.5（第 1 页中上段），原页仅 828 词、0 独立 GEO 块、0 条博客内链。本轮按「吊装方案决策页」重建：四数字决策表（吊装重量/工作幅度/吊钩高度/地基承载力）、吊装重量构成表（含单人吊装 vs 双机抬吊说明）、载荷表六步读法、六类吊车与现场条件对比、吊装方法与编号包装对照、7 步顺序与稳定性、现场就绪清单、6 类海外失手点、6 个 GEO 问答、5 条博客内链（锚栓、高强螺栓、编号体系、装柜计划、临时支撑）+ 安装指导能力页；既有 5 图重新归位，未新增图片。build 380 / loc 372 / paired 331 持平。部署后线上 EN 15,598 B / ZH 16,257 B 与 5 图全部 200。GSC 导出仍止于 2026-11-02，已 40 天未更新。
- 2026-12-12：连续第 13 轮未新建 URL（11-30 起均为存量优化）。缺口池 13 项（substation/switchyard、sugar mill、jetty、shipyard、rice-flour mill、sports hall、hospital、brewery、boiler house、glass plant、automotive、paper mill、PEB 术语）本轮重新按 8 维评分仍为 21–31，最高 31（sugar mill、rice/flour mill）低于 32 新建门槛；mining 簇（约 36 曝光，pos 9–19）已由 `/en/steel-mining-factory/` 与既有博客承接，不新建。建议仍由用户决定：转为正式「存量页集群化改造」，或放宽缺口池评分口径。
- 2026-12-12：本轮 dist 构建于 `55d6ad2`（hub hero 优先 img + AVIF/WebP 变体，性能改动）之前，该提交在推送阶段随 rebase 进入 main，尚未部署；预计下一轮构建时一并生效。仅影响 hub 首图加载方式，不涉路由与内容。
