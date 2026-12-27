# 2026-12-27 周日 外链观测回检

- 轮次：周日观测回检（SOP §8.2），不发新链接、不登录任何第三方平台、不提交表单。
- 窗口：近 14 天 = 2026-12-13 ~ 2026-12-26（近 28 天 = 2026-11-29 ~ 2026-12-26）。最后一次实际新增外链为 2026-12-14 的 #39（LinkedIn 个人号，CIDB COA 双语帖）。
- 执行环境：本地 Windows（client:1044603:1395744648732007），国际网络。
- 方法：第三方条目用 `curl.exe`（Schannel，桌面 Chrome UA，HTTP GET 跟随重定向）回读并解析 `title` / `meta robots` / `canonical` / 指向 `zhongsai-steelstructure.com` 的 `<a>` 及其 `rel`；`zhongsai-steelstructure.com` 落地页与 telegra.ph（curl 超时）改用 `Invoke-WebRequest` 回读；GA4 引荐用 Data API v1beta（property `553028259`，`sessionMedium=referral`，sessionSource × sessionMedium × landingPage）。
- 证据文件：`http-check.json`（条目、短链、待审核项、落地页原始结果）、`ga4-referrals.json`（近 14 天与近 28 天引荐明细）。

## 一、本轮重要变化

1. **#25 Telegraph 恢复可达，但链接变为 `rel="nofollow"`**：`https://telegra.ph/Steel-Structure-Design-and-Export-What-Zhongsai-Provides-11-26` 返回 **200**（8,771 字节），`robots=index, follow`，canonical 自身；正文官网链接渲染为 `<a href="https://zhongsai-steelstructure.com/" target="_blank" rel="nofollow">`。2026-12-06 记录的“无 rel（dofollow）”不再成立 → 结论由 ✅ dofollow 降为 **⚠️ nofollow 曝光**（页面仍可索引，但不再传递权重）。本轮 curl.exe 仍超时（status 0），Invoke-WebRequest 才读到，属连接层差异。
2. **GA4 引荐本轮取得（12-20 因云环境 API 不可达未取得）**：近 14 天、近 28 天的 referral 行中，**没有任何一条来自外链条目域名**（lnkd.in / linkedin / zhihu / jianshu / hotfrog / yellowpages-uae / meweblink / zearches / chipjourney / viberank / azn8 / develif / curlship / promoteindex / techtools / fbacklink / telegra.ph / make.rs / linkcentre / mssg.me / showmysites / scribd 全部 0 会话）。
3. 其余条目状态、rel 与 2026-12-20 / 2026-12-22 结论一致，无新增失效。

## 二、已发布条目回读（22 条）

| # | 渠道 | 本轮状态 | 官网链接 rel / 形态 | 可索引性 | 结论 |
|---|---|---|---|---|---|
| 2 | 知乎 | 403 | — | 未回读 | ⚠️ 反爬拦截，未确认；不改判定 |
| 3 | LinkedIn（11-20 帖） | 451 → linkedin.cn | — | — | ⚠️ 本机地域拦截；短链 `gu4P7YzX` 200 指向 `/en/blog/malaysia-indonesia-steel-building-parameters-checklist/` |
| 6 | Hotfrog | 404 | 无链接 | — | ❌ 第 9 次未上线（11-27、12-01、12-04、12-06、12-08、12-15、12-20、12-22、12-27）；窗口至约 2027-01-19 |
| 7 | Yellow Pages UAE | 200 | 无我方条目 | `index, follow`；canonical 自身 | ⏳ `1 results for Zhongsai Suppliers In UAE`，唯一结果 Timpex Global General Trading |
| 10 | MeWebLink | 200 | `ugc nofollow noopener noreferrer` | `index,follow`；canonical 自身 | ⚠️ nofollow 曝光 |
| 11 | Zearches | 200 | `ugc nofollow noopener noreferrer` | `index,follow`；canonical 自身 | ⚠️ nofollow 曝光 |
| 12 | ChipJourney | 200 | `ugc nofollow noopener noreferrer` | `index,follow`；canonical 自身 | ⚠️ nofollow 曝光 |
| 14 | Viberank | 200 | `noopener noreferrer`（dofollow） | canonical 自身；无 robots noindex | ✅ dofollow 存活 |
| 15 | AZN8 | 200 | 无 rel（dofollow，页面 5 处官网直链） | `index, follow`；canonical 自身 | ✅ dofollow 存活 |
| 16 | DevElif | 200 | `noopener noreferrer`（dofollow） | `index, follow`；canonical 自身 | ✅ dofollow 存活 |
| 20 | CurlShip | 200 | `noopener nofollow`（带 `?ref=curlship`） | canonical 自身 | ⚠️ nofollow 曝光 |
| 21 | PromoteIndex | 200 | `nofollow ugc noopener` | canonical 自身 | ⚠️ nofollow；5 票后才转 dofollow |
| 22 | TechTools.cz | 200 | — | `index, follow`；canonical → `/tools/launchpad/` | ⚠️ 无独立索引价值 |
| 24 | FBacklink | 200 | 无 rel（dofollow） | `index, follow`；canonical 自身 | ✅ 存活；站群风险，保留不扩展 |
| 25 | Telegraph | **200（恢复可达）** | **`nofollow`**（此前 12-06 无 rel） | `index, follow`；canonical 自身 | **⚠️ 由 dofollow 降为 nofollow 曝光** |
| 27 | Make.rs | 200 | `ugc nofollow noopener`（带 `?ref=make.rs`） | canonical 自身 | ⚠️ nofollow 曝光 |
| 28 | Link Centre | 200 | 2 条官网链接无 rel（dofollow） | `index, follow`；canonical 自身 | ✅ dofollow 存活 |
| 29 | Mssg.me | 200 | 静态 HTML 无 `<a>`；官网 URL 仅在页面数据（block `6b08d7e54e06edb0f8e02fe9`） | `noindex, nofollow` | ⚠️ 页面不索引，纯曝光 |
| 30 | ShowMySites | 200 | `noopener nofollow` | `index, follow`；canonical 自身 | ⚠️ nofollow 曝光 |
| 33 | LinkedIn（12-03 帖） | 451 → linkedin.cn | — | — | ⚠️ 本机地域拦截；短链 `ghyfVMVf` 200 指向 `/en/blog/bolted-connections-vs-site-welding/`；`lnkd.in/p/g7mnNEhM` 451 |
| 35 | LinkedIn（12-07 帖） | 451 → linkedin.cn | — | — | ⚠️ 本机地域拦截；短链 `gwsjXqT8` 200 指向 `/en/blog/mining-equipment-steel-structure-guide/` |
| 39 | LinkedIn（12-14 帖） | 451 → linkedin.cn | — | — | ⚠️ 本机地域拦截；短链 `gZXupjDg` 200 → 落地页 EN、`gxjM_zm5` 200 → 落地页 ZH、`gDvKAeQ2` 200（WA）；14 日存活/28 日存活仍只能以短链 + GA4 侧证 |

- 计数：22 条中 **16 条 HTTP 200**、1 条 404（#6）、1 条 403 反爬（#2）、4 条 LinkedIn 帖 451（#3、#33、#35、#39；短链均 200）。
- 可索引 dofollow 仍为 **5 条**：#14、#15、#16、#24、#28。#25 Telegraph 本轮确认 nofollow，不再计入；无新增失效。
- 已归档/暂停条目（#1 Scribd 410、#17 ToolsNoCode 404、#18 LaunchFree NXDOMAIN、#19 BuildShipper 402、#26 HackMD 404）本轮未重复请求。

## 三、待审核 / 待发布条目（只读回查）

| # | 渠道 | 本轮状态 | 事实 | 处置 |
|---|---|---|---|---|
| 8 | go4WorldBusiness | 首页 200 | 未登录、未触碰人机验证，无公开条目 URL | 状态不变 |
| 13 | WhatLaunched | 首页 200 | sitemap 4 个子表合计 **7,287** 条 URL，`zhongsai` 命中 0 | 仍 Pending（Launch 2027-04-25） |
| 23 | NextGenTools | 200 | `?s=zhongsai` 为通用目录首页（标题 NextGenTools），HTML 中 `zhongsai` 0 次 | 仍 Airtable 人工审核 |
| 36 | 简书草稿 | 未登录未回查 | note `147291810` 状态沿用 12-24/12-25 记录（草稿待本人点发布） | 等本人复核发布 |

## 四、落地页复核（本轮实测，全部 200）

| 页面 | 状态 | robots | canonical |
|---|---|---|---|
| `/en/` | 200（71,624 字节） | `index, follow` | 自身 |
| `/zh/` | 200（64,242 字节） | `index, follow` | 自身 |
| `/en/blog/cidb-coa-imported-steel-structures/`（#39 落地页） | 200（69,822 字节） | `index, follow` | 自身 |
| `/zh/blog/cidb-coa-imported-steel-structures/`（#39 落地页） | 200（56,255 字节） | `index, follow` | 自身 |
| `/en/blog/mining-equipment-steel-structure-guide/`（#35 落地页） | 200（71,847 字节） | `index, follow` | 自身 |
| `/en/blog/bolted-connections-vs-site-welding/`（#33 落地页） | 200（59,692 字节） | `index, follow` | 自身 |
| `/en/blog/malaysia-indonesia-steel-building-parameters-checklist/`（#3 落地页） | 200（63,623 字节） | `index, follow` | 自身 |
| `/zh/blog/malaysia-indonesia-steel-building-parameters-checklist/`（#2 落地页） | 200（53,186 字节） | `index, follow` | 自身 |
| `/en/about/`（外联邮件通用落地页） | 200（142,766 字节） | `index, follow` | 自身 |

## 五、GA4 引荐（本轮取得）

- 数据源：GA4 Data API v1beta，property `553028259`，`sessionMedium=referral`，维度 `sessionSource × sessionMedium × landingPage`，指标 `sessions / engagedSessions / engagementRate`。
- 近 14 天（2026-12-13 ~ 2026-12-26）：74 行 referral；来源为 `search.google.com`（48 会话）、`cn.bing.com`（38）、`facebook.com` 系（20）、`aocr.org`（13，engaged=0）、`l.instagram.com`（3）、`doubao.com`/`yuanbao.tencent.com`（5）、`l.wl.co`（1）、`sogou.com`（1）、自有 `zhongsai-phase23-designs.pages.dev`（5）、`(not set)`。
- 近 28 天（2026-11-29 ~ 2026-12-26）：111 行 referral；主要来源 `l.instagram.com` 54、`search.google.com` 51、`cn.bing.com` 43、`aocr.org` 18、`facebook.com` 18、自有预览域 16、`l.facebook.com` 13、`l.wl.co` 9、`m.facebook.com` 7。
- 外链域名命中：**0**（14 天与 28 天均无任何外链条目来源）。`aocr.org`（18 会话、engaged=0）来源不明，非已登记外链平台，不归因于外链。
- 结论：外链渠道目前带来的可测引荐 = 0；按规则不把 direct / organic / social 流量归因于外链。

## 六、汇总与待办

- 22 个已发布条目：16 个 200、1 个 404（#6）、1 个 403 反爬（#2）、4 个 LinkedIn 帖 451（#3、#33、#35、#39；短链 200）。
- 可索引 dofollow：5 条（#14、#15、#16、#24、#28）；#25 Telegraph 由 dofollow 降为 nofollow 曝光。新增失效：0。
- 收录核验：本机未做 Google `site:` 查询（受反爬限制），仅记录 `robots`/`canonical` 可索引性，不编造收录结果。
- 待办/遗留：① #39 帖的 7 日 / 14 日存活仍受本机 LinkedIn 451→linkedin.cn 与 blocked: login 影响，只能以短链 200 侧证；② Hotfrog 观察窗口 2027-01-19 到期；③ 简书 #36 草稿待本人点发布；④ Telegraph 条目不再传权重，按 SOP §9 仅保留、不再新增。