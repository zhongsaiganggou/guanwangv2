# 2026-12-29 周二 Tier C 目录回查与新目录探测

- 轮次：周二 **Tier C 目录回查 + 1 个台账未记录过的免费自助目录探测**（任务书 §2 / SOP §8.1）。
- 本轮新增外链 **0 条**；未登录任何平台、未注册账号、未提交任何表单、未触碰密码/OTP/短信码/人机验证/验证码。
- 执行环境：client:1044603:1395744648732007（本机 Windows，国际网络，本地代理 `127.0.0.1:10808`）。
- 方法：Python 3 `urllib`（桌面 Chrome UA，HTTP GET 跟随重定向）回读目录页与 Production 落地页，解析 `title` / `meta robots` / `link canonical` / 正文 / 官网链接 `rel`；NextGenTools 因 Python SSL 握手异常改用 `curl.exe` 复核；WhatLaunched sitemap 用 `curl.exe` 复核。
- 原始记录：`http-check.json`。

## 一、落地页复核（本轮实测，Production）

| 页面 | 状态 | 字节 | title | robots | canonical |
|---|---|---:|---|---|---|
| `https://zhongsai-steelstructure.com/en/` | 200 | 91,608 | ZhongSai Steel Structure \| Design, Fabrication & Export | index, follow | 自身 |
| `https://zhongsai-steelstructure.com/zh/` | 200 | 90,761 | 中赛钢构｜钢结构设计、深化、制造与出口交付 | index, follow | 自身 |

## 二、目录条目回查

| # | 渠道 | 本轮状态 | 事实 | 处置 |
|---|---|---|---|---|
| 6 | Hotfrog | **404** | 公开公司页第 **10** 次 404（11-27、12-01、12-04、12-06、12-08、12-15、12-20、12-22、12-27、12-29），标题 `404 \| Not Found - Hotfrog US Business Directory`；后台仍 Pending | 维持低频观察；60 天窗口约至 2027-01-19，到期仍无公开页则按平台未收录关闭；不重复提交 |
| 7 | Yellow Pages UAE | 200，仍无我方条目 | `/uae/zhongsai` 200（145,835 字节），`index, follow`，canonical 自身；正文 `1 results for Zhongsai Suppliers In UAE`，唯一结果为 Timpex Global General Trading；页面无指向 `zhongsai-steelstructure.com` 的链接 | 维持待审核；不能把路由页当作已上线 |
| 8 | go4WorldBusiness | 首页 200 | 首页 200（548,476 字节），canonical 自身；未登录、未触碰人机验证；无公开条目 URL 可回读 | 状态不变（人机验证卡点） |
| 28 | Link Centre | 200 / dofollow | profile 200（78,861 字节），`index, follow`，canonical 自身；页面 2 条官网链接均指向 `https://zhongsai-steelstructure.com`，**均无 `rel`（dofollow）** | 保留；仍是当前唯一可索引的 dofollow 目录资产 |
| 13 | WhatLaunched | **域名内容异常** | 首页 200（112,186 字节）但标题仅为 `whatlaunched.com`，正文已变为中文「AI 领域技术新闻时间线」（更新时间 04/03 08:44 UTC+8，条目日期为 2026 年 4 月），无 canonical；`/sitemap.xml` 返回 `text/html`（111,819 字节）而非 XML，已无此前记录的 7,287 条 Launch 目录 sitemap；页面 `zhongsai` 0 次 | **原 Pending 状态改为「平台内容异常 / 待复核」**；不再视为原 Launch 目录等待上线，不重复提交 |
| 23 | NextGenTools | 200，无公开条目 | Python urllib 报 `SSL: UNEXPECTED_EOF_WHILE_READING`，改用 `curl.exe` 回读：200（32,250 字节），标题 `NextGenTools — Find the right AI tool for your next task`，canonical 为 `https://nextgentools.me/`，HTML 中 `zhongsai` 0 次 | 仍 Airtable 人工审核，无公开页 |
| 候选 | IndustryStock | 403 | `/en/register` 仍为 403，标题 `Just a moment...`（Cloudflare 人机挑战）；未绕过、未注册 | 免费 Basic 资格与官网字段仍未核实；待本人正常通过浏览器验证后再评 |

## 三、新候选探测：Exporters.SG（exporters.sg）

- 台账核对：此前 `docs/link-building/` 中未记录 `exporters.sg`，属于本轮唯一新探测对象。
- 首页 `https://www.exporters.sg/` → **200**（130,707 字节），标题 `Exporters.SG: Global B2B Marketplace. Source & Sell Globally`，canonical 自身；为新加坡运营的 Global B2B Marketplace，与东南亚目标市场相关。
- 猜测的 `/register.asp` → **404**；从首页解析到实际注册入口 `https://www.exporters.sg/join/join_step1.asp` → **200**（49,943 字节），标题 `Trial Membership Application - Exporters.SG`，页面写明 30 天免费试用，表单字段包含邮箱、密码、公司名、联系人、地址、电话、行业、国家等；未填写、未提交、未注册。
- 卖家指南 `https://www.exporters.sg/resources/30/article-Seller-Guide-How-to-Sell-Products-on-Exporters-SG.html` → **200**（108,306 字节），标题 `Seller Guide - How to Sell Products on Exporters.SG`，页面标注 **Updated 25 December 2026**，说明平台仍在运营；免费 Basic 账户可发布 10 条产品、存 50 个联系人；**产品描述与图片中不允许写电话、邮箱、网址**；新发布与修改listing需审核（通常 24 小时内）。
- 会员页 `https://www.exporters.sg/info/memberships/index.asp` → **200**（122,117 字节），标题 `Memberships - Exporters.SG`；Basic 为 30 天免费试用、10 条产品；**“Drive Quality Traffic to Your Website”列在 Exporters Plus（US$69/月）与 Premium（US$195/月）权益下，不在 Basic 权益中**。
- 公开公司页抽样 `https://www.exporters.sg/member_profile.asp?co_id=123300` → **200** 但返回「Exporters.SG - Are You Human Verification」（`noindex`）人机验证页；未绕过，公开资料页实际字段未在浏览器中复核。
- 评估：站点真实可达且运营中，但免费 Basic 未提供官网导流外链权益，产品描述还明文禁止网址；官网导流属付费 Plus/Premium 权益。按任务书「宁缺毋滥」与 SOP 不注册、不提交，**登记为低优先级/付费外链门槛候选**，不再列入免费自助目录优先探测池。

## 四、结论

- 本轮 0 新增外链、0 目录提交、0 账号注册。
- Hotfrog 第 10 次 404；Yellow Pages UAE 仍无我方条目；go4WorldBusiness 无公开 URL；NextGenTools 仍无公开条目；IndustryStock 仍为 403 人机挑战。
- Link Centre dofollow profile 仍是当前唯一可索引 dofollow 目录资产；WhatLaunched 原 Launch 目录已变为中文 AI 新闻时间线，原 Pending 改为平台异常/待复核。
- 新候选 Exporters.SG 仅登记不提交；免费 Basic 无官网导流外链权益，付费 Plus 起 US$69/月。
- 连续无可投递：自 12-15 至 12-29 已连续 **15 轮 0 新增外链**（最后一次实际新增为 2026-12-14 #39 LinkedIn 帖）。按 SOP 再次建议：**暂停外链铺量，先集中恢复登录态 / 解除卡点**，是否暂停或调整频率由本人决定，不自行降频、不换低质平台。
- 待本人接管：① 本机 Chrome 登录 LinkedIn（账号密码 + OTP，本人操作）；② 本机 Chrome 登录简书（手机号/验证码，本人操作）并复核发布 #36 草稿；③ 确认是否发送 HomeSquareCraft 跟进草稿及 MSI/SSSS/MSSA/BMAAK 外联邮件；④ TheConstructor 投稿包是否提交；⑤ Scribd 账号确认 #1 文档 410 删除原因及 Gmail 核验；⑥ BuildMost / Exporters.SG / IndustryStock 是否投入人工复核或付费会员。