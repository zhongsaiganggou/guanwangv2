# 2026-12-22 周二 Tier C 目录回查与新目录探测

- 轮次：周二 Tier C 目录回查 + 1 个未记录过的免费自助目录探测（SOP §8.1）。
- 本轮新增外链 **0 条**；未登录任何平台、未注册账号、未提交任何表单、未触碰人机验证/验证码。
- 执行环境：client:1044603:1395744648732007（本机 Windows）。
- 方法：`curl.exe 8.21`（Schannel，桌面 Chrome UA，HTTP GET 跟随重定向）回读 HTML，解析 `title` / `meta robots` / `link canonical` / 官网链接 `rel` / 正文文本。
- 原始记录：`http-check.json`。

## 一、落地页复核（本轮实测）

| 页面 | 状态 | 字节 | title | robots | canonical |
|---|---|---:|---|---|---|
| `https://zhongsai-steelstructure.com/en/` | 200 | 64,375 | ZhongSai Steel Structure \| Design, Fabrication & Export | index, follow | 自身 |
| `https://zhongsai-steelstructure.com/zh/` | 200 | 63,174 | 中赛钢构｜钢结构设计、深化、制造与出口交付 | index, follow | 自身 |

## 二、目录条目回查

| # | 渠道 | 本轮状态 | 事实 | 处置 |
|---|---|---|---|---|
| 6 | Hotfrog | **404** | 公开公司页第 8 次 404（11-27、12-01、12-04、12-06、12-08、12-15、12-20、12-22），页面标题 `404 \| Not Found - Hotfrog US Business Directory`；后台仍 Pending | 维持低频观察；60 天窗口约至 2027-01-19，到期仍无公开页则按平台未收录关闭；不重复提交 |
| 7 | Yellow Pages UAE | 200，仍无我方条目 | `/uae/zhongsai` 200（197,451 字节），`index, follow`，canonical 自身；正文 `1 results for Zhongsai Suppliers In UAE`，唯一结果为 Timpex Global General Trading；页面内唯一含 `zhongsai` 的 href 是它自己的 canonical | 维持待审核；不把路由页当已上线 |
| 8 | go4WorldBusiness | 首页 200 | 未登录、未触碰人机验证；无公开条目 URL 可回读 | 状态不变（人机验证卡点） |
| 13 | WhatLaunched | 无公开条目 | 首页 200；sitemap index 4 个子表：2000 + 2000 + 2000 + 1287 = **7,287** 条 URL（2026-12-08 为 6,911），`zhongsai` 命中 **0**；子表 lastmod 2026-12-21 | 继续等待（Pending，Launch date 2027-04-25） |
| 23 | NextGenTools | 无公开条目 | `?s=zhongsai` 200 但返回的是通用目录首页（客户端搜索），HTML 中 `zhongsai` 出现 0 次 | 仍 Airtable 人工审核，无公开页 |
| 28 | Link Centre | 200 / dofollow | profile 200（75,472 字节），`index, follow`，canonical 自身；2 条官网链接（`class="v2-listing-url"` 与页内第二条）均指向 `https://zhongsai-steelstructure.com`，**无 rel 属性（dofollow）** | 保留；仍是唯一可索引 dofollow 目录条目 |
| 25 | Telegraph | 连接失败 | `curl (28) Failed to connect to telegra.ph:443 after 21058 ms`；与 12-20 相同（代理 504 / 直连超时），本轮网络仍不可达 | 不据此判失效；待网络恢复后回读（上次确认 2026-12-06 为 200 + dofollow） |

## 三、LinkedIn 帖子与短链（顺带回读）

- #39 永久链接 `https://www.linkedin.com/feed/update/urn:li:share:7538072081113169920/` → **HTTP 451**，跳到 `https://www.linkedin.cn/incareer/home`（与 12-21 相同，属本机网络层拦截，不等于帖子失效）；#39 的 7 日存活回读仍未取得。
- 6 条 `lnkd.in` 短链全部 200：`gZXupjDg`（#39 EN）、`gxjM_zm5`（#39 ZH）、`gDvKAeQ2`（WhatsApp）、`gwsjXqT8`（#35）、`ghyfVMVf`（#33）、`gu4P7YzX`（#3）。

## 四、新目录探测：BuildMost（buildmost.com）

- 入口：`https://www.buildmost.com/` → 200（368,640 字节），title `BuildMost, O2O Platform for Real Estate, Engineering, Design, Building Materials and Furnishing Industry`。
- 供应商入驻页 `https://www.buildmost.com/settlement_product_supplier.html` → 200（97,786 字节）：面向 "product suppliers (factories)"，流程为 Sign Up → Complete Business Info → Upload Products → Quote。
- 注册页 `https://www.buildmost.com/register.html` → 200（92,244 字节），title `BuildMost- Free Register`；字段：手机号（带区号）、用户名、邮箱、邮箱/短信验证码（Get Code）、密码、确认密码、公司名、邀请码（选填）、协议勾选；另有微信 / 支付宝 / QQ / Google / Facebook 登录。
- 类目：首页服务类型含 `TYPE_DESIGN_STEEL_STRUCTURE`（Steel Structure Design，属设计服务）；商品类目展示的是 Hospitality、Bathroom、Stone & Tiles、Doors & Windows、MEPF、Lighting、Furniture；`prefab` 命中 0。
- 未做：未注册账号、未请求验证码、未提交表单、未触碰验证码。
- 评估：站点可达、注册免费，但注册依赖手机 + 邮箱验证码（OTP，不碰）；开放类目偏建材/装修，钢结构只以“设计服务”类型出现；公开供应商页是否带官网外链未证实。按 V2 口径行业相关性只算部分匹配、链接价值未证实，**本轮只登记不提交**，列为低优先级候选。

## 五、可达性初筛（仅看 HTTP 状态，未进入深度探测）

为选定本轮唯一探测对象，做了若干首页可达性检查，命中拒绝即止、未用浏览器绕过、未注册：

| 站点 | 结果 |
|---|---|
| tradekey.com | 403 Apache Forbidden（带完整浏览器请求头仍 403） |
| archiexpo.com | 403 挑战页 |
| structurae.net | 403 挑战页 |
| businesslist.my / businesslist.co.ke / businesslist.com.ng | 403；businesslist.com.my 域名不解析 |

以上仅登记，避免后续重复探测；403 不直接判死，待有可用浏览器会话时再由本人决定是否复核。

## 六、结论

- 本轮 0 新增外链、0 目录提交、0 账号注册。
- Hotfrog 第 8 次 404；UAE YP、WhatLaunched、NextGenTools 仍无公开页；Telegraph 网络不可达；LinkedIn 帖子网络 451（短链 200）。
- Link Centre dofollow profile 仍是唯一可索引的 dofollow 目录资产。
- 新候选 BuildMost 仅登记不提交。
- 待办：① Hotfrog 窗口 2027-01-19；② Telegraph 网络恢复后回读；③ 简书 #36 草稿等本人点发布；④ 本机 Chrome 登录 LinkedIn（账号密码 + OTP，本人操作）以恢复 Tier B 投放。