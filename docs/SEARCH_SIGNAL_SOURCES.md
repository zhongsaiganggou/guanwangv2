# 搜索信号源（Search Signal Sources）

> 最后更新：2026-12-14
> 适用：`docs/CLOUD_AUTO_PUBLISH_TASK_v3.md` 的步骤 1.5 / 1.5b、`docs/publish-baseline.md`、周度 SEO 报告

## 1. 现状：GSC 取不到数，不是数据没了

| 事项 | 事实 |
|---|---|
| 最后一次成功拉取 GSC | `docs/gsc-history/gsc-queries-2026-11-02.json`，`fetchedAt = 2026-11-02T09:10:13+08:00`，窗口 2026-10-06 → 2026-11-02 |
| 此后为何没有新数据 | 执行环境（云主机 vm）**出口被挡在 Google 之外**，不是凭证或代码问题 |
| 实测（2026-12-14，vm） | `example.com` / `cloudflare.com` / `api.cloudflare.com` 200；`storage.googleapis.com` 返回真实 GCS 错误 XML；`www.googleapis.com`、`oauth2.googleapis.com`、`accounts.google.com`、`search.google.com`、`www.google.com` 全部超时 0 字节 |
| 含义 | 只放行了 `storage.googleapis.com`（包镜像用途）。GSC API 与 GSC 网页登录都不可达，在这台机器上跑 `gsc_fetch.py` 或开浏览器导出都行不通 |
| 凭证状态 | Service Account 密钥完好（`zhongsai-gsc-reader@mindful-torus-512605-i7`，siteFullUser），**不是权限过期** |

## 2. 三种取数路径

### A. Bing Webmaster（当前主力，可在云主机直连）

- 脚本：`node scripts/bing-pull.mjs [--days 28] [--window week] [--dry]`
- 凭据：`BING_WEBMASTER_API_KEY`（环境变量或 `../credentials.env`，该文件 600、不入库）
- 输出：`docs/bing-history/bing-YYYYMMDD.json`，结构对齐 GSC 导出（`queries` / `pages` 为 list，每项 `{keys, clicks, impressions, ctr, position}`；`position` 为曝光加权平均，`-1` 视为无排名），另含 `daily` 与 `crawl`（`inIndex` / `crawledPages` / `code2xx` 等）
- 可支撑：8–18 名机会词、高曝光零点击页、抓取与收录健康度
- 局限：Bing 份额远小于 Google，绝对曝光量不可与 GSC 横向相加；只用于**相对排序与同主题验证**

### B. GSC 经 GitHub 回流（首选的结构性解法）

云主机进不去 Google，但**本地 Windows 能**（`D:\中赛钢构官网\credentials\` 已有管理员与只读两套 SA）。让本地的周度任务把拉到的数据落成 `docs/gsc-history/gsc-queries-YYYYMMDD.json` 并 push，云主机下一轮 `git pull` 就能读到——**数据走 GitHub 过桥，绕开出口限制**，不需要开白名单。

建议在本地用只读账号 `growth-data@zhongsai-ads-api.iam.gserviceaccount.com`（权限最小）。

### C. 出口白名单（一劳永逸，需平台侧）

把 `*.googleapis.com` 与 `accounts.google.com` 加进云主机出口允许列表。放开后 `gsc_fetch.py` 在本机即可直连，A/B 都变成冗余。

## 3. 使用纪律

- 拿到哪份数据，简报就写清来源与窗口：`SEARCH SIGNAL SOURCE = BING (2026-11-14~2026-12-11)` 或 `GSC (<文件路径>)`；都没有才写 `SEARCH DEMAND = UNCONFIRMED`。
- 不同引擎的排名不可互相替代描述，禁止把 Bing 排位写成 "Google 排名第 X"。
- 不得用两套数据的曝光量相加得出"总搜索曝光"。
- 云主机可直连的其他真实信号：**Cloudflare Analytics API**（`api.cloudflare.com` 正常），可补访问量与落地页表现，用于商业价值判断。

## 4. 已验证的其他端点（2026-12-14）

| 端点 | 状态 |
|---|---|
| `GetUserSites` / `GetQueryStats` / `GetPageStats` / `GetRankAndTrafficStats` / `GetCrawlStats` | 可用（576 / 222 / 110 / 105 行，覆盖 2026-08-25 起） |
| `GetUrlTrafficInfo` | 返回 400，需按单 URL 传参，暂未使用 |
| `SubmitUrl` / `SubmitUrlBatch` | 未接入；可用于新文章发布后主动推送，待评估 |