# 外链目标清单（按「买家所在国」重组版）

> 原则：外链只落在**买家所在国**，不再做美国/欧洲的通用目录。
> 状态标注只有三种：✅ 已上线、⏳ 进行中、❌ 已验证走不通。未实测的一律写「待验证」，不预设结论。
>
> **V2 调整（2026-12-06）**：通用黄页/目录不再是外链主路径。优先顺序改为“行业协会/学会 → 工程媒体/知识平台 → 工业 B2B → 展会/商会”。现有条目的 V2 评分、24 个候选库与 TOP5 见 `reports/2026-12-06-link-building-v2.md`；本文件保留历史实测结论，避免重复踩坑。

## 一、已实测的 5 个通用目录（结论先摆着，避免重复踩坑）

| 平台 | 结论 | 详情 |
|---|---|---|
| Kompass | ❌ 收费 | 个人账号可免费用，但公司主页 USD $40/12 个月 起，免费档建不了公司页 |
| Europages | ❌ 限欧洲主体 | 用户账号可注册并邮箱验证，但公司资料「注册国家」下拉只列欧洲及欧洲属地，无 China；中国工厂无法自助建档，需联系客服（同 Kompass/Visable 体系） |
| Brownbook | ❌ 表单故障 | 填完点提交无反应，收件箱也收不到验证信；换注册页同样卡住 |
| Go4WorldBusiness | ⏳ 审核中 | Google 登录建号成功，公司资料已提交待审核；账号国家被默认成 United States，需改回 China |
| EC21 | ⏳ 卡人机验证 | 资料全填完，差 reCAPTCHA 那一下；邮件验证码机制正常 |
| TradeBoss | ❌ 表单故障 | 遗留 CGI 注册页，国家字段提交后被服务端判空（字段被表格挤出 `<form>`），无法进入第二步 |
| Cylex（南非 cylex.net.za） | ❌ 本地 IP 限制 | 自助登记仅允许目标国境内 IP；境外 IP 打开 `/register-company` 被跳付费 Bulk Upload/API，与本地黄页同一结构性门槛 |
| Dial4Trade（dial4trade.com，印度系全球 B2B） | ❌ KYC 证件卡点 | 账号已建、邮箱已验证、公司/联系资料已保存；但卖家工具与公开主页被 `verify-business.php` 拦截，强制上传护照、政府带照证件、公司注册证书、税务登记证明扫描件；公开搜索暂未列出，主页 URL 待 KYC 通过 |
| TradeFord（tradeford.com） | ❌ reCAPTCHA 卡点 | Cloudflare 自动放行；注册表单已填（Seller、China Mainland、官网字段在），卡在 v2 reCAPTCHA，后台无法过复选框/图片挑战，未提交 |
| eWorldTrade（eworldtrade.com） | ❌ 域名查封 | 注册页标题「Domain Seized by Law Enforcement」，站点不可用 |
| EC Plaza（ecplaza.net） | ❌ 连接失败 | 首页导航即连接报错，站点不可达 |
| DIYTrade（my.diytrade.com） | ❌ 点击式验证码 | 注册第一步支持 China，官网字段在注册后；卡在 RealPerson 字符矩阵点击验证码，字符未在 DOM 暴露，后台不可解 |
| Global Trade Plaza（globaltradeplaza.com） | ❌ 资料保存未持久化 | 账号已建、邮箱 OTP 已验证、Seller 可登录；条款已接受；但分 Tab 公司资料填写后点 Save 刷新仍全空（前端校验/状态卡点，无可见报错）；全站无独立官网字段，URL 只能写简介纯文本；产品未发布 |
| ExportersIndia（exportersindia.com，印度系） | ❌ IEC 证件卡点 | 账号已建、邮箱 OTP 已验证、后台可登录；官网字段与 3 条产品已存后台；但 Statutory Details 强制印度 IEC Code + IEC 证书上传，中国主体无 IEC；产品 Approved 0、公开主页 URL 待 IEC 通过，公开站暂未索引 |
| ECVV（ecvv.com） | ❌ 连接超时 | 浏览器导航与 HTTP GET 均 read timeout，站点不可达/过慢，未进入注册 |
| Hotfrog（hotfrog.com，美国免费本地目录） | ⏳ 待审核 / 公开页 404 | 用户账号已建、邮箱已验证；商家条目已提交成功（分类 Building Materials & Equipment，官网/电话/邮箱/中国地址 516100 已填后台）；后台状态 Pending；公开公司页 2026-12-15 第 6 次回查仍 404（11-27、12-01、12-04、12-06、12-08、12-15），待审核通过后生效；归类 Hotfrog US。条目 ID AaH23WvocA-rTJhVCwPfkg，待审核链接 https://www.hotfrog.com/company/AaH23WvocA-rTJhVCwPfkg |
| Africa Business Pages（africabusinesspages.com） | ❌ 域名不可解析 | DNS getaddrinfo failed，浏览器导航与 HTTP GET 均无法解析，站点不存在/已下线 |
| gulfio.com（Gulf Industry Online） | ❌ 域名停放待售 | 打开跳 GoDaddy 待售页「gulfio.com 正在出售」，非运营站点 |
| BizVibe（bizvibe.com） | ❌ 买家侧 SaaS 不适用 | 注册为「Start Free Trial」买家情报试用（connect.bizvibe.com/signup），无供应商自助建档/官网字段；公司资料由平台 AI 抓取，不产出公开外链 |
| SteelOrbis（steelorbis.com） | ❌ 读者试用会员不适用 | 免费试用为价格/新闻/行情读者会员（`/my-account/companyApplication.do`），表单仅公司名/联系人/邮箱/密码/电话，无官网字段、无公开供应商主页；公司库为付费/精选会员 |
| tradeKorea（tradekorea.com，KITA） | ❌ 仅限韩国卖家或全球买家 | 入会类型仅「국내 셀러회원（韩国卖家，必填韩国 business registration number）」与「Global Buyer（从韩国采购）」，无海外卖家档，无法建供应商主页挂官网 |
| TradeIndia（tradeindia.com，印度 B2B） | ❌ 印度本地城市/证件卡点 | 第一步国家可切 China +86、已填姓名/邮箱/手机/公司名；但城市下拉仅印度城市（搜 Guangzhou/China 无选项），点 Continue 不发请求、前端静默拦截；后续预计同 ExportersIndia 要印度 GST/IEC。未建成账号、未发 OTP |
| yellowpages.co.za（南非） | ❌ 已转为电商商城 | 打开 301 跳 `mall.yep.co.za/home`（Yep Mall），无免费 B2B/供应商登记入口，与原黄页目录不同 |
| 其余区域域名单次探测不可达 | ❌ 死路/不可达 | indotrading.com 403；directory.my、connect.ae、kenyabusinessdirectory.co.ke DNS 不可解析；yellowpages.ph、yellowpages.ae SSL 握手超时；nigeriayellowpages.com SSL EOF |
| Exporthub（exporthub.com） | ❌ 验证码 + 手机 OTP 卡点（2026-11-23 实测） | 注册页 `/signup.html` 含 captcha_check 与手机区号/号码字段；官网字段在注册后资料内；卖家会员多为付费档 |
| WholesaleCentral（wholesalecentral.com） | ❌ 付费目录 + 受众不匹配（2026-11-23） | 无自助 add-company 入口，供应商收录付费；受众为美国批发商，非整房出口买家 |
| Buzzfile（buzzfile.com） | ❌ 买家侧 SaaS（2026-11-23） | 首屏兴趣选择门，无供应商自助建档；同 BizVibe 类别 |
| Tradewheel / Manta / Yellowpages.com / Yell（英国） | ❌ 403 反爬墙（2026-11-23） | 站点拒绝非浏览器爬虫访问，未进入注册 |
| IndiaMART | ❌ 429 限流 + 本地验证门槛（2026-11-23） | 印度站，本地主体/验证要求高 |
| Made-in-China / Global Sources | ❌ 付费平台（2026-11-23） | 前者有验证墙；两者均为付费 B2B/展会模式，不产出免费目录外链 |
| ghana-yellowpages.com / southafricayellowpages.co.za | ❌ SSL 握手失败（2026-11-23） | 站点不可达 |
| Link Centre（linkcentre.com，1996 年起老牌人工目录） | ✅ 已上线（2026-12-08 复检） | 免费队列审核通过，公开 profile https://www.linkcentre.com/profile/zhongsai/ ；分类 Steel Structure Manufacturing；profile 两条官网链接均无 rel（dofollow 直链）；无 CAPTCHA、无回链要求；描述为真实口径；2026-12-08 profile 200、`index,follow`、canonical 自身；review 页 200，但 canonical 归并到 `/review/1752251/`，本轮不再直接链官网、只链 profile |
| LaunchFree（launchfree.co） | ❌ 域名不可解析（2026-12-04 实测） | launchfree.co 在 Google 8.8.8.8 与 Cloudflare 1.1.1.1 均 NXDOMAIN、www 也不解析，浏览器 ERR_CONNECTION_CLOSED、命令行 TLS 失败；平台疑似下线/停止运营，原 The Runway 待审条目不会再上线，不再访问 |
| ToolsNoCode（toolsnocode.com） | ❌ 条目失效（2026-12-06 回读 404） | 原条目 https://toolsnocode.com/tools/zhongsai-steel-structure 现返回 404 “Tool not found”，页面 `noindex,nofollow`；平台已删除该条目，不再作为存活外链，转入暂停表 |
| BuildShipper（buildshipper.com） | ❌ 条目不可用（2026-12-08 回读 402） | 原条目 https://buildshipper.com/p/zhongsai-steel-structure 2026-12-06 连续 3 次 500，2026-12-08 返回 **HTTP 402 Payment Required**；页面已不可免费访问，按付费/不可用归档，不再重复请求 |

## 二、按市场国的目标（优先级从高到低）

### 印尼（Indonetwork）

- 平台：https://www.indonetwork.co.id/ （印尼最大 B2B 目录之一，198,000+ 会员）
- 状态：⏳ 已填完「用户资料」「公司资料」两步，卡在第 3 步「Dokumen Legalitas Usaha *」（营业执照）
- 需要你：**营业执照扫描件/照片**（我拿到就继续提交）
- 备注：国家已选 China、省份 Guangdong、城市 Huizhou，官网字段在审核通过后补

### 马来西亚

- 候选：CIDB 相关名录（不对外挂链接）、Mudah.my（本地分类信息，注册要马来西亚手机号）、Yellow Pages Malaysia（基础 listing 多为付费）
- 现状：**没有可直接免费挂官网的入口**，本地分类站基本都要本地手机号做验证
- 结论：优先走「马来西亚本地行业媒体/协会的会员名录 + guest post」，而不是通用黄页

### 阿联酋

- 平台：Yellow Pages UAE（https://www.yellowpages-uae.com/pages/list-your-business）
- 状态：⏳ **已提交成功**，页面回「Thank you for your interest in listing your business」，等人工审核上线；2026-12-15 回读 `/uae/zhongsai` 200（193 KB），正文为 `1 results for Zhongsai Suppliers in UAE`，唯一结果 Timpex Global General Trading，仍无我方条目（2026-12-08 曾 25s 超时）
- 提交内容：公司名、业务（钢结构制作：预制仓库/车间/屋架/管廊）、地址 Yuanzhou Town, Boluo County / Huizhou / China、官网 https://zhongsai-steelstructure.com、电话 +86 8613192007378
- 备注：免费、无需邮箱验证、接受境外地址（Country 为自由文本）；审核后需回查条目页 URL；不能把 `/uae/zhongsai` 路由页当作已上线条目

### 墨西哥 / 巴西 / 南非 / 加纳 / 埃塞俄比亚 / 阿尔巴尼亚

实测了两个，结论对整组都适用：

| 平台 | 实测结果 |
|---|---|
| Sección Amarilla（墨西哥最大黄页，seccionamarilla.com.mx/registra-tu-empresa） | ❌ 免费登记表有「Sitio web」字段，但**电话字段只接受墨西哥本地号码格式**，+86 号码被判「格式不一致」，提交不了 |
| GuiaMais（巴西最大商业指南，cadastro.guiamais.com.br） | ❌ 免费登记表只有 公司名/电话/WhatsApp/联系人/城市 五项，**没有网站字段**，做不出外链 |

同组其余国家（南非/加纳/埃塞/阿尔巴尼亚）的本地黄页基本同一套逻辑：要么只收本地号码，要么基础条目不放网站链接。

### 结论：国别本地黄页对「中国工厂」存在结构性门槛

- 本地黄页的商业模式是服务**本地商家**，电话/地址校验会卡住境外主体
- 阿联酋 Yellow Pages UAE 是已实测的例外：地址与电话都是自由文本，接受中国公司 + 中国号码
- 所以国别化外链真正能落地的只有四条路：①像 UAE 这种不校验本地的目录（逐个试，能过就提交）②目标国行业媒体/博客投稿 ③当地商会/协会会员名录 ④已成交客户与货代的互换链接

## 三、不靠目录的三条更稳的国别外链路径

1. **当地行业媒体 guest post**：马来西亚/印尼/UAE 的建筑、钢结构、工程类博客与行业站，投 1 篇原创（带作者简介 + 官网链接）。2026-11-23 检索「write for us」开放入口：结果多为低质链接农场或无关行业（屋面/健身/房产租赁/能源），无可信目标市场工程媒体开放投稿；可信 guest post 只能走直接邮件触达行业媒体/商会，不向链接农场投稿。
2. **当地商会/协会会员名录**：马来西亚中华总商会、UAE 华商会等，会员页通常有官网链接
3. **客户/供应商互链**：已成交的海外客户、当地安装队、货代，在 case study 里互挂链接

## 四、执行顺序建议（V2）

1. **BMAAK**（肯尼亚建材协会，明确欢迎国际企业；Corporate Ksh 20,000/年）——先确认加入意向，再填表。
2. **TheConstructor**（全球工程知识平台，免费 guest post；700–1500 词、5 个工作日审核）——先定选题与作者简介。
3. **SSSS**（新加坡结构钢学会；Corporate S$100 + S$1,000/年）——确认 proposer/seconder 后提交。
4. **MSI**（马来西亚钢铁学会；Associate RM5,000 含前 2 年）——确认境外供应商资格与 MITI ML 边界。
5. **MSSA**（马来西亚结构钢协会；Institutional Member）——邮件询价与理事会审批。
6. 历史通用目录（Indonetwork、UAE Yellow Pages、go4WorldBusiness）**只维护已提交/已上线条目，不再作为主路径扩张**。
7. 其余国别黄页按验证结果推进；无合格渠道时允许当天新增 0 条。

> 原 1.0 顺序“Indonetwork → UAE Yellow Pages → go4WorldBusiness → 媒体 guest post”已降级为历史执行记录，不再作为 V2 主路径。

## 五、Guest Post 选题（按市场定制）

1. 《Steel Structure Budgeting in Malaysia: 7 Cost Drivers, Not a Per-Square-Meter Quote》—— 马来采购方最关心的预算问题，但不公开每㎡报价
2. 《Importing a Prefab Warehouse into Indonesia: CIDB, SNI and Customs Checklist》—— 印尼落地合规
3. 《UAE Warehouse Construction: Why Prefab Steel Beats Concrete on Timeline》—— UAE 决策层
4. 《Q235B vs Q355B: Which Steel Grade for Your Warehouse Project?》—— 通用技术权威稿
5. 《Exporting a Steel Structure Building from China: 2026 Buyer's Guide (FOB/CIF, Documentation)》—— 全市场通用

## 六、每条目固定填写信息

- 公司名：`Zhongsai Steel Structure Co., Ltd.`
- 地址：`Yuanzhou Town, Boluo County, Huizhou, Guangdong, China`
- 官网：`https://zhongsai-steelstructure.com`
- 电话/WhatsApp：`+86 131 1327 0408`（https://wa.me/8613113270408）
- 邮箱：`zb@zhongsai-steelstructure.com`
- 简介：`company-profile-pack.md` 里的 EN 长描述
- 分类：Fabricated Structural Metal Manufacturing；备选 Construction → Structural Steel Contractors

## 七、2026-12-08 周二 Tier C 回查与候选探测

- **Hotfrog**：公开页第 5 次 404；后台仍 Pending，无公开页。建议降为低频观察，60 天仍无页则按平台未收录关闭，不重复提交。
- **Yellow Pages UAE**：`/uae/zhongsai` 25s Invoke-WebRequest 超时、curl 90s 0 bytes；本轮无法回读。上次 2026-12-06 仅 Next.js 路由 slug 回显 + 1 条 Timpex，无我方条目；不把路由页当已上线。
- **go4WorldBusiness**：未重登、未触碰人机验证，状态不变。
- **BuildShipper**：由 2026-12-06 的 500 变为 **HTTP 402 Payment Required**；免费访问不可用，按付费/不可用归档。
- **Link Centre**：profile 200、`index,follow`、canonical 自身，2 条官网链接无 `rel`（dofollow）；review 页 200，但 canonical 归并到 `/review/1752251/`，本轮不再直接链官网、只链 profile。
- **WhatLaunched / NextGenTools**：均无公开条目（WhatLaunched sitemap 6,911 条 URL 中 0 条含 `zhongsai`；NextGenTools 搜索显示 `Couldn't find what you're looking for!`）；分别维持 Pending 与 Airtable 审核。
- **新候选探测：IndustryStock**（V2 候选库 76 分、标注免费 Basic）。`/en/`、`/en/register`、`/en/registration` 均返回 HTTP 403，页面 `Just a moment...`（Cloudflare 人机挑战）；未绕过、未注册、未提交表单，免费 Basic 资格与官网字段未核实。本轮不新增目录条目；待有可用浏览器会话时由本人正常通过页面验证后再进入评分/提交流程。
- **环境限制**：本轮两个可用 Windows 环境的内置浏览器均返回 `BrowserUse sending window is unavailable`，因此只用 HTTP/HTML 与 sitemap 回读；403/超时不直接判死，已人工可访问的页面仍以浏览器复核为优先。
- **证据**：`observations/2026-12-08/directory-recheck.md`、`observations/2026-12-08/http-check.json`。

## 八、2026-12-15 周二 Tier C 回查与候选探测

- **Hotfrog**：公开页第 6 次 404（11-27、12-01、12-04、12-06、12-08、12-15），后台仍 Pending。首次请求遇 DNS 瞬时解析失败，重试后 `hotfrog.com` 与 `www.hotfrog.com` 均 404；按 60 天窗口继续观察，不重复提交。
- **Yellow Pages UAE**：`/uae/zhongsai` 200（193,979 字节），正文 `1 results for Zhongsai Suppliers in UAE`，唯一结果仍是 Timpex Global General Trading，无我方条目；不把路由页当已上线。
- **Link Centre**：profile 200、`index,follow`、canonical 自身；2 条官网链接仍无 `rel`（dofollow）；review 页 200、canonical 归并到 `/review/1752251/`。仍是当前唯一可索引的 dofollow 目录资产。
- **go4WorldBusiness**：站点首页 200；未登录、未触碰人机验证，无公开条目 URL，状态不变。
- **新候选探测：Cybo（cybo.com）**：`/add-business/` 带常规浏览器 UA 返回 200，标题 `Add a Business - Cybo`，表单含 Business Name / Country（下拉含 China）/ Address / Phone / Email / Website，首屏无可见 CAPTCHA，属免费自助目录；但为通用商业目录，行业相关性低，V2 口径评分低于 50，按 SOP §3「停止低价值扩张」不提交，仅登记避免重复探测。注：curl 默认 UA 会被 403，需常规浏览器 UA 才能读到表单。
- **IndustryStock**：`/en/register` 仍 403 `Just a moment...`（Cloudflare 挑战），免费 Basic 资格仍未核实，未绕过。
- **结论**：0 新增外链、0 目录提交；Hotfrog 与 UAE 均无公开页；本轮回查不产生新条目，下一轮按周轮换进入 Tier A 外联准备。

## 九、2026-12-22 周二 Tier C 回查与候选探测

- **Hotfrog**：公开页第 8 次 404（11-27、12-01、12-04、12-06、12-08、12-15、12-20、12-22），页面标题 `404 | Not Found - Hotfrog US Business Directory`；后台仍 Pending。60 天窗口约至 2027-01-19，继续低频观察、不重复提交。
- **Yellow Pages UAE**：`/uae/zhongsai` 200（197,451 字节，`index, follow`，canonical 自身），正文 `1 results for Zhongsai Suppliers In UAE`，唯一结果仍是 Timpex Global General Trading，无我方条目；不把路由页当已上线。
- **Link Centre**：profile 200（75,472 字节）、`index, follow`、canonical 自身；2 条官网链接仍无 `rel`（dofollow）。仍是当前唯一可索引的 dofollow 目录资产。
- **go4WorldBusiness**：站点首页 200；未登录、未触碰人机验证，无公开条目 URL，状态不变。
- **WhatLaunched**：首页 200；sitemap index 4 个子表合计 7,287 条 URL（12-08 为 6,911），`zhongsai` 命中 0；仍 Pending（Launch date 2027-04-25）。
- **NextGenTools**：`?s=zhongsai` 返回通用目录首页（客户端搜索），HTML 中 `zhongsai` 0 次；仍 Airtable 人工审核。
- **Telegraph**：`curl (28)` 连接 telegra.ph:443 超时 21s，仍不可达（与 12-20 相同），不据此判失效。
- **新候选探测：BuildMost（buildmost.com）**：首页 200（368,640 字节，`BuildMost, O2O Platform for Real Estate, Engineering, Design, Building Materials and Furnishing Industry`）；供应商入驻页 `/settlement_product_supplier.html` 200（面向 product suppliers / factories）；注册页 `/register.html` 200（`BuildMost- Free Register`），字段为手机号（带区号）+ 用户名 + 邮箱 + 验证码（Get Code）+ 密码 + 公司名 + 邀请码（选填）+ 协议勾选，另有微信/支付宝/QQ/Google/Facebook 注册。首页服务类型含 `TYPE_DESIGN_STEEL_STRUCTURE`（Steel Structure Design），商品类目为 Hospitality、Bathroom、Stone & Tiles、Doors & Windows、MEPF、Lighting、Furniture，`prefab` 0 次。未注册、未请求验证码、未提交表单。评估：注册依赖手机+邮箱验证码（OTP，不碰），类目偏建材/装修，公开供应商页是否带官网外链未证实 → 只登记不提交，列低优先级候选。
- **可达性初筛（仅首页 HTTP 状态，未进入深度探测、未绕过）**：tradekey.com 403（Apache Forbidden，带完整浏览器请求头仍 403）；archiexpo.com 403；structurae.net 403；businesslist.my / businesslist.co.ke / businesslist.com.ng 403，businesslist.com.my 域名不解析。仅登记避免重复探测，403 不直接判死。
- **IndustryStock**：`/en/register` 仍 403（Cloudflare 挑战），免费 Basic 资格仍未核实，未绕过。
- **结论**：0 新增外链、0 目录提交；Hotfrog / UAE / WhatLaunched / NextGenTools 均无公开页；本轮仅新增候选登记（BuildMost）。证据见 `observations/2026-12-22/directory-recheck.md`、`http-check.json`。

## 十、2026-12-27 周日 观测回检（目录相关条目）

- **Hotfrog**：公开页第 9 次 404（11-27、12-01、12-04、12-06、12-08、12-15、12-20、12-22、12-27），标题 `404 | Not Found - Hotfrog US Business Directory`；后台仍 Pending。60 天窗口约至 2027-01-19，继续低频观察、不重复提交。
- **Yellow Pages UAE**：`/uae/zhongsai` 200（`index, follow`，canonical 自身），正文 `1 results for Zhongsai Suppliers In UAE`，唯一结果仍是 Timpex Global General Trading，无我方条目；不能把路由页当作已上线。
- **go4WorldBusiness**：首页 200；未登录、未触碰人机验证，无公开条目 URL，状态不变。
- **Link Centre**：profile 200、`index, follow`、canonical 自身；2 条官网链接仍无 `rel`（dofollow）→ 仍是唯一可索引的 dofollow 目录资产。
- **WhatLaunched**：sitemap 4 个子表合计 7,287 条 URL，`zhongsai` 命中 0；仍 Pending（Launch 2027-04-25）。
- **NextGenTools**：`?s=zhongsai` 为通用目录首页（标题 NextGenTools），HTML 中 `zhongsai` 0 次；仍 Airtable 人工审核。
- **Telegraph（非目录，附记）**：本轮恢复可达（200、`index, follow`、canonical 自身），但官网链接为 `rel="nofollow"`，结论由 dofollow 降为 nofollow 曝光；按 SOP §9 仅保留、不再新增。
- 证据：`observations/2026-12-27/http-check.json`、`audit-report.md`。

## 十一、2026-12-29 周二 Tier C 回查与候选探测

- **Hotfrog**：公开页第 **10** 次 404（11-27、12-01、12-04、12-06、12-08、12-15、12-20、12-22、12-27、12-29），标题 `404 | Not Found - Hotfrog US Business Directory`；后台仍 Pending。60 天窗口约至 2027-01-19，继续低频观察、不重复提交。
- **Yellow Pages UAE**：`/uae/zhongsai` 200（145,835 字节，`index, follow`，canonical 自身），正文 `1 results for Zhongsai Suppliers In UAE`，唯一结果仍是 Timpex Global General Trading，无我方条目；不把路由页当已上线。
- **go4WorldBusiness**：首页 200（548,476 字节）；未登录、未触碰人机验证，无公开条目 URL，状态不变。
- **Link Centre**：profile 200（78,861 字节）、`index, follow`、canonical 自身；2 条官网链接仍无 `rel`（dofollow）。仍是当前唯一可索引的 dofollow 目录资产。
- **WhatLaunched**：首页 200（112,186 字节）但标题仅为 `whatlaunched.com`，内容已变为中文 AI 领域技术新闻时间线（更新 04/03 08:44 UTC+8，条目日期 2026 年 4 月），`zhongsai` 0 次；`/sitemap.xml` 返回 `text/html` 而非 XML。原 Pending（Launch 2027-04-25）改为 **平台内容异常 / 待复核**，不重复提交。
- **NextGenTools**：Python urllib 报 SSL 握手异常，`curl.exe` 复核 `?s=zhongsai` 200（32,250 字节，标题 `NextGenTools — Find the right AI tool for your next task`，canonical 指向首页），HTML 中 `zhongsai` 0 次；仍 Airtable 人工审核，无公开页。
- **IndustryStock**：`/en/register` 仍 403（Cloudflare 挑战），免费 Basic 资格仍未核实，未绕过。
- **新候选探测：Exporters.SG（exporters.sg）**：首页 200（130,707 字节，`Exporters.SG: Global B2B Marketplace. Source & Sell Globally`）；`/register.asp` 404，实际注册页 `/join/join_step1.asp` 200（`Trial Membership Application - Exporters.SG`，30 天免费试用，字段含邮箱/密码/公司名/联系人/地址/电话/行业/国家）；卖家指南 200（Updated 25 December 2026）：免费 Basic 10 条产品、50 个联系人，**产品描述与图片禁止写电话/邮箱/网址**，新 listing 需审核；会员页显示 `Drive Quality Traffic to Your Website` 仅在 Plus（US$69/月）与 Premium（US$195/月）权益中，不在 Basic；公开公司页抽样触发 `Are You Human Verification`（noindex），未绕过。未注册、未提交表单。结论：**不是免费官网外链渠道，登记为低优先级/付费门槛候选，不提交**。
- **证据**：`observations/2026-12-29/directory-recheck.md`、`observations/2026-12-29/http-check.json`。
- **附注**：已同步固定填写信息中的 WhatsApp 为官网当前口径 `+86 131 1327 0408` / `https://wa.me/8613113270408`；历史提交记录不回改。
