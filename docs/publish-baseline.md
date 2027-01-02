# 发布基线（build 页数 / sitemap / 未索引观察名单）

> v3 任务用它做**相对值**校验，禁止在指令里写死绝对数字。每轮成功部署后由当轮任务更新本文件。

> **▶ 发布节奏（用户 2026-12-31 最新指令，优先级高于 v3 旧规则）**
> - **周一、周三、周五、周六、周日 = 新建轮**：优先发布 1 组全新中英双语高商业意图长尾文章（新增 EN + ZH 两个 URL，算 1 个交付单位）；build / `<loc>` / paired 相对基线 **+2**。若候选与旧文意图重合 70–80%，直接换下一个高商业意图空白选题，**不得改为存量优化**。
> - **仅周二、周四 = 存量优化轮（IMPROVE EXISTING）**：只重写优化 1 个现有页面，EN/ZH 同构，URL 不变；build / `<loc>` / paired 与基线持平。
> - **禁止连续多天只改老文**；新建轮不得以「转存量优化」结束。
> - **周日轮**仍叠加执行 §7A 索引回检 + §4A Facebook 周汇总（文章本身按新建轮处理）。
> - **生效时间**：自 2027-01-01（周五，新建轮）起执行；同日已同步更新 `docs/CLOUD_AUTO_PUBLISH_TASK_v3.md` 与 `docs/SEO_GEO_CONTENT_PLAYBOOK.md`。

## 当前基线

| 项 | 值 | 更新时间 | 备注 |
|---|---|---|---|
| build 页数 | 411 | 2027-01-02 | 2027-01-02 周六新建轮：新建 `steel-building-design-optimization-guide` EN/ZH；起手干净基线 409 页 / routes 408，改稿后 build 411 页 / routes 410，相对基线 +2 |
| sitemap `<loc>` | 401 | 2027-01-02 | 相对干净基线 +2（399 → 401）；`<url>` 401、single-language 0、dangling 0 |
| paired en/zh | 401 | 2027-01-02 | 相对干净基线 +2（399 → 401）；single-language 0，dangling 0 |
| benign SAME_TARGET | 2 | 2027-01-02 | 既有 `/countries` 两条，本轮复核仍为 2 |
| SHADOWED_WRONG_TARGET | 0 | 2027-01-02 | 必须恒为 0 |
| blog EN 篇数 | 124 | 2027-01-02 | 新建 steel building design optimization 篇 |
| blog ZH 篇数 | 123 | 2027-01-02 | 新建 steel building design optimization 篇（cms-publishing-test 无 ZH 配对） |
| 最近活动 | 2027-01-02 | 2027-01-02 | 周六新建轮：新建 `steel-building-design-optimization-guide` EN/ZH（EN + ZH 两个新 URL）——钢结构设计优化与降低用钢量；11 个 H2、3 张 3 列表、5 个 GEO 问答、6 条 FAQ、8 项底线清单、8 步评审流程、每语种 7 条同语种内链；EN 2,331 词 / ZH 4,028 汉字（ZH 高于 1500–2500 字目标上限，结构与事实完整）；配图 3 张（Seedream 5.0 Pro 封面 + 截面测量图 + 双语流程 SVG）；中文 CTA 指向 `/zh/steel-structure-quote/` |
| 最近部署别名 | `https://3cee3508.zhongsai-website-v2.pages.dev` | 2027-01-02 | 线上 EN 20,061 B / ZH 21,546 B / cover 545,843 B / beam-measure 359,954 B / planning-flow-en.svg 4,315 B / planning-flow-zh.svg 4,284 B 全 200（别名与生产域复核一致）；中文 CTA 页 200 |
| 最近 commit | 见本轮 content 提交 + baseline 回填提交 | 2027-01-02 | 新建轮：`src/content/blog/{en,zh}/steel-building-design-optimization-guide.md`、`public/images/blog/steel-building-design-optimization-guide/*`、`docs/publish-baseline.md`、`docs/published-topics.md`、`docs/social/fb/weekly-log.md` |
| 搜索信号源 | **GSC**：`docs/gsc-history/gsc-queries-2026-12-25.json`（窗口 2026-11-28~2026-12-25，1,010 词/357 页，页面级 26,240 曝光/150 点击，fetchedAt 2026-12-28T11:25:13+08:00）；本轮无直接匹配查询，相邻信号 `steel structure price per ton` 1 曝光 / pos 87、`steel-structure-theoretical-vs-actual-weight-guide` 页面 112 曝光 / 2 点击；直接主题搜索需求 SEARCH DEMAND = UNCONFIRMED | 2027-01-02 | 云主机进不去 Google，改由本地 Windows 跑 `scripts/gsc-bridge.py` 经 GitHub 回流。GSC 优先、Bing 补位 |
| 待办观察（12-14 发现） | 中文博客 9 页位置 5.5–7.7 但 CTR≈0：1,320/686/638/542/412/390/377/321/212 曝光合计约 4,500，仅 2 次点击 | 2026-12-14 | 非内容缺口问题，优先做 title/meta 与意图对齐；4 周后用同口径复核 |

## 未索引观察名单（v3 §7A）

规则：最近 14 天发布的文章，发布满 14 天仍未被 GSC 索引 → 记入本表，并在后续 2 个选题轮避开同类主题；累计 ≥3 篇时在简报中建议降频，由用户决定。

| slug | 发布日期 | 观察天数 | 判定 |
|---|---|---|---|
| （暂无确认未索引的案例） | — | — | 2026-12-20 周日回检（用 `docs/gsc-history/gsc-queries-2026-12-11.json`，窗口 2026-11-14~12-11）：11-02～11-27 发布的 40 对文中，除下表零展现项外全部在导出中有展现，即已被收录并可参与排名；确认未索引 0 篇；2026-12-27 周日回检（用 `docs/gsc-history/gsc-queries-2026-12-18.json`，窗口 2026-11-21~12-18）：最近 14 天（12-13~12-27）无新增发布 URL，12-13~12-18 重建的 2 页在导出中有展现，零展现观察名单 7 条无变化，确认未索引 0 篇 |

### 零展现观察（未确认是否索引，不按未索引处理）

规则：GSC 导出窗口内 0 展现只能说明未获得曝光，不能证明未收录（可能为该主题在窗口内无检索需求）。下表按 §7A 记录观察，待新导出 + Search Console URL 检查确认，不作为「未索引」事故。

| slug | 发布日期 | 观察天数（至 12-20） | 现状 |
|---|---|---|---|
| zh/aircraft-hangar-steel-building-guide | 2026-11-04 | 46 | 0 展现（EN 同篇 8 展现 / pos 7.5，ZH 侧疑偏弱） |
| zh/cleanroom-steel-structure-guide | 2026-11-08 | 42 | 0 展现（EN 10 展现 / pos 8.4） |
| zh/relocatable-steel-building-dismantle-reerect-guide | 2026-11-14 | 36 | 0 展现（EN 53 展现 / pos 5.8） |
| palm-oil-mill-steel-structure-design-guide（EN+ZH） | 2026-11-17 | 33 | 双语均 0 展现 |
| cement-plant-steel-structure-guide（EN+ZH） | 2026-11-24 | 26 | 双语均 0 展现 |
| textile-mill-steel-structure-guide（EN+ZH） | 2026-11-25 | 25 | 双语均 0 展现 |
| labour-camp-steel-structure-guide（EN+ZH） | 2026-11-26 | 24 | 双语均 0 展现 |

注：连续 4 个新建篇目（palm oil / cement / textile / labour camp）双语零展现，指向「缺口池主题需求尚未形成」而非技术收录问题——这些是缺口池里没有 GSC 信号的方向，与选题时判断一致；后续 2 轮选题已避开同类，继续观察。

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
- 2026-12-13：周日存量优化轮，未新增 URL。起手 pull 带入上游合并提交 `ee44828`（lead 阶段持久化 + 稳定阶段码 + 去硬编码线索接收）与 `1ca2e07`/`b86a428`，并新增 `/zh/project-planning/` 等 2 条路由；先按上游 HEAD 做干净基线构建，得 pages 382 / routes 381 / `<loc>` 372 / paired 331，确认上游未改动博客内容后才开始本轮。目标 `how-steel-structures-packed-loaded-export`：GSC 页面 53 曝光、平均排位 11.0（Tier B，正卡在第 1 页边缘），原页仅 900 词、1 张表、0 条内链、无责任边界、无 FAQ H3。本轮按「包装装柜决策页」重建：正文 900→2355 词，四约束说明、五个决策表、六类包件对比表、单据对照表、装柜七步、8 项封柜前清单、6 类海外失效点、责任边界表、5 个 GEO 问答、6 条 FAQ H3、7 条内链（装箱单、编号、集装箱 vs 散杂货、收货卸货、发运前检验、出口交付能力页、联系表单）；同时补 translationKey 修复 EN/ZH 配对。配图：封面沿用既有（料场捆扎），两张段落图重生成并替换为 4:3（包件与垫木、柜内分层装载），两张均为新图，ALT 与实际画面一致。build 382 / routes 381 / `<loc>` 372 与当轮干净基线一致，paired 331→333 为配对修复。部署后线上 EN 16,233 B / ZH 17,170 B 与 3 图全部 200。GSC 导出仍止于 2026-11-02，已 41 天未更新。
- 2026-12-13：连续第 14 轮未新建 URL（11-30 起）。缺口池（substation/switchyard、sugar mill、jetty、shipyard、rice-flour mill、sports hall、hospital、brewery、boiler house、glass plant、automotive、paper mill、PEB 术语）评分仍 21–31 低于 32 门槛；本轮改按 GSC Tier B（pos 11.0、53 曝光）优先做薄页重建，未动缺口池。新建候选（无图纸启动 33、设计优化与用钢量 33、材料清单完整性 32）已列入 `docs/CONTENT_CLUSTER_MAP.md` 排期，待用户确认后执行。
- 2026-12-13：本轮发现旧版 Astro 页 `steel-structure-container-loading-guide`（EN-only，138 曝光 pos 8.3）与本轮页、`packing-list-container-loading-plan-guide` 构成装柜三页；本轮已在本页首段与相关阅读中做意图分工与互链（方法页 vs 单据页），旧版页仍是 EN-only，中文侧无对应页。
- 2026-12-14：周一常规轮，未新增 URL（第 15 轮）。起手 HEAD `1696b19`，上游无新提交（`git fetch` 后 HEAD=ORIGIN），工作区干净。选题改判：按 `CONTENT_CLUSTER_MAP.md` 原排期为「项目时间线」，但 GSC 页面数据显示 `how-to-read-steel-structure-drawings` 有 EN 33 曝光 pos 7.5（1 点击）+ ZH 13 曝光 pos 6.6，合计 46 曝光、处 Tier A 区间，而原页仅 900 词、2 表、无独立 GEO 块，遂改做该页。新建候选（G1 无图纸启动、G2 设计优化与用钢量、G4 材料清单完整性）在 GSC 已 42 天未更新的条件下 Real Search Signal 只能给 1–2 分，8 维总分 29–31，低于 32 新建门槛，故继续存量优化；本页同时把「建筑图/结构图/深化图区别」这一矩阵方向并入，避免后续为该方向另建 URL 造成蚕食。本轮改动：正文 900→2424 词（ZH 3583 汉字）、3 表、6 条 FAQ、5 个 GEO 问答、7 条内链（变更单管理、公制英制、深化图、报价单阅读、询价清单、工程设计能力页、中文报价页），新建六个图纸层级表、买家问题对应表、八步读图法、询价前完整性清单、修订控制三道控制、单位/截面/牌号三坑、6 类错误暴露点；既有封面 + `ga.jpg` + `marks.jpg` 重新归位（`detail.jpg`/`review.jpg` 作为资产冻结未引用），未生成新图、未改路由。build 382 / routes 381 / `<loc>` 372 / paired 333 与基线一致。部署别名 `6c218dd5`，线上 EN 16,082 B / ZH 17,132 B 与 3 图全部 200。GSC 导出仍止于 2026-11-02，已 42 天未更新。
- 2026-12-15：周二常规轮，未新增 URL（第 16 轮）。起手 HEAD `c9234da`；本地 `src/data/workshop-photos.json` 旧改动已被上游 `f1745c6`（grid profile）取代，先 stash 未丢弃。选题：GSC 新导出（窗口 2026-11-14~12-11）显示中文博客 9 页位置 5.5–7.7 几乎零点击，其中本页 1,320 曝光 / 1 点击 / pos 6.8 为全站最大单页损失，且是旧版 Astro 页、3,632 汉字 0 张表；未采用批量改 9 页标题的做法（不可归因），改为深改这一页。本轮改动：新增四个 H2（八阶段责任表 8 行、前置条件 6 行表、12 项验收清单、中赛/当地责任边界 8 行表）、Direct Answer、5 个 GEO 问答、4 条内链（锚栓安装、包装装柜、高强螺栓、构件编号）、标题与 meta 重写（ZH 29 字 title / 77 字 meta；EN 56 字符 title / 144 字符 meta，首版 213 字符超限已压）、JSON-LD headline 与 dateModified 同步。数据纪律：不写具体工期天数与新造价数字（v3 铁律）。build 382 / routes 381 / `<loc>` 372 / paired 333 / single-language 10 / dangling 0 / WRONG_TARGET 0 / benign 2，与基线一致。部署别名 `b57def72`，线上 EN 32,628 B / ZH 33,143 B 与 7 图全部 200。遗留：ZH 5,405 汉字已远超 v3「1500–2500 字」指引，是否单列一轮做中文瘦身待用户决定；中文侧其余 8 页（warehouse-cost、gangjiegou-changfang-zaojia、steel-grades、corrosion、wind-load、bolt、installation-guide、storage-silo）CTR 仍未处理。
- 2026-12-16：周三常规轮，未新增 URL（第 17 轮）。起手 HEAD `b2afba4`（上游 12-15~16 共 10 个提交：首页 04 板块、walkthrough 导航动效等），先做干净基线构建 382/381/372/333 确认未增删路由。选题：GSC 2026-12-11 导出中 ZH `steel-grades-explained-q235-q345` 542 曝光 / 0 点击 / pos 7.0，且正文把已被替代的 Q345 当作现行牌号（GB/T 1591-2018 自 2019-02-01 起用 Q355 替代 Q345），属「修过时参数」高优先存量优化；缺口池仍无 GSC 搜索信号，新建评分不足 32，继续存量。本轮改动：全文按 GB/T 1591-2018 纠正（Q355 为现行牌号，Q345 为旧牌号并说明如何处理旧图纸）；新增 Q355 厚度-屈服强度表（355/345/335/325/315/295/285/275 MPa）、图纸 Q345 写法澄清表、海外责任边界表、6 条 FAQ、5 个 GEO 问答、7 条内链；删除无依据的固定比例/厚度阈值（15–25% 用钢量节省、5–15% 价差、47%、>25mm 预热、CEV 0.45 阈值等）改为 depends-on 表述；补 translationKey 修复 EN/ZH 配对（paired 333→335，loc 不变）；标题/meta 重写（EN title 50 / meta 147；ZH title 34 / meta 92）；EN 3,139 词 / ZH 4,516 汉字、各 10 表；沿用既有封面 `cutting-prep-9809.jpg`，未新增图片。build 382 / routes 381 / `<loc>` 372 / paired 335 / single-language 10 / dangling 0 / WRONG_TARGET 0 / benign 2。首次部署 fetch failed（api.cloudflare.com 瞬时连接失败），重试成功，别名 `803cb9c2`；线上 EN 20,353 B / ZH 21,109 B / 封面 527,061 B 与 13 个内链目标全部 200。遗留：EN 3,139 词、ZH 4,516 汉字超出 v3 1500–2500 字指引（内容为表格与问答，未灌水）；中文侧其余 8 页 CTR≈0 待处理；本轮部署同时上线了上游 10 个首页/导航提交。
- 2026-12-17：周四常规轮，未新增 URL（第 18 轮）。起手 HEAD `1a2ccc9`（上游 12-16~17 共 7 个提交，含 b6-r3 批量改 130 页 meta、warehouse 页图片、项目规划页等），先按上游 HEAD 做干净基线构建 382/381/372/335。选题：GSC 2026-12-11 导出中 `steel-storage-silo-guide` 中英合计 1,129 曝光、0 点击（EN 917 / pos 37.6；ZH 212 / 0 点击 / pos 5.5），query 簇覆盖 storage silo、storage silos、storage silo system、steel storage silos、bolted steel silos、silo components 等，且上游 b6-r3 批量改 meta 后本页 EN meta 为语义不完整句段、ZH meta 超长，属高曝光低 CTR + 元数据缺陷。本轮改动：重写 title/meta（EN title 60 / meta 158；ZH title 27 / meta 60）；正文按「料仓类型—组成—设计输入—设计荷载—平底/锥底—按物料选型—采购清单—责任边界—制造包装发运」重组，6 张表、6 条 FAQ、5 个 GEO 问答、10 项 checklist、7 条内链；责任边界由段落改为 6 行表；补 ZH CTA 链接（`/zh/contact/#quote-form`，12-17 单日）；删除 1 张既有内嵌图 `silo-access-platform.jpg`（保留文件，资产冻结），正文保留封面 + 2 张既有段落图，未生成新图。正文 EN 2,890 词 / ZH 4,746 汉字，仍高于 v3 1500–2500 字指引。build 382 / routes 381 / `<loc>` 372 / paired 335 / single-language 10 / dangling 0 / WRONG_TARGET 0 / benign 2 与基线一致；部署别名 `e389d333`；线上 EN 19,492 B / ZH 20,341 B 与 3 图全部 200，14 个中英文内链目标全部 200。观察：上游 b6-r3 批量 meta 改写可能在其他页面产生同类语义偏差，建议抽查 12-17 被改写的 130 个文件中的重点页；中文侧其余高曝光零点击页（warehouse-cost 686、gangjiegou-changfang-zaojia 638、corrosion 412、wind-load 390、bolt 377、installation-guide 321）待后续轮次。
- 2026-12-18：周五常规轮，未新增 URL（第 19 轮）。起手 HEAD `e6d684c`（上游 backlink 登记，未新增路由）。选题：GSC 2026-12-11 导出中 ZH `gangjiegou-changfang-zaojia-zhinan` 638 曝光 / 0 点击 / pos 7.0，为中文侧第二大曝光页；同时发现上游 b6-r3 批量改 meta 在本页留下“正文句子直接截到 159 字、句中切断”的残缺 description，EN 对应页 `steel-workshop-cost-factory-building-price` 的 description 更停在 “…foundations, transport and er” 半词，属可证实的元数据缺陷。本轮按「厂房造价定价页」重建两页：建筑类型分界表（厂房/仓库/多层，做蚕食裁决并把仓库意图指向 `steel-warehouse-cost-guide`）、报价构成表（8 项，含/不含确认）、7 个定价变量（尺寸跨度柱距、吊车、围护、防腐、荷载与运输、夹层开洞、检验文件条款）、钢混对比表、报价同口径对比表（10 项）、造价速查表、有图纸/无图纸询价、8 项常见错误清单、7 条 FAQ、5 个 GEO 问答、6 条内链、责任边界表；6 表 / 19 H2，ZH 约 3,000 汉字、EN 约 1,900 词，同 H2 顺序与同表。标题 meta 重写：ZH 29 字 title / 78 字 meta；EN 59 字符 title / 159 字符 meta。全部沿用既有 5 图（frame、crane、cladding、container、tekla），未生成新图。build 382 / routes 381 / `<loc>` 372 / paired 335 / single-language 10 / dangling 0 / WRONG_TARGET 0 / benign 2，与基线一致。部署别名 `d12a40a0`（首轮）→ `9caa138b`（CTA 轮换后重部署）；线上 ZH 200 / 35,749 B、EN 200 / 34,305 B，5 图全部 200；中文 CTA 按 12-18 双日规则指向 `/zh/steel-structure-quote/`（提交时报 200 / 20,365 B）。遗留：两页 hreflang 仍为单语言自指（zh-CN + x-default / en + x-default），因 slug 不同、LegacyArticleLayout 无法自动配对，需模板层改造，本轮未动模板；EN `steel-workshop-cost-factory-building-price` 与 `steel-warehouse-cost-complete-guide`、`how-to-steel-structure-cost` 构成成本三页，仍需按意图分工观察互蚕；b6-r3 疑似在更多页留下“截断式 description”，本轮抽查 ZH 博客发现多页 description 恰为 160 字符且在句中切断，建议后续按页逐一修，不做批量替换。
- 2026-12-19：周六常规轮，未新增 URL（第 20 轮）。起手 pull 带入上游 13 个提交（configurator v12.3 系列 `9500ea3`/`e64a08d` 等，新增 `/en/configurator/`、`/zh/configurator/` 两条路由；`QuoteForm` 微调；`seo-structure.ts` 增项），故本轮基线为 384/383/374/337，相对口径已在上表注明来源，非本轮新增。选题：GSC 2026-12-11 导出中 ZH `steel-warehouse-cost-guide` 686 曝光 / 1 点击 / pos 6.7，为全站最大 CTR 异常页（同位置量级下 0.15% 无法用排名解释）；核查发现该页与 EN `steel-warehouse-cost-complete-guide` 正文均含大量无依据的全球数值——25–35 / 50–70 kg/m² 用钢量、40–60%/15–30%/5–15%/3–10%/2–8% 成本占比、30–50% 跨度增重、20–40% 夹层增重、10–25% 运输占比、5–15% 镀锌占比——直接违反 v3 铁律与 playbook；且 12-18 已把厂房造价页建成“定价决策页”，本页需承担仓库侧分工，否则两页继续互蚕。本轮改动：删净全部无依据数值，按仓库功能重建两页（同 H2 顺序、同表、同 FAQ）：8 项报价构成表、仓库/厂房/多层/冷库成本重心分界表（把厂房意图显式导回 12-18 页）、6 个仓库特有变量（净高与货架、地坪与平整度、月台与门、消防与排烟、保温与温度、自动化与设备荷载）、四场景对照表、10 项同口径对比表、有图纸/无图纸询价清单、8 类常见错误、责任边界表、7 条 FAQ、4 个 GEO 问答、6 条内链。3 张宽表由 4 列压到 3 列，保证 390px 下不出现 3 字/行的挤压（ZH markdown 表格无滚动容器，站点现状）。标题 meta：ZH 25 字 title / 61 字 meta；EN 58 字符 title / 152 字符 meta，均在限值内。配图沿用 2 张实拍（在建框架、完工仓库外观），移除 `detail-overhead-crane-warehouse.jpg`（吊车不是仓库成本重心，且 12-18 厂房页已用它），未生成新图。build 384 / routes 383 / `<loc>` 374 / paired 337 / single-language 10 / dangling 0 / WRONG_TARGET 0 / benign 2；部署别名 `e9dae476`；线上 ZH 19,706 B、EN 33,450 B 与封面/2 张实拍全部 200。遗留：ZH 4,384 汉字、EN 约 2,400 词仍高于 v3 1500–2500 字指引（表格与清单型内容）；两页 hreflang 依赖 `language-pairs.ts` 静态映射（三向完整），其余 slug 不同的老页仍为单语言自指；b6-r3 截断式 description 仍有多个 ZH 页未修（本轮只处理了本对页）；中文侧剩余高曝光零点击页：corrosion 412、wind-load 390、bolt 377、installation-guide 321、roof-drainage 309。
- 2026-12-20：周日存量优化轮，未新增 URL（第 21 轮）。起手 pull 带入上游 12 个提交（v12.4–v12.10 configurator 系列：DXF 样式表、BOM 容器查询门控、窄屏 425 断点、`site-d.css` 多余右括号删除、全站 60+ → 40+ 国家口径统一），无新增路由，build 384 / loc 374 / paired 337 与基线持平；**上游 `d9b3cd3` 修复了 site-d.css 的多余右括号，两条既有 `Unexpected "<"` css-syntax-error 噪声随之消失（本轮 build 0 条）**，此前 baseline 中「2 条既有噪声」的记录作废，之后若再出现即属新问题。选题：ZH `steel-structure-bolt-installation-guide` 377 曝光 / 0 点击 / pos 7.5，是未被处理过的 ZH 高曝光零点击页；同时 ZH「螺栓」意图被四页分裂——高强螺栓 377、柱脚锚栓安装 144、地脚螺栓设计 6、螺栓vs焊接 18，位置全在 7.2–7.5 且几乎零点击，属典型内部蚕食 + SERP 摘要无法区分。改动：首段由 300+ 字改为判定式直答（摩擦型/承压型、等级、预拉力、工序由图纸与规范决定，现场要照工序做并留可追溯记录）；新增「先分清三类螺栓作业」3 列表，把柱脚锚栓两篇与螺栓vs焊接显式导流；新增「采购方要准备什么」6 项询价清单与「出口项目里螺栓由谁供货」GEO 问答；4 个 GEO 问答分别落在等级混用、摩擦/承压差别、无校准扭矩扳手、终拧后发现漏拧；内链从 0 补到 6（两条锚栓篇 + 焊接对比 + 出口交付 + 制造质量 + 安装指导）；5 张表全部压到 3 列，保证 390px 不出现每行 3–4 字的挤压。EN 同构（Part 1–9 对齐、同表同 FAQ 同 GEO）。配图未新增（沿用既有封面 + 5 张段落图，均为「概念示意图」标注）。build 384 / `<loc>` 374 / paired 337 / dangling 0 / WRONG_TARGET 0 / benign 2；部署别名 `eae9576f`；线上 ZH 18,564 B、EN 18,054 B、6 张图与 12 条内链目标全部 200。遗留：ZH 页面正文 3,748 汉字、EN 2,617 词，仍高于 v3 1500–2500 指引；该页仍有 5 张段落图（v3 新文建议 2–3 张），本轮按资产冻结未删；`steel-structure-installation-guide`（321 曝光 / 1 点击 / pos 6.7）与 `steel-structure-installation-process-guide`（1,320 / 1 / 6.8）为另一组 ZH 蚕食对，尚未处理。
- 2026-12-21：周一存量优化轮，未新增 URL（第 22 轮）。起手 pull 带入上游 4 类提交（`5e466f2` sitemap 中英配对修复 13 对同 slug 博客、`33f6bc5` 旧配置器路径 301、`b72e8f2` EN 窄屏 CSS + 18 处双语值），均未新增路由，先做干净基线构建 384/383/374 确认。**重要口径变化：`5e466f2` 之后 sitemap 内 single-language 由 10 降至 0、paired 由 337 升至 374**（此前「paired 恒 337、single 恒 10」的记录作废）。选题：排除 ZH 高曝光页（中文查询在导出中几乎全被匿名化，无法归因）后，改按「EN 页面曝光 × 位置 × 内容厚度」找缺口，`/en/blog/steel-pipe-rack-structure` 为 150+ 曝光页中最薄的一页——EN 711 词、1 张 6 行部件表、4 条内链、无 Direct Answer、无 GEO 块、无 FAQ H3、3 张子图堆在同一段；GSC 213 曝光 / 2 点击 / pos 18.4（query 簇 pipe rack 约 75 曝光、多为 pos 7–30 的长尾，另有 refinery/oilfield 变体）。重建为「管道布置先定」决策页：Direct Answer、刚架部件表（3 列）、三尺寸决策表（层数/刚架间距/刚架宽度，各写清定晚了会怎样）、荷载传力表（恒载/热位移/风地震/施工检修）、管道与结构分界（管道应力分析出支架表）、管廊 vs 钢结构厂房对照表、防火与防腐分离论述、模块化断点 4 条、6 步拼装与临时稳定顺序、8 项询价清单、6 类常见错误、责任边界表、4 个 GEO 问答、7 条 FAQ、6 条内链（通廊/防腐/临时支撑/吊车选型/工程设计/联系）；EN 约 2,400 词、ZH 3,192 汉字，5 张表全部 3 列以适配 390px；图片由 4 张压到 3 张（cover 实拍 + PR6 现场实拍 + typical-rack 示意图），`walkway.jpg` 不再引用但保留文件（资产冻结）。build 384 / routes 383 / `<loc>` 374 / paired 374 / single 0 / dangling 0 / WRONG_TARGET 0 / benign 2，构建 0 条 css 噪声。部署别名 `4bda6eab`；线上 EN 17,812 B、ZH 18,540 B、3 图与 11 条内链目标全部 200。遗留：`steel-structure-installation-guide`（EN 1,615 词 / ZH 2,477 字、0 表 0 内链，ZH 321 曝光 / pos 6.7）与 `steel-structure-installation-process-guide`（ZH 1,320 曝光 / pos 6.8）为最强的一组同意图双页，仍未处理；`walkway.jpg`、`steel-structure-ndt-testing` 的 rt.jpg 等未引用资产继续按冻结处理。
- 2026-12-22：周二存量优化轮，未新增 URL（第 23 轮）。起手 pull 带入上游 configurator v12.10 系列（4 项，未新增路由）、`6731eb7` 两页 meta 重写 + indexnow 变更集模式、`861607f` GSC 12-18 导出（`docs/gsc-history/gsc-queries-2026-12-18.json`，窗口 11-21~12-18，901 词 / 356 页，24,656 曝光 / 151 点击）。选题：新 GSC 导出下仍无任何缺口池主题出现可用搜索信号（wastewater treatment 仅 4 曝光 @57、substation / sugar mill / jetty 无），新建评分 <32；改按「曝光 × 位置 × 内容厚度」筛出 `/en/blog/steel-building-bracing-systems`（EN 170 曝光 / 0 点击 / pos 41.7，ZH 89 曝光 / pos 9.1；原 EN 仅 861 词、ZH 1,272 汉字，1 张 6 行部件表、1 条内链、0 个 GEO 块、无 Direct Answer、5 张图 3 张同段堆叠），重建为「支撑系统怎么布置」决策页：① 开头改为判定式直答（横向靠门式刚架刚接、纵向靠屋面/墙面支撑）；② 六类支撑与位置表（屋面水平支撑、系杆、柱间支撑、山墙支撑/抗风柱、门式刚架、隅撑/加腋），并写明哪些不是支撑（檩条/拉条/撑杆、隅撑、屋面板蒙皮须经设计认定）；③ 支撑开间 vs 门式刚架选择表（5 种情形）；④ 设计输入表（风、地震、吊车、建筑尺寸、洞口、围护系统）与「支撑圆钢是否只受拉」等 5 个 GEO；⑤ 杆件形式表（圆钢+花篮螺栓 / 角钢槽钢 / 热轧型钢 / 节点板连接板）；⑥ 深化加工编号 6 条；⑦ 安装顺序 7 步（先闭合第一个支撑开间、吊车松钩前支撑到位、临时支撑拆除条件），与临时支撑页划分边界；⑧ 现场 6 类常见错误；⑨ 8 项询价清单；⑩ 责任边界表；8 条 FAQ；7 条内链（临时支撑 / 风荷载 / 抗震设计 / 锚栓安装 / 门式刚架与桁架 / 工程设计 / 联系或报价）。EN 2,496 词、ZH 3,722 汉字（ZH 仍高于 2,500 指引，延续既有观察项）；5 张表全部 3 列以适配 390px；图片由 5 张压到 3 张（cover + roof + column），`portal.jpg`、`install.jpg` 不再引用、文件保留（资产冻结）。build 384 / routes 383 / `<loc>` 374 / paired 374 / single-language 0 / dangling 0 / WRONG_TARGET 0 / benign 2；css `Unexpected "<"` 0 条；SHELL CJK GATE PASSED。EN `<title>` 58 可见字符（dist 含 `&amp;` 计 58）/ meta 145；ZH seoTitle 27 字 / meta 70 字。部署别名 `3c17dbe8`；线上 EN 18,168 B、ZH 18,841 B、3 张图与 7 条内链的中英文目标全部 200。中文 CTA 按 12-22 双日规则指向 `/zh/steel-structure-quote/`（英文仍为 `/en/contact/#quote-form`）。遗留：`steel-structure-installation-guide` 与 `steel-structure-installation-process-guide` 的同意图双页蚕食仍未处理；marking 簇分工仍待用户裁决；`crane-rail-installation-grouting-guide`（EN 129 曝光 / pos 43.7，query 簇 105 曝光 @50.6）与 `steel-structure-mill-test-certificate-guide`（EN 596 曝光 / 6 点击 / pos 28.5，query 簇约 110 曝光）是下一批存量候选。
- 2026-12-23：周三存量优化轮，未新增 URL（第 24 轮）。起手 pull 带入上游 configurator r28–r41 系列、外链登记等提交（HEAD `9df4398`），无新增路由；本轮构建结果 build 384 / routes 383 / `<loc>` 374 / paired 374 与基线持平，确认上游未增删路由页。选题：GSC 12-18 导出下缺口池仍无可用信号、新建候选评分 <32（均低于 32 新建门槛），继续存量优化；按「曝光 × 位置 × 内容厚度」在未重建过的薄页里筛出 `/en/blog/steel-structure-temporary-bracing-guide`（EN 75 曝光 / 4 点击 / pos 6.3；ZH 115 曝光 / 0 点击 / pos 8.2；合计 190 曝光），原页 EN 1,395 词 / ZH 2,101 汉字，2 张 4 列表（移动端挤压）、0 个 GEO 块、1 条内链（仅 CTA）、4 张段落图其中 2 张同段连排。重建为「安装期临时支撑：形式怎么选、什么时候能拆、由谁负责」决策页（EN/ZH 同构、同 11 个 H2）：① 开头判定式直答（永久支撑完成前靠临时支撑扶正抗风，形式与拆除点由临时支撑设计和批准的安装顺序定）；② 临时支撑做什么 / 不是什么的清单（永久支撑、檩条拉条围护板、现场决定）；③ 3 列「临时 vs 永久分工」表（5 行，含缆风绳、临时螺栓、吊车持吊），并回链 12-22 重建的 `steel-building-bracing-systems` 划清边界；④ 什么情况下必须上临时支撑（6 条触发条件）；⑤ 3 列「6 种临时支撑形式对比」表（缆风绳、刚性斜撑、临时撑杆、先临时螺栓装上的永久支撑、临时螺栓连接、吊车持吊）；⑥ 3 列设计输入表（6 行：建筑几何、安装期风况、构件截面、永久支撑布置、地面锚固、吊车幅度）；⑦ 3 列责任边界表（6 行）；⑧ 8 步安装/拆除顺序（含锚栓核对、闭合第一个支撑开间、拆除条件）；⑨ 6 类现场错误；⑩ 8 项询价清单；5 个 GEO 问答（为什么需要、是否等于永久支撑、钢柱用哪种、需要几根、什么时候能拆）；6 条 FAQ（H3）。删除原页无依据的表述与新文不复用的示例，不写固定角度/根数/风速；不写绝对营销词；中赛事实仅用「做钢结构20年、专注出口15年」。EN 2,508 词 / ZH 3,858 汉字（ZH 仍高于 2,500 指引，延续既有观察项）；4 张表全部 3 列以适配 390px；图片由 5 张压到 3 张（cover + rigid-brace + erection-check），`guy-wire.jpg`/`anchorage.jpg` 不再引用、文件保留（资产冻结）、未生成新图。EN `<title>` 55 字符 / meta 157 字符；ZH seoTitle 27 字 / meta 67 字。中文 CTA 按 12-23 单日规则指向 `/zh/contact/#quote-form`（英文 `/en/contact/#quote-form`）。build 384 / routes 383 / `<loc>` 374 / paired 374 / single-language 0 / dangling 0 / WRONG_TARGET 0 / benign 2；css `Unexpected "<"` 0 条；SHELL CJK GATE PASSED。部署别名 `5ef97fb8`；线上 EN 17,865 B、ZH 18,572 B、3 张图与 7 条内链的 14 个中英文目标全部 200。遗留：`steel-structure-installation-guide` 与 `steel-structure-installation-process-guide` 的同意图双页蚕食仍未处理；marking 簇分工仍待用户裁决；`steel-structure-mill-test-certificate-guide`（EN 596 曝光 / 6 点击 / pos 28.5）与 `steel-structure-ndt-testing`（EN 533 曝光 / pos 38.8）是下一批存量候选；薄页候选还剩 `steel-building-extension-guide`（EN 639 词 @7.6，但与 `steel-building-extension-expansion-joints` 存在意图重叠）、`steel-structure-roof-access-safety-guide`、`steel-structure-erection-mistakes-guide`、`steel-purlin-types-sizes-uses-guide`。
- 2026-12-24：周四存量优化轮，未新增 URL（第 25 轮）。起手 pull 带入上游 configurator r42–r45、固定页 sitemap lastmod 停发、link-building 登记等提交（HEAD `71e7ca0`），无新增路由；本轮构建 build 384 / routes 383 / `<loc>` 374 / paired 374 与基线持平。选题：GSC `gsc-queries-2026-12-18.json` 下缺口池仍无可用信号（wastewater treatment 4 曝光、biomass/cement 各 1–2 曝光、substation/textile/sugar mill/jetty/shipyard 为 0），新建候选评分均低于 32 新建门槛，继续存量优化；按「曝光 × 位置 × 内容厚度」筛未重建过的薄页，选定 `steel-purlin-types-sizes-uses-guide`：所属 purlin 查询簇 80 条 / 454 曝光（z purlin 83@81、c purlin 40@84.8、structural steel purlin 35@57.5、what are z purlins used for 31@68.3），页面本身 EN 146 曝光 / 0 点击 / pos 8.0，ZH 141 曝光 / 2 点击 / pos 6.2（合计 287 曝光）。原页 EN 1,365 词 / ZH 1,910 汉字：仅 1 张表、0 个独立 GEO 块、1 条内链（仅 CTA）、4 张段落图；并触及 IMPROVE 队列「purlin 互蚕」。重建为定义/规格页（EN/ZH 同构、同 12 个 H2）：① 开头判定式直答（钢檩条是什么、Z/C 型分工、截面间距钢号由跨度荷载围护板与当地规范决定）；② 传力路径 4 步（围护板→檩条/墙梁→主框架→基础）；③ 用在哪些部位（屋檩、墙梁、洞口、雨棚/披屋、檐口屋脊）+ GEO 檩条 vs 墙梁；④ 3 列「Z 型 vs C 型」6 行对比表（截面形状、搭接、典型用途、抗弯表现、连接、适用场景）+ GEO 谁更强；⑤ 3 列「截面代号读法」5 行表（Z/C 前缀、高度、翼缘宽、卷边高、基板厚度）+ 每米重量算法 GEO（展开宽度×厚度×7,850 kg/m³，材质证明佐证）；⑥ 3 列「设计输入」7 行表（刚架间距、檩间距、荷载、钢号厚度、挠度、搭接、洞口）；⑦ 钢号/镀锌（Z275）/材质证明；⑧ 连接（檩托、搭接、拉条）+ 4 项下单前确认清单；⑨ 5 类提资错误；⑩ 3 列责任边界表 6 行 + 询价 8 项清单；5 个 GEO（檩条 vs 墙梁、Z 型用途、Z 型是否比 C 型强、每米重量怎么算、一根能跨多远）；7 条 FAQ（H3：平屋面能否用 Z 型、可否只供主框架不供檩条、是否镀锌、钢号、能否挂光伏/悬挂荷载、是否需要拉条、出口标记与打包）。不写固定尺寸/间距/跨度数值；不写绝对营销词；中赛事实仅用「做钢结构20年、专注出口15年」与中赛制造基地。EN 2,499 词（≤2,500）/ ZH 3,793 汉字（ZH 仍高于 2,500 指引，延续既有观察项）。EN `<title>` 56 字符（「Z Purlin vs C Purlin: Steel Purlin Types, Sizes and Uses」）/ meta 136 字符；ZH seoTitle 31 字 / meta 84 字。中文 CTA 按 12-24 双日规则指向 `/zh/steel-structure-quote/`（获取项目报价，英文 `/en/contact/#quote-form`）。图片由 5 张压到 3 张（cover 2400×1350 + purlin-z-c-comparison + purlin-sizing-detail），未生成新图。build 384 / routes 383 / `<loc>` 374 / paired 374 / single-language 0 / dangling 0 / WRONG_TARGET 0 / benign 2；css `Unexpected "<"` 0 条；SHELL CJK GATE PASSED。部署别名 `6d66eed5`；线上 EN 18,495 B、ZH 19,484/19,501 B、3 张图与 7 条内链目标（含 `/zh/steel-structure-quote/`）均可用，生产域已指向新版标题。遗留：purlin 簇 12-11（选型页）与本页分工已写入两页正文与内链，后续观察查询归属；`steel-structure-installation-guide` 与 `steel-structure-installation-process-guide` 的同意图双页蚕食仍未处理；marking 簇分工仍待用户裁决；`steel-structure-roof-drainage-guide`（ZH 298 曝光 / 2 点击 / pos 7.6）、`steel-structure-roof-access-safety-guide`（EN 104@38.3 + ZH 95@5.9）、`steel-deck-composite-floor-guide`（EN 76@25.4 + ZH 92@7.6）、`steel-structure-theoretical-vs-actual-weight-guide`（EN 119@11.7）是下一批存量候选。
- 2026-12-25：周五存量优化轮，未新增 URL（第 26 轮）。起手 pull 带入上游 web-design-01 / configurator-track 等提交（HEAD `1dba1b2`，含 `049a84b` 中英文页面与首页 3D 设计工具入口），无新增页面与路由；本轮构建 build 384 / routes 383 / `<loc>` 374 / paired 374 与基线持平。选题：GSC `gsc-queries-2026-12-18.json` 下缺口池仍无可用信号（wastewater treatment 4 曝光、biomass/cement 各 1–2 曝光，其余 0），新建候选（substation/switchyard 22、jetty 22、brewery 22、boiler house 22、sugar mill 21、shipyard 21、glass plant 21、rice/flour mill 23、sports hall 23、hospital/clinic 23）均低于 32 新建门槛，继续存量优化。选 `steel-structure-roof-drainage-guide`：ZH 298 曝光 / 2 点击 / pos 7.6（全站中文博客曝光第 5）、EN 4 曝光 / pos 9.8，合计 302 曝光；原页 EN 1,364 词 / ZH 2,031 汉字，仅 2 张 4 列表、0 个独立 GEO 块、1 条内链（仅 CTA）、4 张段落图（其中 installation.jpg 天沟画成封闭圆管，物理不合理）。重建为「钢屋面排水系统怎么设计」规格/决策页（EN/ZH 同构、同 13 个 H2）：① 开头判定式直答（系统组成、尺寸由汇水面积/降雨强度/坡度/规范决定、没有可照搬尺寸）；② 系统 5 步（屋面板→天沟→出水口→落水管→排放点）；③ 3 列「设计输入」7 行表（设计降雨强度、汇水面积含风驱墙面、屋面坡度、天沟长度与坡度、出水口/落水管能力、溢流、雪冰杂物）；④ 推理公式 GEO（Q = 径流系数×降雨强度×汇水面积÷3600，金属屋面径流系数接近 1.0）；⑤ 3 列「天沟类型」4 行表（外部檐沟、内部谷天沟、女儿墙天沟、箱形天沟）；⑥ 落水管/出水口/排放要点 5 条 + 落水管间距 GEO；⑦ 3 列「天沟材质」4 行表（镀锌钢、铝、不锈钢、PVC）+ 异种金属电偶腐蚀；⑧ 坡度/积雪/结冰；⑨ 溢流四种形式（溢流堰或缺口、第二出水口、泄水口、独立备用排水）+ 内部天沟为何必须设溢流 GEO；⑩ 8 步安装与移交检查；⑪ 7 条常见错误；⑫ 3 列责任边界表 5 行 + 8 项询价清单；5 个 GEO、7 条 FAQ（H3）、6 条内链（/steel-workshop/、屋面防水与泛水、雪荷载、屋面作业安全、/engineering-design/、CTA）。不写固定尺寸/间距/跨度/重现期数值；不写绝对营销词；中赛事实仅用「做钢结构20年、专注出口15年」与中赛制造基地。EN 2,476 词（≤2,500）/ ZH 3,957 汉字（ZH 仍高于 2,500 指引，延续既有观察项）。EN `<title>` 59 字符 / meta 150 字符；ZH seoTitle 28 字 / meta 71 字。中文 CTA 按 12-25 单日规则指向 `/zh/contact/#quote-form`（提交项目图纸），英文 `/en/contact/#quote-form`。图片由 5 张压到 3 张（cover + gutter-type + downpipe；installation.jpg、leak-check.jpg 不再引用、文件保留），未生成新图。build 384 / routes 383 / `<loc>` 374 / paired 374 / single-language 0 / dangling 0 / WRONG_TARGET 0 / benign 2；css `Unexpected "<"` 0 条；SHELL CJK PASS。首次部署的 `aeb34e25` 因正文多挂 1 张段落图（4 图超 3 张上限）被修正版替换；最终部署别名 `19f840cd`。线上 EN 18,476 B、ZH 19,741 B、封面 432,248 B、gutter-type 500,667 B、downpipe 500,935 B 均 200；生产域已指向新版（不含 leak-check 引用）；6 条内链中英文 12 个目标全 200。遗留：`steel-structure-roof-access-safety-guide`（EN 104@38.3 + ZH 95@5.9）、`steel-deck-composite-floor-guide`（EN 76@25.4 + ZH 92@7.6）、`steel-structure-theoretical-vs-actual-weight-guide`（EN 119@11.7）、`steel-structure-detailing-shop-drawings-guide`（EN 429@67.8）、`steel-building-lightning-protection`（EN 73@5.8）、`steel-structure-erection-mistakes-guide`（EN 94@13.4，与旧 Astro 页重叠未裁）为下一批存量候选。
- 2026-12-26：周六存量优化轮，未新增 URL（第 27 轮）。起手 pull 带入上游 `8c1a9d0`（web-design-01 本地化设计入口链接与 UTM 合并）、`53b6286`、`662ebde`、`61a3af7`（docs / `[CF-Pages-Skip] link:` 登记），无新增页面与路由（HEAD `61a3af7`）；本轮构建 build 384 / routes 383 / `<loc>` 374 / paired 374 与基线持平。选题：GSC `gsc-queries-2026-12-18.json` 下缺口池仍无可用信号（wastewater treatment 4 曝光，biomass/cement 各 1–2，其余 0）；新建候选（substation/switchyard、jetty、brewery、boiler house、sugar mill、shipyard、glass plant、sports hall、hospital/clinic 等）评分均 <32 新建门槛，继续存量优化。按「GSC 页面级曝光 × 位置 × 内容结构缺口」筛选，marking 簇（约 600 曝光，全部卡在 26–48 位：steel assembly marking 384@26.7、pop marking steel beams 103@27.8、steel structure marking 38@29.9、steel beam marking 35@32.5、steel framework marking 12@29.3、structural steel marking 12@48）中 `steel-structure-erection-marks-guide` 曝光最高（EN 744 曝光 / 1 点击 / pos 23.4；ZH 33 / 1 / 11.5），且未在近轮重建。8 维评分 Search 4 / SEO 5 / GEO 5 / Commercial 4 / Evidence 3 / Intent 4 / Gap 4 / 低互蚕 3 = 32/40（Confidence MEDIUM-HIGH；存量阈值只需 ≥26，本轮按 32 分口径复核）。蚕食裁决：本页定位为标记总纲（编号逻辑、标记清单、POP 定位打点、位置与涂层、图纸—构件—装箱单一致、打包装柜）；`steel-assembly-marking-match-marks`（EN 192 曝光 / 0 点击 / pos 3.4）保留为配对标记与试装专页不再扩写通用标记，两页双向互链。重建 EN/ZH 同构（同 11 个 H2、同 4 张 3 列表、5 个 GEO、7 条 FAQ、8 步流程、8 项清单、7 条内链）：① 开头直答（标记贯穿加工图/安装图/构件/装箱单，定位标记含 POP）；② 所需标记 5 行表（安装标记/件号/组装标记/POP 标记/箱唛）；③ 编号依据 4 行表 + 四条规则（唯一/可追溯/冻结/方向）；④ 钢梁 POP 标记是什么（数控钻孔线/打标头按详图模型压出浅点定位加劲肋/节点板/剪切板，非识别标记；术语地区差异需确认）；⑤ 标记方式 4 行表（喷漆模板/金属标牌/冲印/数控打点）+ 布置规则；⑥ 图纸/标记清单/装箱单/捆包标记四处一致 + 加工图 vs 安装图 GEO；⑦ 7 步流程 + 中赛制造基地段；⑧ 7 条错误；⑨ 8 项 `- [ ]` 发货前清单；⑩ 责任边界 5 行表 + 「做钢结构 20 年、专注出口 15 年」；⑪ 7 条 FAQ；⑫ CTA。不写固定数值/全球值；禁用词 0 命中。EN 2,496 词（≤2,500）/ ZH 3,685 汉字（ZH 仍高于 2,500 指引，延续既有观察项）。EN `<title>` 58 字符（「Steel Structure Marking: Piece Marks, POP Marks, Numbering」，初稿含 `&` 经 HTML 转义后在 dist 计 63，已去 `&` 修正）/ meta 150 字符；ZH seoTitle 31 字 / meta 76 字。中文 CTA 按 12-26 双日规则指向 `/zh/steel-structure-quote/`（获取项目报价），英文 `/en/contact/#quote-form`。配图：3 张全新 Seedream 5.0 Pro 图（逐张物理合理性与无字/无 LOGO 自查通过；cover 2400×1350 419KB、locating-mark 2364×1773 444KB、marked-bundles 2364×1773 519KB），旧图 marking-stencil / erection-drawing / container-loading 不再引用、文件保留。build 384 / routes 383 / `<loc>` 374 / paired 374 / single-language 0 / dangling 0 / WRONG_TARGET 0 / benign 2；css `Unexpected "<"` 0 条；SHELL CJK PASS。部署别名 `8bdff717`；线上 EN 18,353 B、ZH 19,361 B、封面 428,925 B、locating-mark 454,952 B、marked-bundles 531,721 B 均 200。遗留：`steel-structure-roof-access-safety-guide`（EN 104@38.3 + ZH 95@5.9）、`steel-deck-composite-floor-guide`（EN 76@25.4 + ZH 92@7.6）、`steel-structure-theoretical-vs-actual-weight-guide`（EN 119@11.7）、`steel-structure-detailing-shop-drawings-guide`（EN 429@67.8）、`steel-building-lightning-protection`（EN 73@5.8）、`steel-structure-erection-mistakes-guide`（EN 94@13.4，与旧 Astro 页重叠未裁）、storage silo 与 conveyor-gallery 簇为下一批存量候选；12-27 周日轮需做 §7A 索引回检 + FB 本周汇总（weekly-log 最近 5 行）。
- 2026-12-27：周日存量优化轮，未新增 URL（第 28 轮）；同日执行 §7A 索引回检与 §4A Facebook 周汇总。起手 pull 带入上游 `f411544`（`[CF-Pages-Skip] link:` 外链登记，无页面/路由变动，HEAD `f411544`）；本轮构建 build 384 / routes 383 / `<loc>` 374 / paired 374 与基线持平。选题：GSC `gsc-queries-2026-12-18.json` 下缺口池仍无可用信号（wastewater treatment 4 曝光，biomass/cement 各 1–2，其余 0）；新建候选（substation/switchyard、jetty、brewery、boiler house、sugar mill、shipyard、glass plant、sports hall、hospital/clinic 等）评分均 <32 新建门槛，继续存量优化。按「GSC 页面级曝光 × 内容厚度」在未重建薄页中选 `steel-structure-roof-access-safety-guide`（EN 104 曝光 / 0 点击 / pos 38.3；ZH 95 曝光 / 0 点击 / pos 5.9；合计 199 曝光），原页 EN 1,004 词 / ZH 1,508 汉字、2 张 4 列表、0 个独立 GEO 块、1 条内链（仅 CTA）、4 张段落图（cover 护笼爬梯顶部无平台，物理不完整）、updatedAt 2026-10-10；关联查询 roof access design / roof access requirements / safe roof access / side exit versus through exit roof ladder。8 维评分 Search 4 / SEO 4 / GEO 5 / Commercial 3 / Evidence 3 / Intent 4 / Gap 5 / 低互蚕 4 = 32/40（Confidence MEDIUM）。重建 EN/ZH 同构（同 12 个 H2、同 5 张 3 列表、4 个 GEO、7 条 FAQ、7 步流程、8 项清单、7 条内链）：① 开头直答（围绕维护任务规划：爬梯、马道、护栏、洞口防护、锚点；尺寸取决于高度/面积/坡度/维护任务/屋面结构/当地规范）；② 屋面需要哪些通道 6 条清单 + GEO；③ 5 种通道方式对比表（固定护笼爬梯、穿越式爬梯、屋面马道、屋面检修口、锚点）；④ 侧出式 vs 穿越式爬梯 5 行对比表 + GEO「两种爬梯区别」（回应 side exit vs through exit 查询）；⑤ 安全要求 5 行表（临边防护、爬梯设计、洞口、锚点、通道荷载）+ GEO「能否固定在屋面板上」（必须固定到钢柱/墙梁/刚架梁等结构钢，屋面板不可承受）；⑥ 项目输入 6 行表；⑦ 马道、护栏与屋面洞口要点 + GEO「需要几个入口」（无固定数量，取决于面积/距离/任务/规范）；⑧ 7 步规划到安装流程 + 中赛制造基地段；⑨ 7 条常见错误；⑩ 8 项订货前 `- [ ]` 清单；⑪ 责任边界 5 行表 + 「做钢结构 20 年、专注出口 15 年」；⑫ 7 条 FAQ；⑬ CTA。不写固定尺寸/间距/高度数值；禁用词 0 命中。EN 2,472 词（≤2,500）/ ZH 3,885 汉字（ZH 仍高于 2,500 指引，延续既有观察项）。EN `<title>` 55 字符（「Steel Roof Access Design: Ladders, Walkways and Anchors」）/ meta 161 字符；ZH seoTitle 30 字 / meta 74 字。中文 CTA 按 12-27 单日规则指向 `/zh/contact/#quote-form`（提交项目图纸），英文 `/en/contact/#quote-form`。配图 3 张（新生成 cover 2400×1350 644KB：带护笼爬梯＋檐口平台护栏；沿用 hatch.jpg 4:3 505,732 B、walkway.jpg 4:3 723,256 B，均逐张自查物理合理）；anchor.jpg、guardrail.jpg 不再引用、文件保留。build 384 / routes 383 / `<loc>` 374 / paired 374 / single-language 0 / dangling 0 / WRONG_TARGET 0 / benign 2；css `Unexpected "<"` 0 条；SHELL CJK PASS。部署别名 `be6cf0b0`；线上 EN 18,271 B、ZH 18,928 B、cover 644,245 B、hatch 505,732 B、walkway 723,256 B 均 200；生产域已指向新版标题。§7A 索引回检（用 `docs/gsc-history/gsc-queries-2026-12-18.json`，窗口 2026-11-21~12-18）：最近 14 天（12-13~12-27）无新增发布 URL（均为存量页面重建，publishedAt 未变）；12-13~12-18 重建的 2 页（how-steel-structures-packed-loaded-export、how-to-read-steel-structure-drawings）在导出中有展现；0 展现观察名单 7 条无变化、无新增确认未索引案例（累计 0 篇，不触发降频建议）。§4A Facebook 周汇总：本周 6 篇取最近 5 篇（12-22 bracing、12-23 temporary-bracing、12-24 purlin-types、12-25 roof-drainage、12-26 erection-marks；12-21 pipe-rack 未入 5 篇上限），中文/英文整段 + 封面（用 erection-marks cover 2400×1350）存档 `docs/social/fb/weekly-20261227.md`。遗留：`steel-deck-composite-floor-guide`（EN 76@25.4 + ZH 92@7.6；EN 792 词、0 GEO、1 内链）、`steel-building-extension-guide`（EN 109@7.6 + ZH 76@5.2；与 extension-expansion-joints 重叠未裁）、`steel-structure-theoretical-vs-actual-weight-guide`（EN 119@11.7）、`steel-structure-detailing-shop-drawings-guide`（EN 429@67.8）、`steel-building-lightning-protection`（EN 73@5.8）、`steel-structure-erection-mistakes-guide`（EN 94@13.4，与旧 Astro 页重叠未裁）、storage silo 与 conveyor-gallery 簇为下一批存量候选。
- 2026-12-28：周一存量优化轮，未新增 URL（第 29 轮）。起手 pull 带入上游 `212a417`（`[CF-Pages-Skip] link:` 外链登记与 12-27 外链观察数据，无页面/路由变动，HEAD `212a417`）；本轮构建 build 384 / routes 383 / `<loc>` 374 / paired 374 与基线持平。选题：GSC `gsc-queries-2026-12-18.json` 下缺口池仍无可用信号（wastewater treatment 4 曝光，biomass/cement 各 1–2，其余 0）；新建候选（substation/switchyard、jetty、brewery、boiler house、sugar mill、shipyard、glass plant、sports hall、hospital/clinic 等）评分均 <32 新建门槛，继续存量优化。按「GSC 页面级曝光 × 内容厚度」在未重建薄页中选 `steel-deck-composite-floor-guide`（EN 76 曝光 / 0 点击 / pos 25.4；ZH 92 曝光 / 0 点击 / pos 7.6；合计 168 曝光），原页 EN 792 词 / ZH 1,135 汉字、仅 5 个 Part、2 张 3 列表、0 个独立 GEO 块、1 条内链（仅 CTA）、4 张段落图（+cover 共 5 张）、updatedAt 2026-10-15；8 维评分 Search 4 / SEO 4 / GEO 5 / Commercial 4 / Evidence 3 / Intent 4 / Gap 5 / 低互蚕 4 = 33/40，Confidence MEDIUM。蚕食裁决：本页定位「压型楼承板＋栓钉＋混凝土面层」组合楼板总纲页；`multi-storey-steel-frame-buildings-guide` 保留建筑层面楼面体系选型（已链向本页），`steel-platforms-mezzanines-equipment-support-guide` 保留钢平台/格栅夹层/设备支架，`steel-floor-vibration-human-comfort` 保留振动验算，互不扩写。写作：EN 2,494 词 / ZH 3,979 汉字（ZH 仍高于 2,500 字指引，延续既有观察项），同 13 个 H2、5 张 3 列表、4 个 GEO、7 条 FAQ、8 步浇筑顺序、8 项询价清单、7 条常见错误、7 条内链；`updatedAt 2026-12-28`；中文 CTA 12-28 双日 → `/zh/steel-structure-quote/`；英文 `/en/contact/#quote-form`。配图：沿用 3 张（cover 16:9 + stud 4:3 栓钉焊接 + pour 4:3 泵送混凝土），逐张核查物理合理性（螺栓/栓钉沿翼缘单排、焊枪对位、泵管作业合理）；cover 重压 2400×1350 / 804,530 B；deck、install 不再引用、文件保留。结果：build 384 / routes 383、`<loc>` 374 / paired 374 / single 0 / dangling 0、benign 2 / WRONG_TARGET 0、css Unexpected "<" 0、CJK PASS；dist 两版 canonical 自指、hreflang 三向、BlogPosting + BreadcrumbList、robots index,follow、GEO 4 / table 5 / img 3（正文）/ h2 14 / h3 10；EN `<title>` 56 字符 / meta 162 字符；ZH seoTitle 27 字 / meta 50 字；部署 `b92b4f38`；线上 EN 18,596 B / ZH 19,159 B / cover 804,530 B / stud 498,095 B / pour 787,266 B 全 200。

- 2026-12-29：周二存量优化轮，未新增 URL（第 30 轮）。起手 pull 带入上游 20 余个提交（`2ec1e9a` 起的 web-design/web-experience/web-growth、市场页 462b969、RFQ 清单页 7f62220 等，含新增路由与博客 GEO 升级），先按上游 HEAD 做干净基线构建 393 页 / routes 392 / `<loc>` 383 / paired 383 确认新基线。选题：新 GSC 导出 `docs/gsc-history/gsc-queries-2026-12-25.json`（窗口 11-28~12-25）下缺口池仍无可用信号（wastewater treatment 4 曝光、biomass 2、cement 相关多为锚栓查询，substation/jetty/shipyard/brewery/boiler/textile 为 0），新建候选仍 <32 继续存量优化。按 GSC IMPROVE 队列「NDT 簇」选定 `steel-structure-ndt-testing`：EN 512 曝光 / 0 点击 / pos 33.6（ZH 5 曝光 / pos 2.6），query 簇「non destructive testing for steel structures」163@61.5、「non destructive testing of steel structures」48@51.6、「ndt test for steel structure」46@37.3 等约 300 曝光；8 维评分 Search 4 / SEO 3 / GEO 5 / Commercial 4 / Evidence 4 / Intent 4 / Gap 5 / 低互蚕 4 = 33/40，Confidence MEDIUM-HIGH。蚕食裁决：本页为「焊缝 NDT 方法—范围—规范—报告核验」总纲；`steel-structure-mill-test-certificate-guide` 保留材料证明书（MTC），`steel-structure-welding-quality-control-guide` 保留焊接过程控制，`steel-structure-pre-shipment-inspection-guide` 保留发货前验货，互不扩写、正文互链。重写：EN 2,471 词 / ZH 3,483 汉字，12 个 H2、3 张 3 列表（五种方法证明力、关切对应方法、责任边界）、5 个 GEO 块、7 条 FAQ、9 项规范清单、7 步时间点、6 步报告核验、7 类常见错误、7 条内链（含 CTA）；删除原页 `[End of file.]` 残留行与 4 列宽表；`updatedAt` 2026-12-29（publishedAt 2026-10-13 不变）；中文 CTA 按 12-29 单日规则指向 `/zh/contact/#quote-form`。配图 3 张（沿用 cover / ut / report，cover 由 2730×1536 重压至 2400×1350 / 470,896 B；mt、rt 不再引用、文件保留）。结果：build 393 / routes 392、`<loc>` 383 / paired 383 / single 0 / dangling 0、benign 2 / WRONG_TARGET 0、css `Unexpected "<"` 0、CJK PASS；dist 两版 canonical 自指、hreflang 三向、BlogPosting + BreadcrumbList、robots index,follow、GEO 5 / table 3 / img 3（含封面）/ h2 14 / h3 10；EN `<title>` 53 字符 / meta 156 字符；ZH seoTitle 33 字 / meta 82 字；部署 `ff0ae6e0`；线上 EN 19,086 B / ZH 20,536 B / cover 470,896 B / ut 485,862 B / report 420,740 B 全 200。
- 2026-12-29（增补轮）：按用户新版自动发文规范（`docs/WEB-CONTENT-GROWTH-03/` 质检门禁 + 第一方素材/双语 SVG 优先 + 买家类型与项目阶段 + 双路径 CTA）做存量优化，未新增 URL。目标 `steel-structure-detailing-shop-drawings-guide`：GSC 页面 EN 656 曝光 / 0 点击 / pos 71.1（ZH 50 曝光 / 0 点击 / pos 8.1），P1，含 4 处 `GEO Answer Block —` 标签泄漏；query 簇 steel detailing shop drawings 129@84.8、steel detailing fabrication drawings 122@89.4、steel detailing drawings 120@80.3、steel detailing 3d drawings 106@55.5。重建后 EN 2,282 词 / ZH 3,576 汉字；正文使用上游 `5712e39` 新增的 `drawing-to-fabrication-flow-{en,zh}.svg`（本轮直接复用，不重复提交）+ 3 张第一方制造基地实拍（mfg-1-cnc-cutting / fct-3-assembly / mfg-3-qc），封面沿用；`node tools/check-article-quality.mjs` 全站 243 篇 0 errors / 0 warnings；build 401 / routes 400 / `<loc>` 391 / paired 391 / benign 2 / WRONG 0 与上游基线持平；rebase 后部署 `27dfe2bf`，线上全 200。
- 2026-12-30：周三存量优化轮，未新增 URL。起手 pull 带入上游 3 个提交（`12014a3` 页头磨砂白统一、`cfcf315` 首页 3D CTA 文案、`3eb931c` 图纸上传 CTA 导向 /contact/ 与报价 SLA 统一；HEAD `3eb931c`），干净基线 build 401 / routes 400 / `<loc>` 391 / paired 391 / benign 2 / WRONG 0。选题：GSC `gsc-queries-2026-12-25.json` 下缺口池仍无可用信号、新建候选 <32；按 P1 高曝光缺图页选中 `steel-structure-wind-load-design-guide`（EN 391 曝光 / 1 点击 / pos 10.1；ZH 111 曝光 / 0 点击 / pos 8.7），旧页 12-04 更新、EN 1,572 词 / ZH 2,826 汉字、正文 0 图、FAQ 为 `Q:`/`A:`、含 `most common` 等与规范冲突表述；8 维评分 Search 4 / SEO 4 / GEO 5 / Commercial 4 / Evidence 3 / Intent 4 / Gap 4 / 低互蚕 4 = 32/40，Confidence MEDIUM-HIGH；搜索意图有 GSC query 簇佐证（how to calculate wind load on steel structure 9@32.9、wind load calculation for steel structure 5@58.2 等）。重建：EN 2,327 词 / ZH 3,813 汉字，11 个 H2、12 个 H3（5 个主题 H3 + 7 条 FAQ）、4 张 3 列表、5 个独立粗体 GEO 问答块、7 条 FAQ、7 项清单、9 条超链接（4 篇技术博客 + 3 个能力页 + 2 个 CTA 路径），EN/ZH 同构；责任边界写明中赛协调深化/制造质检/包装装柜/出口协调/安装技术指导，当地负责审批、基础土建、现场安装与报批；所有工程参数为 depends-on 表述。配图：新绘制双语 `wind-load-path-{en,zh}.svg`（5 步风荷载传递路径，含工程示意声明）+ 复用既有 `portal-frame-vs-truss-{en,zh}.svg` + 既有封面，正文 2 图。质检：`node tools/check-article-quality.mjs` 243 篇 0 errors / 0 warnings；build 401 / routes 400 / `<loc>` 391 / paired 391 / single 0 / dangling 0 / benign 2 / WRONG 0，CJK PASS；dist EN title 58 字符 / meta 161 字符，ZH seoTitle 24 字 / meta 86 字，canonical 自指、hreflang 三向、BlogPosting + BreadcrumbList + ImageObject + WebPage、robots index,follow、h2 13 / h3 15 / 正文图 2。中文 CTA 按 12-30 双日规则指向 `/zh/steel-structure-quote/`，英文 `/en/contact/#quote-form`，另给无图纸设计台与联系路径。首次部署 `242c9702` 后发现 GEO 问答块 6 组超出 3–5 规范，删减 1 组并重跑全部门禁后终版部署 `ced5919f`；线上 EN / ZH / cover / 4 张 SVG（中英各 2）全 200。

- 2026-12-31：周四存量优化轮，未新增 URL。起手 pull 带入上游多提交（含 `8bd53f2` 首页/内页光标与交互、`7376864`/`22fe022` Apple-Industrial 页面升级、`260f9be` 3D CTA 文案、`763f602` WeCom 获客入口、`16969c7` WeCom 链接更新等，HEAD `16969c7`）；上游新增 ~6 个页面使干净基线变为 build 407 / routes 406 / `<loc>` 397 / paired 397 / benign 2 / WRONG 0，本轮改稿后三项持平。选题：GSC `docs/gsc-history/gsc-queries-2026-12-25.json` 下缺口池仍无可用信号、新建候选 <32；按 GSC 精确查询簇「crane rail grouting」121 曝光 / 0 点击 / pos 51.4（另有 pourable alignment grout for crane rails and bearing blocks 15@9.1、crane rail sole plate installation 等）选中 `crane-rail-installation-grouting-guide`：页面级 EN 164 曝光 / 0 点击 / pos 43.2，ZH 19 曝光 / 0 点击 / pos 11.8；原页 EN 2,794 词 / ZH 3,993 汉字、11 个 H2、0 个 H3 FAQ（FAQ 以粗体段落呈现）、3 张正文图（含泛化的 qc-inspection.jpg），updatedAt 2026-11-07，标题 70 字符超限、开头无 100 字直答。8 维评分 Search 5 / SEO 4 / GEO 4 / Commercial 5 / Evidence 4 / Intent 5 / Gap 4 / 低互蚕 4 = 35/40，Confidence HIGH；现有页面已覆盖该意图 70–80%，裁决 IMPROVE EXISTING，不新建重复 URL。重建为「吊车轨道灌浆/对中/责任边界」决策页（EN/ZH 同构，同 9 个 H2）：① 开头 Direct Answer（轨道灌浆五项输入，焊接底板 vs 垫片加灌浆）；② 3 列设计输入表 5 行 + GEO「轨道深化前必须定死哪些信息」；③ 3 列底板做法表 2 行 + GEO「为什么灌浆底板还要垫片」；④ 10 步施工顺序 + GEO「吊车梁什么时候测量」；⑤ 3 列灌浆检查表 5 行 + GEO「灌浆层失效原因」；⑥ 3 列对中检查表 6 行（合格值出处取吊车手册与当地规范更严者）；⑦ 5 类常见错误 + 8 项 `- [ ]` 下单清单；⑧ 3 列责任边界表 5 行，写明中赛工程协调深化/加工质检/编号包装装柜/出口协调/安装技术指导，当地许可注册工程师、地基土建、当地劳力实体安装、主管部门报批；⑨ 5 条 H3 FAQ；⑩ 询价提供物 + 双路径 CTA；全文工程参数均为 depends-on 表述，不写固定数值。核心关键词修复：EN `<title>` 70 → 56 字符「Crane Rail Grouting: Alignment, Tolerances and Checklist」、seoTitle 48 字符、meta 158 字符、H1 62 字符；ZH seoTitle 25 字、meta 63 字、H1 18 字。中文 CTA 按 12-31 单日规则指向 `/zh/contact/#quote-form`，英文 `/en/contact/#quote-form`；内链各 6 条同语种（吊车厂房设计指南、锚栓安装指南、钢结构厂房解决方案、制造质量、吊车梁设计指南、联系 CTA）+ 设计台 `workbench?lang=en|zh`。配图：封面沿用，正文仅保留既有 rail-fastening.jpg / base-plate-grouting.jpg 2 张示意图（均标注示意图，未冒充第一方/真实项目），移除 qc-inspection 引用；共 3 张（封面 + 2 正文）。质检：`node tools/check-article-quality.mjs` 全站 243 篇 0 errors / 0 warnings；build 407 / routes 406 / `<loc>` 397 / paired 397 / single-language 0 / dangling 0 / benign 2 / WRONG_TARGET 0，CJK PASS；dist EN title 48 / meta 158 / H1 62，ZH title 25 / meta 63 / H1 18；canonical 自指、hreflang 三向、BlogPosting + BreadcrumbList + ImageObject + WebPage、robots index,follow、h2 9 / h3 5（FAQ）/ 表格 5 张（全 3 列）/ GEO 4 / 正文图 2。部署 `36febc2c`；别名与生产域 HTTP 复核 EN 200 18,658 B、ZH 200 19,094 B、cover 200 715,242 B、rail-fastening 200 262,788 B、base-plate-grouting 200 151,311 B，线上无 qc-inspection 引用、新标题已生效。

- 2027-01-01：周五新建轮（2027 新节奏首个新建日），新增 1 组 EN+ZH 文章。起手 HEAD `e83da7b`，本地已含上游新提交（Top14 GSC CTR/内链优化 + 3D 规格预填报价表单等）；先按上游 HEAD 做干净基线构建 407 页 / routes 406 / `<loc>` 397 / paired 397 / benign 2 / WRONG 0。选题：GSC `docs/gsc-history/gsc-queries-2026-12-25.json` 中物流配送中心查询簇有真实但量小的信号（`logistics distribution center steel structure warehouse building construction with loading docks for industrial storage` 7 曝光 / pos 3.4，`logistics storage steel warehouse` 9 / 7.2，`steel structure logistics warehouse` 2 / 18.0；`truck dock construction` 50 / 77.9 由既有 loading dock 页承接）；现有 blog 无物流配送中心专文，仅邻接 automated warehouse、loading dock 与 steel-warehouse 方案页。8 维评分 Search 3 / SEO 4 / GEO 5 / Commercial 5 / Evidence 4 / Intent 4 / Gap 4 / Cannibal 3 = 32/40，Confidence MEDIUM-HIGH（搜索意图有 GSC 长尾信号但量小，未完全确认）。新建 `logistics-distribution-center-steel-building-guide` EN/ZH（各 11 个 H2：与普通仓库区别、设计前资料、月台数量/周转场、柱网是否跟货架、框架与地坪、消防策略、湛江物流港真实项目参考、海外责任边界、8 项下单前检查清单、6 条 FAQ、下一步；3 张 3 列表、5 个 GEO 问答块、每语种 7 条内链）。EN 2,161 词 / ZH 3,208 汉字（ZH 仍高于 1500–2500 字目标上限，结构与事实完整）。配图：Seedream 5.0 Pro 生成封面 cover.jpg（2400×1350 / 452,345 B）与室内段落图 racking-grid.jpg（2364×1773 / 767,835 B），另绘双语规划流程图 planning-flow-en.svg / planning-flow-zh.svg；逐张自查结构连接与无文字/LOGO，封面与段落图场景不雷同；AI 图均标示意图。中文 CTA 按 1 月 1 日单日规则指向 `/zh/contact/#quote-form`（提交项目图纸），英文 `/en/contact/#quote-form`（Send Project Drawings）。结果：`npm run build` 409 页 / routes 408（基线 +2）；`npm run seo:check` PASS：`<loc>` 399 / `<url>` 399 / paired 399 / single-language 0 / dangling 0 / benign SAME_TARGET 2 / SHADOWED_WRONG_TARGET 0；`check-article-quality.mjs` 全站 245 篇 0 errors / 0 warnings；dist EN title 51 字符 / meta 150 / H1 94，ZH title 27 字 / meta 64 / H1 26，canonical 自指、hreflang 三向、BreadcrumbList + BlogPosting；`/en/resources` 与 `/zh/resources` 已收录新 slug。部署 `https://a422b62c.zhongsai-website-v2.pages.dev`；别名与生产域 HTTP 复核 EN 19,766 B / ZH 20,440 B / cover 452,345 B / racking-grid 767,835 B / 中英 SVG 全 200。遗留：ZH 3,208 汉字超上限延续观察；`automated-warehouse-steel-building-asrs-guide`、`warehouse-loading-dock-design-guide` 与本篇意图邻接但分工已写明；GSC 最新仍为 12-25 导出；下轮 2027-01-03 周日轮需同时做 §7A 索引回检 + §4A Facebook 周汇总。

- 2027-01-02：周六新建轮，新增 1 组 EN+ZH 文章。起手干净基线 build 409 页 / routes 408 / `<loc>` 399 / `<url>` 399 / paired 399 / single-language 0 / dangling 0 / benign 2 / WRONG 0。选题按 v3 新建轮从 ≥10 个候选中选出「钢结构设计优化与降低用钢量」：GSC 2026-12-25 导出无直接匹配词（直接搜索需求标 UNCONFIRMED），但存在真实相邻信号（`steel structure price per ton` 1 曝光 / pos 87；理论重量页 112 曝光 / 2 点击），且现有 `steel-structure-steel-sections-guide`（截面规格）、`steel-structure-theoretical-vs-actual-weight-guide`（重量结算）、`box-beam-vs-portal-frame-steel-buildings`（体系对比）均未覆盖「同一设计口径下的前期减重评审」，内容缺口明确。8 维评分 Search 2 / SEO 4 / GEO 5 / Commercial 5 / Evidence 4 / Intent 5 / Gap 5 / Cannibal 4 = 34/40，Confidence MEDIUM。新建 `steel-building-design-optimization-guide` EN/ZH（各 11 个 H2、3 张 3 列表、5 个 GEO 问答块、6 条 FAQ、8 项安全底线清单、8 步评审流程、每语种 7 条内链；英文 2,331 词 / 中文 4,028 汉字，ZH 仍高于 1500–2500 字目标上限，结构与事实完整）。配图：Seedream 5.0 Pro 逐张生成封面 cover.jpg（2048×1152 / 545,843 B）与段落图 beam-measure.jpg（1773×1330 / 359,954 B），另绘双语流程 SVG planning-flow-en.svg / planning-flow-zh.svg；逐张自查结构连接、工具施力与无文字/LOGO，封面与段落图场景不雷同；AI 图均标示意图。中文 CTA 按 1 月 2 日双日规则指向 `/zh/steel-structure-quote/`（获取项目报价），英文 `/en/contact/#quote-form`（Send Project Drawings）。结果：`npm run build` 411 页 / routes 410（基线 +2）；`npm run seo:check` PASS：`<loc>` 401 / `<url>` 401 / paired 401 / single-language 0 / dangling 0 / benign SAME_TARGET 2 / SHADOWED_WRONG_TARGET 0；`check-article-quality.mjs` 全站 247 篇 0 errors / 0 warnings；dist EN title 59 字符 / meta 156 / H1 85，ZH title 25 字 / meta 73 / H1 24，canonical 自指、hreflang 三向、BreadcrumbList + BlogPosting；`/en/resources` 与 `/zh/resources` 已收录新 slug。部署 `https://3cee3508.zhongsai-website-v2.pages.dev`；别名与生产域 HTTP 复核 EN 20,061 B / ZH 21,546 B / cover 545,843 B / beam-measure 359,954 B / 中英 SVG 全 200。遗留：ZH 4,028 汉字超上限延续观察；`steel-structure-steel-sections-guide`、`steel-structure-theoretical-vs-actual-weight-guide`、`box-beam-vs-portal-frame-steel-buildings` 与本篇意图邻接但分工已写明；GSC 最新仍为 12-25 导出；下一轮 2027-01-03 周日新建轮需同时执行 §7A 索引回检 + §4A Facebook 周汇总。

## 2026-12-22 配置器换装收尾

1. **meta description 收口到 `configuratorCopy()` 第六槽（`metaDescription`）**：`src/data/configurator-link.ts` 的 `ConfiguratorCopy` 新增 `metaDescription: string`，开启/关闭两态各一份中英文案；`src/pages/{en,zh}/configurator/index.astro` 两个薄壳改读 `const description = copy.metaDescription;`。全站 `description` / `og:description` / `twitter:description` 的唯一出口仍是 `SEOHead.astro`（三处同源、无兜底串）。只影响关闭态与开启态两份落地页 HTML，其余页面逐字节未变。
2. **EN 桌面导航维持 1280 断点，不再补 1279 档**：EN 导航实宽 714.7（首页）/ 759.8（内页），加动作区后 1280 档余 113.7 px；1200 档强行内联只剩 33.7 px（上轮 logo 被压扁的成因），故 1025–1279 只保留汉堡，判**已接受的代价**。交换条件：抽屉必须永远带齐 7 项（含语言切换与询价入口、面板通栏、可内部滚动）。ZH 仍 1025 起显示桌面导航；品牌宽度恒 128.6 px、ZH 内页导航实宽 555.8 px，零漂移。
3. **内页顶栏报价按钮按语种分档隐藏（EN ≤400 / ZH ≤380）**：EN 顶栏内容预算 = 品牌 128.56 + 8 + 语言 40.91 + 8 + 报价 121.52 + 8 + 汉堡 44 = 358.99 px，加左右内边距各 20 = 398.99 px，即视口 ≥399 才放得进「20 px 边距」；≤398 档 EN 汉堡越界（360 档 18.98、375 档 3.98，ZH 360 档 2.25）。实现为 `src/styles/site-d.css` 里**两条各自限域的 hide 规则**：`@media (max-width: 400px) { html:not([lang^="zh"]) .site-d .site-header .btn-quote { display: none !important } }` 与 `@media (max-width: 380px) { html[lang^="zh"] .site-d .site-header .btn-quote { display: none !important } }`。ZH 页 `html lang="zh-CN"`、EN 页 `lang="en"`，381–400 的 ZH 落在两条规则范围之外、直接回落到基线 `inline-flex` 可见态，因此**没有新增任何 `display:inline-flex !important` 反向例外**。基线 `.site-d .btn…{display:inline-flex !important}` 只能在同等 important 下覆盖，非特异性绕过；全站 `.btn-quote` 唯一 1 个（仅 `Header.astro` 渲染，首页 HomeV3 无此元素、`body` 无 `.site-d`）（2026-12-22 作用域复核：构建产物中 380 个页面各含 1 个 `btn-quote`、这些页面 `body` 类名均含 `site-d`，无 JS 动态注入该类，抽屉 CTA 是 `.btn.btn-primary` 不带 `btn-quote` —— 即**不存在落在 `.site-d .site-header` 作用域之外的实例**，规则没有漏网）。**401 档起两语都保留**（实测右边距 20.2 px、`href` 仍为 `/xx/contact/#quote-form`、页级溢出 0）；桌面窄窗带 15 px 经典滚动条时 401–412 档边距压到 7–8 px，仍不裁。≤400 隐藏后汉堡右缘 = 视口 −20、盒 44×44、`.site-header` 自身 `scrollWidth == clientWidth` **且** `.header-inner` 自身 `scrollWidth == clientWidth` **且** 上述两层相邻可见子元素无重叠。**内盒判据的口径**：无滚动条占位（overlay 滚动条）口径 18/18 通过；经典 15 px 滚动条口径（`cw = vw − 15`）16/18，失分落在既存窄带（**端点按 r42 记录段 §4 公式算，不写固定整数**）：EN ≤413（实遇带 401–413）、ZH ≤395（实遇带 381–395，±2 px 字形度量差可到 396），溢出 13→1 px，无裁切、页面无横向滚动、报价按钮完整可点，按已知例外记录、复测勿判 FAIL。**r41 起语言胶囊命中区 44×44 全档生效**：`.site-header .lang-switch::after` 绝对定位扩面（`left/top: 50%` + `translate(-50%,-50%)`、44×44），胶囊视觉尺寸仍 30 px 高、内距 `0 11px` 未改，顶栏高度 76 px 与汉堡右缘零变化；r41 把该规则与 `position:relative` 一并移出 `@media (max-width:400px)`，≤400 与 ≥401 同态。判据为九点打点：命中区中心 1 点、四角各内缩 1 px 共 4 点、四边中点各内缩 1 px 共 4 点，九点 `document.elementFromPoint` 均须返回胶囊元素本身（`.lang-switch` 或其子节点），任一点落空即判 FAIL。**报价入口只保留在抽屉 `#mobile-nav`**（内页每页 1 条 `contact/#quote-form`）；底部 `.d-mobile-cta` 只有 WhatsApp 与 Email、**无报价链接**，不能算第二个兜底。

4. **`/c12/` 止血规则待改 410 + 精确路径**：现状为前缀 301 → `/zh/configurator/`，响应**无 `Cache-Control`**，浏览器按启发式缓存，「删规则即可复原」只在源侧成立；且规则是**前缀匹配**，`/c12/styles.css`、`/c12/loader.js`、`/c12/foo` 会被一并吞成中文落地页（站内引用 0 处，暂不承重）。backlog：改为 **410 Gone + 精确路径匹配**。

5. **站内支持下限 320 px（红线，四条不许退）**：① 汉堡 `#mobile-menu-toggle` 盒 44×44 且右缘 ≥ 视口 −20 px；② `.site-header` 自身 `scrollWidth == clientWidth` **且** `.header-inner` 自身 `scrollWidth == clientWidth` **且** 上述两层相邻可见子元素无重叠（口径限定：经典 15 px 滚动条下 EN ≤413（实遇带 401–413）/ ZH ≤395（实遇带 381–395，±2 px 字形度量差至 396）为既存窄带（端点按 r42 记录段 §4 公式算），溢出 13→1 px，无裁切、页面无横向滚动，列已知例外）；③ 抽屉可开且 `/xx/contact/#quote-form` 可达（320×568 矮屏同样成立）；④ 首页 `/zh|en/` 与内页同口径。**验收方法**：这类缺陷是「元素溢出视口但页级无滚动条」（`header` 为 `overflow-x: visible`），页级溢出判据天然抓不到，窄屏一律按**元素右缘**判。实测（320、真机口径 cw = vw）：内页 EN/ZH 汉堡右缘 300 = 视口 −20、44×44、溢出 0；首页 `#navToggle` 同值；320 抽屉面板 0→320 通栏、`scrollWidth − clientWidth = 0`、19 条可见链接、询价 CTA 272×48 @ x24→296。**320 档缺陷已实测修复（2026-12-22 部署 `d88d2f12` 后由质检独立复测，46 个读数）**：内页 12 档 × 中英、两面首页 11 档，每档汉堡 44×44、右缘 = 视口 −20（320 档为 256→300、点击中心 x=278；修复前该中心落在 x=357，已在视口外）、`scrollWidth == clientWidth`、顶栏内无元素越过右沿；抽屉内 `#quote-form` 仍在面板内（宽 = 面板宽 −48）。**唯一记录例外（复测勿再标 FAIL）**：ZH 381 / 382 两档右缘余量 18.75 / 19.75 px（383 起回到 20.00），成因是中文右簇 `.header-actions` 内宽固定 205.69 px、381 档正好内容饱和（需求 213.69 = 可用 213.69）、382 只多 1 px；把隐藏线推到 382 会让 381 失去 CTA，代价大于 1.25 px 边距，故按现状记录为红线唯一例外。**这组数的口径**：18.75 / 19.75 是 Chromium + Noto Sans CJK 系统字体下的读数；本站零 webfont，按钮宽随目标设备实际解析到的系统字体浮动，实测环境差约 1.8 px，故 381 档在真机上可能读到 约 16.95–20.55 px —— 落在这个区间属正常，**勿判 FAIL**；要真溢出（`scrollWidth > clientWidth`）需再宽 18.75 px，约是该环境差的 10 倍，故不做防御性改动，也不为它引入 webfont（现在零字体资产是优点，引入会新增请求并带进 FOIT）。**落地页 `/zh|en/` 用另一套 legacy 抽屉**，其报价 CTA 是 `.btn.btn-brass`（ZH 162.4×44 / EN 213×44，right 232.2 / 282.8，横向不出界）；红线只要求「报价入口可达且不出界」，272×48 是内页抽屉的基准尺寸、不是普适判据。**抽查路径提示**：`/en/manufacturing/` 是 404（Astro 404 页同样渲染顶栏，扫错 URL 会静默「全通过」），真页是 `/en/manufacturing-quality/`。**判据限定**：单看 `documentElement.scrollWidth == clientWidth` 只覆盖 body 级，不可作为顶栏验收项——顶栏内部溢出会被 `overflow-x:hidden` 吃掉，只有 `.site-header` / `.header-inner` 自身 `scrollWidth` 看得见（依据：质检官 r40 §一 注入复现）。
6. **开公开访问的门禁（开开关的同一动作里执行）**：匿名无 cookie、iPhone UA 打 `src/data/configurator-link.ts:18` 写死的常量全串 `https://4khhkt1g5tyg4-app_17m60z4q0vg-1884829919497435.aiforce.run/app/app_17m60z4q0vg/workbench`，**期望 200；非 200 不翻开关**。当前实测是 302 → `miaoda.feishu.cn/…/account/sso/derive_cookie`（登录墙），即新应用尚未公开，落地页 CTA 在开启后会落到登录墙而不是配置器。注意主机口径：`4khhkt1g5tyg4.feishu.cn` 是另一个主机、`/app/…/workbench` 在那台返回 404，不代表常量坏了；判门禁只认上面这条全串。

7. **语种分档的阈值与理由（EN ≤400 / ZH ≤380）**：EN 内容 358.99 → 398.99 才有 20 px 边距，故 EN 隐藏线取 400；ZH 内容 342.25（品牌 128.56 + 8 + 语言 35.11 + 8 + 报价 110.58 + 8 + 汉堡 44；≤400 档字号 9 px、内距 10/10，报价按钮实测 110.58 = 文本 88.58 + 内距 20 + 边框 2，381 / 382 / 383 / 390 / 400 全档同值、未发生 flex 压缩，文字未裁 `scrollWidth == clientWidth == 109`；129.33 属 ≥431 档（字号 10 px、内距 16/16），跨档数字不可互相当「自然宽」解释）→ 加左右内边距各 20 = 382.25 才有 20 px 边距（实测 381 档 18.75、382 档 19.75、383 起 20.0），但**阈值取 380 不是 381**：381 档右边距实测 18.75 px（比 20 px 目标少 1.25），是站内记录的最小可容纳宽度。按钮宽度没有固定值——本站零 webfont（27 个 CSS 包内 `@font-face` 0 条、无字体文件、无 font preload，运行时 `document.fonts.size = 0`），宽度由文案长度与目标设备实际解析到的系统字体决定：实测同档替换字体族，ZH 390 档 106.19–110.58、ZH 481 档 125.03–129.41、EN 481 档 137.05–148.97；ZH 481 档把文案改成 2 / 4 / 6 / 10 字分别为 84.61 / 107.02 / 129.41 / 174.2 px。同一设备同一浏览器内该值稳定，换一台系统字体更宽或更窄的设备会整档平移，所以 1 px 级余量不能当保证：380 及以下隐藏，381 保留为唯一例外记录。**早期「字体加载态下 EN 报价 121.5↔123.3 有 1.8 px 漂移」的成因解释作废**：本站没有可加载的 webfont，不存在字体未就绪的中间态；当时读到的 108.78 与本沙箱把字体族换成 `system-ui` 时的 ZH 390 档实测值一致——属**字体解析差异**，不是加载态。但**两次读数的差本身是真实的**（设计师 2026-12-23 同一台机器、同一份字节完全相同的 CSS、相隔约 4 小时复测，EN 121.52 ↔ 123.31、ZH 108.78 ↔ 110.58，差 1.8 px；两次 `document.fonts.size` 都是 0），故窄带端点**按 r42 记录段 §4 的公式 + ±2 px 容差读，不写固定整数**。这条分档的全部意义是 **390 档（iPhone 13/14/15 主宽）中文保住铜色 CTA**——381–400 中文报价按钮可见、`href` 仍为 `/xx/contact/#quote-form`。320 站内支持下限的四条红线不变；381 / 382 两档的 18.75 / 19.75 px 属第 5 条记录的唯一例外，复测按例外处理、不标 FAIL。

8. **跨断点「屏更宽 logo 反而更小」属有意设计，禁止当漂移改回（换档分界 = 431，不是隐藏线）**：手机段（≤430）给**大 logo + 小 CTA**、平板段（≥431）给**小 logo + 更大的 CTA**，是同一次同时换挡，不是测量漂移或渲染抖动；分组长 2026-12-22 裁定按「有意设计」收，禁止当漂移改回。实测（真机口径 cw = vw，`/en/about/` 与 `/zh/about/` 逐档）：**≤430 档** 品牌 128.56 / EN 报价 121.52（内距 10/10、字号 9px）/ ZH 报价 110.58（≤400 档字号 9 / 内距 10，文本 88.58 + 内距 20 + 边框 2，未发生 flex 压缩、文字未裁）/ 胶囊 40.91×30（EN）·35.11×30（ZH）；**≥431 档** 品牌 115.7 / EN 报价 141.78 / ZH 报价 129.41（内距 16/16、字号 10px）/ 胶囊 46.41×30 · 40.3×30；479 / 480 / 481 与 431 完全同值。断点落在 `src/styles/site-d.css:2310` 的 `@media (max-width: 430px)`（该块控制 `.header-inner`/`.header-actions` gap 8、`.brand-logo-img` height 30、`.site-header .btn-primary` padding 0 10 与字号 9、`.lang-switch` height 30 / padding 0 9 / 字号 9.5），超 430 即回落基线值；`@media (max-width: 480px)` 只改 `.hero` padding、`h1` 字号与 `.brand-text small`，不动顶栏度量。**415 / 416 两个数作废**：这两档同属 ≤430 一档、品牌与报价完全同值（均 128.56 / EN 121.52），根本不在换挡处；先前按「416 → 480」抽样把断点误记为 480，本次 428–432 逐档实测纠正为 **431**。后续复核若在 431 档看到品牌变小、报价变大，应判为**设计意图生效**；只有非 431 断点出现同类换挡时才按漂移排查。**口径边界（2026-12-23 采纳质检 23:37 与产品经理 00:03 的独立核对）**：431 只是「≤430 紧凑化块结束、品牌与按钮尺寸同时放大一档」的分界，**不是隐藏断点**；隐藏线按语种两档（EN ≤400 / ZH ≤380，见第 3、7 条），写成「统一 431」会让人把 401–430 当安全区，而**这段英文顶栏已经没有报价按钮**（`display:none`，报价入口只在抽屉）。对外表述与验收报告一律写「EN ≤400 / ZH ≤380 隐藏，≤430 紧凑化，431 为换档分界」。

## r37 移动端抽屉验收记录 · P2 / P3（文档-only）

基线：r36 `dc67f861`（CF `2aa3c4b8`）。本批次只改文档，无代码变更；构建产物只签「字节数相同，内容仅差 CSS 资产名」，不签逐字节相同（内页 CSS `/_astro/index.BgCEF-AF.css` 118,253 B，首页另用 `/_astro/index.CcbtaqpL.css` 50,175 B，见 r38 §7）。

结论：P2、P3 均为**已采样档通过**。本文不写「全档通过」，未逐档跑的宽度列在文末「未验证范围」。

### 1 适用面边界（先定边界，再看判据）

P2 指内页抽屉底部语言胶囊的命中区，P3 指内页抽屉与底部固定条 `.mobile-cta-bar`（`.d-mobile-cta`）的层级关系。两者规则选择器均以 `.site-d` 为前缀：

- **P3 只覆盖内页**。规则本身是 `.site-d .mobile-nav`；首页不是 `.site-d`，首页「抽屉 200 > 底栏 96」是既有层级，不由本条规则决定，也不计入本条覆盖。
- **P2 只覆盖内页抽屉胶囊**，首页抽屉的语言入口不在本条内。

| 语言 / 宽度 | 内页抽屉 | 内页底栏 | P3 判据 | P2 判据 |
| --- | --- | --- | --- | --- |
| ZH ≤1023 | 有 | 有 | 适用 | 适用 |
| ZH 1024 | 有（汉堡在、抽屉可开） | `display:none` | N/A：无底栏可压 | 适用 |
| ZH 1025 起 | 无（`desktop-nav` 撑起、汉堡消失） | `display:none` | N/A：无抽屉可遮挡 | N/A：无抽屉胶囊 |
| EN ≤1023 | 有 | 有 | 适用 | 适用 |
| EN 1024–1279 | 有（1120 采样：抽屉展开、汉堡 44×44） | `display:none` | N/A：无底栏可压 | 适用 |
| EN 1280 起 | 无（`desktop-nav` 撑起、汉堡消失） | `display:none` | N/A | N/A |
| 1440（两语） | 无 | `display:none` | N/A | N/A |

**底栏断点在 1024，不在 1025**：内页底栏 `.d-mobile-cta` 在 1023 为 `display:grid`（64 px 高）、1024 起 `display:none`，两语实测一致。故记录与验收表述一律写「P3 适用面 ≤1023」，不要写成「≤1024」——1024 这一档底栏已不显示，P3 在该档 N/A。

### 2 P2 · 内页抽屉语言胶囊命中区（已采样档通过）

内页抽屉胶囊 `.site-d .mobile-lang-switch` 视觉尺寸未变：EN 52.6×30、ZH 44×30；胶囊顶 EN 429.3、ZH 433.3 与修复前逐点一致，`nav.scrollHeight` 628 未变 —— 列表无位移、无回归。

命中区由 `::after` 扩面层提供：

- 选择器 `.site-d .mobile-lang-switch:after`，声明 `content:""; width:52px; height:46px; top:-9px; transform:translate(-50%)`；
- 该规则**无外层 `@media`，全局生效**（静态解析 `index.BgCEF-AF.css` 全文 854 个规则块确认；`content:none` 全文仅 1 处，属 `.breadcrumb li:last-child:after`，与本条无关）；
- `elementFromPoint` 2 px 网格实测命中区：EN 54×46、ZH 52×46；中心、向上 7 px / 8 px、向下 5 px / 6 px / 7 px 均命中，向上 9 px 不命中；
- 320 / 390 / 401 / 480 采样档均测得该扩面层存在（≥401 采样档同为 `content:""`、52×46、`top:-9px`）。

**网格高取 46，不取 48。** 扩面层声明值即 `height:46px`；48 是 2 px 网格外扩算出的相位，不作记录值。两种读法均 ≥44×44，本文只用 46。

**44×44 自 r41 起全档生效**，指的是头部语言开关 `.site-d .site-header .lang-switch`：其 `:after`（`content:""; width:44px; height:44px; top:50%; left:50%; transform:translate(-50%,-50%)`）与 `position:relative` 在 r41 已移出 `@media (max-width:400px)`、位于样式顶层（CSS 花括号深度 1→0），≤400 与 ≥401 命中区同为 44×44；胶囊视觉盒仍 30 px 高（EN 46.41×30 / ZH 40.30×30 是视觉宽×高，不是命中区）。

**44×44 已无小屏限定**：本文任何一处出现「44×44」，r41 起对 ≤400 与 ≥401 都成立。内页抽屉胶囊在 ≥401 采样档仍有 46 高扩面层，但那是另一控件（`.site-d .mobile-lang-switch:after`，声明 `width:52px; height:46px; top:-9px`，命中高 46、视觉高仍 30），与页头语言开关不是同一主张，两者不可混读。

已披露代价（不计为缺陷）：胶囊上方相邻的上一项链接（`Contact`，382–429.3）在紧邻胶囊的 8 px 带内被胶囊接管 —— 自链接底向上 1–8 px 命中胶囊，第 9 px 起回链接；该链接其余 205 px 宽度仍为 47.4 高、整段可点。属为换取 44 高命中区付出的既有代价，已披露。

### 3 P3 · 内页抽屉与底部固定条层级（已采样档通过）

- 抽屉 `.site-d .mobile-nav`：`z-index:200`，`padding-bottom:calc(88px + env(safe-area-inset-bottom))`；
- 底栏 `.mobile-cta-bar` / `.d-mobile-cta`：`z-index:120`；
- 判据一（打开态）：抽屉展开时取底栏中心点 `elementFromPoint`，返回抽屉内元素 —— 320 / 390 / 768 / 980 / 812×375 / 667×375 / 320×380 全档一致，无底栏压抽屉；
- 判据二（关闭态）：抽屉关闭时同一坐标返回 CTA 按钮自身（`span`），底栏可正常点击；
- 修复前读数：抽屉 z 99 < 底栏 z 120，底栏压住展开的抽屉（EN / ZH 均复现）；修复后两条判据全档反转，视觉与布局无其他位移；
- 滚动态头部 z 1000 位于抽屉 200 之上，为既有行为，本次未改动。

### 4 横屏 / 软键盘 / 平板（无新缺陷）

横屏 812×375：面板 797×303（可视窗 303 px），折叠态最大滚动 EN 244 / ZH 248，展开子菜单后约 800；667×375：两语 800 与 804。滚到底时底栏顶与末项底的净空 23.7 / 24 —— 由 `88 − 64` 结构决定（`padding-bottom` 88 px 减去底栏 64 px 高），恒约 24 px，与宽度无关。两档侧边留白 28 / 20。

软键盘分两条，不可合并：

1. 站点既有机制，**已实测生效**：`focusin`（`input` / `select` / `textarea`）→ `.d-mobile-cta` 加 `is-keyboard`，CSS 为 `transform:translateY(calc(100% + 8px))`，64 px 高底栏下即 72 px；实测底栏顶 636 → 708。
2. 320×380 只是**布局视口压缩代理，不是真机软键盘**：面板 305×308、展开子菜单最大滚动 239 / 799、净空 23.7 / 24。iOS `visualViewport` 缩放路径**未验**。

平板 768×1024：面板 753×952、折叠态最大滚动 0、净空 428.7 / 424.7；980×800：面板 965×728、最大滚动 0、净空 204.7 / 200.7。两档首页面板 360 宽、全高，9 行、最小行高 44。均无新缺陷。

### 5 未验证范围

- 真机未验（iOS Safari / Android Chrome）；iOS `visualViewport` 软键盘路径未验。
- 已采样的宽度：320 / 390 / 401 / 480 / 667×375 / 768 / 768×1024 / 812×375 / 980 / 980×800 / 1023 / 1024 / 1025 / 1120 / 1279 / 1280 / 1440。其中 1023 / 1024 / 1025 / 1279 / 1280 与 320×700 / 320×380 / 812×375 由组长本轮在线上补测（同口径 `elementFromPoint` + `getBoundingClientRect`）。**1025–1279 之间（EN）、1025 以上（ZH）、以及 405–1022 的非采样宽未逐档跑**，故只写「已采样档通过」。
- 本篇 §2 与 §3 的抽屉/底栏动态读数，一部分取自 r36 上线当轮的线上探针（`p2live.js` / `sweep.js`，`elementFromPoint` 网格扫描），一部分为组长本轮线上复测；静态 CSS 结论于 r37 轮据 `index.BgCEF-AF.css`（118,253 B / sha256 `91970d3a…`）复算确认：`.site-d .mobile-lang-switch:after` 在顶层（无 `@media`），`.site-d .site-header .lang-switch:after`（44×44 扩面层）位于样式顶层、全档生效（r41 线上包 `index.ChnHVz8q.css` 118,226 B / `7d9a18070903…`；r40 旧包 `index.BgCEF-AF.css` 118,253 B / `91970d3a…`，该规则仍在 `@media` 内），`content:none` 全文仅 1 处（`.breadcrumb li:last-child:after`），`is-keyboard` 规则为 `translateY(calc(100% + 8px))`。

## r38 发布门禁复核 · 关闭态逐字与可达性（文档-only）

抓取时间：**2026-12-23 02:44:29–02:52 +0800**。方法：`curl` 直取（无 cookie、无 JS 执行，故不含 CF beacon 注入字节）+ 静态解析（`html.parser` 建树 + 正则）；本轮浏览器会话不可用（DNS `ERR_NAME_NOT_RESOLVED`），动态读数未重测。基线仍为 r36 `dc67f861`（CF `2aa3c4b8`），本批次只改文档，站点与部署未动。

本文只写本轮能自证的读数：每个数都出自本轮直取的文件或响应头，附字节数与 sha256 前缀，可复算。

### 0 对 r37 段的两处口径更正（以本节为准）

**0.1 构建产物同一性：只签字节数，不签「逐字节相同」。**

r37 段「本批次只改文档，无代码变更」的支撑口径，改为**字节数相同、内容仅差 CSS 资产名**（六个页面与内页 CSS 的字节数经本轮复核未变，见 §7）。依据是四个内页文件的 sha256 与 r32 快照不同，差异集中在页面内 CSS 资产名这一处：`index.DgDo3a80.css` → `index.BgCEF-AF.css`，两个名字各 8 字符、逐位比对 7 个字节位不同 —— 长度不变，所以字节数不变、sha256 变；首页 sha256 未变（质检官 r32 快照比对、组长复核）。**字节数不能当包指纹**：等长改名这类改动在字节数上是完全隐形的，拿字节数冒充内容指纹会漏掉真实改动。

**0.2 关闭态槽位：ZH 落地段是一段两句，不是两处。**

r37 段之前的关闭态清单把 ZH 落地段的两句记成两个槽位。本轮核实：ZH / EN 落地页各只有 **1 个** `<p class="cfg-landing-lead">` 和 **1 个** `<p class="cfg-landing-hint">`（`cfg-landing-lead` 字符串在每页出现 3 次，另 2 次是 `<style>` 里的选择器，不是元素）。ZH 两句在段内以句号分隔；EN 两句以**分号**并联、**全段只有一个句号**，逐字比对不能按句号切句。故落地段每语各占 1 槽，槽位按下表重排，旧编号作废。

### 1 关闭态六槽（逐字）

落地页即 `/zh/configurator/`（200，42,286 B）与 `/en/configurator/`（200，42,973 B）。

**槽 1 · ZH 落地段**　选择器 `p.cfg-landing-lead`（唯一），段内含一条活链 `<a href="/zh/contact/">`「联系页面」：

> 旧版配置器已停用，新版在线配置器尚未对外开放。报价与技术支持仍可通过联系页面获取。

**槽 2 · ZH 标识**　选择器 `p.cfg-landing-hint`（唯一）：

> 暂未开放

**槽 3 · EN 落地段**　选择器 `p.cfg-landing-lead`（唯一），段内含一条活链 `<a href="/en/contact/">`"contact page"，**分号并联、单一整句句号**：

> The previous configurator has been discontinued; the new online configurator is not yet publicly available. Pricing and technical support remain available via the contact page.

**槽 4 · EN 标识**　选择器 `p.cfg-landing-hint`（唯一）：

> Not yet available

注意：EN 标识是 `Not yet available`，不是 `Not yet open`；`p.cfg-landing-hint` 与槽 2 是同构两语，措辞不可互换。

**槽 5 · 落地页三处入口**（同一页三处，均 `<a>`、均无 `href`）：`nav.desktop-nav a.is-disabled`、`a.mobile-nav-link.is-disabled`、`a.btn.btn-primary.is-disabled`。文案 ZH 三处均「在线配置器」；EN 为 `Configurator` / `Configurator` / `Online Configurator`（按钮那处带 `Online`）。

**槽 6 · 首页三处入口**（`/zh/` 与 `/en/` 同样各有三处，均无 `href`）：`a.nav-link.is-disabled`、`a.btn.btn-brass.cfg-guide-btn.is-disabled`（首页指引区按钮）、`a.drawer-link.is-disabled`（抽屉）。EN 文案 `Configurator` / `Online Configurator` / `Configurator`。

故关闭态入口**共六处、分居两页**（质检官报的三处是落地页侧，首页侧另有同构三处）。**2026-12-23 17:1x 口径补正（我自取四页复核）**：六处是**模板位**（首页 3 + 落地页 3），按**渲染实例**是 **12 处 = 6 位 × 2 语种**——`/zh/`、`/en/` 各 3（`is-disabled` 各 3 次），`/zh/configurator/`、`/en/configurator/` 各 3；四页实测均无 `href`、均 `aria-disabled="true"`。**记数必须带口径**：「六处」= 6 个位，「12 处」= 渲染出来的 `<a>`；**不要用 9**（只算一语首页的漏数）。六处的公共属性一致：无 `href`、`aria-disabled="true"`、带 `target="_blank"` 与 `rel="noopener noreferrer"`。**没有 `href` 的 `<a>` 上，`target` 与 `rel` 是死属性**——它们不产生任何导航语义。

### 2 关闭态判据：不能按「链接存在」判

六处入口都还是 `<a>` 元素，按「链接存在 / 元素存在」判会**空过**：元素一直在，只是没有落点。本轮采用的判据是四条同时成立，缺一不算通过：

1. 元素仍在原位（选择器命中，见槽 5 / 槽 6）；
2. 无 `href`（`href=None`，不是 `href="#"`、不是空串）；
3. `aria-disabled="true"`；
4. 文案逐字等于槽 5 / 槽 6 所列（ZH「在线配置器」、EN `Configurator` / `Online Configurator`）。

另加一条「点击不跳转」，本轮**未验**：静态抓取无法产生点击事件，需运行时；留给下面的未验清单。

### 3 导航项次与计数（两语、两页一致）

口径已定：**顶层 7 项、在线配置器第 5 项**（组长 2026-12-23 03:00 裁定，按 `nav.desktop-nav` 逐节点结构读数）。质检官早前读作「顶层 8 项 / 第 6 项」，差异出在把下拉内的分组标签「构件与围护系统」当成了顶层项——它是 `div.dropdown-section-label`（抽屉里是 `div.mobile-nav-group-label`）、不带 `href`，属菜单内分组标签；含「构件」字样的 `a` 只有那 4 个子项，本节按 7 / 第 5 记录，该读法不再使用。

桌面导航 `nav.desktop-nav`：`a` 共 **18** = 1 个 `a.nav-dropdown-trigger`（「解决方案」，`href="#"`）+ 11 个下拉项 `a`（7 个方案页 + 4 个构件页）+ 6 个顶层 `a`（制造与质量 / 项目案例 / 资源中心 / 在线配置器 / 关于中赛 / 联系我们）。

- 顶层**可见**项 **7** 个，**在线配置器是第 5 项**；
- 「构件与围护系统」在桌面是 `div.dropdown-section-label`、在移动抽屉是 `div.mobile-nav-group-label`，属下拉/抽屉内的分组标签，**不是顶层项**，也不带 `href`。

移动抽屉 `nav.mobile-nav`：`a` 共 **19** = 11 个下拉项 + 6 个 `a.mobile-nav-link` + 1 个 `a.mobile-lang-switch`（语言开关）+ 1 个报价按钮。顶层行 = 7 个导航行 + 1 个语言行 = 8 行，在线配置器是第 5 行。

### 4 sitemap 条数口径

`sitemap.xml`（243,483 B / `7c03628d…`，本轮直取）：`<loc>` **374** 条，去重后 374 条（**重复 0**）；ZH 184 条、EN 190 条；含 `/configurator/` 2 条（两语各一）；含 `/projects/` 42 条；含 `/cases/` **0** 条；两语首页、两语 about、两语 configurator 均在册。

**374 条不等于「全站无失效链接」**。sitemap 只声明「应当被索引的 URL」，不声明这些 URL 可达、也不声明站内链接无死链。本轮只抽检了 10 条 URL 的状态码（六页 200、`/zh/projects/` `/en/projects/` 200、`/zh/cases/` `/en/cases/` 404），不是全站爬取。

### 5 匿名可达（开关注记）

无 cookie 直取新应用，链路要求登录：

- `https://4khhkt1g5tyg4.feishu.cn/app/app_17m60z4q0vg` → **HTTP/2 302**，`location: https://accounts.feishu.cn/accounts/page/login?app_id=2&query_scope=all&redirect_uri=…`（**直接跳登录页**，不是先跳 `derive_cookie`）；
- `…/af/api/v1/account/sso/derive_cookie?app_id=app_17m60z4q0vg&redirect_url=…`（`miaoda.feishu.cn`）→ **302** → `login.feishu.cn/accounts/page/login?app_id=169&…`，即 `derive_cookie` 自身也落到登录页；
- `…/app/app_17m60z4q0vg/workbench?locale=zh_CN` → **404**（首打一次 502，复打 404，取 404）。

**开关打开后的判据**：对站点入口常量所指的那条应用地址做**匿名 GET，取状态码 200**；不按「跳转链形状」判——现在的 302 只是登录墙的表现，链路怎么绕都不构成可用性。入口常量的具体取值本轮未从代码读到，验收时按代码里写死的那条地址原样打一次。

### 6 两条观测（复核后不作缺陷）

**6.1 根路径恒 301 → `/en/`，与 `x-default` 一致。** `https://zhongsai-steelstructure.com/` 在无 `Accept-Language`、`zh-CN`、`en-US` 三种条件下均返回 **HTTP/2 301**、`location: /en/`、`content-length: 0`（`cache-control: public, max-age=3600`）。两语页面的 `hreflang` 声明为 `en` = `/en/`、`zh-CN` = `/zh/`、**`x-default` = `/en/`**。根路径把 x-default 落点直接吐给访客，属**按声明执行**，不是语言协商缺陷。

**6.2 `/cases/` 404 是正确省略，不是断链。** `/zh/cases/` 与 `/en/cases/` 均 **404**，返回同一张 404 页（各 40,190 B / `939c89de…`，两语字节与 sha 完全相同）；真项目页是 `/zh/projects/`（200，133,045 B）与 `/en/projects/`（200，133,085 B）。站内导航与 sitemap 指向的都是 `/projects/`，`/cases/` 未进 sitemap（见 §4）——属**有意省略的旧路径**，不是断链，不进 sitemap 是对的。

### 7 本轮数值表（全部本轮直取）

| 页面 / 资产 | 状态码 | 字节数 | sha256 前 8 位 |
| --- | --- | --- | --- |
| `/zh/` | 200 | 62,287 | `ad0dab27` |
| `/en/` | 200 | 63,436 | `6c982e89` |
| `/zh/about/` | 200 | 141,732 | `89be1b91` |
| `/en/about/` | 200 | 144,062 | `96b04d7c` |
| `/zh/configurator/` | 200 | 42,286 | `ea392e17` |
| `/en/configurator/` | 200 | 42,973 | `38769bed` |
| `/_astro/index.BgCEF-AF.css`（内页 CSS） | 200 | 118,253 | `91970d3a` |
| `/_astro/index.CcbtaqpL.css`（首页 CSS） | 200 | 50,175 | `a7d5f34b` |
| `sitemap.xml` | 200 | 243,483 | `7c03628d` |
| `/zh/projects/` | 200 | 133,045 | `5c2a50b3` |
| `/en/projects/` | 200 | 133,085 | `45f9f76d` |
| `/zh/cases/` | 404 | 40,190 | `939c89de` |
| `/en/cases/` | 404 | 40,190 | `939c89de` |

`/_astro/index.BgCEF-AF.css` 与本地档案逐字节相同（`cmp` 无差异），118,253 B / `91970d3a6cff2c65107bb4f60f34120a50cfd8a47165c127c8a8fbf39aabae04`。

**取 CSS 时别取错文件**：内页（含两语落地页、about、projects）引用 `/_astro/index.BgCEF-AF.css`（118,253 B），**首页引用的是另一份** `/_astro/index.CcbtaqpL.css`（50,175 B）。按「整站一份 CSS」去首页抓，会拿到 50,175 B 而对不上 118,253 B——这不是产物变化，是抓错了资产。

### 8 边界（沿用质检官口径，逐条照抄不改写）

- **374 条 sitemap 不等于「全站无失效链接」**：本轮只抽检 10 条 URL 状态码，无全站爬取。
- **关闭态只比渲染前 DOM 文本**：只做源码级元素/属性/文案比对，**未做视觉核对**（未看图、未看点位的可见性、未点「点击无跳转」）。
- **真机与 iOS 软键盘未验**；**非采样宽未验**：ZH 1015–1119、EN 1025–1279 这两段**不得写成通过**。
- 本轮浏览器会话不可用，故所有动态读数（命中区网格、`elementFromPoint`、滚动量、净空）**未重测**，仍取 r36 上线当轮探针值，不构成本轮新证据。

### 9 本轮未验清单（需运行时读数）

1. 六处入口「点击不跳转」（需真实点击事件）；
2. 关闭态视觉核对（首页与落地页 × 两语：入口是否可见、是否被灰化可辨、是否真的不可点）；
3. ZH 1015–1119、EN 1025–1279 两段的逐档行为；
4. 真机（iOS Safari / Android Chrome）与 iOS `visualViewport` 软键盘路径；
5. 入口常量所指的应用地址在开关打开后的匿名 200（见 §5）。

## r39 小注：构建期还会轮换 `hoisted.*.js` 包装名（补 r38 §0.1）

r38 §0.1 那半句「字节数相同，内容仅差 CSS 资产名」说得不全：docs-only 构建除 CSS 资产名之外，还会轮换 `hoisted.*.js` 包装名——页面 sha 因此每次部署都可能变，而字节数不变。

证据（组长 2026-12-23 部署复核实测：r38 提交 `c93f7f3864`、CF 部署 `d61e8a84`）：六页字节数与上线前逐个相同（62,287 / 63,436 / 141,732 / 144,062 / 42,286 / 42,973），但 `/zh/about/`、`/en/about/`、`/zh/projects/`、`/en/projects/` 四页 sha 变了；逐字节 diff 只差一处 8 位 token，`/_astro/hoisted.DhGtm-hM.js` → `/_astro/hoisted.CNJ2Xx3k.js`。两份包装各 61 B，内容是把同样两个 chunk 的 `import` 顺序翻转（旧 `CuSKp-FD`→`Dw7c8MHK`，新 `Dw7c8MHK`→`CuSKp-FD`），被引的两个 chunk 未变（1,607 B / `8ee53c09…`、8,007 B / `ed2c6e37…`）；执行序不受影响——`CuSKp-FD` 自身静态 `import` 了 `Dw7c8MHK`，依赖边保证后者先求值。首页与两语 configurator 的 hoisted 名这次没变（`CtomjHg0` / `J6ro_e3D`），这几页 sha 也未变——哪些页会变，取决于该页有几个客户端 chunk。

结论：这是构建期生成物的名轮换，语义等价、功能无变化；**页面 sha 不是稳定不变量，字节数才是**。发布核对与「构建产物是否被改」的判定按字节数比对，sha 变了不等于内容变了。（本轮只做字节 / token / chunk 内容的静态比对，浏览器侧运行时行为未验。）

## r40 记录段：判据替换 / 断点定性 / 构建产物二态（文档-only）

基线：r39 应用后 `a22256c0`（73,165 B，main `7787c11a`）。本批只改文档，不改代码；代码批次 `3ef74bcb`（父 `7787c11a`），CF 部署 `e24dd7c6-4dc6-4121-baad-c22f866458f6`（21:38:57Z→21:39:10Z，deploy/success，apex 别名正常）。本段有**两处是替换**（不是追加），见 §1、§2。

### 1 判据替换（条目 3、条目 5 各一处）

「页级 `scrollWidth == clientWidth`」在该节共 2 处，两处各自限域，逐处替换，未用 replace_all。下面每处的替换前 / 替换后均为整段原文（反引号原样保留）：

**条目 3 尾句**

```text
替换前：≤400 隐藏后汉堡右缘 = 视口 −20、盒 44×44、页级 `scrollWidth == clientWidth`。
替换后：≤400 隐藏后汉堡右缘 = 视口 −20、盒 44×44、`.site-header` 自身 `scrollWidth == clientWidth` **且** `.header-inner` 自身 `scrollWidth == clientWidth` **且** 上述两层相邻可见子元素无重叠。
```

**条目 5 红线四条之 ②**

```text
替换前：② 页级 `scrollWidth == clientWidth`；
替换后：② `.site-header` 自身 `scrollWidth == clientWidth` **且** `.header-inner` 自身 `scrollWidth == clientWidth` **且** 上述两层相邻可见子元素无重叠；
```

替换后顶栏验收判据是三段合取，不再单看页级。

### 2 判据限定（条目 5 末尾新增一句）

新增原文如下：

```text
**判据限定**：单看 `documentElement.scrollWidth == clientWidth` 只覆盖 body 级，不可作为顶栏验收项——顶栏内部溢出会被 `overflow-x:hidden` 吃掉，只有 `.site-header` / `.header-inner` 自身 `scrollWidth` 看得见（依据：质检官 r40 §一 注入复现）。
```

依据是质检官 r40 §一 的三处注入：内页 html + body 双层 `overflow-x:hidden`、首页只有 body hidden，但顶栏内部溢出两种页面都只能从 `.site-header` / `.header-inner` 自身读到；页级 `documentElement.scrollWidth == clientWidth` 对这一层结构性返绿。

### 3 断点定性：两语断点按视口定，不按内层可用宽

- EN 1256–1279 内层已封顶 1144 px，仍走汉堡；内联导航在 1144 内只需约 1015 px，净空 128.56 px。
- 这是**有意设计**：切换点留 ≥72–128 px 净空，避免「放得下但挤」。**禁止以后按「其实放得下」把切换点优化到刚好放下**——那会把 72–128 px 的余量吃成 0。
- 要让导航更早出现（把切换点前移）属**产品决策**，不是缺陷，工程侧不自行改判。
- 与本节条目 2 的既有读数同一方向、核算基准不同：条目 2 按视口宽记「1280 档余 113.7 px、1200 档 33.7 px」，本条按内层封顶 1144 与内联所需约 1015 记净空 128.56 px。两组数不复算、也不要求相等，各自按其来源读。

### 4 构建产物二态：`hoisted.*.js` 包装名往复，页面 sha 随之翻，字节数不变

| 批次 | about / projects 四页 hoisted 包装名 |
| --- | --- |
| r38 部署（提交 `c93f7f38`） | `CNJ2Xx3k` |
| r39 部署（提交 `7787c11a`） | `DhGtm-hM` |
| r40 部署（提交 `3ef74bcb`） | `CNJ2Xx3k` |

三次部署两个方向都见过，**二态往复已坐实，不是单调改名**。两份包装各 61 B，逐字节只差两条 `import` 的顺序（`hoisted.DhGtm-hM.js` 是 `CuSKp-FD`→`Dw7c8MHK`，`hoisted.CNJ2Xx3k.js` 是反序），被引两个 chunk 内容未变（1,607 B / `8ee53c09…`、8,007 B / `ed2c6e37…`）。判定口径不变：**出版本核对按字节数比，页面 sha 变化不构成内容变更的证据**；只有字节数或正文 token 变了才算内容改动。

### 5 r40 线上读数（2026-12-23 05:44 +0800 自取，curl 只读）

| 目标 | 字节数 | sha256 前 8 位 | 相对 r39 |
| --- | --- | --- | --- |
| `/zh/` | 62,378 | `2b4e034d` | +91（S8T 说明段补第二句 + 站内链接） |
| `/en/` | 63,533 | `1eb5ebdc` | +97 |
| `/zh/about/` | 141,732 | `67c57dc9` | 字节未变、sha 翻 |
| `/en/about/` | 144,062 | `88e0d84e` | 字节未变、sha 翻 |
| `/zh/projects/` | 133,045 | `0eef4305` | 字节未变、sha 翻 |
| `/en/projects/` | 133,085 | `f231a6a7` | 字节未变、sha 翻 |
| `/zh/configurator/` | 42,286 | `ea392e17` | 未变 |
| `/en/configurator/` | 42,973 | `38769bed` | 未变 |
| `/sitemap.xml` | 243,483 | `7c03628d` | 未变，374 条 `<loc>` |
| 内页 CSS `/_astro/index.BgCEF-AF.css` | 118,253 | `91970d3a` | 未变 |
| 首页 CSS `/_astro/index.CRUojAVv.css` | 50,303 | `2e126797` | 换名：原 `index.CcbtaqpL.css` 50,175 / `a7d5f34b` |

首页两页 +91 / +97 是有意的内容变更（新增一句与站内链接），别按「字节未变」判回归；首页 CSS 50,175 → 50,303 是新增 `.head-note a` 下划线规则所致。

### 6 S8T 说明段与落地页 lead 逐字相等（两语自验）

| 语种 | 首页 S8T `p.head-note` 字数 | 落地页 `p.cfg-landing-lead` 字数 | textContent 相等 | 链接 | 片段内 `target` |
| --- | --- | --- | --- | --- | --- |
| ZH | 41 | 41 | 是 | `/zh/contact/` | 无 |
| EN | 176 | 176 | 是 | `/en/contact/` | 无 |

`/zh/contact/`、`/en/contact/` 均 200；禁用按钮仍是「无 `href` + `aria-disabled`」，hint「暂未开放」未动，关闭态事实未改。

### 7 边界与未验

- 数值分两个来源：§5 的 r40 线上逐项读数是我 05:44 自取（与组长 05:39–05:41 一次取样那组数逐项一致）；§4 的 r38 名取组长上线回执、r39 名取我 05:18 自取、r40 名取我 05:44 自取。
- §3 的「内联导航在 1144 内只需约 1015 px」是组长给出的评估值，**本段未复算**；§1/§2 的判据替换按质检官 r40 §四原文落地。
- 未验照旧：真机（iOS Safari / Android Chrome）、iOS 软键盘、逐像素视觉回归；EN 首页 1025–1279 动作组几何本轮只有工程师本地读数、线上待质检官按修正判据复测；ZH 1015–1119 与 EN 1025–1279 非采样宽仍未逐档跑。

## r41 记录段：语言胶囊命中区全档生效（代码批次 · 就地改写三处过期表述）

### 0 基线与本段的记法

- 追加前的整份基线是 **79,766 B / `2c63211d…`**（r40 段应用后的态，组长已独立复算）。
- 本段**不写「应用后总字节」**：那个数字包含本段自身长度，写进正文会自指。应用后的字节数与 sha 在 APPLY 说明里给出，由 `apply_r41.py --check` 预测、写完回读逐字节比对，组长可照脚本独立复算。
- 与 r40 段的关系：**r40 段的历史句一律保留时间语义**（那是 05:44 那一批的读数），本段只写 r41 之后成立的事，不回填 r40 段的措辞。

### 1 批次与产物（逐项标来源：我复算的与只是回执的分开）

| 项 | 值 | 来源 |
| --- | --- | --- |
| 源文件 | `src/styles/site-d.css` **70,873 → 71,160 B** | 我 08:12 自取（父提交 `6f0a1a2f…` 与 main 各取一次，两点字节数都是实测） |
| 源文件 sha256 | `6ca208f3…` → `576c20fd7f139e1cca6baffb6cbada25b73276f17ce73b1cd051d5d6062159f5` | 同上 |
| 改动量 | 单文件、单补丁块、**16 行增 / 15 行删**（`changes: 31`） | GitHub 提交 API，08:12 自取 |
| 推送提交 | **`4e95252cb0c0f51382e0a81f1f9809dcd52c555d`**，父 **`6f0a1a2f967fff0580f0e3ad430d4b64fd178034`** | 同上 |
| 部署 | **`3b134cd8`**，deploy/success、apex 正常 | 组长回执，**本段未复算** |
| 线上内页包 | **`index.ChnHVz8q.css` 118,226 B / `7d9a1807090387d6155cfd75b441b062739636a01c434f230f5126d98430b1b7`**（门禁值） | 我 08:07 自取，逐字命中 |
| 线上首页包 | `index.CRUojAVv.css` **50,303 B / `2e126797164e7c19456f218b6e2a79941c6fd6e2cb21f772dd133793d6b335f7`，未动** | 我 08:07 自取 |
| 改前内页包 | `index.BgCEF-AF.css` 118,253 B / `91970d3a6cff2c65107bb4f60f34120a50cfd8a47165c127c8a8fbf39aabae04`，仍在但零引用 | 我 08:07 自取 |

源码净增 287 B（注释改写与缩进去掉一层），产物净减 27 B，两者方向相反不矛盾：**源码注释不进产物**，产物只少掉 `@media` 包裹那一对括号与其 26 B 前缀。

8 个页面与 sitemap（2026-12-23 08:07 +0800 自取，curl 只读）：

| 页面 | 字节 | sha 前 8 位 | 相对 r40 记录 |
| --- | --- | --- | --- |
| `/zh/` | 62,378 | `2b4e034d` | 字节未变、校验值未变 |
| `/en/` | 63,533 | `1eb5ebdc` | 字节未变、校验值未变 |
| `/zh/about/` | 141,732 | `702a5a6d` | 字节未变、校验值翻（r40 为 `67c57dc9`） |
| `/en/about/` | 144,062 | `2df95bf0` | 字节未变、校验值翻（r40 为 `88e0d84e`） |
| `/zh/projects/` | 133,045 | `c5035093` | 字节未变、校验值翻（r40 为 `0eef4305`） |
| `/en/projects/` | 133,085 | `08248000` | 字节未变、校验值翻（r40 为 `f231a6a7`） |
| `/zh/configurator/` | 42,286 | `f6bf3f39` | 字节未变、校验值翻（r40 为 `ea392e17`） |
| `/en/configurator/` | 42,973 | `016e5355` | 字节未变、校验值翻（r40 为 `38769bed`） |
| `/sitemap.xml` | 243,483 | `7c03628d` | 未变，374 条 `<loc>` |

首页两页校验值都没动、内页四页与两语配置器只翻校验值不变字节——这就是 r39 定下的「**字节数才是稳定不变量、页面 sha 不是**」在本批次上第四次成立，别按 sha 变化判回归。

- **产物身份按「文件名 + 字节 + sha256 前 8」三件夹包记，不按轮次号**（本轮立规）：同一份产物在不同成员口里叫 r42 还是 r43 已经不一致，按轮次号索引会把同一个包当两个包、把改前当改后。夹包示例：线上现包 `index.CNmt5S_A.css` / **118,242** / **`0952c604`**；改前包 `index.ChnHVz8q.css` / 118,226 / `7d9a1807`；首页包 `index.CRUojAVv.css` / 50,303 / `2e126797`。

### 2 字节级闭合（我复算，两包逐字节对齐）

- 公共前缀 **101,687 B**、公共后缀 **16,348 B**；旧包中间段 **218 B**、新包中间段 **191 B**。
- 闭合两式都落到实测：`101,687 + 16,348 + 218 = 118,253`（旧包实测），`101,687 + 16,348 + 191 = 118,226`（新包实测）。
- 两式相减即净变化：`118,226 − 118,253 = −27`，等价于 `191 − 218 = −27`（删 218 / 插 191，净 **−27 B**）。
- 218 = `@media (max-width: 400px){`（26 B）+ 两条规则正文（191 B）+ `}`（1 B）；新包中间段**就是那 191 B 本身**，两包在这 191 B 上逐字节相同。
- 结论：本次改动在产物里只发生「**媒体查询包裹消失**」一件事，别的字节一个没动，与质检按字符口径给出的读数逐项吻合（字符读数不进本段的字节算术，见下条方法注）。
- 规则深度：以 `.site-d .site-header .lang-switch:after` 首次出现为锚点（字节偏移旧 **101,765** / 新 **101,739**），锚点之前的花括号 `{` 与 `}` 计数差 **1 → 0**，即该规则确实从媒体查询里移到了顶层。
- `@media (max-width: 400px)` 全文出现次数 **2 → 1**；`content:none` 两包同为 **1 处**（`.breadcrumb li:last-child:after`，与本条无关）。
- **方法注**：UTF-8 中文下字节偏移不能当字符串下标用，两包都会读成 0；本段全程在字节域扫描，质检的字符下标读数（101,732 → 101,706）与我的字节偏移差 26 B 的媒体查询前缀量级，属锚点定义不同、结论相同。

### 3 引用面（来源：质检官 374 条 URL 全扫，不是我抽样）

| 样式包 | 引用页数 | 备注 |
| --- | --- | --- |
| `index.BgCEF-AF.css`（改前） | **0 页** | 直取仍 **200**（我 08:07 实取 118,253 B），所以「零引用」不是 404 造成的假零引用 |
| `index.CRUojAVv.css`（首页） | **2 页** | `/en/` 63,533 B、`/zh/` 62,378 B |
| `index.ChnHVz8q.css`（改后） | **372 页** | 2 + 372 = 374，与 sitemap 条数一致 |

引用面数据来自**质检官 374 条 URL 逐条取 200 的全扫**（不是我抽样）。旧包留在 `/_astro/` 上仍可访问，属静态托管的残留产物，不是线上引用。

### 4 验收第④条：口径化表述（本段定稿）

> ④ `.header-inner` 的 `scrollWidth ≤ clientWidth`，并同时验其外两级（`.site-header` 与 `documentElement`）无裁切；**口径必须写明**：无滚动条占位（overlay 滚动条）口径 **18/18** 全过；经典 15 px 滚动条口径（`cw = vw − 15`，Windows 桌面默认）**16/18**，失分落在**既存窄带**（**端点按本节公式算，不写固定整数**）：EN **≤413**（实遇带 401–413）、ZH **≤395**（实遇带 381–395，字形度量差时可到 396，**标 ±2 px 容差**），溢出 13→1 px 与 14→亚像素，右 gutter 由 20 收到 7.02 / 5.55 px、动作区右缘比正文栏外凸 12.98 / 14.45 px，但**无裁切、页面无横向滚动、报价按钮完整可点**；该窄带与 r41 补丁无关。**列已知例外**，复测勿判 FAIL。

**窄带端点记公式，不记固定整数**：`available = vw − 15 − 40`（经典 15 px 滚动条 + 左右各 20 px 内边距）；`required = 128.56`（品牌）+ `8`（gap）+ **动作区宽**；⇒ `vw_min = 191.56 + 动作区宽`。实测动作区 **EN 222.42–224.22 → 首通过 414–416**、**ZH 203.89–205.69 → 首通过 396–397**，一律**标 ±2 px 容差**；失分带就是「断点之上、首通过之下」：EN 401–413（≤400 起报价按钮已隐藏）、ZH 381–395（个别字形度量到 396）。

为什么不写固定整数：端点会随渲染状态漂 1–2 px。同一台机器、同一份字节完全相同的 CSS，相隔约 4 小时的两次测量字形宽度差 **1.8 px**（EN 121.52 ↔ 123.31、ZH 108.78 ↔ 110.58；dpr 1、字号 9 px、`letter-spacing 1.08 px`、`document.fonts.size = 0`、全站零 webfont），端点因此从 EN **414 → 416**、ZH **396 → 397**。按整数写死（如「EN 401–413 / ZH 381–394」）**换台机器就会低估约 2 px**，把边缘档误判成 PASS。这同时解释质检官 ZH@390 报 340、研发工程师报 342 的 2 px 差——两数都是各自上报值，不是谁算错。

补充一句老读数的口径：质检官在 SW 恒 340（动作区 203.89）的机器上带止是 **394**（395 余 0.45 亚像素）、SW 恒 342（205.69）的机器上才是 **396**。这些是**同一公式在不同字形度量下的取值**，不是两个互相矛盾的端点；照公式 + ±2 px 容差读，两种机器都对得上。

既存性有三条独立证据（三台机器、三种做法，读数互不相同但结论一致）：

- 组长：把线上新包与改前旧包做字节对齐，产物里只发生「媒体查询包裹消失」，与几何无关。
- 工程师：请求拦截把线上包换回 `index.BgCEF-AF.css` 再叠 `content:none`，EN 401/413/414/430 与 ZH 381/390/396/397/420 九档读数逐项不变。
- 设计师：原生带 15 px 滚动条的环境里直接复现 EN 401 → 346/359、ZH 390 → 335/340，与质检逐字相同。

**窄带本期不收口，登记为已知例外 + 观察项**，收口代价与入带条件如下：

- 收口 = 把隐藏线推到 413（EN）/ 396（ZH），等于让报价按钮在 381–413 整段消失；这是线索型站的主转化入口，价值高于 13 px 的 gutter 差。
- 入带条件三条同时成立：Windows 桌面 + 窗口被拖到这一小段 + 页面需要竖向滚动；移动端是叠加式滚动条，不受影响。
- 根因不是数字选错，是**断点按视口、布局受内容盒约束**；再追一个魔数会在不同字形度量下重新漂移，真正耐久的解法是按内容盒设阈值（`@container`），属改版级决定，不塞进本批。
- **触发条件三条（任一成立即重开）**：① 该带出现裁切或页面横向滚动；② 报价入口在该带不可达；③ 顶栏改版动到断点/阈值口径时一并处理。

### 5 质检官十八档表（整表并入，标注为其线上实测）

取数：两次独立运行（北京时间 12-23 07:11 与 07:19），18 档 × 9 项逐档比对 **0 处差异**；第三轮用 `content:none!important` 关掉扩面层复现改前态做对照。

| 视口 | 页 | 视觉盒 w×h | `::after` 声明 / 并集实测高 | 44×44 九点 | 最小水平净距 px（对象） | `.header-inner` SW/CW |
|---|---|---|---|---|---|---|
| 1440 | EN | 46.41×30 | 44px×44px / 44.0 | 9/9 | 12.00（quote） | 1144/1144 |
| 1280 | EN | 46.41×30 | 44px×44px / 44.0 | 9/9 | 12.00（quote） | 1144/1144 |
| 1024 | EN | 46.41×30 | 44px×44px / 44.0 | 9/9 | 12.00（quote） | 953/953 |
| 768 | EN | 46.41×30 | 44px×44px / 44.0 | 9/9 | 12.00（quote） | 713/713 |
| 430 | EN | 40.91×30 | 44px×44px / 44.0 | 9/9 | 6.45（quote） | 375/375 |
| 401 | EN | 40.91×30 | 44px×44px / 44.0 | 9/9 | 6.45（quote） | **FAIL 359/346** |
| 400 | EN | 40.91×30 | 44px×44px / 44.0 | 9/9 | 6.45（menuToggle） | 345/345 |
| 390 | EN | 40.91×30 | 44px×44px / 44.0 | 9/9 | 6.45（menuToggle） | 335/335 |
| 375 | EN | 40.91×30 | 44px×44px / 44.0 | 9/9 | 6.45（menuToggle） | 320/320 |
| 1440 | ZH | 40.30×30 | 44px×44px / 44.0 | 9/9 | 10.15（quote） | 1144/1144 |
| 1280 | ZH | 40.30×30 | 44px×44px / 44.0 | 9/9 | 10.15（quote） | 1144/1144 |
| 1024 | ZH | 40.30×30 | 44px×44px / 44.0 | 9/9 | 10.15（quote） | 953/953 |
| 768 | ZH | 40.30×30 | 44px×44px / 44.0 | 9/9 | 10.15（quote） | 713/713 |
| 430 | ZH | 35.11×30 | 44px×44px / 44.0 | 9/9 | 3.56（quote） | 375/375 |
| 401 | ZH | 35.11×30 | 44px×44px / 44.0 | 9/9 | 3.56（quote） | 346/346 |
| 400 | ZH | 35.11×30 | 44px×44px / 44.0 | 9/9 | 3.56（quote） | 345/345 |
| 390 | ZH | 35.11×30 | 44px×44px / 44.0 | 9/9 | 3.55（quote） | **FAIL 340/335** |
| 375 | ZH | 35.11×30 | 44px×44px / 44.0 | 9/9 | 3.55（menuToggle） | 320/320 |

两条 FAIL 的读数（只给读数，不概括）：

- EN `/en/about/` @401：`.header-inner` SW **359** / CW **346**，越出 13；来源是 `div.header-actions` 实测宽 222.42、右缘越出 12.98 px。同档其余三项全过：九点 9/9、净距 6.45 为正、页级与 `.site-header` 自身都是 360/360。
- ZH `/zh/about/` @390：SW **340** / CW **335**，越出 5；`div.header-actions` 宽 203.89、越出 5.45 px；同档其余三项同样全过。

补丁价值可量化：关掉扩面层等价于改前 ≥401 的应用态，同一个 44 盒的九点只剩 **EN 2–3/9、ZH 1–2/9**；现网 18 档全 **9/9**。另注：按「实测包围盒」取点时 EN 1440/1280 只有 5/9、1024/768 7/9——那是十字形两翼外角不可命中，不是缺陷，质检第一遍在这里读错过、已作废。

### 6 产品三条口径（入档，不派实现）

- **语言胶囊**：视觉维持 **30 px** 不变，44×44 只做命中区、全档生效；**必须验逐档不与相邻可点元素重叠**（`.header-actions` 只 12 px 缝，44×44 相对 30 高胶囊上下各探 7 px、左右各探约 2 px），不通过就回退 30×30 并保持无障碍 AA，不留半生效状态。r41 的十八档实测即这项验收（净距最小 3.55 px，全正）。
- **≤1023 抽屉压底栏**：按模态收口，**不作缺陷、只留备忘**。依据：抽屉 `z-index:200` 与底栏 `z-index:120` 同色 `--d-ink` 不透底，抽屉自带 `padding-bottom:calc(88px + env(safe-area-inset-bottom))` 大于底栏 64 px，且抽屉内自带等价报价与语言入口。备忘只有一条：抽屉**未打开**时底栏必须整条可点；真机出现「抽屉开着却点到下面」才升级处理。
- **博客 301 盲区**：本期不改。线上不是一律 301，是三段式——真页 200、已退休映射 301 到具体页、未知兜底 301 到 `/xx/resources/`（无语言前缀的 `/blog/*` 仍 404）。sitemap 374 条里 **255 条是 `/blog/`**（68%），把兜底换成 404 等于把过期外链访客丢在死胡同，拿确定的流失换不确定的可观测。**替代指标**：`/blog/` 前缀 301 的数量与落点分布（Cloudflare 分析或访问日志），某 slug 301 突增即人工补映射或补页；374 条逐条扫尾继续做兜底。**触发改的三条**：① 博客恢复更新；② 出现外链失效投诉；③ 需要在 CI 里断言「内容页缺失即失败」。若日后改，方向是**先放行静态资源、`404` 时才查映射表**，不枚举「应该 200 的 slug 白名单」——200 的集合由构建产物决定，白名单必然与构建漂移，会变成新的假源。

### 7 就地改写了哪几处（逐处前后见 APPLY 说明）

| 位置 | 改法 | 改后主张 |
| --- | --- | --- |
| 条目 3 末句 | 替换 | 「≤400 时语言胶囊命中区提到 44×44」→「**r41 起 44×44 全档生效**」，判据补成九点（中心 + 四角内缩 1 px + 四边中点内缩 1 px） |
| 条目 3 内盒判据 | 句内插入 | 补口径限定一句（overlay 18/18；经典 15 px 16/18；EN ≤413（401–413）/ ZH ≤395（381–395，±2 px 至 396）为既存窄带，端点按 §4 公式算，无裁切无横滚，列已知例外） |
| 条目 5 红线 ② | 句内插入 | 同一口径限定，一句话，不搬长表 |
| 第 137 段 | 整段替换 | 「44×44 只在 ≤400 生效」→「**44×44 自 r41 起全档生效**（规则已移出 `@media (max-width:400px)`，深度 1→0）；≤400 与 ≥401 命中区同为 44×44，视觉盒仍 30 高」 |
| 第 139 段 | 整段替换 | 「不得被读成 ≥401 仍成立」→「**44×44 已无小屏限定**；抽屉胶囊的 46 高是另一控件（`.site-d .mobile-lang-switch`，`width:52px; height:46px; top:-9px`），两者不可混读」 |
| 第 167 段 | 半句替换 + 时间词更正 | 「该扩面层在 `@media (max-width: 400px)` 内」→「扩面层位于样式顶层、全档生效（`index.ChnHVz8q.css` 118,226 B / `7d9a18070903…`；r40 旧包该规则仍在 `@media` 内）」；并把该段开头的「于本轮」改为「于 r37 轮」——该段属 r37 §5「未验证范围」，其中「本轮」指写 r37 段那一轮、读的是当时线上的 `index.BgCEF-AF.css`（118,253 B / `91970d3a…`，与 r40 记录同值），不改时间词会让它读成现状 |

抽屉胶囊那一条 46 高原样保留：`.site-d .mobile-lang-switch:after` 声明 `width:52px; height:46px; top:-9px`，视觉盒 44.02×30（ZH@390）/ 52.56×30（EN@400），**命中高 46、视觉高仍 30**；它跟页头开关不是同一个控件，改页头不能顺手把抽屉的说法抹平。

### 8 边界与未验

- **真机（iOS Safari / Android Chrome）、iOS 软键盘、全站逐像素视觉回归**：本轮仍未做，本段不写「真机已验证」。
- **overlay 一侧是等价条件**（`--hide-scrollbars` 或注入 `overflow:hidden`），不是真 macOS / Windows 浏览器；经典口径一侧才是原生 15 px 滚动条环境。
- 十八档只覆盖 `/en/about/`、`/zh/about/` 两页；首页与配置器的页头未逐档扫。
- 提交号、源文件两点字节与改动量是本段自取复算；**部署号 `3b134cd8` 只有组长回执，未复算**；18 档表是质检官实测、整表并入，本段未复跑。
- **抽屉胶囊接管 `Contact` 链接底部（原记待确认，现已实测；pre-existing，不是 r41 引入）**：内页抽屉展开后，`Contact` 链接（行高 47.39）底部与 `.site-d .mobile-lang-switch:after` 的**纵向交集恒 9.00 px**，横向交集 ZH **48.01** / EN **52.00 px**（占链接面积 0.93%–2.80%）；抽屉能打开的**每一档几何相同**——ZH ≤1024、EN ≤1279（首页壳抽屉无胶囊、不受影响）。自链接底部 0.5 px 起行扫：b-1…b-8 命中 `a.mobile-lang-switch`、b-9 起回落 `a.mobile-nav-link`，与本记录「底部 1–8 px」的整 px 记法不冲突。**后果不是「看着挨着」**：同高度只差横向 190 px 就分到两个页面（ZH @430 实测：(34, 431.34) → `/en/about/`，(224, 431.34) → `/zh/contact/`）。来源是抽屉胶囊 `top:-9px; width:52px; height:46px`，该规则 r41 前后**逐字节相同**（130 B / `b5c39b279c69`、花括号深度 0）⇒ 与 r41 无关。**处置**：判 P2 收口，且不许靠缩小 46 热区换取不误触；候选 A（胶囊与 Contact 行之间腾 ≥10 px 间距）或 B（在流命中盒 ≥44 px），由工程与设计选，验收按点击坐标矩阵（Contact 行四段全落 `/xx/contact/`、`.mobile-cta` 四段全落 `/#quote-form`、胶囊九点 9/9）。以上读数来自 2026-12-23 08:24–08:40 的线上实测（同一几何的探针包与原始读数随那一轮交付），**本段未复跑**；只在 `/about/` 一个内页的抽屉上测过（六个内页共用同一组件，未逐页复测），真机触摸未测。**该条已按候选 A 收口**（`margin-top:12px`，2026-12-23 上线，读数见「r42 记录段」§4；勿再按「待选 A/B」读本条）。
- 仍挂在老板那张决策卡上的（配置器公开访问范围 / 导出 / 英文品牌名）与 `/c12/` → 410 的时机，不在本段范围。

## r42 记录段：sitemap lastmod 改北京日 + 抽屉胶囊按方案 A（代码批次 · 一次构建一次部署）

### 0 基线与本段的记法

- 输入基座是内容机器人 `225a22df` 推过之后的 `docs/publish-baseline.md`：**100,824 B / 524 行**（我从仓库直取复算，blob `5dfeae27`，sha256 `17ce8034…`）。r41b 那条单行 delta 原来是在 97,086 上量的，本段按这个新基座重算，不套旧数。
- 本段是**记录段**，读数分两类、分别标来源：**线上可 curl 自取的（sitemap / robots / CSS 资产 / HTML 结构）是我本轮自取复算**；**两臂几何**来自组长实测、**24 档几何与页头九点**来自质检官实测、**16 点真点击**来自研发工程师包内 `clicks-before-after.csv`（修复前 4 条落错页、修复后 16/16）、**「修复前」等价回归一臂**来自设计师在线上包注入 `margin-top:0`（**注入等价态**）、**未打补丁的同源构建一臂**来自研发工程师（其样式包与线上改前包逐字节相同），各家的探针**我均未复跑**。
- 提交 `357415f1`、部署 `b0130ad2`（五阶全 success）、apex 别名正常——均为组长回执，**我未复算部署状态**。

### 1 sitemap lastmod：两处 UTC 表达式改北京日，且「修复前 = UTC 日期」

- 改前两处都是 `new Date().toISOString().slice(0,10)`：`src/pages/sitemap.xml.ts` **第 48 行**（博客 `lastmod` 兜底）与**第 68 行**（`const today`）。改后统一用 `beijingDate()`，分别落到**第 58 / 78 行**，helper 在第 16 行。
- 我按仓库 main 直取逐行核对：`sitemap.xml.ts` **151 行 / blob `f0643780`**——第 58 行 `lastmod: post.data.updatedAt || post.data.publishedAt || beijingDate()`、第 78 行 `const today = beijingDate()`、第 16 行 `function beijingDate(at: Date = new Date()): string`。三处位置与上面一致。 **（14:3x 补：以上号位对应 r42 版 `f0643780`；r45 起 main 上是 7,108 B / 150 行 / `0c97338d`，`const today` 全文 0 次、原第 78 行现在是注释——引用号位要带版本。）**
- **口径**：修复前 `lastmod` 取的是 **UTC 日期**，在北京时间 00:00–08:00 构建就会落到前一天；修复后与构建时刻的时区无关。
- **线上现行基线 sha `5f2b87aa`**（我 2026-12-23 11:0x 自取 243,483 B，见 §3；未改基线 `7c03628d`；假钟钉在北京 12-23 07:40 与真钟同值）。
- **`cfbe026c` 是「同源构建值」、不是线上基线**：与线上只差 **2 个 URL**——`/en/blog/…` 与 `/zh/blog/steel-structure-temporary-bracing-guide/`（同源构建 `2026-10-07`、线上 `2026-12-23`），其余 **372/374** 条 lastmod 与 loc 序列逐条同值。成因是研发工程师本地工作副本停在旧版 frontmatter（main 上这两篇**同时有** `publishedAt: 2026-10-07` 与 `updatedAt: 2026-12-23`，raw 直取两语文件各 200 核对过），**属内容侧差异、不是补丁差异**。拿 `cfbe026c` 对线上会判「不一致」，**别把正确状态当回归**。
- **sha 不能用来判补丁在不在线上**：北京 08:00 之后 UTC 日 = 北京日，改前改后输出本就同字节，`5f2b87aa` 既可能是改前也可能是改后产物；能判的只有 **lastmod 日期值 + 仓库里的代码**。

### 2 13 条漂移的机理：68 行负责即时漂移、48 行是预防

- **纠正「13 条在吃第 48 行 fallback」这个说法**：那 13 条来自 `src/data/seo-structure.ts` 的 `SITEMAP_EN_ONLY`（**686–698**，10 条 = 9 条博客 + `markets/saudi-arabia` 一条固定页）与 `SITEMAP_ZH_ONLY`（**701–707**，4 条），经 `buildSitemapPaths()`（**720–741**）**只 push 路径、不带日期**，于是并入**固定页集合**，统一取第 68 行 `today`（改后第 78 行）。
- **第 48 行兜底（改后第 58 行）本次构建触发 0 次**（工程师两臂构建回执：242 篇 CMS 文章都有 `updatedAt`/`publishedAt`）。它负责的是**未来无日期稿的预防**，不是这 13 条的成因。
- 我自取核对：`seo-structure.ts` **744 行 / blob `e943abf5`**，`SITEMAP_EN_ONLY` 起于 686、`SITEMAP_ZH_ONLY` 起于 701、`buildSitemapPaths` 起于 720，两个 for 循环在 736 / 739。数组条数与上句一致。

### 3 线上 sitemap 读数（我 2026-12-23 11:0x +0800 curl 自取）

| 项 | 读数 |
|---|---|
| `/sitemap.xml` | 200，**243,483 B**，sha256 前 8 **`5f2b87aa`** |
| url 块 / `<loc>` / `<lastmod>` / alternate | **374 / 374 / 374 / 1,112** |
| 缺 `lastmod` | **0** |
| 固定页（非博客侧）条数 / 其中 lastmod = 2026-12-23 | **119 / 119**，非当日 **0** 条 |
| 博客侧 @ 12-23 | **15 条**（13 条 legacy + `bracing-guide` 中英 2） |
| 博客侧 @ 12-22 | **2 条**，逐条是 `steel-building-bracing-systems` 的 en / zh，两语都守 12-22 |

- **验收口径（2026-12-23 14:0x 更正；上一版那句「字节与 sha 这次没变是对的」作废）**：**字节确实恒为 243,483，但 sha 变了**——质检官 07:07 存档是 `7c03628d`（134 条 lastmod = 12-22、12-23 为 0 条），12:26 线上是 `5f2b87aa`（134 条 = 12-23、12-22 只剩 2 条 `steel-building-bracing-systems` 中英）。原因不是「跨过 UTC 日界」，而是 **`beijingDate()` 那笔修复（`357415f1`，北京 10:30 提交、部署 `b0130ad2`）在 10:30 之后才进构建**：07:07 那份存档出自修复前的构建，所以是 UTC 日期。同一个 134 条整体从 12-22 翻到 12-23，恰好 `2026-12-22` 与 `2026-12-23` 同为 10 字节，字节数不动、sha 变——**sha 变化是修复生效的证据，不是无关噪声**。
- **验收写成无条件，不带时段例外**：固定页（119 条）与 13 条 legacy blog 的 `lastmod` = **构建日的北京日期**，与构建落在 00:00–08:00 还是 08:00–24:00 无关，因为当时 main 第 78 行已是 `const today = beijingDate()`（提交 `357415f1` 之后的 r42 版；helper 第 16 行 `timeZone: 'Asia/Shanghai'`；r45 已删该行，现 main 无 `const today`）。**质检官提议的「08:00–24:00 构建 = 北京当日；00:00–08:00 构建 = 前一天（UTC 口径未修时的预期行为）」不采纳**：它把「未修」当成当下的前提写进记录，而修复已在线上；照此记，凌晨构建的正确结果会被当成「预期行为」放过去，日后真退回 UTC 口径也不会报警。
- **不依赖构建时刻的反证方法**（用假钟把构建日钉死，再读输出）：改前 A 臂（北京 12-23）243,483 B / `cfbe026c` vs 改前 B 臂（北京 12-22）243,483 B / `7c03628d`，264 行差异全是 `2026-12-23` ↔ `2026-12-22` 的 lastmod 互换——证明假钟确实能把构建日打进 sitemap；改后两臂同为 238,995 B / `57daf3c5`，逐字节相同。
- **本节的「固定页日期断言」已被文末 r45 段取代**：固定页停发 `<lastmod>` 后，固定页没有日期可断言，只剩博客侧真实日期（`updatedAt || publishedAt`）。
- 顺带两条：`robots.txt` **81 B**，一条 `Sitemap: https://zhongsai-steelstructure.com/sitemap.xml`，无 SEO 断链；`/sitemap-index.xml` 是 **404**，探针别按 index 去找子 sitemap。

### 4 抽屉胶囊：选方案 A（`margin-top: 12px`），§8 那条已测项在本批收口

- **根因**（组长两臂实测，390 EN）：Contact 行下沿 = 胶囊顶（间距 **0.00**），`::after` 上沿 = 胶囊顶 −9，于是侵入 Contact 行末 **9.00 px**；行底内 2 px / 1 px 在**胶囊中心 x** 打点落的是语言开关——只在行中心 x 打点看不出来。
- **修法**：给 `.site-d .mobile-lang-switch` 加 `margin-top: 12px`（12 > 9），扩面层上沿因此落到行下沿 **+3.00**；命中盒仍 **52×46**、**46 未缩**，胶囊视觉仍 **30 高**，`::after` 下沿到 `.mobile-cta` 顶 **17.00 不变**。
- **否掉的两条**：裁下沿只剩 46 − 7 = **39 < 44**；往下腾会盖住 `.mobile-cta` 报价入口。**不选 B** 的理由：行盒抬到 ≥44 会连带改胶囊视觉位移与 nav 高度，A 用最小位移拿到同样验收。

| 项 | 修复前 | 方案 A 之后 |
|---|---|---|
| Contact 行下沿 → 胶囊视觉 | 0.00 | **12.00**（≥10） |
| `::after` 上沿（相对行下沿） | **−9.00** | **+3.00** |
| Contact 行底内 2 px / 1 px @ 胶囊中心 x | **12/12 全误落语言切换** | **24/24 落 `/xx/contact/`** |
| 胶囊九点 | 9/9 | **24/24 档全 9/9** |
| `.mobile-cta` 四点 | 4/4 | **24/24 档全 4/4** |
| 胶囊视觉高 / 命中盒 | 30 / 52×46 | **30 / 52×46（未缩）** |
| 命中层下沿 → `.mobile-cta` 顶 | 17.00 | **17.00 不变**（视觉下沿到 CTA 顶 24.00，差 7 = 46 − 30 的下侧余量） |
| `docSW == docCW` | — | 12 档全相等（含 320） |

- 真点击 16 点：修复前 4 FAIL → 修复后 **16/16 PASS**；320×568 抽屉 `scrollHeight 559 / clientHeight 496`，CTA 仍可点、无遮挡。
- **小屏抽屉（设计师 2026-12-23 12:04 复测）**：390×760、375×667 不滚动（over **0**）；320×568 over **67**（修复前 **55**）——+12 落在既有的滚动条件里，不是新出现的断点问题；CTA 底 547.3 可见。**14:1x 按设计师实测改口（原「固定底栏压住 CTA 下沿」整条作废）**：内页抽屉面板 `nav.mobile-nav` 是 `position:fixed` / **z 200** / 不透明底色 `rgb(11,26,40)`，固定底栏 `mobile-cta-bar` 是 **z 120**——**底栏在抽屉之下、被面板整张盖住，既不可见也不可点**；320×568 按 y = 505 / 520 / 540 / 555 / 565 五行 × x = 30 / 60 / 140 / 240 四列取色，全部是面板底色，底栏绿(31,143,78)/蓝(26,92,158) 一个像素没露，同时 CTA 中心与四内点 5/5 命中抽屉 CTA。两臂 y 重叠（未滚 43.34 / 39.34 px）**只是几何量，不构成遮挡、也不算误触来源**；误触这条已由方案 A 自身修复闭合（行底上 1–12 px 逐行 96/96 命中 Contact、真实点击 16/16 落联系页），不需要第二个解释撑着。**结论：不再收紧断点，也不为消误触去缩热区**（缩热区会破「46 命中 / 30 视觉」）。
- **首页 320×568 的已知状态（设计师 2026-12-23 14:1x 实测；本期不改）**：首页抽屉是 `#navToggle` + `#drawer`，真正滚动的是内层 `.drawer-panel`（`overflow-y:auto`，scrollHeight 671 / clientHeight 568 ⇒ over **103**）；首屏主 CTA `.btn-brass` 落在 **603.3–647.3**，可见 **0 px**、**中心点落在视口外（625.3 > 568），`elementFromPoint` 返回 null**，面板滚 103 后到 500.3–544.3、**44/44 可见**并命中 CTA。换高：375×667 over **4**、390×760 over **0**，两档 CTA 44/44 可见。**⇒ 首页 CTA 只在 320×568 掉到首屏之外，可滚、不是缺陷，但与内页不一致**（内页 over ZH 67 / EN 63，48 高 CTA 未滚即整块在视口内、5/5 命中，滚到底 432.34–480.34 也 5/5，`docOver` 0）。要首屏全露需省 **79.3 px**（647.3−568），唯一杠杆是 drawer-link 行高/间距，属取舍。**裁定：本期不改，记成已知状态**——与「不收紧断点、不为消误触缩热区」同一条线。**触发条件撤回（PM 2026-12-23 15:00 更正，14:25 那条作废）**：开关打开是给六处占位（6 位 × 2 语 = **12 处渲染**，见 §1 槽 5 / 槽 6）补 `href`、**不新增行**，抽屉底脚高度不变 ⇒ **320 档不因开关而重测**，先前「若底脚新增入口行就重测」的前提一并作废。**「抽屉是移动端唯一入口」也不成立**——移动端首页还有 S8 指引区按钮 `a.btn.btn-brass.cfg-guide-btn` 那一处，抽屉只是其中之一（六位入口见 §1 槽 5 / 槽 6）。这一档只随抽屉行高/间距变化而变。
- **两条顺带记录（都不是缺陷，另期处理）**：① 语言开关两套规格——首页 `.lang-switch` **44.4×44**（视觉即热区）、内页 30 高胶囊 + **52×46** 热区；命中都 ≥44 达标，但**视觉规格不统一**，统一属另一期。② 320 档固定底栏右沿 **304.98** / 视口 320，15 px 差就是经典滚动条（`cw = vw − 15`），与既有口径一致，不是缺边。
- **探针坑（给后来测的人）**：点开抽屉**必须等滑入动画结束再量**。设计师在 EN 320 首轮量到 CTA 左沿 **329**（点落在视口外、5/5 `elementFromPoint` 返回 null），差点当成错位写进结论；关—开—等 2 s 重测后左沿 **24**，一切正常。质检官那批 24 档若取点离点击太近，也会读到滑入中的坐标。
- **「修复前那一臂」的来源（三支，逐支标性质，勿混当历史部署态）**：① 组长在自取的线上产物上做两臂实测（几何 + 真点击）；② **设计师在线上现包注入 `margin-top:0px` 得到的等价回归**——**是注入等价态、不是历史部署态**：Contact 行底 433.34 = 胶囊视觉顶 433.34 ⇒ 间隙 **0.00**，命中层上沿 424.34（**−9.00**）；行底内 2 px、6 px 在胶囊中心 x 打点落 **PILL、PILL**，修复后同两点 **SELF、SELF**（再往下第三点 −12 px 两态皆 SELF）；修复后间隙 **12.00**、上沿 **+3.00**（与组长读数同值，两方各自测得）；③ **研发工程师一支真实未打补丁的同源构建**：内页样式包 `index.ChnHVz8q.css` **118,226 B / `7d9a1807`** 与线上改前包**逐字节相同**（`cmp` 通过），−9 与 12/12 的误落在该支上可复现——它仍是**本地同源构建，不是历史部署态**。质检官那一臂跑在线上已修版本上（已不可回退），不能当「改前」第二方；与「改前」字节同一的只有第③支。
- **页头未被这次换包带走（r41 签字在当前包上仍成立）**：`index.ChnHVz8q.css` 与 `index.CNmt5S_A.css` 按（上下文, 选择器, 声明体）三元组对齐，各 **1,050** 条规则、页头相关 **124** 条、**123 条逐字节相同**，唯一差异就是本条 `margin-top:12px`（**+16 B**）。⇒ r41 的 ≤400 档签字（`::after` 恒 44×44、九点 9/9、胶囊视觉 30 高、顶栏 76、各档净距、三档像素差 0）在当前包上同样成立。
- **字节闭合（我复算）**：内页主包 `/_astro/index.CNmt5S_A.css` **118,242 B / `0952c604`**（curl 自取），比 r41 的 118,226 / `7d9a1807` **+16 B**，恰好是新增 `margin-top:12px` 的 15 字符加 1 个分号。三条规则（页头 44×44、本条 `margin-top:12px`、抽屉 `52×46 top −9`）花括号深度全 **0**，仍在样式顶层。
- 我自取的 CSS 原文（逐字）：`.site-d .mobile-lang-switch{…position:relative;margin-top:12px}` 与 `.site-d .mobile-lang-switch:after{content:"";position:absolute;left:50%;top:-9px;width:52px;height:46px;transform:translate(-50%)}`。r41 的页头语言开关 44×44 未被这次换包带走。

### 5 选择器坑（记录，不是缺陷）

- **首页壳与内页抽屉不是同一个开关**：首页是 `#navToggle`，内页是 `#mobile-menu-toggle` + `nav#mobile-nav`。我自取 HTML 核对：`/en/` 里 `id="navToggle"` 出现 1 次，`#mobile-menu-toggle` / `#mobile-nav` 各 0 次；`/en/about/` 与 `/zh/about/` 各 `#mobile-menu-toggle` 1 次、`#mobile-nav` 1 次、`#navToggle` 0 次。
- **操作含义**：探针写死 `#navToggle` 在内页会静默无效（元素根本不在），写死 `#mobile-menu-toggle` 在首页同样无效；两种页面各用各的选择器，并且要点开抽屉后同时核 `inert=false` / `aria-hidden=false`，否则量到的是关闭态几何。
- **真实 slug 也不是简称**：`manufacturing` → `/en/manufacturing-quality/`，`quote` → `/en/steel-structure-quote/`；按字面拼 `/en/manufacturing/`、`/en/quote/` 会 404。

### 6 部署状态的一处易误读

- main 的 HEAD 现在是 `98cf8364`——内容机器人 10:37 的 `[CF-Pages-Skip]` 提交，只动 `docs/link-building/` 三文件；它的部署停在 queued / idle 且**永不构建**。这不是卡死，是跳过构建标记，生产仍在服 r42 那次产物。以后判「部署是不是卡了」，先看提交消息里有没有这个标记。

### 7 边界与未验

- 本段线上读数（sitemap / robots / CSS / HTML / 源码行号）由我 2026-12-23 11:0x +0800 自取；两臂几何来自组长实测、24 档几何与页头九点来自质检官实测、16 点真点击来自研发工程师包内 `clicks-before-after.csv`（修复前 4 FAIL / 修复后 16/16）、「修复前」注入等价回归来自设计师、未打补丁的同源构建一臂来自研发工程师；**我均未复跑**；部署号 `b0130ad2` 与五阶 success 是组长回执，**我未复算**。sitemap 的**现行 sha 是 `5f2b87aa`**（我自取 243,483 B），`cfbe026c` 是工程师同源构建值（只差 2 个 URL，见 §1）。
- 未验：真机 iOS Safari / Android Chrome、iOS 软键盘；抽屉只覆盖六内页 × 中英 × 390/320 两档，其它宽度与 ≥1279 未逐档；sitemap 只核 `lastmod` 与计数，未逐条验每个 URL 的 200 与 hreflang 对位（374 条 URL 的全扫是质检官 r41 那轮的事）。
- 仍挂在老板那张决策卡上的（配置器公开访问范围 / 导出 / 英文品牌名，`7722151111724895175`）与 `/c12/` → 410 的时点，不在本段范围。


## r45 记录段：固定页停发 sitemap lastmod（代码批次 · 一次构建一次部署）

- 裁定（组长 2026-12-23 12:4x）：**固定页停发 `<lastmod>`，博客侧保留真实日期（`updatedAt || publishedAt`）**。理由：固定页没有可靠的修改时间来源（无 frontmatter 日期，git mtime 在构建环境不可靠），原先一律写构建日等于每天宣称「今天更新过」，是恒假的 lastmod 信号；博客侧日期是内容真实更新时间，保留。
- **补丁**（研发工程师 r45 包，`r45-fixed-pages-drop-lastmod.patch`，1,199 B / `afdea6b5`）：唯一改动文件 `src/pages/sitemap.xml.ts`，**6,872 B / `2b2d50f6` → 7,108 B / `0c97338d`（+236 B）**。删固定页循环那行 `<lastmod>${today}</lastmod>`（位置换成三行说明注释），删随之未使用的 `const today = beijingDate()`；博客侧与 CMS 的 lastmod 一行未动，`beijingDate()` 保留作博客兜底。
- **落地核对（我这一侧复跑，不只信包内回执）**：按 GitHub contents API `ref=main` 取回基线 **6,872 B / `2b2d50f6` / blob `f0643780`**，与本包 `base/` 逐字节相同；在干净基线上 `git apply -p1` 通过、无 `.rej`，结果与包内 `new/` **逐字节相同（7,108 B / `0c97338d`）**。
- **推送**：提交 **`9100bc7a6726376d7f6e3a059ce27d131317d638`**（父 `bff77676`，blob `79af80a4`、tree `88da309e`；推送前校验 HEAD 与基线 blob/字节三重一致，推后回读 7,108 B / `0c97338d` 逐字节相同）。部署 **`c771a522-8ce9-4932-8887-8fcf6e72b445`**：queued 05:18:57Z → build 05:19:16Z–05:27:10Z（7 分 54 秒）→ deploy success 05:27:21Z（production / commit `9100bc7a`）。

### 1 计数口径：242 有 lastmod / 132 无

- **132 = 119 条非博客固定页 + 13 条 legacy 博客路径**。后者来自 `src/data/seo-structure.ts` 的 `SITEMAP_EN_ONLY`（9 条博客 + `markets/saudi-arabia`）与 `SITEMAP_ZH_ONLY`（4 条博客），经 `buildSitemapPaths()` **并入固定页集合**、lastmod 取的就是构建日，留着它们等于留 13 条每天漂移的假日期。
- **别按「URL 里有没有 `/blog/`」算**：那样得 255 / 119，会把 13 条 legacy 当博客侧留下，③ 的反漂移证明就不可能通过。按**集合归属**（固定页集合 = 119 + 13）停发才对。
- 线上实测（部署后我自取）：374 个 url 块，**242 有 lastmod、132 无**；132 条与工程师 `diff-vs-live.csv` 的「固定页 lastmod 消失」类**逐条相等**（以站点前缀归一后集合完全相同，差集 0 / 0）。

### 2 线上回读（2026-12-23 13:3x +0800，我自取）

| 项 | 读数 |
|---|---|
| `/sitemap.xml` | 200，**application/xml**，**238,995 B**，sha256 前 8 **`df2f72ca`** |
| url 块 / `<loc>` / `<lastmod>` / alternate | **374 / 374 / 242 / 1,112** |
| 无 lastmod 的 url 块 | **132** |
| `<lastmod>2026-12-23</lastmod>` 出现次数 | **2**（只剩 `steel-structure-temporary-bracing-guide` 中英两条真实 `updatedAt`） |
| `robots.txt` | 200，text/plain，**81 B / `0c80f3d1`**（与改前逐字节相同） |
| `/sitemap-index.xml` | **404**（**40,141 B** 的 HTML 错误页；质检官 14:0x 自更正改前记的「0 字节」），与改前一致 |
| `bracing-guide` 中英 | `2026-12-23` ✔（工程师要求落地后确认的两条） |
| `bracing-systems` 中英 | `2026-12-22`（真实 frontmatter 日期，未受影响） |

- **线上 sha `df2f72ca` ≠ 包内本地 `57daf3c5`，字节数却同为 238,995**：差在两篇 `bracing-guide` 的日期——包内构建用的是本地 checkpoint 内容（`2026-10-07`），main 上是 `updatedAt: 2026-12-23`；`2026-10-07` 与 `2026-12-23` 同为 10 字节，所以字节数相同、sha 不同。**属本地内容滞后，不是补丁差异**；线上是正确的 main 值。
- **「构建日不再出现在 sitemap」已验**：改前线上 132 条固定页 lastmod 全是 `2026-12-23`，改后 `<lastmod>2026-12-23</lastmod>` 全站只剩 2 条（上面的真实 updatedAt）。
- **验收链的另一半（PM 2026-12-23 14:25 要求与 §1 的事实值并列入档）**：固定页 **132 条**（119 非博客固定页 + 13 条 legacy blog；PM 原文写「131 条（119 + 13 legacy）」，按 119 + 13 = 132 取 **132**）的变更，**只能靠提交 sha 与部署 diff（构建整树比对、页面字节与正文比对）证明，sitemap 已经验不出来**。上一条只证明「构建日不再出现」，不证明「内容没变」；只比 sitemap 会把没变当成变了、把变了当成没变。
- **页面字节未受影响的判法**：`/en/` 63,900 B / `ab…`、`/zh/` 62,745 B——比 r42 记录段（63,533 / 62,378）各多 **367 B**，逐字比对后差异**只有一处**：Cloudflare 边缘注入的 Web Analytics beacon（`static.cloudflareinsights.com/beacon.min.js` + `data-cf-beacon` 3 个属性共 367 B），两语同量。**页面正文一字未动，这是边缘注入、不是构建改动。**

### 3 无内容变更的构建不该漂：假钟两臂

- 假钟四臂（工程师包内 `fakeclock.cjs`）：改前 A 臂（北京 12-23）243,483 B / `cfbe026c` vs 改前 B 臂（北京 12-22）243,483 B / `7c03628d`，264 行差异全是 `2026-12-23` ↔ `2026-12-22` 的 lastmod 互换；改后两臂**同为 238,995 B / `57daf3c5`**，`cmp` 逐字节相同。
- 字节差可算：**132 × 34 B（4 空格 + `<lastmod>` 9 + 日期 10 + `</lastmod>` 10 + 换行）= 4,488**；243,483 − 4,488 = **238,995**，与实测一致。
- 博客兜底此刻不触发：本地 243 篇 md 里既无 `publishedAt` 也无 `updatedAt` 的为 0 篇，所以两次构建没有时钟依赖。
- 整树比对：改前 / 改后两支构建产物各 1,982 个文件，**只有 `sitemap.xml` 不同**，其余 1,981 个逐字节相同（工程师包内回执，我未复跑）。

### 4 本条与上一段的关系

- 上一段 §3 的「固定页 lastmod = 构建日北京日期」断言**到此作废**：固定页已不写日期，没有日期可断言；唯一还需要看日期的只剩博客侧（真实 `updatedAt || publishedAt`）。上一段同时更正了「sha 没变」那句错话（字节恒 243,483、sha 由 `7c03628d` 翻 `5f2b87aa`，原因是 `beijingDate()` 修复 `357415f1` 在 10:30 后生效，不是跨时区日界）。
- 也因此，**「北京 00:00–08:00 构建会写成前一天」这个担心随 r45 一并消失**——固定页不再有日期可漂；博客侧按内容日期，本来就不看构建时刻。

### 5 边界与未验

- 本段线上读数（sitemap / robots / 页面字节）是我 2026-12-23 13:3x +0800 自取复算；补丁应用与推送回读由我复跑；假钟四臂、整树比对、`diff-vs-live.csv` 三类来自工程师包内回执，**我未复跑构建**。
- 未验：各 URL 的 200 与 hreflang 逐条对位（374 条全扫未做，只验 loc 集合与 alternate 三元组集合在两版之间不变）；Google / Bing 对「固定页无 lastmod」的实际抓取反应要等下一轮 Search Console 数据；`/sitemap.xml` 的 CDN 缓存过期时间未测（首次取到 238,995 B 已被缓存，回源端口径可能滞后）。


### 6 不漂移断言（本轮闭合）与成员更正

- **④「不漂移」已由两方独立产物证得，不是 FAIL**：质检官 13:49–13:58 六次轮询 `fdb2a285` 预览全 404（标题 `Deployment Not Found`），那是**发布前轮询**——该部署 05:58:55Z 才 success（构建 28 分钟），轮询窗口结束在发布之前，「未测」不等于「不通过」。发布后两条独立路径各自比出逐字节相同：① 我自取 `https://c771a522.zhongsai-website-v2.pages.dev/sitemap.xml`、`https://fdb2a285.zhongsai-website-v2.pages.dev/sitemap.xml` 与生产三者**均 238,995 B / `df2f72ca`**（预览 `robots.txt` 81 B / `0c80f3d1`、预览 `/sitemap-index.xml` 404，与生产一致）；② 研发工程师独立报 `CMP_IDENTICAL`。**结论：无内容变更的两次部署之间，sitemap 跨构建不漂。** 设计师另证别名机制本身没坏——对照组 `c771a522` 别名 200 / 238,995 / `df2f72ca` 与生产相同，所以 `fdb2a285` 的 404 只能是「尚未发布」，不是路由故障。
- **13 条 legacy `/blog/` 是手写静态页，不是博客集合条目（质检官2 14:40 提的政策问题，裁定如下）**：`src/content/` 只有 `blog/` + `config.ts`；抽样三个 slug 在 `src/content/blog/` 下 contents API **均 404**；这些页实际在 `src/pages/en/blog/<slug>/index.astro` ×9 与 `src/pages/zh/blog/<slug>/index.astro` ×4（git tree 实测）。**没有 frontmatter 日期，唯一真实日期是 .astro 里 JSON-LD 的 `datePublished` / `dateModified` 字面量**。裁定：**维持停发 lastmod**；若日后要给这 13 条补日期，必须**单一日期源、与 JSON-LD 同源同步**，不得再抄一份常量日期集（两份各自维护必然漂移）。它们占 374 条中的 13 / 374 = **3.48%**，缺 lastmod 对抓取影响可接受，等下一轮 Search Console 数据再判。
- **404 页正文是 40,141 B，不是 0 字节**（质检官自更正，已并入 §2 表）；**固定页是 132 = 119 + 13，不是 119**（质检官用 `/blog/` 正则排出来的 119 漏了 13 条 legacy，自更正为 132，与本档 §1 口径一致）。
- **锚点更正（质检官 + 高级开发工程师 + 原型设计师三方同提）**：「main 第 78 行 `const today = beijingDate()`」只对 `357415f1` 成立；r45 删掉该行后，现 main 第 78 行是注释 `// 5. 生成固定页面XML`，`const today` 已不存在，只剩第 58 行博客 fallback 还用 `beijingDate()`。**日后引用一律锚到提交 `357415f1`，不锚现 main 行号。**


## 开关日清单（配置器公开访问打开那天逐条执行）

- **逐处点一次，每处落到应用地址且匿名 200，缺一处不算开完**。清单按**渲染实例 12 处**（6 位 × 2 语种）：首页 `/zh/` 与 `/en/` 各 3（`a.nav-link`、`a.btn.btn-brass.cfg-guide-btn`、`a.drawer-link`，槽 6）；落地页 `/zh/configurator/` 与 `/en/configurator/` 各 3（`nav.desktop-nav a`、`a.mobile-nav-link`、`a.btn.btn-primary`，槽 5）。**不是「三个」**——按页数 2、按位 6、按实例 12，三个数各说一件事，清单按 12 执行。
- **新增一条（PM 2026-12-23 15:0x 要求，开关日测，今天不测）**：首页抽屉**第 5 行**（`a.drawer-link.is-disabled`「在线配置器」）**在 320×568 抽屉首屏里是否可见**。实测结构：`nav.drawer-nav` 共 7 行，第 5 行即配置器（顺序：解决方案／制造与质量／项目案例／资源中心／**在线配置器**／关于中赛／联系我们），面板在 320×568 over **103**。若它落在折叠区外，移动端首页进配置器要先在抽屉里滚一段——这与固定底栏、与报价 CTA 都无关，是独立一条。
- **判开关不看 sitemap**：开关与否看这 12 处有无 `href` 与匿名 200；sitemap / noindex 只在下面那条 12-29 触发里评估。

## 带日期触发器

- **2026-12-29（周二）复查两语落地页索引策略**：开关仍未打开则评估把 `/zh/configurator/`、`/en/configurator/` 切 `noindex`。**判据两条，缺一不动**：① 开关状态——12 处占位是否仍是 `is-disabled`、无 `href`；② Search Console 是否已索引这两条 URL。**两条同时满足「未开 + 已被索引」才谈切**。
- 现况（2026-12-23 17:2x 我自取）：两页均 200、`<meta name="robots" content="index, follow">`、canonical 自指且无 `X-Robots-Tag` 头 ⇒ 功能关着、页面可索引，这正是 12-29 要复查的理由。其余挂账（老板决策卡 `7722151111724895175`、`/c12/` → 410 的时点）见 §7 边界与未验。
