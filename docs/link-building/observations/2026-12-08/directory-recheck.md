# 2026-12-08 周二 Tier C 目录回查

- 单位类型：Tier C 目录回查；可选 1 个台账未记录过的免费自助目录探测。
- 本轮新增外链：**0 条**。没有合格的新目录可提交，未向低质/付费/验证码平台硬发。
- 方式：HTTP GET/HTML 回读 + sitemap 扫描；内置浏览器不可用（`BrowserUse sending window is unavailable`），已在两个可用 Windows 环境确认同一报错，因此未以浏览器 DOM 作补充证据；对 403 的站点不绕过验证。
- 证据：同目录 `http-check.json`。

## 一、落地页复核（只读）

| URL | HTTP | canonical | robots |
|---|---:|---|---|
| https://zhongsai-steelstructure.com/en/ | 200 | 自身 | `index, follow` |
| https://zhongsai-steelstructure.com/zh/ | 200 | 自身 | `index, follow` |

## 二、目录条目回读

| 条目 | 本轮事实 | 状态判断 |
|---|---|---|
| #6 Hotfrog | 公开公司页 HTTP 404；本轮为第 5 次公开回查（11-27、12-01、12-04、12-06、12-08） | 仍为后台 Pending，无公开页；不按“上线”计 |
| #7 Yellow Pages UAE | `/uae/zhongsai` 本轮 25s Invoke-WebRequest 超时、`curl` 90s 收到 0 bytes；未能回读；上次 2026-12-06 为 200 但只有路由 slug 回显和 Timpex 结果，无我方条目 | 维持“待审核/无公开条目”，本轮网络不可达，不据此判站点死亡 |
| #13 WhatLaunched | 首页 200；sitemap index 含 4 个子 sitemap，共 6,911 条 URL，`zhongsai` 命中 0；站内 `q=`/`s=` 页面返回同一整页 HTML（搜索为前端行为） | Pending 未变；无公开条目，Launch date 仍为 2027-04-25 |
| #23 NextGenTools | 提交页 200；`?s=zhongsai` 页面显示 `Couldn't find what you're looking for!` | 仍为 Airtable 人工审核，无公开条目 |
| #19 BuildShipper | 条目页 HTTP **402 Payment Required**（2026-12-06 为 500） | 免费访问已不可用，出现付费/不可用信号；按不可用归档，不再重复请求 |
| #28 Link Centre profile | HTTP 200；`index, follow`；canonical 自身；页面有 2 条 `<a href="https://zhongsai-steelstructure.com">`，均无 `rel` 属性（dofollow） | 公开 profile 仍存活，保留现有 dofollow 条目 |
| #28 Link Centre review | HTTP 200；canonical 已归并为 `https://www.linkcentre.com/review/1752251/`；本轮未在 review 页发现指向官网的直接链接，只有指向 `/profile/zhongsai/` 的链接 | review 页形态变化，不改变 profile 的 dofollow 事实；后续以 profile 为主回读 |

## 三、新目录探测（可选 1 个）

- 候选：IndustryStock（`https://www.industrystock.com/en/register`），V2 候选库评 76 分，标注免费 Basic。
- 实测：`/en/`、`/en/register`、`/en/registration` 均返回 HTTP 403，页面标题 `Just a moment...`，为 Cloudflare 人机挑战；未绕过、未注册、未提交表单。
- 结论：免费 Basic 的资格与官网字段未能核实；本轮不新增目录条目，不加账号。后续只有在可用浏览器会话下人工通过正常页面验证后，才进入评分/提交流程。

## 四、结论

- 本轮没有可发布的新外链，也没有完成任何新目录提交。
- 已上线目录资产中，Link Centre profile 仍是可索引的 dofollow 直链；其余待审核条目没有新增公开页。
- BuildShipper 的状态从 500 变为 402，应停止回查并按不可用归档。
- Hotfrog 已连续 5 次公开页 404，建议降为低频观察，不再按周消耗回查；若 60 天内仍无公开页，按“平台未审核/不收录”关闭，不重复提交。
- Yellow Pages UAE 本轮仅记录网络不可达；上次已确认无真实条目，不能把 200 路由页当作已上线。

## 五、待本人接管/后续

1. 若需要继续验证 Yellow Pages UAE 与 IndustryStock，请在有可用内置浏览器的环境重开页面；不得代过人机验证、短信或证件。
2. 本轮未登录任何平台账号，未触碰后台、OTP、密码或人机验证。
