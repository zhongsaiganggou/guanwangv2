# 2026-12-20 周日 外链观测回检

- 轮次：周日观测回检（SOP §8.2），不新增外链。
- 窗口：2026-12-06 ~ 2026-12-20。
- 执行环境：云主机（Linux），curl / Python requests。
- 方法：HTTP GET（桌面 UA，跟随重定向），解析 `title`、`meta robots`、`canonical`，并对条目页内指向 `zhongsai-steelstructure.com` 的 `<a>` 读取 `rel`。

## 网络限制（事实）

| 目标 | 结果 |
|---|---|
| `oauth2.googleapis.com`（GA4 取 token） | 代理 CONNECT 504；直连超时 |
| `www.googleapis.com` | 代理 CONNECT 504 |
| `telegra.ph` | 代理 CONNECT 504；直连 12.7s 超时 |
| `r.jina.ai`（文本代理） | 代理 CONNECT 504 |
| `www.linkedin.com` | HTTP 451（区域拦截），重定向到 `linkedin.cn/incareer/home` |
| 浏览器会话 | `AHA_CDP_EXECUTION_BUSY` / `SESSION_LOST`，本轮不可用 |

结论：GA4 引荐与 GSC 外链发现本轮未取得，标记未知；LinkedIn 帖子与 Telegraph 条目未能直接回读，保留上次已知状态，不据此判定失效。

## 条目回读

完整原始记录见 `http-check.json`。

| # | 渠道 | 状态 | 官网链接 rel | robots | 结论 |
|---|---|---|---|---|---|
| 2 | 知乎 | 403 | — | — | ⚠️ 反爬拦截，未确认 |
| 3 | LinkedIn | 451 | `lnkd.in` + `/safety/go/` | — | ⚠️ 地域拦截；短链 200 |
| 6 | Hotfrog | 404 | — | — | ❌ 第 7 次未上线 |
| 7 | UAE YP | 200 | 无我方条目 | `index, follow` | ⏳ 仅 Timpex |
| 10 | MeWebLink | 200 | `ugc nofollow noopener noreferrer` | `index,follow` | ⚠️ nofollow |
| 11 | Zearches | 200 | `ugc nofollow noopener noreferrer` | `index,follow` | ⚠️ nofollow |
| 12 | ChipJourney | 200 | `ugc nofollow noopener noreferrer` | `index,follow` | ⚠️ nofollow |
| 14 | Viberank | 200 | `noopener noreferrer`（dofollow） | 无 robots meta | ✅ |
| 15 | AZN8 | 200 | 无 rel（dofollow） | `index, follow` | ✅ |
| 16 | DevElif | 200 | `noopener noreferrer`（dofollow） | `index, follow` | ✅ |
| 20 | CurlShip | 200 | `noopener nofollow` | — | ⚠️ nofollow |
| 21 | PromoteIndex | 200 | `nofollow ugc noopener` | — | ⚠️ nofollow |
| 22 | TechTools | 200 | — | `index, follow`；canonical→`/tools/launchpad/` | ⚠️ 无独立索引 |
| 24 | FBacklink | 200 | 无 rel（dofollow） | `index, follow` | ✅ |
| 25 | Telegraph | 不可达 | — | — | ⚠️ 未确认 |
| 27 | Make.rs | 200 | `ugc nofollow noopener` | — | ⚠️ nofollow |
| 28 | Link Centre | 200 | 2 条无 rel（dofollow） | `index, follow` | ✅ |
| 29 | Mssg.me | 200 | `noopener noreferrer`（dofollow） | `noindex, nofollow` | ⚠️ 纯曝光 |
| 30 | ShowMySites | 200 | `noopener nofollow` | `index, follow` | ⚠️ nofollow |
| 33 | LinkedIn | 451 | `lnkd.in` + `/safety/go/` | — | ⚠️ 地域拦截；`ghyfVMVf` 200 |
| 35 | LinkedIn | 451 | 同上 | — | ⚠️ 地域拦截；`gwsjXqT8` 200 |
| 39 | LinkedIn | 451 | 同上 | — | ⚠️ 地域拦截；`gZXupjDg`、`gxjM_zm5` 200 |

## 落地页

| 页面 | 状态 | robots | canonical |
|---|---|---|---|
| `/en/blog/cidb-coa-imported-steel-structures/` | 200 | `index, follow` | 自身 |
| `/zh/blog/cidb-coa-imported-steel-structures/` | 200 | `index, follow` | 自身 |
| `/en/blog/mining-equipment-steel-structure-guide/` | 200 | `index, follow` | 自身 |

## 汇总

- 22 个条目：15 个 200；1 个 404（#6）；1 个 403 反爬（#2）；1 个网络不可达（#25）；4 个 451（#3、#33、#35、#39）。
- 可索引 dofollow：5 条（#14、#15、#16、#24、#28），与 2026-12-06 一致；#25 本轮未确认。
- 新增失效：0；新增外链：0。
- 受限项：#39 的 7 日回读（2026-12-21）、Telegraph 存活、GA4/GSC 数据，均待本地网络或 API 恢复后补。

## 待办

1. 2026-12-21 本地网络复核 #39（7 日）与 #35 存活。
2. Telegraph 代理恢复后回读 `index,follow` 与 rel。
3. Hotfrog 观察窗口 2027-01-19 到期，仍无公开页按未收录关闭。
4. 简书 #36 草稿等本人点发布。
