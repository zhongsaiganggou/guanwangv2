# 搜索信号源（Search Signal Sources）

> 最后更新：2026-12-14（GSC 已恢复，改走 GitHub 过桥）
> 适用：`docs/CLOUD_AUTO_PUBLISH_TASK_v3.md` 的步骤 1.5 / 1.5b、`docs/publish-baseline.md`、周度 SEO 报告

## 1. 现状：GSC 已恢复，走 GitHub 过桥

| 事项 | 事实 |
|---|---|
| 当前主力数据 | `docs/gsc-history/gsc-queries-2026-12-11.json`，窗口 **2026-11-14 → 2026-12-11**，908 个查询词 / 348 个页面 |
| 怎么恢复的 | 云主机进不去 Google，改由**本地 Windows 拉数 → commit → push**，云主机 `git pull` 读取。首份由 bridge 产出，commit `122fc29`（文件约 225 KB） |
| 为什么不能直连 | 云主机出口只放行 `storage.googleapis.com`（包镜像用途）；`www.googleapis.com`、`oauth2.googleapis.com`、`accounts.google.com`、`search.google.com` 全部超时。因此在本机跑 `gsc_fetch.py` 或开浏览器导出都不行 |
| 凭证状态 | 服务账号完好：本地用 `gsc-full-service-account.json`（管理员 `zhongsai-marketing-admin@…`，账号级管理员）；云主机备用只读 key `zhongsai-gsc-reader@mindful-torus-512605-i7`（siteFullUser）。**都不是权限过期** |
| 数据延迟 | 窗口默认取「今天 −3 天」，GSC 本身有 2–3 天回填延迟 |
| 数据口径提醒 | 查询词级点击被 Google 隐私抑制（本期 4,600 曝光只有 3 次点击记录）；**CTR 与点击结论以页面级为准**（本期 25,295 曝光 / 155 点击） |

## 2. 取数路径

### A. GSC 经 GitHub 过桥（主力，已投产）

本地 Windows 仓库 `D:\中赛钢构官网\zhongsai-website-v2` 上执行：

```
scripts\gsc-bridge.cmd                          :: 双击：拉数 → 写 JSON → commit → push
python scripts\gsc-bridge.py --dry              :: 只拉数看概要，不写文件
python scripts\gsc-bridge.py --days 90          :: 换窗口
python scripts\gsc-bridge.py --no-push          :: 提交但不推送
python scripts\gsc-bridge.py --key D:\中赛钢构官网\credentials\gsc-full-service-account.json
```

行为要点：

- 输出与历史 GSC 导出**完全同构**（`property` / `startDate` / `endDate` / `fetchedAt` / `queries` / `pages`…），文件名 `gsc-queries-YYYY-MM-DD.json`（与 `gsc-queries-2026-11-02.json` 同风格，字典序 = 时间序），落在 `docs/gsc-history/`，v3 §1.5 的 glob 直接命中。
- 只 `git add` 本次那一个 JSON；提交信息 `[CF-Pages-Skip] data: GSC export YYYY-MM-DD (bridge)`——**纯数据提交不触发 Cloudflare Pages 构建**，内容发布提交不要加这个前缀。
- push 前自动 `git pull --rebase --autostash`，不会顶掉云主机的提交；数据与上一版相同则跳过提交，不刷空 commit。
- 密钥只读不打印；缺签名依赖会提示 `pip install cryptography`（google-auth / rsa 任一亦可）。
- 报错含义：网络超时 → 当前机器也不通 Google；403 → 去 GSC「设置 → 用户和权限」确认该 SA 是 Full 或 Restricted 用户。

调度：接在**已有的周一 11:23 周报任务**开头（同一台机器顺序执行，不新增调度器），跑完再分析当周数据。

### B. Bing Webmaster（对照与补位，云主机可直连）

- 脚本：`node scripts/bing-pull.mjs [--days 28] [--window week] [--dry]`
- 凭据：`BING_WEBMASTER_API_KEY`（环境变量或 `../credentials.env`，该文件 600、不入库）
- 输出：`docs/bing-history/bing-YYYYMMDD.json`，结构对齐 GSC 导出；另含 `daily` 与 `crawl`（`inIndex` / `crawledPages` / `code2xx` 等）
- 用途：GSC 断档期做方向代理、以及**跨引擎交叉验证**（本期 Bing 头部页与 GSC 头部页高度重合，可当佐证；但两边绝对量不可相加）
- 局限：Bing 份额远小于 Google，排名与 GSC 不同源，只用于相对排序与同主题验证

### C. 出口白名单（可选，未开通）

把 `*.googleapis.com` 与 `accounts.google.com` 加进云主机出口允许列表，`gsc_fetch.py` 即可在本机直连。开通后 A 变成冗余，但不必急于推动——A 已能稳定供数。

## 3. 使用纪律

- 简报写清来源与窗口：`SEARCH SIGNAL SOURCE = GSC (2026-11-14~2026-12-11)`，Bing 作补充时并列注明 `BING (同窗)`；两者都无才写 `SEARCH DEMAND = UNCONFIRMED`。
- **GSC 优先、Bing 补位**；不同引擎的排名不可互相替代描述，禁止把 Bing 排位写成「Google 排名第 X」。
- 不得把两套数据的曝光量相加得出「总搜索曝光」。
- 查询词级点击受隐私抑制时，CTR 结论只看页面级。
- 云主机可直连的其他真实信号：**Cloudflare Analytics API**（`api.cloudflare.com` 正常），可补访问量与落地页表现。

## 4. 本期数据要点（2026-11-14 ~ 2026-12-11）

| 观察 | 数值 |
|---|---|
| 页面级合计 | 25,295 曝光 / 155 点击 |
| 查询词级合计 | 4,600 曝光 / 3 点击（受抑制） |
| 最大单页 | `/en/blog/steel-structure-anchor-bolt-installation-guide/` 1,715 曝光 / 13 点击 / pos 9.7 |
| 中文侧异常 | 9 个中文页位置 5.5–7.7、合计约 4,500 曝光仅 2 次点击；最高为 `/zh/.../steel-structure-installation-process-guide/` 1,320 曝光 / 1 点击 / pos 6.8 |
| 高曝光低排名簇 | marking 378 曝光（`steel assembly marking` 287 @25.8）、NDT 322 @53–61、detailing 245 @54–86、purlin 292 @49–84、silo 168 @49–65，**均已有对应页面**，属措辞对齐与内链/深度问题，不构成内容缺口 |

## 5. Bing 已验证端点（2026-12-14）

| 端点 | 状态 |
|---|---|
| `GetUserSites` / `GetQueryStats` / `GetPageStats` / `GetRankAndTrafficStats` / `GetCrawlStats` | 可用（576 / 222 / 110 / 105 行，覆盖 2026-08-25 起） |
| `GetUrlTrafficInfo` | 返回 400，需按单 URL 传参，暂未使用 |
| `SubmitUrl` / `SubmitUrlBatch` | 未接入；可用于新文章发布后主动推送，待评估 |

## 6. IndexNow（2026-12-14 接入）

Bing 建议的第 1 项。作用只在新文章：站点已有 372 条 URL 被正常抓取，IndexNow 不会改善老页面，但能让**新发的文章在几分钟内被 Bing 发现**，而不必等 sitemap 下一轮爬取。Bing 索引同时喂给 Copilot 类答案层，所以这是 GEO 动作，不只是 Bing 流量动作。

| 项 | 值 |
|---|---|
| key 文件 | `public/08936fb0fed5a94a727184aa5731cac7.txt`，内容就是该 key；部署后可从 `https://zhongsai-steelstructure.com/08936fb0fed5a94a727184aa5731cac7.txt` 读到 |
| 脚本 | `scripts/indexnow.mjs`，`npm run indexnow -- <URL…>` 或 `npm run indexnow -- --sitemap` |
| 端点 | `POST https://api.indexnow.org/indexnow`（Bing / Yandex / Seznam 共用） |
| 失败策略 | 只 warn，退出码恒为 0——ping 失败绝不能让发文流水线红掉 |

用法：

```
npm run indexnow -- https://zhongsai-steelstructure.com/en/blog/新文章/
npm run indexnow -- --sitemap          # 提交 dist/sitemap*.xml 里的全部 URL
npm run indexnow -- --sitemap --dry    # 只打印 payload，不真发
```

注意：

- `keyLocation` 必须真的可访问且内容等于 key，否则 Bing 返回 403 且**静默不收录**。
- **部署后立刻 ping 会偶发 403**：key 文件还没传到 IndexNow 取数所在的边缘节点。脚本现对 403/5xx 自动退避重试 3 次（20s / 40s）；2026-12-14 实测首次 403、约 5 秒后同批次 372 条返回 200。仍建议部署后等 30–60 秒再 ping。
- 换域名或改 key 时两处必须同步改。
