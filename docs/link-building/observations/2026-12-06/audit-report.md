# 2026-12-06 周日外链观测回检

- 回检窗口：2026-11-22 至 2026-12-06（近 14 天；台账日期覆盖 11-23、11-26/27、12-01、12-03）
- 回检对象：近 14 天已发布/已上线的 20 个条目，另复核 5 个待审核/卡点条目
- 方法：先以 `curl` 做 HTTP 首轮，再以本机 Chrome（Playwright）复核被 Cloudflare/地区跳转影响的页面；链接 DOM、`rel`、`meta robots`、`canonical` 均以浏览器实际渲染为准
- 落地页：本次涉及的 Production 页面全部返回 200；根域 `https://zhongsai-steelstructure.com/` 301 到 `/en/` 后 200
- Google 收录：Google `site:` 查询在本机 IP 被 `google.com/sorry` 人机校验拦截，未取得任何可靠索引结果；本报告不填猜测值。下表的“可索引性”只依据页面 `meta robots` 与 `canonical`，不等同于 Google 已收录
- GA4：使用官方 GA4 Data API（property 553028259）读取 2026-11-22 至 2026-12-05，按 `sessionSource / sessionMedium / landingPage` 汇总；该窗口内本批外链来源引荐为 0，唯一相关中文平台引荐是旧知乎条目的 `link.zhihu.com` 1 次会话（落地页为 `/zh/blog/malaysia-indonesia-steel-building-parameters-checklist`）

## 一、逐条结果

| # | 渠道 | HTTP | 链接形态 / rel | 可索引性（robots / canonical） | GA4 14d 引荐 | 结论 |
|---|---|---|---|---|---|---|
| 1 | Scribd | 410 | 无链接；页面提示 “This document has been removed from Scribd.” | 不适用 | 0 | ❌ 文档被平台删除，不再存活 |
| 10 | MeWebLink | 200 | 直链，`ugc nofollow noopener noreferrer` | `index,follow`；canonical 自身 | 0 | ⚠️ 存活，nofollow 曝光位 |
| 11 | Zearches | 200 | 直链，`ugc nofollow noopener noreferrer` | `index,follow`；canonical 自身 | 0 | ⚠️ 存活，nofollow 曝光位 |
| 12 | ChipJourney | 200 | 直链，`ugc nofollow noopener noreferrer` | `index,follow`；canonical 自身 | 0 | ⚠️ 存活，nofollow 曝光位 |
| 14 | Viberank | 200 | 直链，`noopener noreferrer`（无 nofollow） | canonical 自身；无 noindex | 0 | ✅ dofollow 存活 |
| 15 | AZN8 | 200 | 直链，无 rel（plain dofollow） | `index,follow`；canonical 自身 | 0 | ✅ dofollow 存活 |
| 16 | DevElif | 200 | 直链，`noopener noreferrer`（无 nofollow） | `index,follow`；canonical 自身 | 0 | ✅ dofollow 存活 |
| 17 | ToolsNoCode | 404 | 无链接；页面 “Tool not found” | `noindex,nofollow` | 0 | ❌ 条目被平台删除 |
| 19 | BuildShipper | 500 | 无链接；页面 “The page did not load” | `noindex,follow` | 0 | ❌ 连续 3 次 500，当前不可访问 |
| 20 | CurlShip | 200 | 直链，`noopener nofollow`（带 `?ref=curlship`） | canonical 自身；无 noindex | 0 | ⚠️ 存活，免费档 nofollow |
| 21 | PromoteIndex | 200 | 直链，`nofollow ugc noopener` | canonical 自身；无 noindex | 0 | ⚠️ 存活，nofollow；需 5 票才转 dofollow |
| 22 | TechTools.cz | 200 | 直链，`ugc nofollow noopener` | `index,follow`，但 canonical 指向 `/tools/launchpad/` 通用页 | 0 | ⚠️ 链接存活，条目页被 canonical 合并，无独立索引价值 |
| 24 | FBacklink | 200 | 直链，无 rel（plain dofollow） | `index,follow`；canonical 自身 | 0 | ✅ dofollow 存活；站群风险保留，不扩展同站群 |
| 25 | Telegraph | 200 | 直链，无 rel（plain dofollow） | `index,follow`；canonical 自身 | 0 | ✅ dofollow 存活 |
| 26 | HackMD | 404 | 无链接；HackMD 404 | 不适用 | 0 | ❌ 匿名笔记失效 |
| 27 | Make.rs | 200 | 直链，`ugc nofollow noopener`（带 `?ref=make.rs`） | canonical 自身；无 noindex | 0 | ⚠️ 存活，nofollow |
| 28 | Link Centre | 200 | profile 两条直链无 rel；review 两条 `noopener noreferrer`（无 nofollow） | `index,follow`；canonical 自身/规范化 review 页 | 0 | ✅ dofollow 存活 |
| 29 | Mssg.me | 200 | 直链，`noopener noreferrer`（无 nofollow） | 页面 `noindex,nofollow`；无 canonical | 0 | ⚠️ 链接能点，但页面 noindex，不能产生可索引外链 |
| 30 | ShowMySites | 200 | 直链，`noopener nofollow` | `index,follow`；canonical 自身 | 0 | ⚠️ 存活，nofollow |
| 33 | LinkedIn 个人号 | 200 | 帖文公开；`lnkd.in` 短链 + `/safety/go/` 包装，nofollow | 帖文页面可访问；canonical 指向活动永久页 | 0 | ⚠️ 公开存活，nofollow/短链曝光 |

> `Scribd / Telegraph / HackMD` 的 `curl` 首轮出现连接超时；`LinkedIn` 的 `curl` 出现 451 地区跳转；以上均以浏览器实际渲染结果替代，未用命令行误报判定。

## 二、待审核与未发布条目

| 条目 | 本轮状态 | 说明 |
|---|---|---|
| Hotfrog（#6） | ⏳ 仍 404 | 2026-12-06 第四次回查公开页仍 404；继续等待平台人工审核 |
| UAE Yellow Pages（#7） | ⏳ 未收录 | `/uae/zhongsai` 返回 200，但页面仅 1 条 Timpex 结果，无我方条目或官网链接 |
| WhatLaunched（#13） | ⏳ 待审核 | 免费档 Launch date 2027-04-25，尚无公开条目 |
| NextGenTools（#23） | ⏳ 待审核 | 提交页 200；站内搜索 `?s=zhongsai` 返回 “Couldn't find what you're looking for!”，无公开条目；Airtable 人工审核未完成 |
| go4WorldBusiness（#8） | ⛔ 人机验证 | 未重新尝试；保持卡点 |
| 简书 #4 / CSDN #5 / 库存 #31 #34 | 📝 未发布 | 无新增发布；仍需本人登录/授权或平台条件 |
| HomeSquareCraft pitch（#32） | 📨 已投递待回复 | 本轮未收到可核验的编辑回复，不重复发送 |

## 三、分级调整建议

- **暂停/降级**：Scribd（410 文档删除）、ToolsNoCode（404 条目删除）、HackMD（404 笔记失效）不再作为存活外链；BuildShipper（500）暂按不可访问处理，待平台恢复后再复核。
- **保留 dofollow 优先位**：Link Centre、AZN8、DevElif、Viberank、Telegraph 仍为可索引的 dofollow 直链；其中 Telegraph/FBacklink 需继续控制发布频率，不以数量换风险。
- **降为纯曝光**：MeWebLink、Zearches、ChipJourney、CurlShip、PromoteIndex、TechTools、Make.rs、ShowMySites 均为 nofollow；Mssg.me 页面 `noindex,nofollow`，从“dofollow 资产”降为纯访问/曝光页。
- **FBacklink**：本条为 dofollow 且页面可索引，但平台属已知站群网络；仅保留现有 1 条，不再批量注册同站群目录。
- **GA4 判断**：近 14 天本批外链引荐为 0；样本窗口短、目录流量低，暂不据此把全部目录判死，但不再为无引荐的 nofollow 目录追加批量铺量。

## 四、核验限制

1. Google `site:` 查询被本机 IP 的 `google.com/sorry` 人机校验阻断；未取得 Google 收录结果，未编造“已收录/未收录”结论。
2. 本机 `curl` 对部分域名的 TLS/连接策略与浏览器不一致；已用 Chrome 复核，避免把网络误报当作链接删除。
3. GA4 数据截至 2026-12-05（API 延迟），不含 12-06 当天尚未完成的会话；引荐为零仅代表当前窗口。
