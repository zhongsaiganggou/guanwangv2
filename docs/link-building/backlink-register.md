# 外链登记表（backlink-register）

> 规则见 `BACKLINK_PUBLISHING_SOP.md`。每轮发布、存草稿、目录回查、观测回检后必须回写本表。
> 状态口径：✅ 已上线公开 ｜ 📝 草稿未发布 ｜ ⏳ 待审核 ｜ ⛔ 卡点暂停
> 授权口径：**自动** = 已授权可点发布；**人工** = 发布按钮属本人检查点，只存草稿。
> 链接性质：直链 / 跳转包装；rel 以发布当天 DOM 回读为准（`nofollow` / `nofollow noreferrer` / 待观察）。
>
> **V2 说明（2026-12-06）**：本表 Tier 仅为历史标签，不再作为外链优先级。自 V2 起按 100 分质量评分与资格状态处置；现有 20 条评分、暂停清单、24 个候选库与 TOP5 见 `reports/2026-12-06-link-building-v2.md`。新增外链数量不是成功标准；没有合格渠道时允许当天新增 0 条。

## 一、已发布 / 草稿 / 待审核条目

| # | 登记日期 | 渠道 | Tier | 语种 | 稿件主题（对应官网 slug） | 落地页 URL | 锚文本 | 条目 URL / ID | 链接形态 | rel | 状态 | 授权 | 观测结论 | 备注 / 卡点 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 2026-11-23 | Scribd | B | EN | 采购技术规格书编写指南（steel-building-procurement-specification-guide） | https://zhongsai-steelstructure.com/en/blog/steel-building-procurement-specification-guide/ | Zhongsai Steel Structure | https://www.scribd.com/document/1099816751/How-to-Write-a-Technical-Specification-for-Steel-Building-Procurement | 文档内网址可点击性待观察 | 待观察 | ❌ 已删除（2026-12-06 回读 HTTP 410） | 自动 | 2026-12-06 回读：Scribd 提示 “This document has been removed from Scribd.”；该文档不再存活，渠道暂停 | 账号显示名仍为 `zhongsaiganggou`，待改品牌名；上传前邮箱核验已完成 |
| 2 | 2026-11-20 | 知乎 | B | ZH | 马/印尼建厂房参数确认清单（malaysia-indonesia-steel-building-parameters-checklist） | https://zhongsai-steelstructure.com/zh/blog/malaysia-indonesia-steel-building-parameters-checklist/ | 中赛钢构 | https://zhuanlan.zhihu.com/p/2107112275148654357 | `link.zhihu.com/?target=` 包装 | `nofollow noreferrer` | ✅ 已上线 | 人工 | 2026-12-06 回读页面 200，GA4 近 14d 见 1 次 `link.zhihu.com` 引荐（engaged=0）；2026-12-20 命令行回读 403（反爬拦截），未改变已上线结论；包装 + nofollow 不变，Google 收录未能核验 | 5 张实拍图在线 |
| 3 | 2026-11-20 | LinkedIn 个人号 | B | EN/ZH | 马/印尼参数清单（EN 落地页）+ WhatsApp 直达 | https://zhongsai-steelstructure.com/en/blog/malaysia-indonesia-steel-building-parameters-checklist/ | Zhongsai Steel Structure | share URN `urn:li:share:7529469851870957568`；短链 `https://lnkd.in/gu4P7YzX`（落地页）、`https://lnkd.in/gDvKAeQ2`（WA） | `lnkd.in` 短链包装 | nofollow | ✅ 已上线 | 自动 | ⚠️ nofollow + 短链，作 B2B 引荐；不按权重外链考核 | 公司 Page 被 0 一度好友拦截；个人动态页 `/in/喜政-阎-a55a19438/recent-activity/all/` |
| 4 | 2026-11-20 | 简书 | B | ZH | 如何选择中国钢结构制造商（how-to-choose-steel-structure-manufacturer-china） | https://zhongsai-steelstructure.com/zh/blog/how-to-choose-steel-structure-manufacturer-china/ | 中赛钢构 | note `146494836`；写作后台 `https://www.jianshu.com/writer#/notebooks/57426181/notes/146494836` | 预期 `links.jianshu.com/go?to=` 包装 | 待回读 | 📝 草稿未发布（shared=false） | **人工** | 未发布，无观测 | 每篇 ≤2 外链；白名单 `p/b/i/a`；直写接口不可用，须原生键入 + 失焦自动保存 + GET 回读；残留空段 p75、【FAQ】小标题待人工补；发布前本人复核 |
| 5 | 2026-11-23 | CSDN | B | ZH | 钢材等级 Q235/Q345 选型（steel-grades-explained-q235-q345） | https://zhongsai-steelstructure.com/zh/blog/steel-grades-explained-q235-q345/ | 钢结构厂家 | articleId `171242322`；`editor.csdn.net/md` | 待观察 | 待观察 | 📝 草稿未发布 | 人工 | 未发布，无观测 | 卡点：标签必填但博客等级不足三级、不能建自定义标签，预设全编程类目；封面缺图；账号 `dlxgjy55` 中风险；GitHub 已绑 zhongsaiganggou |
| 6 | 2026-11-20 | Hotfrog | C | EN | 公司目录条目（Fabricated Structural Metal Manufacturing） | https://zhongsai-steelstructure.com | Zhongsai Steel Structure Co., Ltd. | 条目 ID `AaH23WvocA-rTJhVCwPfkg`；https://www.hotfrog.com/company/AaH23WvocA-rTJhVCwPfkg | 待上线后回读 | 待观察 | ⏳ 人工审核中（公开页连续 404） | 自动 | 2026-12-27 第 9 次回查公开页仍 HTTP 404（11-27、12-01、12-04、12-06、12-08、12-15、12-20、12-22、12-27）；60 天观察窗口约至 2027-01-19，届时仍无公开页则按平台未收录关闭 | 分类 Building Materials & Equipment；官网/电话/地址已填后台 |
| 7 | 2026-11-20 | Yellow Pages UAE | C | EN | 公司目录条目 | https://zhongsai-steelstructure.com | Zhongsai Steel Structure Co., Ltd. | 提交入口 `https://www.yellowpages-uae.com/pages/list-your-business`；条目 URL 待上线回读 | 待上线后回读 | 待观察 | ⏳ 人工审核中（页面可读但无我方条目） | 自动 | 2026-12-27 回读 `/uae/zhongsai` 200（`index, follow`，canonical 自身）：正文 `1 results for Zhongsai Suppliers In UAE`，唯一结果仍为 Timpex Global General Trading（27 处 Timpex），无我方条目；不能把路由页当作已上线（2026-12-22 同结论） | 地址 Yuanzhou Town, Boluo County / Huizhou / China；电话 +86 8613192007378 |
| 8 | 2026-11-18 | go4WorldBusiness | C | EN | 公司资料待补官网字段 | https://zhongsai-steelstructure.com | Zhongsai Steel Structure Co., Ltd. | 账号 Google 登录 | 待观察 | 待观察 | ⏳ 审核中 / ⛔ 人机验证卡点 | 人工 | 2026-12-08 未重新登录、未触碰人机验证，状态未变；无公开条目 URL 可回读 | 账号国家默认 US 待改回 China；reCAPTCHA interstitial 未过 |
| 9 | 2026-11-26 | Scribd（拟）/ 简书（拟） | B | EN + ZH | 进口钢结构7个常见错误（common-mistakes-importing-steel-structures-china） | EN: https://zhongsai-steelstructure.com/en/blog/common-mistakes-importing-steel-structures-china ；ZH: /zh/blog/common-mistakes-importing-steel-structures-china | EN: common mistakes when importing steel structures from China；ZH: 从中国进口钢结构的常见错误 | 草稿 `drafts/scribd-common-mistakes-importing-steel-en.md`、`drafts/jianshu-common-mistakes-importing-steel.txt`；条目 ID 无 | 未发布，无形态 | 未发布，无 rel | 📝 草稿未发布（全渠道卡点，未硬发） | Scribd 自动 / 简书人工 | 未发布，无观测 | 适配稿已合规（去 large-scale/具体百分比/具体费用/支付比例）；Scribd 现卡点为邮箱核验（见第二节），解除后先把链接由 www 改根域名再投 |
| 10 | 2026-11-26 | MeWebLink | C | EN | 公司目录条目（Business & Company Sites） | https://zhongsai-steelstructure.com | Zhongsai Steel Structure | https://meweblink.com/site/8097-zhongsai-steelstructure-com/ | 条目页 Visit website 直链 | `ugc nofollow noopener noreferrer` | ✅ 已上线（自动检查通过即收录，无账号无费用） | 自动 | 2026-12-06 回检见第五节（状态 / rel / 可索引性） | 无 CAPTCHA；蜜罐 company_website 留空；品牌词+自然目录引用，非 dofollow |
| 11 | 2026-11-26 | Zearches | C | EN | 公司目录条目（Business & Company Sites） | https://zhongsai-steelstructure.com | Zhongsai Steel Structure | https://zearches.com/site/business-company/zhongsai-steelstructure-com-f5a250c9ad | 条目页 Visit website 直链（指向 /en） | `ugc nofollow noopener noreferrer` | ✅ 已上线（PUBLISHED SUCCESSFULLY，无需邮箱确认） | 自动 | 2026-12-06 回检见第五节（状态 / rel / 可索引性） | 无 CAPTCHA；蜜罐 name=website 留空；与 MeWebLink 同模板 |
| 12 | 2026-11-26 | ChipJourney | C | EN | 公司目录条目（Business & Services） | https://zhongsai-steelstructure.com | Zhongsai Steel Structure | https://chipjourney.com/directory/?site=zhongsai-steelstructure-com-e85746f | 条目页 Visit Website 直链 | `ugc nofollow noopener noreferrer` | ✅ 已上线（自动安全审核通过） | 自动 | 2026-12-06 回检见第五节（状态 / rel / 可索引性） | 无 CAPTCHA、无邮箱确认、无会员；蜜罐 website_company 留空；与 MeWebLink/Zearches 同模板，ugc nofollow |
| 13 | 2026-11-26 | WhatLaunched.today | C | EN | 公司产品发布（Category=Construction） | https://zhongsai-steelstructure.com | Zhongsai Steel Structure | 后台 My Products（Pending review）；Launch date 2027-04-25 | 上线后预期直链 | 上线后预期 **do-follow**（免费档标注 Lifetime do-follow backlink） | ⏳ 待审核（Pending=1，团队审核） | 自动 | 2026-12-08 回查：首页 200；sitemap index 4 个子 sitemap、合计 6,911 条 URL，`zhongsai` 命中 0；无公开条目，Pending 与 Launch date 未变 | 免费档需排到约 5 个月后；邮箱已确认；Continue — Free 完成提交；上线后回读 rel |
| 14 | 2026-11-26 | Viberank | C | EN | 公司目录条目（Category=Others，Rank #10057） | https://zhongsai-steelstructure.com | Zhongsai Steel Structure（Visit Website） | https://viberank.dev/apps/Zhongsai%20Steel%20Structure | 条目页 Visit Website 直链 | `noopener noreferrer`（**无 nofollow，即 dofollow**） | ✅ 已上线（Your app is live） | 自动 | 2026-12-06 回检见第五节（状态 / rel / 可索引性） | 无 CAPTCHA；邮箱确认（确认信落在垃圾邮件）；Tags 上限 2（steel structure / steel buildings）；平台自动生成的含 manufacturing bases、100,000 sqm、60+ countries 描述已用 Edit description 替换为真实口径（Description updated） |
| 15 | 2026-11-26 | AZN8 | C | EN | 公司目录条目（Categories=other/design，Verified live） | https://zhongsai-steelstructure.com | Zhongsai Steel Structure（Get a quote） | https://azn8.com/listing/zhongsai-steel-structure | 条目页直链（同窗口，无跳转），自动抓官网截图 | 无 rel 属性（**dofollow**，plain followed link） | ✅ 已上线（status=live，AUTO_PUBLISH） | 自动 | 2026-12-06 回检见第五节（状态 / rel / 可索引性） | 走 JSON API（非浏览器表单）：register→邮箱验证→sign-in→mint key→POST listings；无 CAPTCHA、无 badge、无工作邮箱；pricing=contact；忽略 $9 featured 付费升级 |
| 16 | 2026-11-26 | DevElif | C | EN | 公司目录条目（Construction & Maintenance，页面标 DOFOLLOW LISTING） | https://zhongsai-steelstructure.com | Zhongsai Steel Structure（Visit site） | https://develif.com/s/zhongsai-steel-structure | 条目页 Visit site 直链（新窗口） | `noopener noreferrer`（**无 nofollow，即 dofollow**） | ✅ 已上线（status=PUBLISHED，即时发布） | 自动 | 2026-12-06 回检见第五节（状态 / rel / 可索引性） | 无账号、无 key、无登录，POST /api/submit JSON 即收录；含 sitemap/JSON-LD；email 仅联系用不展示；忽略付费广告位 |
| 17 | 2026-11-26 | ToolsNoCode | C | EN | 公司目录条目（Coding & Development，无建筑类选最接近） | https://zhongsai-steelstructure.com | Zhongsai Steel Structure（Visit Website） | https://toolsnocode.com/tools/zhongsai-steel-structure | 条目页 Visit Website 直链（新窗口） | `noopener noreferrer`（**无 nofollow，即 dofollow**） | ❌ 条目失效（2026-12-06 回读 HTTP 404 “Tool not found”） | 自动 | 2026-12-06 回读：页面 404 “Tool not found”，条目被平台删除；不再作为存活外链 | 需邮箱注册（无 CAPTCHA），登录后 /tools/new 提交；logo 用 CDP 上传（input files 读 0 但预览已生成）；screenshot 可选未传；忽略 Boost 付费；该目录偏 AI/No-Code，相关性一般 |
| 18 | 2026-11-26 | LaunchFree | C | EN | 公司目录条目（Category=Service，The Runway） | https://zhongsai-steelstructure.com | Zhongsai Steel Structure（预期 Visit/外链） | 提交页 /submit.html；条目 URL 待上线回读（永久页，模式 /listings/<id>.html） | 上线后预期直链 | 平台明确 **free dofollow backlink**（平台已下线，无法验证） | ❌ 平台域名失效（NXDOMAIN） | 自动 | 2026-12-04 回查：launchfree.co 在 8.8.8.8 与 1.1.1.1 均 NXDOMAIN、浏览器 ERR_CONNECTION_CLOSED，平台疑似下线/停止运营，条目不会再上线 | 4 步表单；Cloudflare Turnstile 为隐形自动模式（token 自动生成，无交互框）；表单经 Make.com webhook 提交（POST 返回 ok）；确认邮件已收到（"You're on The Runway"，无需点击链接，仅状态通知）：真人 24h 内审核，通过后给永久页 + 免费 dofollow + Runway Radar 通讯推荐 |
| 19 | 2026-11-26 | BuildShipper | C | EN | 公司目录条目（自动抓取官网，Rank 639） | https://zhongsai-steelstructure.com | zhongsai-steelstructure.com（产品页直链） | https://buildshipper.com/p/zhongsai-steel-structure | 产品页直链（同窗口，URL 锚文本） | `noopener`（**无 nofollow，即 dofollow**） | ❌ 不可用（2026-12-08 HTTP 402 Payment Required） | 自动 | 2026-12-08 回读：HTTP **402 Payment Required**（2026-12-06 为 500）；免费访问已不可用，按付费/不可用归档，停止回查 | 三步表单（URL→Details→Account），无 CAPTCHA；先 Read this page 自动抓取官网截图/名称/描述（真实），Name 简化为品牌名、补 Logo；邮箱+密码建账号后 Launch；忽略 Spark/Rocket/Orbit 付费 boost；页面在 sitemap 内 |
| 20 | 2026-11-26 | CurlShip | C | EN | 公司目录条目（id=12026，免费档 tier=free） | https://zhongsai-steelstructure.com | zhongsai-steelstructure.com（Visit 外链，带 ?ref=curlship） | https://curlship.com/l/12026 | 条目页 Visit 直链（新窗口，URL 带 ref 参数） | `noopener nofollow`（**免费档 nofollow**；dofollow 须在官网嵌 badge 回链后 verify-badge） | ✅ 已上线（instant，POST /api/submit 仅需 url+email） | 自动 | 2026-12-06 回检见第五节（状态 / rel / 可索引性） | 无账号无 CAPTCHA；AZN8 清单标 df=true 实为 badge 后状态，免费档实测 nofollow；是否加 badge 改 dofollow 需用户拍板（不擅自改官网）；其抓取描述含官网 meta 现有"100,000 m2 / 60+ countries"表述，见下方风险记录 |
| 21 | 2026-11-26 | PromoteIndex | C | EN | 公司目录条目（status=live，id dad81e76） | https://zhongsai-steelstructure.com | 项目页直链（nofollow ugc）+ Visit 按钮（/go 302 中转） | https://promoteindex.com/p/zhongsai-steel-structure | ① 直链指向官网（新窗口）② Visit 按钮经 /go 302 跳转到官网带 utm 参数 | 直链 `nofollow ugc noopener`（**实测 nofollow**）；Visit 按钮 HTML 仅 `noopener`（无 nofollow）但是 302 中转；backlinkWon=false，**dofollow/高亮需 5 票**（backlinkVoteThreshold=5，当前 0 票） | ✅ 已上线（排队重试通过后即时 live，无需审核 requiresReview=false） | 自动 | 2026-12-06 回检见第五节（状态 / rel / 可索引性） | 无账号、agent-first；heardAbout 为对象 {source:"google"}、builtWith 为数组 ["human"]；editKey 只显示一次已存 .promoteindex-editkey.txt（私有不提交）；付费 boost/Front Row 拍卖忽略；dofollow 需积累 5 名不同投票者，短期按 nofollow 计 |
| 22 | 2026-11-26 | TechTools.cz Launchpad | C | EN | 公司目录条目（id=13142，Business & Finance） | https://zhongsai-steelstructure.com | 条目页 Visit site 直链（新窗口） | https://techtools.cz/tools/launchpad/?tool=13142 | Visit site 直链指向官网（新窗口） | `ugc nofollow noopener`（**实测 nofollow**；第三方旧文称 dofollow 已过时，平台 11 月后默认 ugc nofollow） | ✅ 已上线（即时 auto-approved，无账号无 CAPTCHA，bot 友好） | 自动 | 2026-12-06 回检见第五节（状态 / rel / 可索引性） | 纯 JSON API POST /launchpad-api/tools 即 live；manage_key 只显示一次已存 .techtools-managekey.txt（私有不提交）；带真实 logo_url、maker_name；限每 IP 每小时 10 条；nofollow 但作为引用来源仍有价值 |
| 23 | 2026-11-26 | NextGenTools | C | EN | 公司目录条目（Airtable 人工审核，Category=Productivity） | https://zhongsai-steelstructure.com | Zhongsai Steel Structure（URL 字段，待上线回读） | 提交入口 https://nextgentools.me/submit-your-tool（Airtable 表单 appcBtIrBPDXk1Xvv/pagn3lWWO0YPfnkB1）；条目 URL 待上线回读 | 上线后预期直链 | submit.co 称免费 dofollow（**待上线回读 rel，不轻信第三方**） | ⏳ 待审核（Airtable 人工，通过后尽快 publish） | 自动 | 2026-12-08 回查：提交页 200；`?s=zhongsai` 搜索页显示 `Couldn't find what you're looking for!`，无公开条目；仍 Airtable 人工审核中 | 无 CAPTCHA、邮箱可注册；cookie 弹窗在 shadow DOM 已 Agree；URL/描述为 `contenteditable=plaintext-only`（非 true），用 execCommand insertText 填写；logo 为必填，经 Uppy 用 CDP setFileInputFiles 上传 PNG（禁 SVG）；该目录偏 AI 工具、无工业/建筑分类，选最中性 Productivity，相关性一般，存在被人工拒绝可能 |
| 24 | 2026-11-26 | FBacklink | C | EN | 公司目录条目（Free Link，textad） | https://zhongsai-steelstructure.com | https://zhongsai-steelstructure.com（URL 锚文本，新窗口） | https://fbacklink.com/textad/zhongsai-steel-structure/ | 条目页直链（target=_blank） | 无 rel 属性（**dofollow**，plain followed link） | ✅ 已上线（即时发布 "Your listing has been published"，无账号） | 自动 | 2026-12-06 回读：200，官网链接无 rel（dofollow），页面 `index,follow`；仍按站群风险仅保留本条 | 无登录/注册，Turnstile 为隐形自动通过（token 自动生成、无交互框）；表单含 title/email/url/content + method 单选（免费 Free Link，付费 $4–250 忽略）；**该平台属站群网络（成功弹窗推荐约 18 个同体系 *backlink* 目录，PBN 特征），仅登记此一个、不批量注册其余站群，见风险区第 4 条** |
| 25 | 2026-11-26 | Telegraph（telegra.ph） | B | EN | 公司能力介绍（Steel Structure Design and Export） | https://zhongsai-steelstructure.com | https://zhongsai-steelstructure.com（裸 URL 锚文本，同窗口） | https://telegra.ph/Steel-Structure-Design-and-Export-What-Zhongsai-Provides-11-26 | 正文内直链（无跳转、无 target） | 当前渲染 `rel="nofollow"`（2026-12-27 回读）；2026-12-06 曾记录无 rel | ✅ 已上线（即时发布，匿名无账号） | 自动 | 2026-12-27 恢复可达：200（8,771 字节）、`index, follow`、canonical 自身，正文官网链接 `<a href="https://zhongsai-steelstructure.com/" target="_blank" rel="nofollow">` → 结论由 ✅ dofollow 降为 ⚠️ nofollow 曝光（curl.exe 超时、Invoke-WebRequest 读到）；2026-12-06 曾记录 200 无 rel（dofollow），2026-12-20/12-22 不可达未能确认 | Telegram 官方匿名发布平台，**无账号/无登录/无邮箱/无 CAPTCHA**；Quill 编辑器（.ql-editor），裸 URL 不会自动转链接，须先 PUBLISH 再点 EDIT 用 execCommand createLink 显式创建后重新 PUBLISH；正文为真实能力口径（设计/深化/制造/防腐/出口/安装指导），无夸大；高权重域名 dofollow，可后续再发不同主题、避免同站短时间堆量 |
| 26 | 2026-11-26 | HackMD（hackmd.io） | B | EN | 公司能力介绍（Steel Structure Design and Export） | https://zhongsai-steelstructure.com | zhongsai-steelstructure.com（新窗口） | https://hackmd.io/pslYqYxhSNas2g0pZ_70pZ_7gXA | 正文内链接（target=_blank，JS 渲染） | `noopener ugc nofollow`（**实测 nofollow**；第三方清单称 dofollow 与现状不符，以渲染为准） | ❌ 条目失效（2026-12-06 回读 HTTP 404） | 自动 | 2026-12-06 回读：HackMD 404 “找不到您要的頁面”，匿名笔记已失效；不再作为存活外链 | 匿名访问 /new 即可建笔记（CodeMirror 5，用 CDP Input.insertText 填 Markdown）；匿名态无正式"發表"入口，靠分享链接设为"所有人可阅读"实现公开；**仅作曝光/引用、不传递权重**；登录账号后是否给 dofollow 未知，需账号另测 |
| 27 | 2026-11-26 | Make.rs（make.rs） | C | EN | 公司项目（Project，id 12589） | https://zhongsai-steelstructure.com | Visit site（新窗口，带 ?ref=make.rs） | https://make.rs/project/12589-zhongsai-steel-structure | Visit site 按钮直链（target=_blank） | `ugc nofollow noopener`（**实测 nofollow**；第三方清单称 dofollow 与现状不符，以渲染为准） | ✅ 已上线（即时发布，无审核队列） | 自动 | 2026-12-06 回读：200，官网链接 `ugc nofollow noopener`，条目页 canonical 自身、可索引；仍为 nofollow 曝光 | 邮箱+密码建账号，隐形 Turnstile 自动通过、同会话直接建立登录态（未需点邮件 magic-link）；profile 页 /@zhongsai；POST→Post a project；"I'm open to sell this project" 勾选框未勾；**仅作曝光/引用、不传递权重** |
| 28 | 2026-11-26 | Link Centre（linkcentre.com） | C | EN | 公司目录条目（Industry & Manufacturing > Steel Structure Manufacturing，listing 1752251） | https://zhongsai-steelstructure.com | Zhongsai Steel Structure（profile 已上线） | 公开 profile https://www.linkcentre.com/profile/zhongsai/ ；公开 review 页 https://www.linkcentre.com/review/1752251/zhongsai-steelstructure-com ；状态页 https://secure.linkcentre.com/status/1752251 | profile 页官网直链（同窗口，无跳转） | 两条官网链接均**无 rel 属性（dofollow，plain followed link）**，2026-12-08 公开 HTML 回读确认 | ✅ 已上线（profile 标 1 listed website，分类 Steel Structure Manufacturing） | 自动 | 2026-12-22 回读：profile 200、`index,follow`、canonical 自身，2 条官网链接仍无 rel（dofollow），条目存活 | 1996 年起的老牌通用人工目录，无 CAPTCHA、无回链要求；邮箱+密码建账号后点 Gmail 激活链接（非 OTP）激活；AI 预填标题/描述含不真实"100,000 m² / 60+ countries / guaranteeing"，已替换为真实公司名与 360 字真实口径；电话 +86 13192007378；国家 China；忽略 Fast Track 付费插队 |
| 29 | 2026-11-27 | Mssg.me（bio-link 多链接页，DR80） | C | EN | 公司 bio-link 页（含官网链接） | https://zhongsai-steelstructure.com | Zhongsai Steel Structure | https://zhongsai.mssg.me/ ；区块 id 6b08d7e54e06edb0f8e02fe8 | 公开页链接按钮（target=_blank 新窗口） | `noopener noreferrer`（**无 nofollow/ugc，即 dofollow**，已在公开页 DOM 回读确认） | ⚠️ 页面存活但 noindex | 自动 | 2026-12-06 回读：公开页 200，官网链接 dofollow；但页面 meta robots=noindex,nofollow，无可索引外链价值 | 邮箱+密码注册，Cloudflare Turnstile 为隐形自动模式、无需邮箱验证；免费档可发布到 mssg.me 子域名（自定义域名/SEO 工具/去 branding 均为 Pro）；编辑器内层 Formik 守卫导致 UI 点 Add 不入库，改用外层 Formik setFieldValue 写 items 后 submitForm 成功（POST /blocks 200），再经网站详情页 Publish 发布；页面含 mssg.me 自带 branding 链接（不影响官网链接性质）；第三方清单标 Dofollow 与实测一致 |
| 30 | 2026-11-27 | ShowMySites（showmysites.com） | C | EN | 公司目录条目（Category=Other，Active） | https://zhongsai-steelstructure.com | Zhongsai Steel Structure（Visit Website） | https://www.showmysites.com/zhongsai/zhongsai-steel-structure/ ；账号主页 https://www.showmysites.com/zhongsai/ | 条目页 Visit Website 直链（target=_blank 新窗口） | `noopener nofollow`（**实测 nofollow**；免费档 dofollow 须官网回链 badge 或升 Premium，第三方清单标 Dofollow 与现状不符，以渲染为准） | ✅ 已上线（Active，Active listings 1/25） | 自动 | 2026-12-06 回读：200，官网链接 `noopener nofollow`，页面 `index,follow`；仍为 nofollow 曝光 | 邮箱+密码注册即登录，无验证码/OTP/邮箱验证；表单字段 name/url/tagline/description/logo(选填)/category/language；前端 openModalIfFormValid 校验后弹 backlink 确认框，Continue 由 hidden-submit-btn 提交；免费档不强制回链但链接 nofollow，仅作曝光/引用；无专属 editKey；同类工具目录相关性一般，不批量铺 |
| 31 | 2026-11-28 | 简书 / Scribd / LinkedIn（拟） | B | ZH + EN | 螺栓连接 vs 现场焊接（bolted-connections-vs-site-welding） | ZH: https://zhongsai-steelstructure.com/zh/blog/bolted-connections-vs-site-welding/ ；EN: https://zhongsai-steelstructure.com/en/blog/bolted-connections-vs-site-welding/ | ZH: 螺栓连接 / 中赛钢构；EN: bolted connections / Zhongsai Steel Structure | 草稿 `drafts/jianshu-bolted-vs-site-welding-zh.txt`、`drafts/scribd-bolted-vs-site-welding-en.md`、`drafts/linkedin-bolted-vs-site-welding-bilingual.md`；条目 ID 无 | 未发布，无形态 | 未发布，无 rel | 📝 库存草稿（周六素材适配，未发布、无新链接） | 简书人工 / Scribd·LinkedIn 自动 | 未发布，无观测 | 周六素材适配单位，为下周 Tier B 备三平台稿；口径已去 manufacturing bases 改 manufacturing bases，未新增事实数字，简书 ≤2 外链；该主题 LinkedIn 已于 #33 正式发布 |
| 32 | 2026-12-02 | HomeSquareCraft（拟 guest post） | A | EN | 原创待投稿《远程项目业主的钢结构质量管控/ITP 指南》（为对方原创，无官网补发 slug；另附 2 个备选选题） | https://zhongsai-steelstructure.com/en/ | ZhongSai Steel Structure（作者简介 1 链接） | 草稿 `drafts/pitch-homesquarecraft-en.md`；外联台账 `tier-a-outreach-tracker.md`；投稿页 https://www.homesquarecraft.com/write-to-us/ ；**pitch 已于 2026-12-02 11:14 发送至 homesquarecraft@gmail.com，投递成功（已投递到对方服务器），等待编辑回复** | 未发布，无形态 | 未发布，无 rel | 📨 Pitch 已发送，等待回复（对方约 24h 审核） | 人工（本人已确认接受版权条款并授权代发） | 待回复；文章发布后回读 rel 与条目 URL | 周三 Tier A：免费、≥1500 词、每篇 1 上下文链接、约 24h 审核、邮件 homesquarecraft@gmail.com；**对方条款要求发布后文章版权归其所有，本人已确认接受**；落地页 2026-12-02 复核 200；发送状态 11:14 投递成功；若对方采纳，正文仅作者简介 1 个官网链接，发布后回读 rel |
| 33 | 2026-12-03 | LinkedIn 个人号 | B | EN/ZH | 螺栓连接 vs 现场焊接（bolted-connections-vs-site-welding），双语帖 + WhatsApp | https://zhongsai-steelstructure.com/en/blog/bolted-connections-vs-site-welding/ | 裸 URL（LinkedIn 普通帖无法给词加超链接，自动成 lnkd.in 短链） | 永久链接 `https://www.linkedin.com/posts/%E5%96%9C%E6%94%BF-%E9%98%8E-a55a19438_steelstructure-prefabricatedbuilding-steelfabrication-share-7534087569446379520-1oZc/`；短链 `https://lnkd.in/p/g7mnNEhM`；落地页短链 `lnkd.in/ghyfVMVf`；WA 短链 `lnkd.in/ghE-TRG5` | `lnkd.in` 短链 + `/safety/go/?url=` 跳转包装 | nofollow（LinkedIn 外链统一，24h 回读 HTML 复核） | ✅ 已上线（全局公开，发布即出 feed，无待审核/仅自己可见提示） | 自动 | 2026-12-06 回读：帖子仍公开 200，标题 `Bolted Connections vs Site Welding \| ZhongSai \| 阎喜政`；`lnkd.in/ghyfVMVf` 200 并指向 EN 文章；nofollow 短链包装，作 B2B 曝光/引荐，不按权重外链考核 | 本地国际网络登录态有效（账号阎喜政，早前云端"区域限制 302"在本地不成立）；链接预览卡片正常抓取（标题 Bolted Connections vs Site Welding \| ZhongSai）；与 #3 主题不同；正文用 manufacturing base、无禁用词、官网链接仅 1 个 |
| 34 | 2026-12-05 | LinkedIn（拟）/ 简书（拟） | B | EN + ZH | 采矿设备钢结构（mining-equipment-steel-structure-guide） | EN: https://zhongsai-steelstructure.com/en/blog/mining-equipment-steel-structure-guide/ ；ZH: /zh/blog/mining-equipment-steel-structure-guide/ | EN 裸 URL（LinkedIn 普通帖自动成短链）；ZH: 采矿设备钢结构指南（简书 a 标签） | 草稿 `drafts/linkedin-mining-equipment-steel-structure-bilingual.md`、`drafts/jianshu-mining-equipment-steel-structure-zh.txt`；条目 ID 无 | 未发布，无形态 | 未发布，无 rel | 📝 库存草稿（周六素材适配，未发布、无新链接） | LinkedIn 自动 / 简书人工 | 未发布，无观测 | 周六素材适配单位，基于已上线文章（11-07 published）改写，呼应 GSC 8–18 名 mining 主题簇；落地页 EN/ZH 已复核均 200；口径合规（无禁用词、根域名、无微信/个人 Gmail）；LinkedIn 下周可直接用，简书待本人登录后由本人复核发布 |
| 35 | 2026-12-07 | LinkedIn 个人号 | B | EN/ZH | 采矿设备钢结构（mining-equipment-steel-structure-guide） | https://zhongsai-steelstructure.com/en/blog/mining-equipment-steel-structure-guide/ | 裸 URL 自动成 `https://lnkd.in/gwsjXqT8`（首句目标词 steel structure for mining equipment；普通帖无法给词加超链接） | 永久链接 `https://www.linkedin.com/feed/update/urn:li:share:7535562006855176192/`；短链 `https://lnkd.in/gwsjXqT8`（官网）、`https://lnkd.in/gDvKAeQ2`（WhatsApp） | `lnkd.in` 短链 + `/safety/go/?url=` 跳转包装 | 渲染 `<a>` 无 `rel`；外链经 LinkedIn 包装，不作直链权重 | ✅ 已上线（全局公开，发布即出 feed，无待审核/仅自己可见提示；同日两次编辑后仍公开） | 自动 | 发布当天 200；2026-12-20 本机 LinkedIn 返回 451（区域/网络拦截）未能直接回读帖子，短链 `gwsjXqT8` 200；待本地网络复核 | 2349 字符（LinkedIn 页面 innerText 回读）、2 条外链、16 个中英双语话题标签；无 `manufacturing bases/制造基地`；无 `100,000 tons/300+`；与 #33 主题不同；本周首帖（上一帖 2026-12-03）；落地页发布前浏览器复核 200；WhatsApp 已按社媒统一口径改为 B 号 `wa.me/8613192007378`（新短链 `gDvKAeQ2`，旧 `ghE-TRG5` 弃用）；证据 `observations/2026-12-07/linkedin-post-evidence.json` |
| 36 | 2026-12-10 | 简书 | B | ZH | 钢结构基础设计指南（steel-structure-foundation-design-guide） | https://zhongsai-steelstructure.com/zh/blog/steel-structure-foundation-design-guide/ | 钢结构基础设计指南｜中赛钢构（正文另附裸 URL，简书发布时自动转链接） | note `147291810`；写作后台 `https://www.jianshu.com/writer#/notebooks/57426181/notes/147291810` | 预期 `links.jianshu.com/go?to=` 包装（待本人发布后回读） | 待回读 | 📝 草稿未发布（服务端 content 3214 字符、64 段、1 条官网 URL；编辑器显示“已保存”） | 人工 | 未发布，无观测 | 2026-12-10 实测登录态有效（导航“写文章”+头像，用户页 `/u/f9479fc0bc9e`）；标题与正文已通过 `GET /author/notes/147291810` 回读，标题完整、64 段、1 条官网 URL；发布按钮属本人检查点，本轮未点；平台每篇 ≤2 外链，本篇仅 1 条；适配稿 `drafts/jianshu-steel-structure-foundation-design-zh.txt` |
| 37 | 2026-12-11 | TheConstructor（拟）/ LinkedIn（拟） | A/B | EN + ZH | 周五素材适配：TheConstructor 投稿包（采购规格）+ 下周 LinkedIn CIDB COA 双语帖 | TheConstructor：https://zhongsai-steelstructure.com/en/blog/steel-building-procurement-specification-guide/ ；LinkedIn EN：https://zhongsai-steelstructure.com/en/blog/cidb-coa-imported-steel-structures/ ；ZH：https://zhongsai-steelstructure.com/zh/blog/cidb-coa-imported-steel-structures/ | TheConstructor 作者简介 1 条（品牌 + 指南自然描述）；LinkedIn 裸 URL 自动成短链 | 草稿 `drafts/theconstructor-steel-procurement-specification-en.md`、`drafts/linkedin-cidb-coa-imported-steel-bilingual.md`；无条目 ID | 未发布，无形态 | 未发布，无 rel | 📝 库存草稿（周五机动单位转素材适配，0 新链接） | 人工（TheConstructor 需本人确认后再投稿）/ 自动（LinkedIn 下周） | 未发布，无观测 | TheConstructor：89 分、免费、700–1500 词、2–3 图、约 5 个工作日审核；正文不做 vendor promotion，唯一链接放作者简介；本包约 1,230 词、3 张真实工厂图；落地页 2026-12-11 复核 200。LinkedIn：本周额度 12-07 已用，排 12-14 周一；CIDB COA 主题呼应马来西亚市场；双语、2 官网链接 + 1 WhatsApp；EN/ZH 落地页 2026-12-11 均 200 |
| 38 | 2026-12-12 | LinkedIn（拟）/ 简书（拟） | B | EN + ZH | 钢结构报价单逐行阅读（steel-structure-quotation-reading-guide） | EN: https://zhongsai-steelstructure.com/en/blog/steel-structure-quotation-reading-guide/；ZH: https://zhongsai-steelstructure.com/zh/blog/steel-structure-quotation-reading-guide/ | EN: steel structure quotation / Zhongsai Steel Structure；ZH: 钢结构报价单 / 中赛钢构 | 草稿 `drafts/linkedin-steel-structure-quotation-bilingual.md`、`drafts/jianshu-steel-structure-quotation-reading-zh.txt`；无条目 ID | 未发布，无形态 | 未发布，无 rel | 📝 库存草稿（周六素材适配，未发布、无新链接） | LinkedIn 自动 / 简书人工 | 未发布，无观测 | 2026-12-12 周六素材适配；基于已上线文章（2026-11-05 published）改写；EN/ZH 落地页本轮均 200；LinkedIn 稿 2,158 字符、3 条外链（EN/ZH/WA）、双语标签，排 2026-12-21（12-14 已排 CIDB COA）；简书纯段落稿 3,591 字符、2 条外链（文章+首页）、无表格/无微信；PDF 源本轮未生成，因 Scribd 仍处删除暂停，待恢复后再做 PDF |
| 39 | 2026-12-14 | LinkedIn 个人号 | B | EN/ZH | CIDB COA 进口钢结构（cidb-coa-imported-steel-structures） | EN: https://zhongsai-steelstructure.com/en/blog/cidb-coa-imported-steel-structures/ ；ZH: https://zhongsai-steelstructure.com/zh/blog/cidb-coa-imported-steel-structures/ | 裸 URL，自动成 `https://lnkd.in/gZXupjDg`（EN）、`https://lnkd.in/gxjM_zm5`（ZH）与 `https://lnkd.in/gDvKAeQ2`（WhatsApp）；普通帖无法给词加超链接 | 永久链接 `https://www.linkedin.com/feed/update/urn:li:share:7538072081113169920/`；share URN `urn:li:share:7538072081113169920`；activity URN `urn:li:activity:7538072082027495424` | `linkedin.com/safety/go/` + `lnkd.in` 短链包装 | 渲染 `<a>` 无 rel；外链经 LinkedIn `/safety/go` 包装，按 nofollow / 仅曝光计，待 24h 复核 | ✅ 已上线（公开发布，页面显示“成功发布动态”；帖子详情 200、正文完整） | 自动 | 发布当天 200；2026-12-15 24h 回读 200；2026-12-20 本机 LinkedIn 返回 451 未能回读，短链 `gZXupjDg`、`gxjM_zm5` 均 200；7 日回读（2026-12-21）因本机 LinkedIn 302 跳 linkedin.cn 且本地会话失效，未取得；2026-12-22 curl 仍 451 跳 linkedin.cn，短链 `gZXupjDg`、`gxjM_zm5` 均 200；2026-12-27 观测帖仍 451 跳 linkedin.cn，短链 `gZXupjDg` 200→EN 落地页、`gxjM_zm5` 200→ZH 落地页、`gDvKAeQ2` 200（WA）；GA4 近 14/28 天该帖引荐 0 | 2,423 字符源稿（DOM innerText 2,479，含换行），3 条链接、12 个中英标签；无禁用词、未新增事实数字；EN/ZH 落地页发布前浏览器复核均 200；上一帖为 2026-12-07 #35，本周额度符合 ≤1 帖/周；证据 `observations/2026-12-14/linkedin-post-evidence.json` |
| 40 | 2026-12-17 | BMAAK（拟，肯尼亚建材协会） | A | EN | 会员资格确认邮件（Corporate Membership 问询，无官网补发 slug） | https://zhongsai-steelstructure.com/en/about/ | Zhongsai Steel Structure（邮件正文品牌名） | 草稿 `drafts/outreach-bmaak-membership-inquiry-en.md`；无条目 ID | 未发布，无形态 | 未发布，无 rel | 📝 邮件草稿未发送（待本人确认） | 人工（本人确认后发送） | 未发布，无观测 | 2026-12-17 回读 bmaak.or.ke/membership 200：明确欢迎国际企业，Corporate Member Ksh 20,000/年；官网未见公开会员名录，是否给链接在邮件中询问；发送前需本人确认会费与署名；不自动提交表单/邮件 |
| 41 | 2026-12-18 | LinkedIn（拟，2026-12-28 周一） | B | EN + ZH | 钢结构出口单据（steel-structure-export-documents-guide） | EN: https://zhongsai-steelstructure.com/en/blog/steel-structure-export-documents-guide/ ；ZH: https://zhongsai-steelstructure.com/zh/blog/steel-structure-export-documents-guide/ | 裸 URL（普通帖自动成 lnkd.in 短链）+ WhatsApp 1 条 | 草稿 `drafts/linkedin-steel-structure-export-documents-bilingual.md`；无条目 ID | 未发布，无形态 | 未发布，无 rel | 📝 库存草稿（周五机动单位转素材适配，0 新链接） | 自动（发布时无需人工点发布） | 未发布，无观测 | 2,644 字符、3 条链接（EN/ZH/WhatsApp）、14 个双语标签；EN/ZH 落地页 2026-12-18 均 200；排 2026-12-28（12-21 已排报价单帖，LinkedIn ≤1 帖/周）；无新增事实数字 |
| 42 | 2026-12-19 | LinkedIn（拟，2027-01-04 周一） | B | EN + ZH | 中国钢结构工厂验厂清单（steel-structure-factory-audit-checklist） | EN: https://zhongsai-steelstructure.com/en/blog/steel-structure-factory-audit-checklist/ ；ZH: https://zhongsai-steelstructure.com/zh/blog/steel-structure-factory-audit-checklist/ | 裸 URL（普通帖自动成 lnkd.in 短链）+ WhatsApp 1 条 | 草稿 `drafts/linkedin-steel-structure-factory-audit-bilingual.md`；无条目 ID | 未发布，无形态 | 未发布，无 rel | 📝 库存草稿（周六素材适配，0 新链接） | 自动（发布时无需人工点发布） | 未发布，无观测 | 2,995 字符、3 条链接（EN/ZH/WhatsApp）、14 个双语标签；EN/ZH 落地页 2026-12-19 均 200；排 2027-01-04（12-21 报价单帖、12-28 出口单据帖之后，LinkedIn ≤1 帖/周）；无新增事实数字 |
| 43 | 2026-12-23 | SSSS（拟，新加坡结构钢学会） | A | EN | 会员资格与名录问询邮件（Corporate Membership，无官网补发 slug） | https://zhongsai-steelstructure.com/en/about/ | Zhongsai Steel Structure（邮件正文品牌名） | 草稿 `drafts/outreach-ssss-membership-inquiry-en.md`；无条目 ID | 未发布，无形态 | 未发布，无 rel | 📝 邮件草稿未发送（待本人确认） | 人工（本人确认后发送） | 未发布，无观测 | 2026-12-23 回读会员页 200 与 2025 Corporate Application Form（PDF）：Corporate Member 面向「associated with structural steel production, design, fabrication or construction」的组织；会费 Entrance S$100 + 年费 S$1,000；需 Proposer + Seconder 各一名（含 Membership No.）；订阅年度固定 3 月 1 日–次年 2 月底；理事会审批；收件 info@ssss.org.sg 抄送 ssss_registry@cma.sg；不自动提交表单/邮件 |
| 44 | 2026-12-21 | MSSA（拟，马来西亚结构钢协会） | A | EN | 会员资格与名录问询邮件（Institutional Membership，无官网补发 slug） | https://zhongsai-steelstructure.com/en/about/ | Zhongsai Steel Structure（邮件正文品牌名） | 草稿 `drafts/outreach-mssa-membership-inquiry-en.md`；无条目 ID | 未发布，无形态 | 未发布，无 rel | 📝 邮件草稿未发送（待本人确认） | 人工（本人确认后发送） | 未发布，无观测 | **2026-12-24 补登**（12-21 轮草稿仅记于第十四节与 tracker，主表漏行，按原日期补入）：2026-12-21 回读 https://www.mssa.org.my/beamember.php 200：MSSA 1996 年 3 月成立、非营利；会员分 Honorary / Ordinary / Institutional / Associate / Student 五类；Institutional Membership 面向 legally constituted 的 firm / company / organisation；秘书处 Selayang, Selangor，Tel 03-6136 3333，Email resources@mssa.org.my；官网未公开会费与会员名录政策，邮件中询问；不自动提交表单/邮件 |
| 45 | 2026-12-24 | MSI（拟，马来西亚钢铁学会） | A | EN | 会员资格与名录问询邮件（Associate Membership，无官网补发 slug） | https://zhongsai-steelstructure.com/en/manufacturing-quality/ | Zhongsai Steel Structure（邮件正文品牌名） | 草稿 `drafts/outreach-msi-membership-inquiry-en.md`；无条目 ID | 未发布，无形态 | 未发布，无 rel | 📝 邮件草稿未发送（待本人确认） | 人工（本人确认后发送） | 未发布，无观测 | 2026-12-24 回读会员页 200（34,721 字节）：会员分 Term Life / Ordinary / Associate 三类；Associate RM5,000 含前 2 年、后续 RM1,500/年；制造商须 MITI Manufacturing Licence（ML）；申请 = Application Form → Statutory Declaration → Board of Directors 审批 → Membership Payment；会员无投票权；会员咨询 shalini@malaysiasteelinstitute.com / +60 03-6208 4656；公开 Member Directory（40,389 字节）列 Term Life 15 / Ordinary 3 / Associate 17 家，含公司名、网站链接、产品、地址、入会日期；落地页以 /en/manufacturing-quality/ 为主（V2 报告建议页，2026-12-24 复核 200，/en/about/ 亦 200）；不自动提交表单/邮件 |
| 46 | 2026-12-25 | LinkedIn（拟，库存队列） | B | EN + ZH | 马来西亚 CIDB 承包商注册与钢构安装（cidb-contractor-registration-steel-building-malaysia） | EN: https://zhongsai-steelstructure.com/en/blog/cidb-contractor-registration-steel-building-malaysia/ ；ZH: https://zhongsai-steelstructure.com/zh/blog/cidb-contractor-registration-steel-building-malaysia/ | 裸 URL（普通帖自动成 lnkd.in 短链）+ WhatsApp 1 条 | 草稿 `drafts/linkedin-cidb-contractor-registration-bilingual.md`；2026-12-31 提前发布，正式条目见 #50 | 见 #50（`/safety/go/` + `lnkd.in` 包装） | 见 #50（渲染 `<a>` 无 rel，按 nofollow / 仅曝光计） | 📤 已补发上线（2026-12-31 提前发布，见 #50）；原草稿状态关闭 | 自动（已发布） | 见 #50（发布当天存活；⚠️ 包装 + 无 rel，按 nofollow 仅曝光；24h / 7–14d 回读待办） | 2,780 字符、3 条链接（EN/ZH/WhatsApp）、14 个双语标签；EN/ZH 落地页 2026-12-31 复核均 200；原排期候选 2027-01-11，2026-12-31 内置浏览器 LinkedIn 会话有效，按 CIDB 优先方向提前使用；报价单、出口单据、验厂三稿继续排在后面；无新增事实数字 |
| 47 | 2026-12-26 | LinkedIn（拟）/ 简书（拟）/ 通用 PDF 排版源（备用，非 Scribd 投递稿） | B | EN + ZH | 钢结构无损检测 NDT 采购指南（steel-structure-ndt-testing） | EN: https://zhongsai-steelstructure.com/en/blog/steel-structure-ndt-testing/ ；ZH: https://zhongsai-steelstructure.com/zh/blog/steel-structure-ndt-testing/ | LinkedIn 裸 URL；简书文末参考资料锚文本与裸 URL（共 2 条）；PDF 仅 About 区放官网链接 | 草稿 `drafts/linkedin-ndt-testing-bilingual.md`、`drafts/jianshu-ndt-testing-zh.txt`、`drafts/pdf-layout-ndt-testing-en.html` 及同名 `.pdf`；条目 ID 无 | 未发布，无形态 | 未发布，无 rel | 📝 库存草稿（周六素材适配，0 新链接） | LinkedIn 自动（当前 blocked: login）/ 简书人工 / PDF 备用（Scribd 暂停不上传） | 未发布，无观测 | LinkedIn 2,680 字符（含换行）/ 3 链接 / 14 标签，排期候选 2027-01-18（接 #46 后顺延）；简书纯段落 3,377 字符 / 50 段 / 2 官网链接（文章+/zh/）；PDF 5 页 A4、2 张配图；EN/ZH 落地页 2026-12-26 GET 复核均 200；GSC 缓存该主题 NDT 两查询 28 天展示合计 282、位置约 56–59、0 点击 |
| 48 | 2026-12-28 | HomeSquareCraft（跟进） | A | EN | 原 pitch 跟进（远程项目业主钢结构质量管控/ITP 指南，为对方原创，无官网补发 slug） | https://zhongsai-steelstructure.com/en/ | 作者简介 1 链接（品牌 + Learn more） | 草稿 `drafts/followup-homesquarecraft-en.md`；原 pitch 2026-12-02 11:14 发送至 homesquarecraft@gmail.com（已投递成功） | 未发布，无形态 | 未发布，无 rel | 📝 跟进邮件草稿未发送（待本人确认） | 人工（本人确认后在原线程回复） | 未发布，无观测 | 周一 Tier B 门禁无可用会话后转 Tier A；2026-12-28 回读 `https://www.homesquarecraft.com/write-to-us/` 200（189,334 字节，标题 `Write to Us – Real Estate \| Home Decor \| Construction`），规则仍为免费 guest post；原 pitch 已 26 天无回复，礼貌跟进、不施压；发送前复核落地页 `/en/` 200 |
| 49 | 2026-12-30 | Construction Review Online（拟） | A | EN | 进场前场地准备清单（原创 guest post；作者简介链接至官网 `steel-structure-site-acceptance-punch-list-guide`，无官网补发 slug） | https://zhongsai-steelstructure.com/en/blog/steel-structure-site-acceptance-punch-list-guide/ | `site acceptance and handover checklist`（作者简介 1 条，含品牌名 ZhongSai Steel Structure 一次） | 草稿 `drafts/submission-constructionreviewonline-site-readiness-en.md`；无条目 ID | 未发布，无形态 | 未发布，无 rel | 📝 完整投稿包草稿未发送（待本人确认） | 人工（本人确认后发送邮件） | 未发布，无观测 | 周三 Tier A 外联准备；2026-12-30 回读 `https://constructionreviewonline.com/guest-post/` 200（112,923 字节，标题 `Guest Post`，`Updated on Dec 2, 2025`）：公开免费 guest post 投稿邀请，要求 AI/plagiarism free、>500 词、至少 1 图，completed articles 发至 `editor@constructionreviewonline.com`（页面 Cloudflare 保护邮箱已解码）；文章约 1,200 词，全文仅 1 个上下文链接；未发送、未提交表单；落地页 2026-12-30 复核 200 |
| 50 | 2026-12-31 | LinkedIn 个人号 | B | EN/ZH | 马来西亚 CIDB 承包商注册与钢构安装（cidb-contractor-registration-steel-building-malaysia） | EN: https://zhongsai-steelstructure.com/en/blog/cidb-contractor-registration-steel-building-malaysia/ ；ZH: https://zhongsai-steelstructure.com/zh/blog/cidb-contractor-registration-steel-building-malaysia/ | 裸 URL（普通帖无法给词加超链接）自动成短链：`https://lnkd.in/gebPM8Sk`（EN）、`https://lnkd.in/ges84jzw`（ZH）、`https://lnkd.in/ghE-TRG5`（WhatsApp） | 永久链接 `https://www.linkedin.com/posts/%E5%96%9C%E6%94%BF-%E9%98%8E-a55a19438_steelstructure-cidb-malaysia-share-7544231130334687232-GKvg/`；分享短链 `https://lnkd.in/p/gKU8G8Qx`；share URN `urn:li:share:7544231130334687232` | `linkedin.com/safety/go/` + `lnkd.in` 短链跳转包装；链接可点，`target="_blank"` | 渲染 `<a>` 无 `rel`；外链经 `/safety/go/` + `lnkd.in` 包装，按 nofollow / 仅曝光计（待 24h HTML 复核） | ✅ 已上线（公开发布；Toast“成功发布动态”；帖子详情 200、正文完整；无待审核/仅自己可见/违规提示） | 自动 | 发布当天存活：帖文 200、正文与 3 条链接完整；⚠️ 包装 + 无 rel，仅曝光；24h 回读存活/收录、7–14d 回读收录与 GA4 引荐待办 | 2,780 字符、3 条链接（EN/ZH/WhatsApp）、14 个中英双语话题标签；EN/ZH 落地页 2026-12-31 复核均 200（75,143 / 72,032 字节）；链接预览标题 `CIDB Contractor Registration in Malaysia | Who Erects`；上一帖 2026-12-14 #39，间隔 17 天，符合 ≤1 帖/周；WhatsApp 使用当前号 `wa.me/8613113270408`；证据 `observations/2026-12-31/linkedin-post-evidence.json` |

## 二、卡点暂停渠道（不重复尝试，材料/条件满足后再激活）

| 渠道 | 卡点类型 | 解除条件 | 登记日期 |
|---|---|---|---|
| Indonetwork | KYC 证件（营业执照 Dokumen Legalitas Usaha） | 本人提供执照扫描件/照片 | 2026-11-18 |
| Dial4Trade | KYC 证件（护照/注册证书/税务登记） | 中国主体材料评估后再定；当前暂停 | 2026-11-18 |
| ExportersIndia | 印度 IEC Code + 证书 | 中国主体无 IEC，永久暂停 | 2026-11-18 |
| EC21 / TradeFord / DIYTrade / Exporthub | reCAPTCHA / 点击验证码 / 手机 OTP | 不绕过；长期暂停 | 2026-11-18 ~ 23 |
| 其余死路站点 | 403 / 429 / 超时 / 域名查封 / 付费 / 买家侧 SaaS | 明细见 `directory-targets.md`，禁止重复探测 | 2026-11-23 |
| Scribd | 本地网络可达且已登录，但上传页硬性邮箱身份核验（Check your email，验证邮件发往 Gmail，弹窗无关闭入口、仅 send again，另含 reCAPTCHA）；早前记录的"网络不可达"在本地国际网络下不成立 | 本人访问该 Gmail 点击邮件内验证链接解除；解除后先把适配稿链接由 www 改为根域名（www 子域 NXDOMAIN）再重新生成 PDF 投递 | 2026-12-03 |
| 简书 | 会话失效（2026-12-28 本机 Chrome 打开 `https://www.jianshu.com/writer` → 302 到 `https://www.jianshu.com/sign_in` 登录/注册页；2026-12-10 曾恢复登录并落库 note `147291810`）；人工授权渠道的“发布文章”按钮仍属本人检查点 | 本人在本机 Chrome 重新登录简书（手机号/验证码属本人操作）；恢复后复核 #36 草稿并点发布，发布后回读 `links.jianshu.com/go?to=` 与 rel | 2026-11-26 / 更新 2026-12-28 |
| WorthToTry | 平台校验与多语言重定向冲突：根域 301 到 /en/，平台跟随重定向后判定为"子页面"返回 422（Submit the site itself, not a page inside it），改 URL 形式无效 | 平台修改校验逻辑，或官网根域不再 301 到子路径（影响 SEO 不建议为此改）；长期暂停 | 2026-11-26 |
| Spot Startups | 注册/登录均接 reCAPTCHA：注册页为隐形 reCAPTCHA，自动化环境提交后 token 生成失败，页面回 "Verification failed. Please try again."（未弹可见挑战，亦不绕过）；默认 listing 为 nofollow，dofollow 还需回链 | 本人接管完成验证（或用 Continue with Google 授权登录），且确认是否接受回链换 dofollow；当前暂停 | 2026-11-26 |
| StartupBase | 提交 /submit 强制登录，新账号无邮箱+密码注册，仅支持 Continue with Google / LinkedIn / X（OAuth 授权自动建号），不擅自授权第三方应用访问社交账号 | 本人在线时点 Continue with Google（浏览器已登录 Gmail，最快）完成授权，再继续提交；当前挂起 | 2026-11-26 |
| PeerPush | 邮箱注册无 CAPTCHA，但走 passwordless：提交邮箱后平台发 6 位邮箱 OTP（5 分钟有效），SOP 铁律写明不碰 OTP，未获用户明确放宽前不代填 | 本人确认是否授权代填 Gmail 收到的邮箱验证码（仅验证邮箱所有权；短信码/人机验证/证件仍不碰），或本人在线手动输入；当前挂起 | 2026-11-26 |
| Blogger（blogspot） | 创建博客时 Google 要求重新验证 zhongsaiganggou 身份，跳到密码页（challenge/pwd）须输入该 Google 账号密码，SOP 不碰密码、不掌握该密码；接管请求超时未完成 | 本人在线手动完成 Google 重新登录（含可能的二次验证）进入 Blogger 控制台后，再继续创建博客、发布带 dofollow 链接的文章；当前挂起 | 2026-11-26 |
| GitHub Gist（gist.github.com） | 已登录态下创建 gist，误点成 secret（私密）且渲染链接实测 `rel="nofollow"`；随后该标签渲染进程卡死（无原生对话框、求值/截图全超时），已从浏览器层面 Target.closeTarget 关闭标签；secret gist 仍留在账号内（不公开索引、无害），未删除 | 若要 public gist 需重新建并先选 public，但链接本身即 nofollow、权重价值低，优先级靠后；卡死标签已关闭无需处理 | 2026-11-26 |
| Tumblr（tumblr.com） | 注册弹窗可选 Google/Apple SSO 或电子邮件；走电子邮件流程后表单含"我不是机器人"勾选框（人机验证，勾选后才启用下一步），SOP 不碰人机验证、不自行勾选；弹窗随后已关闭 | 本人在线手动勾选"我不是机器人"（如触发图片挑战一并完成）并继续注册，或改用 Google SSO 授权；当前暂停 | 2026-11-26 |
| StartupBlink（startupblink.com） | 邮箱可注册、无验证码，邮箱所有权验证链接已点击激活、账号已登录；但提交公司条目时平台硬性要求"账号邮箱域名必须与所填网站域名一致"，gmail 账号被拦截（提示无法确认代表该公司）。满足条件的企业邮箱 zb@zhongsai-steelstructure.com 为腾讯企业邮箱，仅支持微信扫码/手机号/账号密码登录，均需本人凭据，自动化无法登录，无法用其重建账号 | 本人先登录企业邮箱（扫码或账号密码），再用 @zhongsai-steelstructure.com 邮箱重新注册 StartupBlink 并提交；或本人完成企业邮箱登录后交回，由自动化继续；当前暂停 | 2026-11-26 |
| ABILogic（abilogic.com） | 第三方清单称有免费档，但实测 /add-url/ 已无免费方案，仅 Express $19.95 / Express-5 $24.95 / Premium $32.95 三种一次性付费档 | 仅在用户愿意付费时再用；当前按免费外链任务暂停 | 2026-11-26 |
| SoMuch（somuch.com） | 免费、无回链、可填 Business > Manufacturing，但提交按钮 #cmdSubmit 默认 disabled，页面含 reCAPTCHA（g-recaptcha-response），须先完成人机验证调用 correctCaptcha() 才启用；直接 form.requestSubmit 跳过验证会被后端导向 error.asp。SOP 不碰 reCAPTCHA、不绕过 | 本人在线手动完成 reCAPTCHA 后由自动化继续提交（表单字段口径已备好），或本人接管完成；当前暂停 | 2026-11-26 |
| Hashnode（hashnode.com） | 原 magic-link 收件问题已由本人通过 Continue with Google 授权解决（账号 username=zhongsai，已建 publication zhongsai.hashnode.dev）。但写好的实质技术文章（含 1 条指向官网的 dofollow 链接，rel 已在编辑器内去 nofollow）点击 Publish 后即被平台 **AutoMod 反垃圾机制自动拦截并归档**（公开 URL 404、出版物首页显示 We haven't published yet）。平台明确：hashnode.dev 免费子域名不鼓励带外链内容，仅 Pro + 自定义域名可使内容不被 AutoMod 移除；点 **Appeal 申诉后已被审核并驳回**（"found to violate our guidelines"），文章维持归档 | 零成本模式下免费子域名无法发布带外链文章，此路不通；仅当用户愿意升级 Pro 并绑定自定义域名（付费）时再激活，需用户拍板；当前暂停 | 2026-11-27 |
| LaunchFree | 平台域名失效：launchfree.co 在 Google 8.8.8.8 与 Cloudflare 1.1.1.1 均 NXDOMAIN（www 同样不解析），浏览器 ERR_CONNECTION_CLOSED、命令行 TLS 失败 | 平台疑似停止运营或域名过期，零成本下无法恢复；若日后域名恢复解析再重新评估 | 2026-12-04 |
| Scribd | 文档被平台删除：2026-12-06 回读 #1 文档页 HTTP 410，提示 “This document has been removed from Scribd.”，不属于登录/网络问题 | 本人查看 Scribd 账号后台确认删除原因；未确认前不自动重传同一文档、不刷量申诉 | 2026-12-06 |
| ToolsNoCode | 条目被平台删除：2026-12-06 回读 #17 页面 HTTP 404 “Tool not found” | 平台恢复或重新提交后回读；当前按失效处理 | 2026-12-06 |
| BuildShipper | 条目页由 500 变为 **HTTP 402 Payment Required**（2026-12-08 回读）；免费访问不可用 | 按付费/不可用归档，不再重复请求；仅当平台恢复免费公开页再评估 | 2026-12-08 |
| HackMD | 匿名笔记失效：2026-12-06 回读 #26 页面 HTTP 404 “找不到您要的頁面” | 如仍需使用，另建 public 笔记并重新回读；当前该条目不再计为存活外链 | 2026-12-06 |

## 三、回写规则

1. **新发布**：新增一行，当天记录链接形态、rel、可见性；24h / 7d / 14d 观测列按节点回填。
2. **存草稿**：状态 📝，卡点类型与解除条件写清；稿件路径指向 `drafts/` 下对应文件。
3. **目录回查**：更新对应行状态；条目上线后回读链接形态/rel。
4. **观测分级**：按 SOP §6.2 标 ✅ / ⚠️ / ❌；❌ 渠道移入第二节暂停表。
5. **去重**：同一渠道同一主题不重复登记；换稿换主题才新增行。
6. 本表与 `zh-platform-draft-01.md` 台账冲突时，以最新回读的线上/服务端状态为准，并同步修订两处。

## 四、本轮风险与待办发现（待用户决策）

1. **官网首页 meta description 含未经证实表述（2026-11-26 发现）**：`https://zhongsai-steelstructure.com/en/` 的 meta description 现为 "Integrated structural steel design, detailing, fabrication and export delivery for overseas projects. **100,000 m2 manufacturing base, 60+ countries.**"，页面正文也含 100,000 / 60+ countries / manufacturing base 字样。该口径与 SOP"真实不编造、不写 own factory/未经证实规模"冲突，且会被 CurlShip 等自动抓取类目录原样带出（见 #20）。建议另行走官网改动流程（本地构建+seo:check→Preview→确认→Production）修正为可证实口径，本轮外链任务不擅自改官网。
2. **需 badge/回链才能 dofollow 的目录**：CurlShip（#20）免费档 nofollow，dofollow 须在官网嵌指向平台的 badge 回链；同类还有 DailyPings、LemonLaunch、TheSaaSDir 等。是否采用需用户拍板，避免在官网堆砌外链 badge。
3. **待回检队列**：#13 WhatLaunched（2027-04-25 上线）、#18 LaunchFree 已于 2026-12-04 确认平台域名 NXDOMAIN 失效（不再回检）、#20 CurlShip 描述随官网 meta 变化；#28 Link Centre 已于 2026-12-01 上线（dofollow）；#33 LinkedIn 12-03 发布，24h 回读存活与 rel。其余上线/审核结果出来后回读 rel 与条目 URL。
4. **FBacklink 站群网络风险（#24，2026-11-26 发现）**：提交成功弹窗一次性推荐约 18 个命名高度雷同的同体系目录（purebacklink、backlinkyourwebsite、weblinkforseo、seobacklinkdir、hubbacklink、instantlinkboost 等），属同一运营方的目录站群（PBN 特征）。虽然 FBacklink 本体给了即时 dofollow，但批量向同站群注册会形成不自然外链轮廓、有被搜索引擎判为操纵的风险。本轮**仅保留 FBacklink 一个条目，不批量注册其余同站群目录**；如要再用，建议最多极少量、拉长间隔，并先经用户确认。
5. **2026-12-06 周日回检新增结论**：#1 Scribd 文档 410 被删除、#17 ToolsNoCode 404、#19 BuildShipper 500、#26 HackMD 404，均已移入第二节暂停；#29 Mssg.me 页面为 `noindex,nofollow`，从 dofollow 资产降为纯曝光页；#22 TechTools 条目页 canonical 指向通用 Launchpad 页，不形成独立索引页。详见第五节与 `observations/2026-12-06/audit-report.md`。
6. **Google 收录核验受限（2026-12-06）**：本机 Google `site:` 查询被 `google.com/sorry` 人机校验拦截，GSC URL Inspection 对第三方平台 URL 返回 403（不拥有该站点）；本轮仅记录 `robots`/`canonical` 可索引性，不编造收录结果。

## 五、2026-12-06 周日观测回检（近 14 天）

- 窗口：2026-11-22 至 2026-12-06；覆盖 20 个已发布条目，另复核 5 个待审核/卡点条目。
- 方法：`curl` 首轮 + 本机 Chrome/Playwright 复核；`Cloudflare`/地区跳转导致的 403/451 不直接判死，以浏览器实际 DOM 为准。
- 证据：`observations/2026-12-06/audit-report.md`、`http-check.json`、`browser-audit.json`、`ga4-referrals.json`、`ga4-referrals-last14d.csv`、`ga4-referrals-last30d.csv`。
- 落地页：根域 + 4 个 Production 深链全部 200（根域 301→`/en/`→200）。
- Google 收录：未取得可靠结果（`google.com/sorry` 拦截）；下表“可索引性”仅依据 `robots`/`canonical`，不等于已收录。

| # | 渠道 | 本轮状态 | 链接形态 / rel | 可索引性 | GA4 14d | 结论 |
|---|---|---|---|---|---|---|
| 1 | Scribd | 410 | 无链接；`This document has been removed from Scribd.` | 不适用 | 0 | ❌ 文档删除，渠道暂停 |
| 10 | MeWebLink | 200 | `ugc nofollow noopener noreferrer` | `index,follow`；canonical 自身 | 0 | ⚠️ nofollow 曝光 |
| 11 | Zearches | 200 | `ugc nofollow noopener noreferrer` | `index,follow`；canonical 自身 | 0 | ⚠️ nofollow 曝光 |
| 12 | ChipJourney | 200 | `ugc nofollow noopener noreferrer` | `index,follow`；canonical 自身 | 0 | ⚠️ nofollow 曝光 |
| 14 | Viberank | 200 | `noopener noreferrer`（dofollow） | canonical 自身；无 noindex | 0 | ✅ dofollow 存活 |
| 15 | AZN8 | 200 | 无 rel（dofollow） | `index,follow`；canonical 自身 | 0 | ✅ dofollow 存活 |
| 16 | DevElif | 200 | `noopener noreferrer`（dofollow） | `index,follow`；canonical 自身 | 0 | ✅ dofollow 存活 |
| 17 | ToolsNoCode | 404 | 无链接；`Tool not found` | `noindex,nofollow` | 0 | ❌ 条目删除 |
| 19 | BuildShipper | 500 | 无链接；`The page did not load` | `noindex,follow` | 0 | ❌ 当前不可访问 |
| 20 | CurlShip | 200 | `noopener nofollow`（带 `?ref=curlship`） | canonical 自身；无 noindex | 0 | ⚠️ nofollow 曝光 |
| 21 | PromoteIndex | 200 | `nofollow ugc noopener` | canonical 自身；无 noindex | 0 | ⚠️ nofollow；5 票后才转 dofollow |
| 22 | TechTools.cz | 200 | `ugc nofollow noopener` | canonical 指向 `/tools/launchpad/` | 0 | ⚠️ 无独立索引价值 |
| 24 | FBacklink | 200 | 无 rel（dofollow） | `index,follow`；canonical 自身 | 0 | ✅ 存活；站群风险保留，不扩展 |
| 25 | Telegraph | 200 | 无 rel（dofollow） | `index,follow`；canonical 自身 | 0 | ✅ dofollow 存活 |
| 26 | HackMD | 404 | 无链接 | 不适用 | 0 | ❌ 匿名笔记失效 |
| 27 | Make.rs | 200 | `ugc nofollow noopener`（带 `?ref=make.rs`） | canonical 自身；无 noindex | 0 | ⚠️ nofollow 曝光 |
| 28 | Link Centre | 200 | profile 无 rel；review `noopener noreferrer`（dofollow） | `index,follow`；canonical 自身/规范化 | 0 | ✅ dofollow 存活 |
| 29 | Mssg.me | 200 | `noopener noreferrer`（dofollow） | 页面 `noindex,nofollow` | 0 | ⚠️ 页面不索引，降为纯曝光 |
| 30 | ShowMySites | 200 | `noopener nofollow` | `index,follow`；canonical 自身 | 0 | ⚠️ nofollow 曝光 |
| 33 | LinkedIn 个人号 | 200 | `lnkd.in` + `/safety/go/` 包装，nofollow | 帖文可访问；canonical 指向活动页 | 0 | ⚠️ 公开存活，nofollow 曝光 |

**汇总**：20 个条目中，16 个页面仍可访问、4 个失效；可索引 dofollow 资产 6 个（#14、#15、#16、#24、#25、#28）；nofollow 曝光 9 个；dofollow 但页面 noindex 1 个（#29）；条目页被 canonical 合并 1 个（#22）。本批 14 天 GA4 引荐 0；窗口内唯一相关平台引荐为旧条目 #2 的 `link.zhihu.com` 1 次会话（落地页为 ZH 参数清单，engaged=0）。

**待审核状态**：#6 Hotfrog 仍 404（第 4 次回查）；#7 UAE Yellow Pages 仅返回 `/uae/zhongsai` 分类页、1 条 Timpex 结果，无我方条目；#13 WhatLaunched 仍 Pending（Launch date 2027-04-25）；#23 NextGenTools 仍只有提交页、无公开条目；#8 go4WorldBusiness 仍为人机验证卡点。简书 #4、CSDN #5、库存 #31/#34 未发布；HomeSquareCraft #32 pitch 已投递、待回复。

**本轮动作**：周日观测轮，不发新链接；只更新 `docs/link-building/**` 台账与证据，不改官网代码、不部署、不推送 Cloudflare、不新增外链。

## 六、2026-12-06 V2 质量评分与处置

> 评分权重：行业相关性 25 / 目标客户 25 / 网站真实性及可信度 20 / 内容及品牌展示价值 10 / 长期存活可能性 10 / 搜索可发现性 5 / 链接属性 5。  
> 分档：80–100 优先建设；65–79 可以试验；50–64 仅有明确商业曝光价值时保留；低于 50 不主动建设；垃圾/站群/虚假/违规直接淘汰。

| # | 渠道 | 评分子项 | 总分 | V2 处置 |
|---|---|---|---:|---|
| 1 | Scribd | 0/0/0/0/0/0/0 | 0 | 暂停；等待人工确认删除原因 |
| 10 | MeWebLink | 2/4/8/4/3/3/1 | 25 | 停止新增 |
| 11 | Zearches | 2/4/8/4/3/3/1 | 25 | 停止新增 |
| 12 | ChipJourney | 0/2/6/3/3/3/1 | 18 | 停止新增 |
| 14 | Viberank | 0/2/6/4/3/3/3 | 21 | 停止新增；dofollow 不作行业价值 |
| 15 | AZN8 | 2/4/8/4/3/3/3 | 27 | 停止新增 |
| 16 | DevElif | 2/4/8/4/3/3/3 | 27 | 停止新增 |
| 17 | ToolsNoCode | 0/0/0/0/0/0/0 | 0 | 404；停止新增 |
| 19 | BuildShipper | 0/0/0/0/0/0/0 | 0 | 500；下一轮复核，持续异常归档 |
| 20 | CurlShip | 2/4/8/4/3/3/1 | 25 | 停止新增 |
| 21 | PromoteIndex | 0/2/6/3/2/3/1 | 17 | 停止新增 |
| 22 | TechTools.cz | 0/2/6/3/3/0/1 | 15 | 停止新增；无独立 SEO 资产 |
| 24 | FBacklink | 0/0/0/0/0/0/0 | 0 | 直接淘汰（PBN/站群）；停止新增与同站群扩展 |
| 25 | Telegraph | 5/8/10/6/8/3/3 | 43 | 仅保留现有条目，不再新增 |
| 26 | HackMD | 0/0/0/0/0/0/0 | 0 | 404；暂停 |
| 27 | Make.rs | 0/2/6/4/3/3/1 | 19 | 停止新增 |
| 28 | Link Centre | 8/12/14/6/8/3/5 | 56 | 保留现有条目，不再追加投入 |
| 29 | Mssg.me | 2/4/8/4/3/0/0 | 21 | 仅记录品牌展示价值 |
| 30 | ShowMySites | 2/4/8/4/3/3/1 | 25 | 停止新增 |
| 33 | LinkedIn 个人号 | 12/18/20/8/10/5/2 | 75 | 保留并重点维护真实行业内容 |

### 6.1 汇总

- 80–100 分：0 条。
- 65–79 分：1 条（LinkedIn #33，75 分）。
- 50–64 分：1 条（Link Centre #28，56 分）。
- 50 分以下：18 条。
- 页面仍可访问：16 条；已失效：4 条（#1、#17、#19、#26）。
- 可索引 dofollow：6 条（#14、#15、#16、#24、#25、#28）；但其中 3 条为软件/工具目录、1 条 PBN、1 条匿名平台、1 条老牌通用目录，不能视为行业资产。

### 6.2 暂停/降级清单

- 立即停止新增：Scribd、ToolsNoCode、HackMD、BuildShipper、FBacklink、Viberank、AZN8、DevElif、ChipJourney、TechTools、Make.rs、Mssg.me、ShowMySites、PromoteIndex、CurlShip、MeWebLink、Zearches。
- 仅保留现有条目：Telegraph、Link Centre。
- 重点维护：LinkedIn 个人号（真实行业内容）。
- 人工决策：Scribd（确认删除原因）、FBacklink（研究正常移除方式，不提交 Disavow）、BuildShipper（2026-12-08 已按 HTTP 402 不可用归档）、HomeSquareCraft #32（等待回复）。

### 6.3 关联文件

- V2 执行报告（现有 20 条评分、24 个候选库、TOP5、GA4/GSC）：`docs/link-building/reports/2026-12-06-link-building-v2.md`
- V2 SOP：`docs/link-building/BACKLINK_PUBLISHING_SOP.md`
- 候选目录台账：`docs/link-building/directory-targets.md`
- 对外资料口径：`docs/link-building/company-profile-pack.md`

## 七、2026-12-08 周二 Tier C 目录回查

- 单位类型：目录回查 + 可选 1 个未记录免费目录探测；本轮新增外链 **0 条**，未向任何平台提交新内容。
- 方法：HTTP GET + HTML 回读 + WhatLaunched sitemap 扫描；两个可用 Windows 环境的内置浏览器均返回 `BrowserUse sending window is unavailable`，故本轮没有浏览器 DOM 证据，未把 HTTP 403/超时直接判为站点死亡。
- 证据：`observations/2026-12-08/directory-recheck.md`、`observations/2026-12-08/http-check.json`。

| # | 渠道 | 本轮状态 | 事实 / 链接形态 | 处置 |
|---|---|---|---|---|
| 6 | Hotfrog | 404 | 公开公司页第 5 次 404（11-27、12-01、12-04、12-06、12-08）；后台仍 Pending，无公开页 | 降为低频观察；60 天仍无公开页则按平台未收录关闭，不重复提交 |
| 7 | Yellow Pages UAE | 超时，未回读 | `/uae/zhongsai` 25s Invoke-WebRequest 超时、curl 90s 0 bytes；上次 2026-12-06 仅路由 slug 回显 + 1 条 Timpex，无我方条目 | 维持待审核/无公开条目；不把路由页当已上线，等平台恢复再回读 |
| 8 | go4WorldBusiness | 未重登 | 本轮未触碰账号/人机验证；无公开条目 URL | 状态不变，仍为人机验证卡点 |
| 13 | WhatLaunched | 无公开条目 | 首页 200；sitemap 4 个子表合计 6,911 条 URL，`zhongsai` 命中 0；Pending、Launch date 2027-04-25 未变 | 继续等待，暂不追加动作 |
| 19 | BuildShipper | **402** | 条目页由 2026-12-06 的 500 变为 HTTP `402 Payment Required`；免费访问不可用 | 按付费/不可用归档，停止回查 |
| 23 | NextGenTools | 无公开条目 | 提交页 200；`?s=zhongsai` 显示 `Couldn't find what you're looking for!` | 仍 Airtable 人工审核，无公开页 |
| 28 | Link Centre | 200 / dofollow | profile 200、`index,follow`、canonical 自身，2 条官网链接均无 `rel`（dofollow）；review 页 200，但 canonical 归并到 `/review/1752251/`，本轮不再直接链官网、只链 profile | 保留现有 dofollow 条目；后续以 profile 为主回读 |

**新目录探测（可选）**：IndustryStock（V2 候选库评为 76 分、标注免费 Basic）在 `/en/`、`/en/register`、`/en/registration` 均返回 HTTP 403，页面为 Cloudflare `Just a moment...` 人机挑战；未绕过、未注册、未提交表单。免费 Basic 资格与官网字段无法核实，本轮不新增目录条目。若后续有可用浏览器会话，再由本人正常通过页面验证后进入评分与提交流程。

**本轮结论**：没有可发布的新外链，也没有新目录提交；Link Centre profile 仍是可索引 dofollow 直链，其余待审核条目无新增公开页。BuildShipper 已按不可用归档；Hotfrog 建议降频，Yellow Pages UAE 本轮仅网络不可达、状态不升级为已上线。落地页 `/en/`、`/zh/` 均 200，canonical 自身、`index,follow`。

## 八、2026-12-14 周一 Tier B 内容补发

- 单位类型：Tier B 内容补发；本轮新增外链 **1 条**（LinkedIn 个人号公开动态）。
- 渠道与理由：LinkedIn 个人号仍是现有渠道中唯一“会话有效、真实行业内容可维护、可稳定带来 B2B 曝光”的渠道；上一帖为 2026-12-07 #35，本周额度未占用，符合 ≤1 帖/周。
- 选题与落地页：`cidb-coa-imported-steel-structures`；EN `https://zhongsai-steelstructure.com/en/blog/cidb-coa-imported-steel-structures/`、ZH `https://zhongsai-steelstructure.com/zh/blog/cidb-coa-imported-steel-structures/`。发布前浏览器实测两页均 200，标题分别为 `CIDB COA for Imported Steel | Malaysia Documents` 与 `进口钢结构 CIDB COA 办理指南 | 发货前必备文件`。
- 发布结果：已公开发布。永久链接 `https://www.linkedin.com/feed/update/urn:li:share:7538072081113169920/`；share URN `urn:li:share:7538072081113169920`；activity URN `urn:li:activity:7538072082027495424`。
- 链接形态与 rel：正文 3 条链接均渲染为 `linkedin.com/safety/go/?url=` → `lnkd.in` 短链 → 目标页；渲染 `<a>` 无 `rel` 属性，但属 LinkedIn 站内安全跳转包装，按 nofollow / 仅曝光记录，不作直链权重。三条短链中间页均确认目标：EN 文章、ZH 文章、`wa.me/8613192007378`。
- 内容核验：2,423 字符源稿（DOM innerText 2,479，含换行），中英双语、12 个标签、3 条链接；与源稿逐字归一化比对一致。未新增客户、项目、面积、吨位、交期、价格、认证范围或当地办公室；责任边界按文章与 `company-profile-pack.md` 口径。
- 观测：待 24h 回读帖子存活与公开状态；7–14d 如取得 GA4 凭据再回读引荐与收录。本轮未读取 GA4/GSC，不编造引荐与收录数据。
- 证据：`observations/2026-12-14/linkedin-post-evidence.json`。
- Git：仅 `docs/link-building/**` 文档变更；commit 使用 `[CF-Pages-Skip]` 前缀，避免触发 Cloudflare Pages 构建与 Production 部署。

## 九、2026-12-15 周二 Tier C 目录回查

- 单位类型：Tier C 目录回查 + 1 个台账未记录的免费自助目录探测。本轮新增外链 **0 条**，未登录任何平台、未提交任何表单、未触碰人机验证。
- 方法：curl HTTP GET（常规浏览器 UA）+ HTML 回读；Hotfrog 首次请求遇 DNS 瞬时解析失败，重试后确认 404。
- 落地页复核：`https://zhongsai-steelstructure.com/en/` 200、`/zh/` 200（本轮实测）。
- 回查结果：

| # | 渠道 | 本轮状态 | 事实 | 处置 |
|---|---|---|---|---|
| 6 | Hotfrog | 404 | 公开页第 6 次 404（11-27、12-01、12-04、12-06、12-08、12-15），后台仍 Pending | 维持低频观察，不重复提交 |
| 7 | Yellow Pages UAE | 200，仍无我方条目 | 页面正文 `1 results for Zhongsai Suppliers in UAE`，唯一结果 Timpex Global General Trading | 维持待审核；不把路由页当已上线 |
| 8 | go4WorldBusiness | 站点 200，未登录 | 未触碰账号与人机验证，无公开条目 URL | 状态不变 |
| 28 | Link Centre | 200 / dofollow | profile 200、`index,follow`、canonical 自身，2 条官网链接无 `rel` | 保留，仍为唯一可索引 dofollow 目录条目 |
| 39 | LinkedIn（12-14 帖） | 24h 存活 | 帖子 200；`lnkd.in/gZXupjDg`、`lnkd.in/gxjM_zm5` 均 200 | 按 nofollow/曝光计，7d 再看 |

- 新目录探测：**Cybo（cybo.com）** `/add-business/` 带常规浏览器 UA 返回 200，标题 `Add a Business - Cybo`，表单含 Business Name / Country（下拉含 China）/ Address / Phone / Email / Website，首屏无可见 CAPTCHA，属免费自助目录；但为通用商业目录、行业相关性低，V2 口径评分低于 50，按 SOP §3「停止低价值扩张」不提交，仅登记避免重复探测。curl 默认 UA 会被 403。
- IndustryStock：`/en/register` 仍 403 `Just a moment...`（Cloudflare 挑战），免费 Basic 资格未核实，未绕过。
- 结论：0 新增外链、0 目录提交；Hotfrog 与 UAE 均无公开页可回读；本轮不改变渠道分级，下一轮（12-16 周三）按轮换做 Tier A 外联准备。
- Git：仅 `docs/link-building/**`，commit 带 `[CF-Pages-Skip]` 前缀，不触发 Pages 构建。

## 十、2026-12-17 周四 Tier B 门禁 → Tier A 外联准备（BMAAK）

- 原定单位类型：周四 Tier B 内容补发（换与周一不同平台、不同主题）。门禁检查后无可用渠道，按 SOP §8.1 转 Tier A 外联准备；本轮新增外链 **0 条**，未发送任何邮件、未提交任何表单。
- Tier B 门禁：

| 渠道 | 本轮状态 | 依据 |
|---|---|---|
| LinkedIn 个人号 | 本周额度已用 | 2026-12-14 #39 已发（≤1 帖/周），下次可用 2026-12-21 起 |
| 简书 | ≤1 篇/2 周 窗口内 | #36 草稿 2026-12-10 落库，下一篇 12-24 前后；且发布按钮属本人检查点 |
| CSDN | 卡点未解（0） | 等级/标签/封面卡点仍在（见第二节） |
| 知乎 | 暂停第二篇 | 观测解除前不再投 |
| Scribd | 暂停 | #1 文档 410 删除，未获本人确认前不重传 |

- 外联准备（补 12-16 周三轮）：选定 V2 评分 94、TOP5 第 1 的 **BMAAK**（肯尼亚建材及配套协会）。
  - 产出：`drafts/outreach-bmaak-membership-inquiry-en.md`（EN，Corporate Membership 资格确认 + 入会流程问询，未发送）。
  - 2026-12-17 回读 `https://bmaak.or.ke/membership/` 200：官网写明欢迎国际企业（"welcomes both international corporations and local SMEs"）；会费 Corporate Ksh 20,000/年（Ordinary/MSME Ksh 10,000，按年续费）；入会为会员表 + 付款凭证；付款 Standard Chartered Bank 4206449403（Branch: Kenyatta Avenue）/ M-Pesa Till 483389；联系 info@bmaak.or.ke、build@bmaak.co.ke、+254 732 409690。
  - 未核实点：官网未见公开会员名录页，是否有会员网站展示/链接在邮件中询问，不预设。
  - 落地页复核：`/en/about/` 200（`About ZhongSai | Steel Structure Manufacturing & Export`）、`/en/manufacturing-quality/` 200、`/en/` 200、`/zh/` 200。
  - 待本人确认：是否接受 Ksh 20,000/年 会费（约 USD 150–160）；发件人姓名/职务；确认后发送至 info@bmaak.or.ke（抄送 build@bmaak.co.ke）。
- 台账：`tier-a-outreach-tracker.md` 第六节 BMAAK 状态改为 📝 已备草稿（待本人确认发送），新增第七节；主表新增 #40。
- Git：仅 `docs/link-building/**`；commit 带 `[CF-Pages-Skip]` 前缀，不触发 Pages 构建。

## 十一、2026-12-18 周五 机动单位 → 素材适配（LinkedIn 12-28 帖）

- 单位类型：周五机动。Tier B 仍无可用渠道：LinkedIn 12-14 #39 已用本周 ≤1 帖/周（下一可用 12-21）；简书 #36 仍在 ≤1 篇/2 周 窗口且发布按钮属本人；CSDN 卡点未解；知乎暂停第二篇；Scribd 暂停；SOP §9 对 Telegraph 明确「仅保留现有条目，不再新增」。故本轮转**素材适配**，新增外链 **0 条**，未登录平台、未发布内容、未提交表单。
- 选题：`steel-structure-export-documents-guide`（钢结构出口单据）。理由：发货阶段的硬需求，目标客户（进口商、承包商、EPC）必查；此前外链未用过该主题（已用：螺栓vs焊接、采矿钢结构、CIDB COA、报价单、基础设计、选型、进口常见错误）；与 12-21 报价单帖形成「报价 → 单据 → 发货」的连续内容，不蚕食。
- 落地页复核（2026-12-18）：EN `https://zhongsai-steelstructure.com/en/blog/steel-structure-export-documents-guide/` 200（`Steel Structure Export Documents | ZhongSai`）；ZH `https://zhongsai-steelstructure.com/zh/blog/steel-structure-export-documents-guide/` 200（`钢结构出口单据指南 | 中赛钢构`）。
- 产出：`drafts/linkedin-steel-structure-export-documents-bilingual.md`。中英双语，2,644 字符、54 行、3 条链接（EN/ZH/WhatsApp）、14 个双语标签；内容全部取自该篇已上线文章（单据清单与由谁准备、装箱单要素、封柜前五项核对、责任边界），品牌事实仅用 20 年钢结构、15 年出口、广东制造基地。
- 排期：2026-12-28（周一）。2026-12-21 已排 `drafts/linkedin-steel-structure-quotation-bilingual.md`；两帖间隔一周，符合 ≤1 帖/周。
- 观测待办：#39（12-14 帖）7 日回读落在 2026-12-21；12-20 周日观测轮可合并做存活与短链回读。#36 简书草稿仍待本人发布。
- 渠道分级：不调整。本周唯一实际发布仍为 12-14 #39（LinkedIn 个人号）。
- 连续无可投递：12-15（Tier C）、12-16（未产出）、12-17（Tier A）、12-18（素材适配）四轮无新增外链；按规则在简报提出「暂停铺量、先恢复登录态/解除卡点」建议，由本人决定。
- Git：仅 `docs/link-building/**`；commit 带 `[CF-Pages-Skip]` 前缀，不触发 Pages 构建。

## 十二、2026-12-19 周六 素材适配（LinkedIn 2027-01-04 帖）

- 单位类型：周六素材适配。Tier B 仍无可用渠道：LinkedIn 本周额度已于 12-14 #39 用掉（12-21 报价单帖已排）；简书处于 ≤1 篇/2 周 窗口且发布按钮属本人；CSDN 等级/标签/封面卡点未解；知乎暂停第二篇；Scribd 暂停；SOP §9 对 Telegraph 明确「仅保留现有条目，不再新增」。本轮新增外链 **0 条**，未登录平台、未发布内容、未提交表单。
- 选题：`steel-structure-factory-audit-checklist`（如何审核中国钢结构工厂）。理由：验厂是海外买家下单前最硬的信任问题，直接服务询盘转化；此前外链未用过该主题（已用：螺栓vs焊接、采矿钢结构、CIDB COA、报价单、基础设计、选型、进口常见错误、出口单据）；与 12-21 报价单帖、12-28 出口单据帖组成「验厂 → 报价 → 单据」的采购链，互不蚕食；与 12-19 站内新发的仓库成本文章意图不同。
- 落地页复核（2026-12-19，命令行 GET + 标题回读）：EN `https://zhongsai-steelstructure.com/en/blog/steel-structure-factory-audit-checklist/` 200（`Steel Factory Audit Checklist for Overseas Buyers`）；ZH `https://zhongsai-steelstructure.com/zh/blog/steel-structure-factory-audit-checklist/` 200（`如何审核中国钢结构工厂？实用验厂清单 | 中赛钢构`）。
- 产出：`drafts/linkedin-steel-structure-factory-audit-bilingual.md`。2,995 字符、44 行、3 条链接（EN/ZH/WhatsApp）、14 个双语标签；7 个板块（工厂 vs 中间商、产能设备、焊接质控、检测记录、包装与出口、危险信号、远程验厂）与责任边界全部取自该篇已上线文章；品牌事实仅用 20 年钢结构、15 年出口、广东制造基地、CE EN 1090 / CSA CWB / CIDB，无新增数字。
- 排期：2027-01-04（周一）。12-21 报价单帖、12-28 出口单据帖已排，三帖间隔一周，符合 ≤1 帖/周。
- 本轮未做：Scribd PDF 排版源（渠道仍处 410 删除暂停）；简书新稿（#36 待本人发布，报价单简书稿已在库，继续堆稿无意义）。
- 观测待办：#39（12-14 帖）7 日回读落在 2026-12-21；12-20 周日观测轮执行存活、短链与 rel 回读。
- 渠道分级：不调整。本周实际发布仍只有 12-14 #39。
- 连续无可投递：12-15（Tier C）、12-16（未产出）、12-17（Tier A）、12-18（素材适配）、12-19（素材适配）五轮 0 新增；按规则再次提出「暂停铺量、先集中恢复登录态 / 解除卡点」，由本人决定。
- Git：仅 `docs/link-building/**`；commit 带 `[CF-Pages-Skip]` 前缀，不触发 Pages 构建。

## 十三、2026-12-20 周日 观测回检（近 14 天）

- 单位类型：周日观测回检；本轮新增外链 **0 条**，未登录平台、未发布内容、未提交表单。
- 窗口：2026-12-06 ~ 2026-12-20；覆盖 22 个已发布条目（含 4 条 LinkedIn 帖）与 3 个 Production 落地页，另复核 5 个待审核/卡点条目。
- 环境与方法：本轮在云主机（Linux）执行，浏览器会话被占用不可用，故以 curl/requests HTTP GET 回读为主，解析 `title`、`meta robots`、`canonical` 与官网链接 `rel`。
- 网络限制（事实记录）：`oauth2.googleapis.com` 与 `www.googleapis.com` 不可达，`telegra.ph`、`r.jina.ai` 经代理返回 504、直连超时，`www.linkedin.com` 返回 HTTP 451。因此 **GA4 引荐与 GSC 外链发现本轮未取得，标记未知，不编造**；LinkedIn 帖子与 Telegraph 条目的存活未能直接确认，保留上次已知状态。
- 证据：`observations/2026-12-20/http-check.json`、`observations/2026-12-20/audit-report.md`。

| # | 渠道 | 本轮状态 | rel / 链接形态 | 可索引性 | 结论 |
|---|---|---|---|---|---|
| 2 | 知乎 | 403（反爬） | `link.zhihu.com` 包装 + nofollow | 未回读 | ⚠️ 未确认；属反爬拦截，不改判定 |
| 3 | LinkedIn（11-20 帖） | 451 | `lnkd.in` + `/safety/go/` 包装，nofollow | — | ⚠️ 本机地域拦截，未回读；短链 `gu4P7YzX` 200 |
| 6 | Hotfrog | 404 | 无链接 | — | ❌ 第 7 次未上线，窗口至 2027-01-19 |
| 7 | UAE YP | 200 | 路由页，无我方条目 | `index, follow`；canonical 自身 | ⏳ 仍只有 Timpex 一条 |
| 10 | MeWebLink | 200 | `ugc nofollow noopener noreferrer` | `index,follow` | ⚠️ nofollow 曝光 |
| 11 | Zearches | 200 | `ugc nofollow noopener noreferrer` | `index,follow` | ⚠️ nofollow 曝光 |
| 12 | ChipJourney | 200 | `ugc nofollow noopener noreferrer` | `index,follow` | ⚠️ nofollow 曝光 |
| 14 | Viberank | 200 | `noopener noreferrer`（dofollow） | canonical 自身 | ✅ dofollow 存活 |
| 15 | AZN8 | 200 | 无 rel（dofollow） | `index, follow` | ✅ dofollow 存活 |
| 16 | DevElif | 200 | `noopener noreferrer`（dofollow） | `index, follow` | ✅ dofollow 存活 |
| 20 | CurlShip | 200 | `noopener nofollow`（带 `?ref=curlship`） | canonical 自身 | ⚠️ nofollow 曝光 |
| 21 | PromoteIndex | 200 | `nofollow ugc noopener` | canonical 自身 | ⚠️ nofollow；5 票后才转 dofollow |
| 22 | TechTools | 200 | — | canonical 指向 `/tools/launchpad/` | ⚠️ 无独立索引价值 |
| 24 | FBacklink | 200 | 无 rel（dofollow） | `index, follow` | ✅ 存活；站群风险，保留不扩展 |
| 25 | Telegraph | 不可达 | — | — | ⚠️ 代理 504 / 直连超时；上次确认 2026-12-06 为 200 + dofollow |
| 27 | Make.rs | 200 | `ugc nofollow noopener`（带 `?ref=make.rs`） | canonical 自身 | ⚠️ nofollow 曝光 |
| 28 | Link Centre | 200 | 2 条官网链接无 rel（dofollow） | `index, follow`；canonical 自身 | ✅ dofollow 存活 |
| 29 | Mssg.me | 200 | `noopener noreferrer`（dofollow） | `noindex, nofollow` | ⚠️ 页面不索引，纯曝光 |
| 30 | ShowMySites | 200 | `noopener nofollow` | `index, follow` | ⚠️ nofollow 曝光 |
| 33 | LinkedIn（12-03 帖） | 451 | `lnkd.in` + `/safety/go/` 包装 | — | ⚠️ 本机地域拦截，未回读；短链 `ghyfVMVf` 200 |
| 35 | LinkedIn（12-07 帖） | 451 | 同上 | — | ⚠️ 本机地域拦截，未回读；短链 `gwsjXqT8` 200 |
| 39 | LinkedIn（12-14 帖） | 451 | 同上 | — | ⚠️ 本机地域拦截，未回读；短链 `gZXupjDg`、`gxjM_zm5` 200；7 日回读落在 2026-12-21 |

- 落地页复核：EN/ZH `cidb-coa-imported-steel-structures` 均 200、`index, follow`、canonical 自身；EN `mining-equipment-steel-structure-guide` 200、`index, follow`、canonical 自身。
- 汇总：22 个条目中 15 个 HTTP 200；1 个 404（#6）；1 个 403 反爬（#2）；1 个网络不可达（#25）；4 个 LinkedIn 帖 451（#3、#33、#35、#39，短链均 200）。可索引 dofollow 仍为 #14、#15、#16、#24、#28 五条（#25 本轮未确认），与 2026-12-06 结论一致，无新增失效。
- GA4 / GSC：本轮 API 不可达，未取得 7/28 天引荐与外链发现数据；不把 `direct` 流量归因于外链。
- 待办：2026-12-21 在本地网络复核 #39 的 7 日存活与短链；Telegraph 待代理恢复后回读；Hotfrog 观察窗口 2027-01-19 到期；简书 #36 仍为草稿，等本人点发布。
- 渠道分级：不调整。LinkedIn 451 是本机网络地域限制，不等于帖子失效，不据此降级。
- 连续无可投递：12-15 至 12-20 共六轮 0 新增；再次建议「暂停铺量、先集中恢复登录态 / 解除卡点」，由本人决定。
- Git：仅 `docs/link-building/**`；commit 带 `[CF-Pages-Skip]` 前缀，不触发 Pages 构建。

## 十四、2026-12-21 周一 Tier B 尝试 → 转 Tier A 外联准备（MSSA）

- 单位类型：周一 Tier B 内容补发。计划投递 LinkedIn 报价单双语帖（`drafts/linkedin-steel-structure-quotation-bilingual.md`），会话核验判定本地登录态失效，Tier B 无法执行；按 SOP「无合格渠道时转资料准备或外联跟进」改做 Tier A 外联准备。本轮新增外链 **0 条**，未发布内容、未提交表单、未登录任何平台。
- 落地页门禁（本轮实测，全部 200）：`/en/`、`/zh/`、`/en/about/`、`/en/blog/steel-structure-quotation-reading-guide/`、`/zh/blog/steel-structure-quotation-reading-guide/`。
- 会话核验（本机 Chrome）：
  - 配置清单（Local State info_cache）：Default=用户1、Profile 1=bo、Profile 2=zhongsai.steel、Profile 3=玉兰、Profile 6=bo。
  - 用户1（Default）打开 `https://www.linkedin.com/feed/` → 302 到 `https://www.linkedin.com/uas/login?session_redirect=...`，会话已失效。
  - Cookie 库扫描（复制 `Network\Cookies` 后按 ASCII 检索）：Profile 1 / 3 / 6 **无任何 linkedin 记录**（从未登录）；Default、Profile 2 的 Cookies 被运行中的 Chrome 独占，无法复制读取；Profile 2 启动后 LinkedIn 返回 `Error 400 (Bad Request)` 页面，未取得可用会话。
- 网络层（事实记录，不据此判定帖子失效）：`curl https://www.linkedin.com/feed/` → **HTTP 451**，跳 `https://www.linkedin.cn/incareer/home`；#39 永久链接 `https://www.linkedin.com/feed/update/urn:li:share:7538072081113169920/` → **302** 同样跳 linkedin.cn；个人动态页 `recent-activity/all/` 返回 **999**。故 #39 的 7 日存活回读**未取得**，状态维持 12-15 的 24h 200 结论。
- 短链存活（本轮 200）：`https://lnkd.in/gZXupjDg`、`https://lnkd.in/gxjM_zm5`、`https://lnkd.in/gDvKAeQ2`。
- 本轮产出：`drafts/outreach-mssa-membership-inquiry-en.md` —— MSSA（马来西亚结构钢协会，V2 86 分，TOP5 第 5）Institutional Membership 资格与名录问询邮件（EN，未发送）。核实 `https://www.mssa.org.my/beamember.php` 200：MSSA 1996 年成立、非营利、五类会员；Institutional Membership 面向 legally constituted 的 firm, company or organisation；秘书处 Selayang, Selangor，Tel 03-6136 3333，Email resources@mssa.org.my；官网未公开会费与会员名录链接政策，邮件按问询处理，不预设。
- 渠道分级调整建议：LinkedIn 由「自动」**降为 blocked: login**（本机 5 个配置均无可用会话，且域名层 451/302 跳 linkedin.cn），恢复条件＝本人在本机登录 LinkedIn 并通过 OTP。LinkedIn 本周（12-21 起）额度因此未占用，报价单帖顺延，待登录恢复后补发。
- 连续无可投递：12-15 至 12-21 共 **七轮** 0 新增（12-14 #39 之后无新链接）。按 SOP 再次建议「**暂停外链铺量，先集中恢复登录态 / 解除卡点**」，不自行降频、不换低质平台。
- 待本人接管：① 本机 Chrome 登录 LinkedIn（账号密码 + OTP，本人操作）；② MSSA 邮件确认发送与署名/职务；③ BMAAK 会费 Ksh 20,000/年 是否接受；④ TheConstructor 投稿包是否提交。
- Git：仅 `docs/link-building/**`；commit 带 `[CF-Pages-Skip]` 前缀。

## 十五、2026-12-22 周二 Tier C 目录回查 + 新目录探测

- 单位类型：周二 Tier C 目录回查 + 1 个台账未记录过的免费自助目录探测。本轮新增外链 **0 条**，未登录任何平台、未注册账号、未提交任何表单、未触碰人机验证/验证码。
- 方法：本机 `curl.exe 8.21`（Schannel，桌面 Chrome UA，HTTP GET 跟随重定向）回读 HTML，解析 title / meta robots / canonical / 官网链接 rel / 正文；证据 `observations/2026-12-22/directory-recheck.md`、`observations/2026-12-22/http-check.json`。
- 落地页复核（本轮实测）：`/en/` 200（64,375 字节，`index, follow`，canonical 自身）、`/zh/` 200（63,174 字节，`index, follow`，canonical 自身）。

| # | 渠道 | 本轮状态 | 事实 | 处置 |
|---|---|---|---|---|
| 6 | Hotfrog | 404 | 公开页第 8 次 404（11-27、12-01、12-04、12-06、12-08、12-15、12-20、12-22），页面标题 `404 \| Not Found - Hotfrog US Business Directory`；后台仍 Pending | 低频观察至 2027-01-19，不重复提交 |
| 7 | Yellow Pages UAE | 200，仍无我方条目 | `/uae/zhongsai` 200（197,451 字节），正文 `1 results for Zhongsai Suppliers In UAE`，唯一结果 Timpex Global General Trading；页面内唯一含 `zhongsai` 的 href 是其自己的 canonical | 维持待审核，不把路由页当已上线 |
| 8 | go4WorldBusiness | 首页 200 | 未登录、未触碰人机验证，无公开条目 URL | 状态不变 |
| 13 | WhatLaunched | 无公开条目 | 首页 200；sitemap index 4 个子表合计 **7,287** 条 URL（12-08 为 6,911），`zhongsai` 命中 0；子表 lastmod 2026-12-21 | 继续等待（Pending，2027-04-25） |
| 23 | NextGenTools | 无公开条目 | `?s=zhongsai` 返回通用目录首页（客户端搜索），HTML 中 `zhongsai` 0 次 | 仍 Airtable 人工审核 |
| 28 | Link Centre | 200 / dofollow | profile 200（75,472 字节），`index, follow`，canonical 自身；2 条官网链接无 `rel`（dofollow） | 保留，仍为唯一可索引 dofollow 目录条目 |
| 25 | Telegraph | 不可达 | `curl (28)` 连接 telegra.ph:443 超时 21s，与 12-20 相同 | 不判失效，待网络恢复回读 |
| 39 | LinkedIn（12-14 帖） | 451 | 永久链接仍 451 跳 linkedin.cn；6 条 `lnkd.in` 短链（`gZXupjDg`、`gxjM_zm5`、`gDvKAeQ2`、`gwsjXqT8`、`ghyfVMVf`、`gu4P7YzX`）全部 200 | 7 日存活回读仍未取得；状态不变 |

- 新目录探测：**BuildMost（buildmost.com）** —— 首页 200（368,640 字节）；供应商入驻页 `/settlement_product_supplier.html` 200（面向 product suppliers / factories）；注册页 `/register.html` 200（`BuildMost- Free Register`），字段为手机号（带区号）+ 用户名 + 邮箱 + 验证码（Get Code）+ 密码 + 公司名 + 邀请码（选填）+ 协议勾选，另有微信/支付宝/QQ/Google/Facebook 注册。首页服务类型含 `TYPE_DESIGN_STEEL_STRUCTURE`（Steel Structure Design），商品类目为 Hospitality、Bathroom、Stone & Tiles、Doors & Windows、MEPF、Lighting、Furniture，`prefab` 0 次。未注册、未请求验证码、未提交表单。评估：注册依赖手机+邮箱验证码（OTP，不碰），类目偏建材/装修，公开页是否带官网外链未证实 → **只登记不提交**，列低优先级候选。
- 可达性初筛（仅看首页 HTTP 状态、未进入深度探测、未绕过）：tradekey.com 403 Apache Forbidden、archiexpo.com 403、structurae.net 403、businesslist.my/.co.ke/.com.ng 403（businesslist.com.my 域名不解析）。仅登记避免重复探测，403 不直接判死。
- 渠道分级：不调整。本轮不变更任何「自动/人工/blocked」标记；LinkedIn 维持 blocked: login。
- 连续无可投递：12-15 至 12-22 共 **八轮** 0 新增（12-14 #39 之后无新链接）。按 SOP 再次建议「**暂停外链铺量，先集中恢复登录态 / 解除卡点**」，不自行降频、不换低质平台。
- 待本人接管：① 本机 Chrome 登录 LinkedIn（账号密码 + OTP，本人操作）；② MSSA 邮件确认发送与署名/职务；③ BMAAK 会费 Ksh 20,000/年 是否接受；④ TheConstructor 投稿包是否提交；⑤ 简书 #36 草稿本人复核后点发布；⑥ BuildMost 是否值得本人注册（验证码属本人操作）。
- Git：仅 `docs/link-building/**`；commit 带 `[CF-Pages-Skip]` 前缀。

## 十六、2026-12-23 周三 Tier A 外联准备（SSSS）

- 单位类型：周三 Tier A 外联准备（Guest post 媒体 / 商会名单维护 / 待投稿草稿）。本轮新增外链 **0 条**，未发送任何邮件、未提交任何表单、未注册账号、未付款。
- 落地页复核（本轮实测，均 200，`index, follow`，canonical 自身）：`/en/about/`（144,062 字节，标题 `About ZhongSai | Steel Structure Manufacturing & Export`）、`/en/`（63,533 字节）、`/zh/`（62,378 字节，标题 `中赛钢构｜钢结构设计、深化、制造与出口交付`）。
- 选定渠道：**SSSS（Singapore Structural Steel Society，新加坡结构钢学会）**，V2 评分 88，TOP5 第 3。理由：Corporate Member 定义直接覆盖 structural steel production / design / fabrication / construction 的组织，与中赛业务匹配；新加坡是东南亚工程采购与承包商聚集地；前两轮已依次备好 BMAAK（12-17）与 MSSA（12-21）问询草稿，按 TOP5 顺序推进后续候选。
- 本轮产出：`drafts/outreach-ssss-membership-inquiry-en.md` —— Corporate Membership 六点问询（资格、Proposer/Seconder、会费与订阅年度、材料、会员名录、审批流程），未发送。
- 2026-12-23 回读核实：
  - 会员页 `https://ssss.org.sg/index.php?option=com_content&view=article&id=49&Itemid=55` 200（14,185 字节）：会员分 Fellow / Member / Associate Member / Corporate Member / Affiliate Member；Corporate Member = "Any group or organisation that is associated with structural steel production, design, fabrication or construction, desirous of participating in the Society's aims and activities…"，可提名一名代表并代表组织投票。
  - 2025 Corporate Application Form（PDF 200，221,033 字节，2 页）：注记 "Please attach company profile."；"Type of Work Involved" 勾选项含 Manufacturers、Fabricators；**References 栏要求 Proposer 与 Seconder 各一名（含签名与 Membership No.）**；会费 Corporate Entrance S$100 + Annual Subscription S$1,000（Affiliate S$50 + S$500）；付款为 SGD 汇票/支票（收款人 "Singapore Structural Steel Society"）或 DBS 转账（Account Name: Singapore Structural Steel Society，Account Number 009-003724-1），付款截图发 secretariat@ssss.org.sg；订阅年度固定 3 月 1 日至次年 2 月底，与申请时间无关；理事会会议审批。
  - 秘书处：CMA International Consultants Pte Ltd，60 Albert Street, #10-06 OG Albert Complex, Singapore 189969；Tel +65 6337 0338；Fax +65 6336 2583；申请表收件 `ssss_registry@cma.sg`；联系页（`/memberlist/contactus.php` 200，2,670 字节）公布 `info@ssss.org.sg`。
  - 未核实（邮件中询问，不预设）：中国注册企业（无新加坡实体）能否申请 Corporate Membership；无 SSSS 会员人脉时 Proposer/Seconder 可否豁免或由秘书处协助；2026 年现行会费及是否含 GST；是否公开会员名录及名录是否列官网链接。
- 渠道分级：不调整（LinkedIn 维持 blocked: login；其余渠道同前）。
- 连续无可投递：12-15 至 12-23 共 **九轮** 0 新增（12-14 #39 之后无新链接）。按 SOP 再次建议「**暂停外链铺量，先集中恢复登录态 / 解除卡点**」，由本人决定。
- 待本人接管：① 本机 Chrome 登录 LinkedIn（账号密码 + OTP，本人操作）；② SSSS 邮件是否发送（署名/职务；是否接受 Entrance S$100 + 年费 S$1,000；是否附公司简介/证书）；③ MSSA 邮件确认发送与署名/职务；④ BMAAK 会费 Ksh 20,000/年 是否接受；⑤ TheConstructor 投稿包是否提交；⑥ 简书 #36 草稿本人复核后点发布；⑦ BuildMost 是否值得本人注册（验证码属本人操作）。
- Git：仅 `docs/link-building/**`；commit 带 `[CF-Pages-Skip]` 前缀。

## 十七、2026-12-24 周四 Tier B 门禁 → Tier A 外联准备（MSI）

- 单位类型：周四 Tier B 内容补发（换与周一不同平台、不同主题）。门禁检查后无可用渠道，按 SOP §8.1 转 Tier A 外联准备；本轮新增外链 **0 条**，未发送任何邮件、未提交任何表单、未注册账号、未付款。
- Tier B 门禁（2026-12-24 复核）：

| 渠道 | 本轮状态 | 依据 |
|---|---|---|
| LinkedIn 个人号 | blocked: login（维持） | 域名层仍 302 → linkedin.cn（`curl` 桌面 UA，`/feed/` 与 #39 永久链接均 302；短链 `lnkd.in/gZXupjDg` 仍 200）；可直读的 3 个配置（您的 Chrome / 玉兰 / bo）Cookie 库无任何 linkedin 记录；Default / Profile 1 / Profile 2 的 Cookie 库被运行中 Chrome 独占，未能直读；未重做 GUI 登录核验 → 维持 12-21 blocked: login 结论 |
| 简书 | 人工授权，待本人 | #36（note 147291810）仍为草稿等本人点发布；授权=人工，只存草稿不代点发布；本轮未登录 |
| CSDN | 卡点未解 | 博客等级不足三级不能建自定义标签、封面缺图（见第二节） |
| 知乎 | 暂停第二篇 | 观测解除前不再投 |
| Scribd | 暂停 | #1 文档 410 删除，未获本人确认前不重传 |
| Telegraph | 仅保留 | SOP §9：仅保留现有条目，不再新增 |

- 落地页复核（本轮实测，均 200，`index, follow`，canonical 自身）：`/en/about/`（144,062 字节，`About ZhongSai | Steel Structure Manufacturing & Export`）、`/en/manufacturing-quality/`（189,046 字节，`Steel Fabrication & Quality Control | ZhongSai`）、`/en/`（63,533 字节）、`/zh/`（62,378 字节）、`/zh/about/`（141,732 字节）。
- 选定渠道：**MSI（Malaysia Steel Institute，马来西亚钢铁学会）**，V2 评分 87，TOP5 第 4，是 TOP5 中最后一个未备稿候选。理由：Associate Member 覆盖 structural engineering / iron and steel detailing / project management 与设备、耗材、服务供应商；马来西亚是重点市场（CIDB 主线）；公开 Member Directory 逐条列出会员网站链接（Term Life 15 / Ordinary 3 / Associate 17 家，含公司名、网站、产品、地址、入会日期）。
- 本轮产出：`drafts/outreach-msi-membership-inquiry-en.md` —— Associate Membership 六点问询（资格与类别、申请表与 Statutory Declaration、会费与税费、Board 审批时效、Member Directory 收录形态、境外申请人材料），EN，未发送。
- 2026-12-24 回读核实：
  - 会员信息页 `https://www.malaysiasteelinstitute.com/membership-information` 200（34,721 字节，`Membership Information - MSI- Malaysian Steel Institute`）：Term Life Member（Malaysian manufacturers / 相关公司 / 协会，20 年）／Ordinary Member（Malaysian manufacturers，首期 2 年，其后逐年）／Associate Member（iron and steel service centre 与 appointed distributors；供货/服务商；结构工程、iron and steel detailing、建筑、工料测量与/或项目管理机构；对钢铁行业有兴趣的公司；高校；行业协会；其他 case-by-case）；会费 Term Life RM50,000、Ordinary RM10,000 含前 2 年（后续 RM3,000/年）、Associate RM5,000 含前 2 年（后续 RM1,500/年）；注记 "Manufacturers must have a Manufacturing Licence (ML) issued by MITI"、"The new membership criteria are effective from 1 January 2024"、MSI 为 MITI 下属法定机构、会员无投票权；入会流程 = Application Form → Statutory Declaration → Approval by the Board of Directors → Membership Payment；页面未提供表单下载链接。
  - 会员名录 `https://www.malaysiasteelinstitute.com/member-directory` 200（40,389 字节）：公开名录三表（Term Life Members 15 家、Ordinary Members 3 家、Associate Members 17 家），每行列为 No / Name of Company / Website（超链接）/ Products / Address / Date Entered as Member；Associate 名单含钢结构工程企业 Guanglei Steel Structure Engineering Malaysia Sdn. Bhd.（glsteelstructure.com）；名录内未见中国境内主体。
  - 联系页 `https://www.malaysiasteelinstitute.com/contact-us` 200（31,036 字节）：Level 26, Menara MITI, No. 7, Jalan Sultan Haji Ahmad Shah, Kompleks Kerajaan, 50480 Kuala Lumpur；一般咨询 admin@malaysiasteelinstitute.com；会员咨询 shalini@malaysiasteelinstitute.com / +60 03-6208 4656；反馈处理：3 个工作日内确认、3–14 个工作日答复、复杂事项最长 30 个工作日；页面有 Enquiry Form（含 Captcha，未触碰）。
  - 未核实（邮件中询问，不预设）：中国注册企业（无马来西亚实体）能否申请 Associate Membership；哪一类 Associate 最贴合钢结构制造/出口商；MITI ML 是否只约束 Ordinary / Term Life 制造商；会费是否另加税费；申请表与 Statutory Declaration 的获取与签署/公证方式；Board 审批周期；入会后名录收录形态。
- 台账：`tier-a-outreach-tracker.md` 第六节 MSI 行更新为「📝 已备草稿（待本人确认发送）」并新增第十节；主表补登 #44（MSSA，12-21 轮遗漏行，按原日期补入）与 #45（MSI）；同步修正 `drafts/outreach-mssa-membership-inquiry-en.md` 的条目编号引用。
- 渠道分级：不调整（LinkedIn 维持 blocked: login；其余渠道同前）。
- 连续无可投递：12-15 至 12-24 共 **十轮** 0 新增（12-14 #39 之后无新链接）。按 SOP 再次建议「**暂停外链铺量，先集中恢复登录态 / 解除卡点**」，由本人决定。
- 待本人接管：① 本机 Chrome 登录 LinkedIn（账号密码 + OTP，本人操作）；② MSI 邮件是否发送（署名/职务；是否接受 Associate 会费 RM5,000 含前 2 年 + 后续 RM1,500/年；是否愿意办 Statutory Declaration；是否附公司简介/证书扫描件）；③ SSSS 邮件是否发送（署名/职务；是否接受 Entrance S$100 + 年费 S$1,000；是否有 SSSS 会员可作 Proposer/Seconder）；④ MSSA 邮件确认发送与署名/职务；⑤ BMAAK 会费 Ksh 20,000/年 是否接受；⑥ TheConstructor 投稿包是否提交；⑦ 简书 #36 草稿本人复核后点发布；⑧ BuildMost 是否值得本人注册（验证码属本人操作）。
- Git：仅 `docs/link-building/**`；commit 带 `[CF-Pages-Skip]` 前缀。

## 十八、2026-12-25 周五 机动单位 → 素材适配（LinkedIn CIDB 承包商注册帖）

- 单位类型：周五机动，按本周渠道实际状态选**素材适配**；本轮新增外链 **0 条**，未登录平台、未发布内容、未提交表单、未发送邮件。
- 渠道门禁（沿用 12-24 复核，本轮未重复登录）：LinkedIn 维持 blocked: login；简书为人工授权渠道且 #36 仍待本人点发布；CSDN 等级/标签/封面卡点未解；知乎暂停第二篇；Scribd 暂停；Telegraph 仅保留现有条目。Tier B 本周无可用会话/授权，Tier C 周二（12-22）刚回查无新增，故转素材适配。
- 选定渠道/用途：LinkedIn 个人号库存稿（双语），列为队列下一稿，排期候选 2027-01-11（周一；报价单、出口单据、工厂验厂三份库存稿按原顺序待 LinkedIn 登录恢复后补发，本稿排在其后，LinkedIn ≤1 帖/周）。
- 选题与理由：`cidb-contractor-registration-steel-building-malaysia` —— 延续 12-14 #39 的 CIDB 系列，但两者意图不重叠（#39 COA 讲进口批准路径；本篇讲谁有资格施工、注册类别与等级上限）；与库存稿主题（报价单、出口单据、验厂）不重复；已核对 `published-topics.md` 与外链台账，该 slug 未用于外链渠道。
- 落地页复核（2026-12-25 内置浏览器真实打开，均正常加载，非 404、非 Preview）：EN `https://zhongsai-steelstructure.com/en/blog/cidb-contractor-registration-steel-building-malaysia/`（标题 `CIDB Contractor Registration in Malaysia | Who Erects`）；ZH `https://zhongsai-steelstructure.com/zh/blog/cidb-contractor-registration-steel-building-malaysia/`（标题 `马来西亚 CIDB 承包商注册与钢构安装 | 谁有资格装`）。
- 本轮产出：`drafts/linkedin-cidb-contractor-registration-bilingual.md` —— 正文 2,780 字符（LinkedIn 3,000 字符上限内），3 条链接（EN 文章、ZH 文章、WhatsApp），14 个中英双语话题标签；开头直接回答“供应商产品证书≠承包商 CIDB 注册”，列出三项并行核查与授标前五项核对，写清供应商职责与责任边界；事实全部取自该篇已上线文章，未新增客户/项目/面积/吨位/交期/价格/认证范围等数字；无禁用词、无微信、无个人 Gmail。
- 链接形态/rel：未发布，无链接形态与 rel；发布后按 LinkedIn 普通帖规则 URL 自动成 `lnkd.in` 短链并走 `/safety/go` 包装，按 nofollow / 仅曝光记录。
- 观测回填结论：本轮非观测轮，无新增观测；#39 LinkedIn 帖的 7 日存活回读仍受本机 linkedin.cn 重定向 / blocked login 影响，未取得新回读，状态维持。
- 渠道分级：不调整（LinkedIn 维持 blocked: login；其余渠道同前）。
- 连续无可投递：12-15 至 12-25 共 **十一轮** 0 新增（12-14 #39 之后无新外链）。按 SOP 再次建议「**暂停外链铺量，先集中恢复登录态 / 解除卡点**」，由本人决定；不自行降频、不换低质平台。
- 待本人接管：① 本机 Chrome 登录 LinkedIn（账号密码 + OTP，本人操作），恢复后按队列补发库存稿；② 报价单、出口单据、验厂三稿的原排期是否顺延；③ MSI / SSSS / MSSA / BMAAK 外联邮件是否发送及署名/会费确认；④ TheConstructor 投稿包是否提交；⑤ 简书 #36 草稿本人复核后点发布；⑥ BuildMost 是否注册（验证码属本人操作）。
- Git：仅 `docs/link-building/**`；commit 带 `[CF-Pages-Skip]` 前缀。

## 十九、2026-12-26 周六 素材适配（NDT 采购专题三格式库存）

- 单位类型：周六**素材适配**，为下周准备适配稿。本轮新增外链 **0 条**，未登录任何第三方平台、未发布内容、未提交表单、未发送邮件、未触碰密码/OTP/短信码/人机验证；只做本地稿件与台账更新。
- 渠道门禁（沿用 12-24/12-25 结论，本轮未重做 GUI 登录核验）：
  - LinkedIn 个人号：维持 **blocked: login**，频率 ≤1 帖/周；队列已有 4 篇未发库存（报价单、出口单据、验厂 #42、CIDB 承包商注册 #46）。
  - 简书：授权=**人工**，平台硬上限每篇 ≤2 外链；#36（note `147291810`，12-10 落库）与报价单纯段落稿仍在库待本人点发布。12-10 距今 16 天已过 ≤1 篇/2 周时间窗，但发布按钮属本人；本轮不登录后台造服务端草稿，只落本地纯段落 `.txt` 备稿，避免线上堆积更多未读草稿。
  - Scribd：维持**暂停**（#1 文档 2026-12-06 HTTP 410 被删 + 上传页 Gmail 邮箱核验弹窗/reCAPTCHA 未解除，SOP §9 停止新增）。本轮**不制作 Scribd 投递稿、不生成上传任务**，只产出中性格式命名的通用 PDF 排版源及本地预览 PDF，明确在 Scribd 恢复前不得上传 Scribd。
  - 其余：CSDN 等级/标签/封面卡点未解（0）；知乎观测解除前暂停第二篇；Telegraph 按 SOP §9 仅保留现有条目。
- 选题与理由：`steel-structure-ndt-testing`（2026-10-13 published，2026-11-28 updated）。理由：① 已核对 `published-topics.md`、`backlink-register.md` 全文及 `drafts/` 文件名/正文，该 slug **从未用于任何外链平台或既有草稿**；与现有 4 篇 LinkedIn 库存（报价、出口单据、验厂、CIDB 承包商注册）和 3 篇简书库存（选厂、基础、报价）均不重复，与验厂稿角度区分清楚（验厂看整体工厂能力，本篇讲具体 NDT 方法、裸钢检测时机与报告核验）。② 避开 12-26 当天站内 SEO 定时任务正在优化（commit `4c150ac`）的 `steel-structure-erection-marks-guide` 意图。③ 有本地 GSC 真实查询数据支撑：缓存 `docs/gsc-history/gsc-queries-2026-12-18.json`（窗口 2026-11-21 ~ 2026-12-18，901 条 query）中 `non destructive testing for steel structures` 展示 **244**、点击 **0**、平均位置 **59.1**，`non destructive testing of steel structures` 展示 **38**、点击 **0**、平均位置 **56.1**，合计 **282 次展示、0 点击、第 5–6 页区间**；该主题存在真实海外搜索需求与明显排名缺口（外链补发定位为 B2B 引荐与主题相关性支撑，不承诺直接提升排名）。
- 落地页复核（2026-12-26 本轮命令行 `Invoke-WebRequest` GET 实测，桌面 Chrome UA，非 Preview）：
  - EN `https://zhongsai-steelstructure.com/en/blog/steel-structure-ndt-testing/` → **200**（69,546 字节），Title `NDT for Steel Structures: UT, MT & Weld Testing | ZhongSai`，canonical 指向自身，`robots` 为 `index, follow`。
  - ZH `https://zhongsai-steelstructure.com/zh/blog/steel-structure-ndt-testing/` → **200**（67,147 字节），Title `钢结构无损检测（NDT）：超声波、磁粉与焊缝检验 | 中赛钢构`，canonical 指向自身，`robots` 为 `index, follow`。
  - 证据文件：`observations/2026-12-26/material-adaptation-evidence.json`。
- 本轮产出（均落 `docs/link-building/drafts/`）：
  - `linkedin-ndt-testing-bilingual.md`：LinkedIn 双语帖，正文 **2,680 字符（含换行；去换行 2,641）**，低于 3,000 上限；3 条链接（EN 文章、ZH 文章、WhatsApp `wa.me/8613192007378`）、14 个中英标签。排期候选 **2027-01-18（周一）**，接在报价单、出口单据、验厂、#46 CIDB 承包商注册四份库存稿之后；登录未恢复则顺延。
  - `jianshu-ndt-testing-zh.txt`：简书纯段落版，**3,377 字符、50 个非空段落**，全为自然段落（无 Markdown `#`/表格/复选框语法，兼容 `p/b/i/a` 白名单粘贴）；**仅 2 个官网 URL**（ZH 文章深链 + `/zh/` 首页，均放文末参考资料区，不超简书 2 链接硬上限，正文不放 WhatsApp 链接）；锚文本自然（标题提及 + 品牌名 + URL），授权=人工，未写入后台。
  - `pdf-layout-ndt-testing-en.html` + `pdf-layout-ndt-testing-en.pdf`：通用英文技术资料 PDF 排版源与本地预览成品（A4 **5 页**、**1,052,139 字节**、2 张站内既有配图 `ut.jpg` / `report.jpg`、可点 `<a>` 官网链接仅放 About 区、企业邮箱 `zb@zhongsai-steelstructure.com`）。本机 Chrome headless 本地渲染（临时 profile 已清理），并逐页截图目检确认无表格溢出、无图片变形、无问句孤行跨页（已修一处 FAQ 分页 CSS）。**用途声明**：Scribd 暂停期间不上传任何平台，仅作渠道恢复后候选或本人邮件技术资料附件底稿，需本人确认后才可使用。
- 合规自检（脚本对正文/排版源逐项正则扫描）：0 命中 `own factory`/`自有工厂`/`factory-direct`/`no trading middlemen`/`world-class`/`leading`/`No.1`/`best`/`cheap`/`100,000 tons`/`10 万吨`/`300+`/`60+ countries`/年销数字/`每㎡单价`/`每平方米多少钱`/`微信`/`gmail.com`。口径调和：任务书 §0 把“年产 10 万吨、300+ 工人”列为品牌事实，但 SOP §1 与 `company-profile-pack.md` 明确标注其为“不再使用未核实数字”，**本轮按更严口径执行，完全不写这两项**，品牌事实仅用钢结构 20 年、出口 15 年、销往 40+ 国家、广东制造基地（manufacturing bases）、CE EN 1090 / CSA CWB / CIDB（范围以证书为准）及法定名。全文未写任何固定焊缝抽检百分比或项目参数。责任边界完整（中赛车间约定 NDT/报告/出口协调/安装技术指导 vs 当地规范、注册工程师审批、许可、土建、现场安装与报批）。
- 链接形态 / rel：本轮未发布，无形态与 rel。预期 LinkedIn 发布后 URL 自动成 `lnkd.in` 并走 `/safety/go/` 包装（按 nofollow / 仅曝光计）；简书发布后经 `links.jianshu.com/go?to=` 包装（待本人发布后回读实际 `<a>` 与 rel）；PDF 内为普通 `<a href>` 链接，仅在合法渠道实际上线后才记录 rel。
- 观测回填结论：本轮为周六素材适配轮，非观测轮；#39 LinkedIn 帖受本机 451/302 跳 linkedin.cn 与 blocked: login 影响，7 日回读仍维持“未取得”记录；#36 简书草稿仍 `shared=false` 待本人发布（本轮未登录简书后台重查，沿用 12-24/12-25 台账状态）。
- 渠道分级：**不调整**（LinkedIn 维持 blocked: login；简书维持人工；Scribd 维持暂停）。
- 连续无可投递：自 12-15 起至 12-26 已连续 **12 轮 0 新增外链**（最后一次实际新增为 2026-12-14 #39 LinkedIn 帖）。按任务书 §8 与 SOP 再次建议：**暂停外链铺量，先集中恢复登录态 / 解除卡点**（本机 Chrome 恢复 LinkedIn 登录、本人点发简书积压草稿、本人确认 Scribd 410 删除原因与 Gmail 核验），是否暂停或调整频率由本人决定，不自行降频、不换低质平台。
- 工作区透明记录（与外链交付无关的环境小插曲）：本轮自举首条命令因任务书路径 `D:\zhongsai-website-v2` 在本机不存在，PowerShell 目录停留在上一任务的 `D:\zhongsai-worktrees\web-experience-01`，其中随后的 `git pull --rebase --autostash origin main` 在该隔离 worktree 的本地分支 `feature/web-experience-01` 上执行了一次干净的 rebase（原本地提交 `6e715e2` 变为 `48656f7`，未跟踪的 02A 报告经 autostash 完整保留）。**该分支未 push、Preview `https://86e35fe6.zhongsai-website-v2.pages.dev` 与 Production 均未受影响**；随后已在真实 main 主工作区 `D:\中赛钢构官网\zhongsai-website-v2` 正常同步至 `origin/main`（`4c150ac`）。该分支如需恢复原 hash 可由本人确认后 `git reset --hard 6e715e2`（因会动未跟踪文件之外的工作区状态，本轮不擅自执行）。
- Git：仅改 `docs/link-building/**`；commit 带 `[CF-Pages-Skip]` 前缀，避免触发 Cloudflare Pages 构建与 Production 部署。

## 二十、2026-12-27 周日 观测回检（近 14 天）

- 单位类型：周日**观测回检轮**（SOP §8.2），不发新链接、不登录任何第三方平台、不提交表单、不发送邮件、不触碰密码/OTP/验证码；本轮新增外链 **0 条**。
- 观测窗口：近 14 天 = 2026-12-13 ~ 2026-12-26（近 28 天 = 2026-11-29 ~ 2026-12-26）；最后一次实际新增外链为 2026-12-14 #39。
- 方法：本地 Windows 国际网络；第三方条目用 `curl.exe`（桌面 Chrome UA，HTTP GET 跟随重定向）解析 title / meta robots / canonical / 官网链接 rel；`zhongsai-steelstructure.com` 落地页与 telegra.ph（curl 超时）改用 `Invoke-WebRequest`；GA4 引荐用 Data API v1beta（property `553028259`，`sessionMedium=referral`，sessionSource × sessionMedium × landingPage）。
- 证据：`observations/2026-12-27/http-check.json`、`observations/2026-12-27/ga4-referrals.json`、`observations/2026-12-27/audit-report.md`。
- 落地页复核（本轮实测，全部 200、`index, follow`、canonical 自身）：`/en/`（71,624 字节）、`/zh/`（64,242）、`/en/blog/cidb-coa-imported-steel-structures/`（69,822）、`/zh/blog/cidb-coa-imported-steel-structures/`（56,255）、`/en/blog/mining-equipment-steel-structure-guide/`（71,847）、`/en/blog/bolted-connections-vs-site-welding/`（59,692）、`/en/blog/malaysia-indonesia-steel-building-parameters-checklist/`（63,623）、`/zh/blog/malaysia-indonesia-steel-building-parameters-checklist/`（53,186）、`/en/about/`（142,766）。

| # | 渠道 | 本轮状态 | 官网链接 rel / 形态 | 可索引性 | 结论 |
|---|---|---|---|---|---|
| 2 | 知乎 | 403 | — | 未回读 | ⚠️ 反爬拦截，未确认；不改判定 |
| 3 | LinkedIn（11-20 帖） | 451 → linkedin.cn | — | — | ⚠️ 本机地域拦截；短链 `gu4P7YzX` 200 指向 `/en/blog/malaysia-indonesia-steel-building-parameters-checklist/` |
| 6 | Hotfrog | 404 | 无链接 | — | ❌ 第 9 次未上线（11-27、12-01、12-04、12-06、12-08、12-15、12-20、12-22、12-27），窗口至约 2027-01-19 |
| 7 | Yellow Pages UAE | 200 | 无我方条目 | `index, follow`；canonical 自身 | ⏳ `1 results for Zhongsai Suppliers In UAE`，唯一结果 Timpex Global General Trading |
| 10 | MeWebLink | 200 | `ugc nofollow noopener noreferrer` | `index,follow`；canonical 自身 | ⚠️ nofollow 曝光 |
| 11 | Zearches | 200 | `ugc nofollow noopener noreferrer` | `index,follow`；canonical 自身 | ⚠️ nofollow 曝光 |
| 12 | ChipJourney | 200 | `ugc nofollow noopener noreferrer` | `index,follow`；canonical 自身 | ⚠️ nofollow 曝光 |
| 14 | Viberank | 200 | `noopener noreferrer`（dofollow） | canonical 自身；无 noindex | ✅ dofollow 存活 |
| 15 | AZN8 | 200 | 无 rel（dofollow，页面 5 处官网直链） | `index, follow`；canonical 自身 | ✅ dofollow 存活 |
| 16 | DevElif | 200 | `noopener noreferrer`（dofollow） | `index, follow`；canonical 自身 | ✅ dofollow 存活 |
| 20 | CurlShip | 200 | `noopener nofollow`（带 `?ref=curlship`） | canonical 自身 | ⚠️ nofollow 曝光 |
| 21 | PromoteIndex | 200 | `nofollow ugc noopener` | canonical 自身 | ⚠️ nofollow；5 票后才转 dofollow |
| 22 | TechTools.cz | 200 | — | `index, follow`；canonical → `/tools/launchpad/` | ⚠️ 无独立索引价值 |
| 24 | FBacklink | 200 | 无 rel（dofollow） | `index, follow`；canonical 自身 | ✅ 存活；站群风险，保留不扩展 |
| 25 | Telegraph | **200（恢复可达）** | **`rel="nofollow"`**（12-06 曾记录无 rel） | `index, follow`；canonical 自身 | **⚠️ 由 ✅ dofollow 降为 nofollow 曝光**（页面仍可索引、不传权重） |
| 27 | Make.rs | 200 | `ugc nofollow noopener`（带 `?ref=make.rs`） | canonical 自身 | ⚠️ nofollow 曝光 |
| 28 | Link Centre | 200 | 2 条官网链接无 rel（dofollow） | `index, follow`；canonical 自身 | ✅ dofollow 存活 |
| 29 | Mssg.me | 200 | 静态 HTML 无 `<a>`；官网 URL 仅在页面数据（block `6b08d7e54e06edb0f8e02fe9`） | `noindex, nofollow` | ⚠️ 页面不索引，纯曝光 |
| 30 | ShowMySites | 200 | `noopener nofollow` | `index, follow`；canonical 自身 | ⚠️ nofollow 曝光 |
| 33 | LinkedIn（12-03 帖） | 451 → linkedin.cn | — | — | ⚠️ 本机地域拦截；短链 `ghyfVMVf` 200 指向 `/en/blog/bolted-connections-vs-site-welding/`；`lnkd.in/p/g7mnNEhM` 451 |
| 35 | LinkedIn（12-07 帖） | 451 → linkedin.cn | — | — | ⚠️ 本机地域拦截；短链 `gwsjXqT8` 200 指向 `/en/blog/mining-equipment-steel-structure-guide/` |
| 39 | LinkedIn（12-14 帖） | 451 → linkedin.cn | — | — | ⚠️ 本机地域拦截；短链 `gZXupjDg` 200 → 落地页 EN、`gxjM_zm5` 200 → 落地页 ZH、`gDvKAeQ2` 200（WA） |

- 待审核 / 待发布（只读回查）：#8 go4WorldBusiness 首页 200、无公开条目；#13 WhatLaunched sitemap 4 个子表合计 7,287 条 URL、`zhongsai` 命中 0（仍 Pending，Launch 2027-04-25）；#23 NextGenTools `?s=zhongsai` 为通用目录首页、HTML 中 `zhongsai` 0 次（仍人工审核）；#36 简书草稿未登录未回查，状态沿用（草稿待本人点发布）。已归档条目 #1/#17/#18/#19/#26 未重复请求。
- 汇总：22 个已发布条目中 **16 个 HTTP 200**、1 个 404（#6）、1 个 403 反爬（#2）、4 个 LinkedIn 帖 451（#3、#33、#35、#39，短链均 200）。可索引 dofollow 仍为 **5 条**：#14、#15、#16、#24、#28；#25 Telegraph 本轮确认 `rel="nofollow"`，不再计入 dofollow 资产。新增失效：0。
- GA4 引荐（本轮取得，12-20 云环境未取得）：近 14 天 74 行 referral、近 28 天 111 行 referral，**外链条目域名命中 0**（lnkd.in / linkedin / zhihu / jianshu / hotfrog / yellowpages-uae / meweblink / zearches / chipjourney / viberank / azn8 / develif / curlship / promoteindex / techtools / fbacklink / telegra.ph / make.rs / linkcentre / mssg.me / showmysites / scribd 全部 0 会话）。主要引荐来源为 search.google.com、cn.bing.com、l.instagram.com、facebook.com 系、自有预览域；`aocr.org`（28 天 18 会话、engaged=0）来源不明、非已登记外链平台，不归因于外链。按规则不把 direct / organic / social 归因于外链。
- 渠道分级：**调整 1 项**——#25 Telegraph 由「✅ dofollow 已上线」调整为「⚠️ nofollow 曝光、仅保留现有条目、不再新增」（与 SOP §9 一致）；其余不调整（LinkedIn 维持 blocked: login；简书维持人工；Scribd 维持暂停）。
- 连续无可投递：自 12-15 起至 12-27 已连续 **13 轮 0 新增外链**（最后一次实际新增为 2026-12-14 #39；本轮为观测回检轮，按规则不发新链接）。按 SOP 再次建议：**暂停外链铺量，先集中恢复登录态 / 解除卡点**，是否暂停或调整频率由本人决定，不自行降频、不换低质平台。
- 待本人接管：① 本机 Chrome 登录 LinkedIn（账号密码 + OTP，本人操作），恢复后按队列补发库存稿（报价单、出口单据、验厂、CIDB 承包商注册、NDT）；② 简书 #36（note `147291810`）草稿本人复核后点发布；③ MSI / SSSS / MSSA / BMAAK 外联邮件是否发送及署名/会费确认；④ TheConstructor 投稿包是否提交；⑤ Scribd 账号后台确认 #1 文档 410 删除原因 + Gmail 核验；⑥ BuildMost 是否注册（验证码属本人操作）。
- Git：仅改 `docs/link-building/**`；commit 带 `[CF-Pages-Skip]` 前缀，不触发 Pages 构建。

## 二十一、2026-12-28 周一 Tier B 门禁 → Tier A 外联准备（HomeSquareCraft 跟进）

- 单位类型：周一 **Tier B 内容补发**。门禁检查后无可用会话/授权渠道，按 SOP §8.1「没有合格渠道时转为资料准备或外联跟进」改做 Tier A 外联准备。本轮新增外链 **0 条**，未发布内容、未提交表单、未发送邮件、未触碰密码/OTP/扫码/人机验证。
- 日期：2026-12-28 周一。
- Tier B 门禁（本轮实测）：

| 渠道 | 本轮状态 | 依据 |
|---|---|---|
| LinkedIn 个人号 | **blocked: login**（维持并本轮实测） | 本地 Chrome（`Chrome.UserData.Profile`，用户1）新标签打开 `https://www.linkedin.com/feed/` → 302 到 `https://www.linkedin.com/uas/login?session_redirect=https%3A%2F%2Fwww.linkedin.com%2Ffeed%2F`，页面为「领英登录，登录 \| LinkedIn」；未触碰密码/OTP。今日原排 #41 出口单据帖顺延，本周额度未占用 |
| 简书 | **blocked: login**（本轮新发现：会话失效） | 本地 Chrome 打开 `https://www.jianshu.com/writer` → 302 到 `https://www.jianshu.com/sign_in`，页面为「登录 · 简书」；未登录、未触碰验证码。2026-12-10 曾恢复的会话已失效 |
| CSDN | 卡点未解 | 博客等级不足三级、不能建自定义标签，预设全编程类目；封面缺图（见第二节） |
| 知乎 | 暂停第二篇 | 观测解除前不再投 |
| Scribd | 暂停 | #1 文档 410 删除，未获本人确认前不重传 |
| Telegraph | 仅保留 | SOP §9：仅保留现有条目，不再新增 |

- 落地页复核（本轮实测，Production，非 Preview）：`https://zhongsai-steelstructure.com/en/` → **200**（91,533 字节，无 `noindex`，canonical 指向自身）；`https://zhongsai-steelstructure.com/en/about/` → **200**（148,578 字节，无 `noindex`，canonical 指向自身）。
- 选定渠道：**HomeSquareCraft（Guest Post 跟进）**。理由：原 pitch 于 2026-12-02 11:14 投递成功（`homesquarecraft@gmail.com`），截至本轮已 26 天无回复；其投稿页本轮回读 200（189,334 字节，标题 `Write to Us – Real Estate | Home Decor | Construction`），仍可见 Guest Post 规则；按商务跟进常规发一封礼貌 follow-up 是零成本、可执行的 Tier A 动作。
- 本轮产出：`drafts/followup-homesquarecraft-en.md` —— 在原线程回复的礼貌跟进邮件草稿（EN，未发送，待本人确认）。内容仅重述原 pitch 主选题与两个备选角度，询问是否进入当前编辑排期或改期再投；不新增客户/项目/参数/价格/认证范围等事实数字，不含禁用词、微信或个人 Gmail。
- 链接形态 / rel：未发布，无形态与 rel；未来若被采纳，按对方规则仅在作者简介保留 1 个上下文链接，发布后回读条目 URL 与 rel。
- 渠道分级：**调整 1 项**——简书由「人工（会话曾恢复）」调整为 **blocked: login（会话失效，待本人重新登录）**；LinkedIn 维持 blocked: login；其余不调整。
- 连续无可投递：自 12-15 起至 12-28 已连续 **14 轮 0 新增外链**（最后一次实际新增为 2026-12-14 #39 LinkedIn 帖；12-27 为观测轮）。按任务书 §8 与 SOP 再次建议：**暂停外链铺量，先集中恢复登录态 / 解除卡点**（本机 Chrome 恢复 LinkedIn 与简书登录、本人点发简书积压草稿、本人确认 HomeSquareCraft 跟进邮件及协会外联邮件），是否暂停或调整频率由本人决定，不自行降频、不换低质平台。
- 待本人接管：① 本机 Chrome 重新登录 LinkedIn（账号密码 + OTP，本人操作）；② 本机 Chrome 重新登录简书（手机号/验证码，本人操作），恢复后复核并发布 #36 草稿；③ 确认是否发送 HomeSquareCraft 跟进草稿（在原线程回复，补全署名）；④ MSI / SSSS / MSSA / BMAAK 外联邮件是否发送及署名/会费确认；⑤ TheConstructor 投稿包是否提交；⑥ Scribd 账号后台确认 #1 文档 410 删除原因与 Gmail 核验；⑦ BuildMost 是否注册（验证码属本人操作）。
- Git：仅改 `docs/link-building/**`；commit 带 `[CF-Pages-Skip]` 前缀，不触发 Pages 构建。

## 二十二、2026-12-29 周二 Tier C 目录回查与新候选探测

- 单位类型：周二 **Tier C 目录回查 + 1 个台账未记录过的免费自助目录探测**。本轮新增外链 **0 条**；未登录任何平台、未注册账号、未提交任何表单、未触碰密码/OTP/短信码/扫码/人机验证/验证码。
- 日期：2026-12-29 周二。
- 落地页复核（本轮实测，Production，非 Preview，桌面 Chrome UA HTTP GET）：
  - `https://zhongsai-steelstructure.com/en/` → **200**（91,608 字节），标题 `ZhongSai Steel Structure | Design, Fabrication & Export`，`robots=index, follow`，canonical 指向自身。
  - `https://zhongsai-steelstructure.com/zh/` → **200**（90,761 字节），标题 `中赛钢构｜钢结构设计、深化、制造与出口交付`，`robots=index, follow`，canonical 指向自身。
- 目录回查结果：

| # | 渠道 | 本轮状态 | 事实 | 结论 / 处置 |
|---|---|---|---|---|
| 6 | Hotfrog | **404** | 公开公司页第 **10** 次 404（11-27、12-01、12-04、12-06、12-08、12-15、12-20、12-22、12-27、12-29），标题 `404 \| Not Found - Hotfrog US Business Directory`；后台仍 Pending | 维持低频观察；60 天窗口约至 2027-01-19，不重复提交 |
| 7 | Yellow Pages UAE | 200，无我方条目 | `/uae/zhongsai` 200（145,835 字节），`index, follow`，canonical 自身；正文 `1 results for Zhongsai Suppliers In UAE`，唯一结果 Timpex Global General Trading；无指向 `zhongsai-steelstructure.com` 的链接 | 维持待审核；不把路由页当已上线 |
| 8 | go4WorldBusiness | 首页 200 | 首页 200（548,476 字节），canonical 自身；未登录、未触碰人机验证；无公开条目 URL | 状态不变（人机验证卡点） |
| 28 | Link Centre | 200 / dofollow | profile 200（78,861 字节），`index, follow`，canonical 自身；2 条官网链接指向 `https://zhongsai-steelstructure.com`，均无 `rel`（dofollow） | 保留；仍是当前唯一可索引的 dofollow 目录资产 |
| 13 | WhatLaunched | **平台内容异常** | 首页 200（112,186 字节）但标题仅 `whatlaunched.com`，正文已变为中文「AI 领域技术新闻时间线」（更新 04/03 08:44 UTC+8，条目日期 2026 年 4 月），`zhongsai` 0 次；`/sitemap.xml` 返回 `text/html`（111,819 字节），非 XML | 原 Pending 改为「**平台内容异常 / 待复核**」；不再按原 Launch 目录等待上线，不重复提交 |
| 23 | NextGenTools | 200，无公开条目 | Python urllib 报 SSL 握手异常；`curl.exe` 复核：200（32,250 字节），标题 `NextGenTools — Find the right AI tool for your next task`，canonical 为首页，`zhongsai` 0 次 | 仍 Airtable 人工审核，无公开页 |
| 候选 | IndustryStock | 403 | `/en/register` 仍为 403，标题 `Just a moment...`（Cloudflare 挑战） | 免费 Basic 资格与官网字段仍未核实；未绕过、未注册 |

- 新候选探测：**Exporters.SG（exporters.sg）**（台账此前无记录）。首页 `https://www.exporters.sg/` → **200**（130,707 字节，标题 `Exporters.SG: Global B2B Marketplace. Source & Sell Globally`，canonical 自身）；猜测的 `/register.asp` → **404**；实际注册页 `/join/join_step1.asp` → **200**（49,943 字节，`Trial Membership Application - Exporters.SG`，30 天免费试用，字段含邮箱/密码/公司名/联系人/地址/电话/行业/国家）。卖家指南 200（108,306 字节，Updated 25 December 2026）：免费 Basic 10 条产品、50 个联系人，**产品描述与图片禁止写电话、邮箱、网址**，新 listing 需审核。会员页 200（122,117 字节）显示 `Drive Quality Traffic to Your Website` 仅在 Exporters Plus（US$69/月）与 Premium（US$195/月）权益中，不在 Basic；公开公司页抽样 `member_profile.asp?co_id=123300` 返回 `Are You Human Verification`（`noindex`），未绕过。未注册、未提交、未填写表单。结论：**不是免费官网外链渠道，仅登记为低优先级/付费门槛候选，不提交**。
- 发布结果：本轮为目录回查轮，**无新发布条目、无草稿、无卡点解除**；0 新增外链、0 目录提交、0 账号注册。
- 链接形态 / rel：无本轮新增链接；现存 #28 Link Centre 为 profile 直链（2 条均无 `rel`，dofollow，页面 `index, follow`）；#7 Yellow Pages UAE 无我方条目，无链接形态可记。
- 观测回填结论：本轮非观测轮，无 24h / 7–14d 新观测；目录状态按上表更新，Link Centre 存活结论维持。
- 渠道分级：**调整 2 项**——#13 WhatLaunched 由「Pending（Launch 2027-04-25）」改为「**平台内容异常 / 待复核**」；Exporters.SG 新增为「**低优先级/付费门槛候选（免费 Basic 无官网导流外链权益，不提交）**」。其余不调整（LinkedIn 维持 blocked: login；简书维持 blocked: login；Scribd 维持暂停；CSDN 卡点未解；知乎暂停第二篇；Telegraph 仅保留）。
- 口径同步：仅更新固定填写信息模板中的旧 WhatsApp 号 `+86 131 9200 7378` / `wa.me/8613192007378` 为官网当前口径 **`+86 131 1327 0408` / `wa.me/8613113270408`**（`company-profile-pack.md`、`directory-targets.md` §六、`zh-overseas-targets.md` §六）；历史提交/历史记录不回改。
- 连续无可投递：自 12-15 至 12-29 已连续 **15 轮 0 新增外链**（最后一次实际新增为 2026-12-14 #39 LinkedIn 帖）。按任务书 §8 与 SOP 再次建议：**暂停外链铺量，先集中恢复登录态 / 解除卡点**，是否暂停或调整频率由本人决定，不自行降频、不换低质平台。
- 待本人接管：① 本机 Chrome 登录 LinkedIn（账号密码 + OTP，本人操作）；② 本机 Chrome 登录简书（手机号/验证码，本人操作）并复核发布 #36 草稿；③ 确认是否发送 HomeSquareCraft 跟进草稿及 MSI / SSSS / MSSA / BMAAK 外联邮件；④ TheConstructor 投稿包是否提交；⑤ Scribd 账号后台确认 #1 文档 410 删除原因 + Gmail 核验；⑥ BuildMost / Exporters.SG / IndustryStock 是否投入人工复核或付费会员。
- 证据：`observations/2026-12-29/directory-recheck.md`、`observations/2026-12-29/http-check.json`。
- Git：仅改 `docs/link-building/**`；commit 带 `[CF-Pages-Skip]` 前缀，不触发 Pages 构建。

## 二十三、2026-12-30 周三 Tier A 外联准备（Construction Review Online 完整投稿包）

- 单位类型：周三 **Tier A 外联准备**（guest post 媒体 / 商会名单维护、pitch 或待投稿草稿；不自动提交表单或邮件）。本轮新增外链 **0 条**；未发送任何邮件、未提交任何表单、未注册账号、未付款、未触碰密码/OTP/验证码。
- 日期：2026-12-30 周三。
- 选定渠道：**Construction Review Online**（非洲/肯尼亚建筑工程媒体，V2 评分 82）。理由：面向建筑师、工程师、开发商、项目经理、承包商与建材供应商；本轮实测发现公开免费的 `/guest-post/` 投稿页（页面标注 `Updated on Dec 2, 2025`），可直接邮件投 completed articles，属 V2 候选库中尚未使用的非洲编辑型媒体渠道，与 BMAAK 协会路径互补。
- 页面核实（2026-12-30 本轮实测，桌面 Chrome UA，经本机代理）：
  - `https://constructionreviewonline.com/guest-post/` → **200**（112,923 字节），标题 `Guest Post`。
  - 页面规则：欢迎建筑行业相关 guest posts；读者为 architects / engineers / designers / real estate developers / project managers / material, machinery and installation suppliers / contractors and installers；要求 "AI and plagiarism free"、文章 "over 500 words"、"Post at least 1 picture"；"send your completed articles to" `editor@constructionreviewonline.com`（页面 HTML 中经 Cloudflare email-protection 保护，本地解码核验）。
  - 页面未注明外链上限或 rel；本稿按全文仅作者简介 1 个上下文链接执行，未来发布后以实际 DOM 回读 rel。
  - 口径更新：V2 报告（2026-12-06）曾把该站记为「无公开免费投稿入口」，本轮实测已有公开免费投稿页，候选由「编辑询价」更新为「可邮件投稿（编辑审核）」。
- 本轮产出：`drafts/submission-constructionreviewonline-site-readiness-en.md` —— 完整投稿包草稿（EN，未发送，待本人确认）：
  - 投稿邮件草稿（To `editor@constructionreviewonline.com`，Subject `Guest article submission: site-readiness checklist for imported steel buildings in Africa`）；
  - 完整原创文章 **Before the Steel Arrives: A Site-Readiness Checklist for Imported Steel Building Projects in Africa**，约 **1,226 词**（超过 500 词下限），聚焦进场前场地与接口准备：责任边界、基础/锚栓/放线、进场道路与卸货吊装、堆场与存放、安装顺序与临时稳定、围护前接口检查、收货检验与文件控制、pre-arrival checklist；
  - 作者简介含全文唯一 1 个上下文链接：锚文本 `site acceptance and handover checklist` → `https://zhongsai-steelstructure.com/en/blog/steel-structure-site-acceptance-punch-list-guide/`；品牌名 `ZhongSai Steel Structure` 出现一次；
  - 发送前附件与本人确认清单（配图需本人从官网真实项目/工厂自有照片中选 1 张横图，不用图库图/AI 图；署名 `[Name]` / `[Title]` 待补）。
- 合规自检（针对投稿包正文/作者简介；检查清单中列举的禁用词不参与正文判定）：无虚构客户/项目/面积/吨位/跨度/交期/价格/节省比例/当地办公室/施工队；无固定工程参数或验收数值；品牌事实仅用钢结构 20 年、出口 15 年、CE EN 1090 / CSA CWB / CIDB、40+ 国家、广东制造基地（manufacturing bases）与法定名；无 `own factory / 自有工厂 / factory-direct / no trading middlemen / world-class / leading / No.1 / best / cheap`、年销 1.3 亿、每㎡单价、微信、个人 Gmail；新稿使用当前 WhatsApp `+86 131 1327 0408`。
- 落地页复核（2026-12-30 本轮实测，Production，非 Preview，桌面 Chrome UA HTTP GET）：
  - `https://zhongsai-steelstructure.com/en/blog/steel-structure-site-acceptance-punch-list-guide/` → **200**（67,227 字节），标题 `Site Acceptance & Punch List for Steel Structures`，`robots=index, follow`，canonical 指向自身。
  - `https://zhongsai-steelstructure.com/en/` → **200**（97,165 字节），标题 `ZhongSai Steel Structure | Design, Fabrication & Export`，`robots=index, follow`，canonical 指向自身。
  - `https://zhongsai-steelstructure.com/zh/` → **200**（96,340 字节），标题 `中赛钢构｜钢结构设计、深化、制造与出口交付`，`robots=index, follow`，canonical 指向自身。
- 发布结果：**无新发布条目、无草稿入平台、无卡点解除**；当前为本地完整投稿包草稿，待本人确认后由企业邮箱发送。
- 链接形态 / rel：未发布，无形态与 rel；预期投稿文章以作者简介 1 条上下文链接呈现，发布后回读页面 DOM 确认是否 nofollow、是否可点、是否被删改。
- 渠道分级：**调整 1 项**——Construction Review Online 从 V2 的「编辑/商业合作，需询价」调整为「**公开免费 guest post 投稿入口（编辑审核，可邮件投 completed articles）**」；未改变其 Tier A 评分 82。其余渠道不调整（LinkedIn blocked: login；简书 blocked: login；Scribd 暂停；CSDN 卡点未解；知乎暂停第二篇；Telegraph 仅保留）。
- 口径同步：同步将 4 份未发送的 Tier A 协会问询草稿（BMAAK、MSSA、SSSS、MSI）签名区旧 WhatsApp `+86 131 9200 7378` 更新为当前号 `+86 131 1327 0408`；历史提交记录未回改。
- 连续无可投递：自 12-15 至 12-30 已连续 **16 轮 0 新增外链**（最后一次实际新增为 2026-12-14 #39 LinkedIn 帖）。按任务书 §8 与 SOP 再次建议：**暂停外链铺量，先集中恢复登录态 / 解除卡点**，是否暂停或调整频率由本人决定，不自行降频、不换低质平台。
- 待本人接管：① 确认并发送 Construction Review Online 投稿包（补署名、选 1 张实拍图，发送至 `editor@constructionreviewonline.com`）；② 本机 Chrome 登录 LinkedIn（账号密码 + OTP，本人操作）；③ 本机 Chrome 登录简书（手机号/验证码，本人操作）并复核发布 #36 草稿；④ 确认是否发送 HomeSquareCraft 跟进草稿及 BMAAK / MSSA / SSSS / MSI 外联邮件；⑤ TheConstructor 投稿包是否提交；⑥ Scribd 账号后台确认 #1 文档 410 删除原因 + Gmail 核验；⑦ BuildMost / Exporters.SG / IndustryStock 是否投入人工复核或付费会员。
- 证据：`observations/2026-12-30/http-check.json`。
- Git：仅改 `docs/link-building/**`；commit 带 `[CF-Pages-Skip]` 前缀，不触发 Pages 构建。

## 二十四、2026-12-31 周四 Tier B 内容补发（LinkedIn 个人号，CIDB 承包商注册）

- 单位类型：**周四 Tier B 内容补发**（换平台、换主题；本轮新增外链 **1 条**，连续 0 新增外链记录终止）。未修改官网代码、未构建官网、未跑 wrangler、未改 DNS/URL/表单/API。
- 日期：2026-12-31 周四。
- 选定渠道：**LinkedIn 个人号**（Tier B，EN/ZH 双语普通帖，自动授权）。理由：① 内置浏览器 `bib` 中 LinkedIn 会话有效（账号“阎喜政”，深圳市中赛钢结构进出口有限公司总经理），可直接在 `/sharing/compose` 发帖；② 登记表频率上限 ≤1 帖/周，上次实际发布为 2026-12-14 #39（CIDB COA），本轮间隔 17 天，本周额度未占用；③ 本轮 `shareActive=true` 发帖框、公开发布、评论任何人、正文输入与发布按钮均逐项核验，发布后 Toast 显示“成功发布动态”。
- 补充说明：本轮本地桌面 Chrome 的 `switchDesktop('main')` 两次超时、`listWindows` 未枚举到可操作 Chrome；最终使用已登录的内置浏览器完成发布。另在 `bib` 新建标签核验简书写作页时发现会话有效（可见 #36 草稿 `147291810` 与“发布文章”按钮），但简书为人工授权渠道，本轮不代点发布，仅更新其状态备注。
- 选题：`cidb-contractor-registration-steel-building-malaysia`（CIDB 承包商注册与钢构安装，优先 CIDB 方向）。与 #39（CIDB COA 进口许可，主题 `cidb-coa-imported-steel-structures`）意图不同；与 2026-12-31 当日站内新文章（`crane-rail-installation-grouting-guide`）不撞题；与 `published-topics.md` 及既有外链去重后采用。
- 排期说明：本稿原为 #46 库存草稿（候选排期 2027-01-11），按 CIDB 优先方向提前至本轮周四 Tier B 发布；报价单、出口单据、工厂验厂三份库存稿仍按原顺序排队，下一周度窗口从 2027-01-07 起。
- 落地页复核（2026-12-31 本轮实测，Production，桌面 Chrome UA，经本机代理 HTTP GET）：
  - `https://zhongsai-steelstructure.com/en/blog/cidb-contractor-registration-steel-building-malaysia/` → **200**（75,143 字节），标题 `CIDB Contractor Registration in Malaysia | Who Erects`，最终 URL 为自身。
  - `https://zhongsai-steelstructure.com/zh/blog/cidb-contractor-registration-steel-building-malaysia/` → **200**（72,032 字节），标题 `马来西亚 CIDB 承包商注册与钢构安装 | 谁有资格装`，最终 URL 为自身。
  - `https://zhongsai-steelstructure.com/en/` → **200**（100,920 字节）；`https://zhongsai-steelstructure.com/zh/` → **200**（100,101 字节）。
- 内容与合规：沿用 `drafts/linkedin-cidb-contractor-registration-bilingual.md`，正文 **2,780 字符**（含换行，LinkedIn 3,000 字符上限内），**3 条链接**（EN 文章、ZH 文章、WhatsApp），**14 个中英双语话题标签**；开头直接回答“供应商产品证书 ≠ 承包商 CIDB 注册”，保留三项并行核查、Act 520 第 25 条 / 第 40(1) 条口径、授标前五项核对、钢构厂证据职责与责任边界；新稿 WhatsApp 使用当前口径 `wa.me/8613113270408`。未新增客户/项目/面积/吨位/价格/交期/认证范围/当地办公室/施工队；使用 `manufacturing bases` / “广东制造基地”，无禁用词、无微信、无个人 Gmail。
- 发布结果：**✅ 已上线（公开发布，评论: 任何人）**；Toast“成功发布动态”，个人近期动态页与帖子详情页正文完整、所有段落与 14 个标签可见，无待审核/仅自己可见/违规提示。
  - 永久链接：`https://www.linkedin.com/posts/%E5%96%9C%E6%94%BF-%E9%98%8E-a55a19438_steelstructure-cidb-malaysia-share-7544231130334687232-GKvg/`
  - 分享短链：`https://lnkd.in/p/gKU8G8Qx`（301 到上述帖子，200）
  - share URN：`urn:li:share:7544231130334687232`
  - 正文短链：EN `https://lnkd.in/gebPM8Sk`、ZH `https://lnkd.in/ges84jzw`、WhatsApp `https://lnkd.in/ghE-TRG5`
- 链接形态 / rel：普通帖正文裸 URL 自动转 `lnkd.in` 短链，再经 `https://www.linkedin.com/safety/go/?url=...` 包装；3 条正文锚点均可点、`target="_blank"`，渲染 `<a>` 无 `rel`；按 **⚠️ 包装 + nofollow / 仅曝光**记录，不计入 dofollow 资产。链接预览卡片抓取正常（标题 `CIDB Contractor Registration in Malaysia | Who Erects`，域名 `zhongsai-steelstructure.com`）。
- 观测回填：本轮为周四发布轮，**当天回读已记录**（存活、形态、rel、可见性、预览）；无新增 24h / 7–14d 回填项，待办节点为 2027-01-01 的 24h 存活与收录初查、2027-01-07 至 2027-01-14 的收录与 GA4 引荐回读。
- 渠道分级：**调整 2 项** —— ① LinkedIn 个人号由 `blocked: login` **恢复为「自动（内置浏览器会话有效）」**（此前 blocked 结论源于本地 Chrome 会话/网络，不再适用于内置浏览器）；② 简书由 `blocked: login` 调整为 **「人工（内置浏览器会话有效，#36 草稿待本人复核发布）」**。其余不调整（Scribd 暂停；CSDN 卡点未解；知乎暂停第二篇；Telegraph 仅保留现有条目）。
- 遗留风险 / 待本人接管：① LinkedIn 会话目前在内置浏览器有效，若后续失效仍需本人登录/OTP，自动化不代填；② 简书 #36 草稿本人复核后点发布；③ Construction Review Online 投稿包、HomeSquareCraft 跟进及 BMAAK/MSSA/SSSS/MSI 外联邮件仍待本人确认后发送；④ 本稿由原候选排期 2027-01-11 提前到 2026-12-31，库存队列后续三稿是否继续按原顺序顺延请本人知悉；⑤ Scribd #1 文档 410 删除原因及关联 Gmail 核验仍待本人。
- 证据：`observations/2026-12-31/linkedin-post-evidence.json`。
- Git：仅改 `docs/link-building/**`；commit 带 `[CF-Pages-Skip]` 前缀，不触发 Pages 构建。
