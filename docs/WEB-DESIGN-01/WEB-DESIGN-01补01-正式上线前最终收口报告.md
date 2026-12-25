# WEB-DESIGN-01 补01 正式上线前最终收口报告

> 后续更新（2026-12-25）：设计台已支持 URL 语言参数，官网已正式上线 `?lang=zh|en` 设计台入口；GTM 容器已发布版本 4，真实无痕浏览器与 GA4 实际采集验收通过。最新状态见《WEB-DESIGN-01-FINAL-补充-正式中英文入口上线报告.md》。本报告中关于“设计台不支持 URL 语言参数”“GTM 未发布”等描述为当时历史状态。

- 日期：2026-12-25（Asia/Shanghai）
- 任务：WEB-DESIGN-01 补01｜正式上线前最终收口
- 仓库：`D:\中赛钢构官网\zhongsai-website-v2`
- 分支：`feat/web-design-01-design-tool-entry`
- 生产基线：`main` / `origin/main` @ `ee35b52600020e7ad982c30cfbe7db17b0aa8d4a`（`ee35b52`）
- 正式发布候选：`c1e6a07e7691edafd22fbd1e888b8fa07556a52f`（`c1e6a07`）
- 最终 Preview：`https://2dc060f6.zhongsai-website-v2.pages.dev`（分支别名 `https://feat-web-design-01-design-to.zhongsai-website-v2.pages.dev`）
- 本轮状态：**补01 收口完成；候选具备受控正式上线条件（有条件通过）；未推 `main`、未推送 GitHub、未部署 Production、未写入或发布正式 GTM 容器。**

> 本报告取代首轮《WEB-DESIGN-01-验收与交付报告》中关于 `configurator_click` 旧 5 字段及 Preview 分析配置的旧描述；旧报告、旧 QA 脚本与旧证据保留作首轮存档。

---

## 0. 结论摘要

- 生产基线与候选生产模式构建均为 **384 HTML / 383 routes / 374 sitemap loc**；路由集合、sitemap 集合、HTML 文件集合均无新增、无删除，**无重复页面、无错误语言路由、无新增未经授权研发成果**。
- 候选相对基线有 **16 个页面 URL 发生直接内容改动**（首页中英文 + 6 组中英文内页 + 2 个 configurator 落地页）；另有 382 个 HTML 因共享导航/页脚/资源哈希变化而哈希不同，属全站共享外壳变更，不是 382 个新页面。
- 首页展示模块在中英文桌面端与手机端视觉复核通过；三张图均为设计台真实捕获，且对应**同一栋 60 × 30 × 8 m 单跨双坡厂房**；原有首屏询价主 CTA、桌面悬浮联系方式、手机底部联系栏与联系页表单均保持正常。
- 智能设计台 `https://design.zhongsai-steelstructure.com/workbench` 在全新无痕、未登录环境可正常访问：无需注册、无需登录、无需邮箱验证码，三维模型加载正常，真实点击/键盘改参（60→72 m）联动正常，联系入口正常。
- 设计台当前**不支持 URL 语言参数**（`?lang=en` 无效），语言只由页面内 `中文/EN` 切换并记忆在本地存储；英文访客首次进入默认中文、可明显一键切换 EN，但切换后 `document.documentElement.lang` 仍为 `zh`。官网未伪造任何无效参数，已提交《设计台语言参数接口需求》。
- `configurator_click` 已按最终四参数口径落地为精确 5 键：`event + source_page / entry_position / language / destination`；单测 15/15 PASS，最终 Preview 8 个入口点击样本全部符合，无 `generate_lead` / Meta Lead 字段。
- GTM `GTM-KTPL3HPN` 已只读核查：当前仅 1 个既有 GA4 配置标签，无自定义触发器/变量、无 `configurator_click` 配置；待发布配置文件已提交（4 个 Data Layer Variables + Custom Event 触发器 + GA4 事件标签），状态 `pending_publish_not_applied`，**本轮未对 GTM 做任何写操作或发布**。
- 新 Preview 公网 HTTP 19 项全部成功，真实浏览器 QA **146 checks / 0 failures**；Preview 16 个关键页面全部 `noindex`、无 GTM 加载、运行时无任何分析网络请求，且生产模式构建经审计确认不会继承 Preview 的 noindex 与分析关闭状态。
- 正式上线仍需业务门禁：业务负责人验收最终 Preview 并明确授权部署 Production/推送 GitHub；如上线目标包含正式采集 `configurator_click`，还需业务负责人授权对正式 GTM 容器应用并发布待发布配置，再完成容器 Preview / GA4 验证。

---

## 1. 构建页数核查与 URL 变化清单

### 1.1 基线与候选

| 项目 | 生产基线 | 最终候选 |
|---|---|---|
| Git 引用 | `main` / `origin/main` @ `ee35b52` | `feat/web-design-01-design-tool-entry` @ `c1e6a07`（代码候选；分支 HEAD 另含仅 docs 收口提交） |
| 完整 SHA | `ee35b52600020e7ad982c30cfbe7db17b0aa8d4a` | `c1e6a07e7691edafd22fbd1e888b8fa07556a52f` |
| Cloudflare Pages | Production 部署 `6dd7b1db-ad0a-4b32-9df4-d4476477228d`（branch main, commit ee35b52） | Preview 部署 `2dc060f6-a633-474a-966c-6b9e17dd4b0c` |
| 正式站 | `https://zhongsai-steelstructure.com/zh/` 未变化 | 未部署 Production |

### 1.2 384 页统计口径

使用 `git archive` 隔离导出候选源码并以生产模式（不设 `PUBLIC_IS_PREVIEW`）执行 `npx astro build`，与隔离的 `main` 基线构建逐项对比（审计结果见 `evidence/supplement/supplement-build-url-diff.json`）：

| 指标 | 基线 | 候选 | 差异 |
|---|---:|---:|---:|
| 构建 HTML 输出数 | 384 | 384 | 0 |
| `functions/_routes.js` routes | 383 | 383 | 0 |
| `sitemap.xml` `<loc>` | 374 | 374 | 0 |

**384 的构成**：

- 384 个 HTML = 382 个 `index.html` + 根 `404.html` + `oauth-callback.html`。
- 382 个 `index.html` = 192 个英文页 + 188 个中文页 + `admin/index.html` + `design/d/zh/index.html`。
- 383 条 routes = 382 个 `index.html` 对应路由 + `oauth-callback.html`；根 `404.html` 不进入 routes 清单。
- 374 个 sitemap `<loc>` 是 canonical 收录口径，不等于全部构建输出。383 条 routes 中未进入 sitemap 的 9 条为：
  - `/admin/`
  - `/design/d/zh/`
  - `/zh/404/`
  - `/oauth-callback.html`
  - `/zh/thank-you/`
  - `/en/thank-you/`
  - `/zh/tx-quote/`
  - `/zh/steel-supermarket-mall/`
  - `/en/steel-supermarket-mall/`
- 因此“384 页”是完整 HTML 构建输出数，不是新增 384 页；基线原本就是 384，候选没有新增页面。

### 1.3 URL 变化清单

| 集合 | 新增 | 删除 | 说明 |
|---|---:|---:|---|
| routes | 0 | 0 | 与基线集合完全一致 |
| sitemap `<loc>` | 0 | 0 | 与基线集合完全一致，无错误语言路由或孤立页 |
| HTML 文件 | 0 | 0 | 384 vs 384，无新增/删除 |
| HTML 文件哈希变化 | — | — | 382 个变化；`admin/index.html`、`oauth-callback.html` 2 个未变 |

**382 个 HTML 哈希变化的两个口径**：

1. **直接内容改动 16 个 URL**：入口组件所在页面，内容/链接/展示模块/落地页发生变化。

| 分组 | 中文 URL | 英文 URL |
|---|---|---|
| 首页 | `/zh/` | `/en/` |
| 智能设计台落地页 | `/zh/configurator/` | `/en/configurator/` |
| 钢结构厂房 | `/zh/steel-workshop/` | `/en/steel-workshop/` |
| 钢结构仓库 | `/zh/steel-warehouse/` | `/en/steel-warehouse/` |
| 项目规划 | `/zh/project-planning/` | `/en/project-planning/` |
| 工程深化设计 | `/zh/engineering-design/` | `/en/engineering-design/` |
| 联系我们 | `/zh/contact/` | `/en/contact/` |
| 钢结构询价 | `/zh/steel-structure-quote/` | `/en/steel-structure-quote/` |

2. **共享外壳变化 382 个 HTML**：全站共享导航/页脚/样式与脚本资源哈希（如全站导航增加在线设计入口、资源引用哈希变化）导致除 `admin/index.html`、`oauth-callback.html` 外全部 HTML 的字节哈希变化；其中大部分页面没有语义内容改动。该口径与上表 16 个直接内容改动页面不是替代关系，两个数字都成立。

### 1.4 是否有未授权成果混入 / SEO 异常

- `main..c1e6a07` 共 3 个代码/文档提交，全部属于 WEB-DESIGN-01：`049a84b`（入口功能与素材/文档）、`67248ed`（报告与截图文档）、`c1e6a07`（事件参数与 GTM 待发布配置）；其后另有 1 个仅收口报告/语言需求/证据/截图的 docs 提交，不改动运行时代码或构建输入。未触及智能设计系统源码、设计台 Access、Cloudflare 项目/域名配置、其他研发项目或文章自动发布脚本。
- `npm run seo:check` PASS：sitemap 374、single-language 0、paired en/zh 374、dangling alternates 0；redirects 71 条（static 50、dynamic 21），`SHADOWED_WRONG_TARGET=0`。
- 16 个直接内容改动页面在生产模式构建中逐一复核：canonical 存在、`hreflang="en"` / `hreflang="zh-CN"` / `x-default` 齐全、无 `noindex`（16/16 通过）。
- 构建输出 `check-en-cjk PASS`、`generate-routes: 383 routes`；无重复页面、无错误语言路径。

---

## 2. 首页展示品质复核

### 2.1 素材真实性与同一建筑对应关系

- 首页展示模块为三宫格小图（桌面三宫格；手机单图横滑/依次展示），三张图均来自智能设计台真实捕获：
  - 完整建筑：`/images/design-tool/building-exterior-*.{avif,webp}`
  - 钢结构骨架：`/images/design-tool/steel-frame-*.{avif,webp}`
  - X 光透视：`/images/design-tool/xray-view-*.{avif,webp}`
- 原始高清捕获图已随首轮提交保存于 `assets/design-tool-{exterior,frame,tech}-raw.png`（2328×1154）；600/1200 响应式 AVIF/WebP 由构建生成。
- 三图视觉复核：对应同一栋 **60 × 30 × 8 m 单跨双坡厂房**，摄像机视角、底层基座、门窗位置与开间布局一致；骨架图可辨识钢柱、钢梁、檩条与支撑，X 光图同时显示建筑外轮廓与内部结构，能体现专业钢结构设计能力，不是通用图库素材或拼凑场景。
- 首期按任务要求使用真实静态素材；`DESIGN_TOOL_VIDEO.src` 保持空字符串，预留的视频渐进增强不影响当前展示，未等待视频功能。

### 2.2 首页表现与原有询盘影响

最终 Preview 真实浏览器 QA（1440×900 桌面、390×844 手机，146 checks / 0 failures）与 8 张实际截图确认：

| 项目 | 中文首页 | 英文首页 |
|---|---|---|
| 桌面首屏（1440×900） | 标题/说明/主 CTA 层次清晰；原报价主 CTA「获取项目报价 ↗」与设计 CTA 并排；原报价 CTA 仍为主入口 | 标题/说明/主 CTA 清晰；原报价主 CTA「Get a project quote ↗」仍排第一且在首屏内、可点击；设计副 CTA 换行位于其下方（已验收布局，不视为缺陷） |
| 桌面展示模块 | 三宫格清晰，三图比例一致，说明与 CTA 可读，无布局错位 | 三宫格清晰，文案/alt 完整，CTA 可读 |
| 手机首屏（390×844） | 文字与 CTA 清晰，无横向溢出（`overflow: 0`）；报价 CTA 与设计 CTA 无重叠；设计 CTA 高度 48 px（≥40）且在首屏内；底部联系栏显示「WhatsApp 微信 邮箱」 | 文字与 CTA 清晰，无横向溢出（`overflow: 0`）；报价 CTA 与设计 CTA 无重叠；设计 CTA 在首屏内；底部联系栏可见 |
| 手机展示模块 | 三图均加载完成（`complete=true`），比例正常，文案不截断 | 三图均加载完成，比例正常，文案不截断 |
| 原有悬浮联系方式 | 桌面 `.contact-rail` 可见（display flex, visibility visible, opacity 1） | 同左 |
| 原有询盘入口 | 首屏 `a[data-quote-link]` 存在、在视口内、中心点可点击，指向 `/zh/steel-structure-quote/`；联系页 `form` 存在、可见字段≥3、可编辑字段≥3、有提交按钮 | 同左，指向 `/en/steel-structure-quote/`；联系页表单同样正常 |
| 横向溢出 | 桌面无溢出；手机 `overflow: 0` | 桌面无溢出；手机 `overflow: 0` |

结论：首页智能设计展示模块具备足够视觉吸引力与专业钢结构设计能力表达，中英文及手机端表现合格；不遮挡、不替代原有询盘入口，悬浮联系方式与表单保持正常。Preview QA 期间未提交任何表单、未生成真实询盘。

实际截图（最终 Preview，8 张已归档 `screenshots/supplement/`）：

- 中文桌面：`supplement-home-zh-desktop-hero.jpg`、`supplement-home-zh-desktop-showcase.jpg`
- 英文桌面：`supplement-home-en-desktop-hero.jpg`、`supplement-home-en-desktop-showcase.jpg`
- 中文手机：`supplement-home-zh-mobile-hero.jpg`、`supplement-home-zh-mobile-showcase.jpg`
- 英文手机：`supplement-home-en-mobile-hero.jpg`、`supplement-home-en-mobile-showcase.jpg`

---

## 3. 正式设计台可访问性（未登录无痕）

- 目标地址：`https://design.zhongsai-steelstructure.com/workbench`
- 方式：全新无痕 Chrome profile，未登录任何账号；CDP 真实鼠标点击与键盘输入；本轮未修改设计台代码、Access 或部署配置。

| 验证项 | 结果 |
|---|---|
| 最终 URL / 跳转 | 仍为 `https://design.zhongsai-steelstructure.com/workbench`，无登录页跳转 |
| 标题 / 页面语言 | `中赛钢构智能设计系统 | ZHONGSAI STEEL STRUCTURE`；`html lang="zh"` |
| 注册 / 登录 / 邮箱验证码 | 均无阻断，匿名直接进入工作台 |
| 三维模型加载 | canvas 1022×477，WebGL 2 正常；状态显示 `WebGL 2 · 100 FPS · 130.4k tris`；无失败网络请求、无 console error |
| 建筑参数配置 | 通过真实点击输入框 + 键盘把建筑长度由 `60` 改为 `72`；输入值变 `72`，摘要由 `60 m × 30 m × 8 m` 变为 `72 m × 30 m × 8 m`，状态「模型与最新输入一致」；localStorage `zs-c12-proto.p.L=72`（W=30, H=8）；模型与建筑面积同步（2,160 m² / 屋面 2,171 m²） |
| 联系入口 | 顶部「联系中赛」与底部「联系中赛 · 申请资料」均正常，指向 `https://zhongsai-steelstructure.com/zh/contact/`；切英文后指向 `/en/contact/` |
| 语言切换入口 | 顶部栏有 `中文`（默认 on）/`EN` 按钮；可正常点击 |
| QA 备注 | 合成 JS setter + input 事件不能触发模型更新，需用 CDP 真实点击/键盘输入验证；这不是用户侧缺陷 |

设计台匿名访问验收结论：**通过**。无需保持功能开关关闭，也无需等待邮箱登录改造；本轮没有修改设计台 Access 配置。

实际截图（`screenshots/supplement/`）：

- `design-tool-01-initial.png`：匿名初始 60 × 30 × 8 m 完整三维工作台
- `design-tool-02-length-72.png`：改长度 72 m 后模型/面积/摘要联动
- `design-tool-03-english.png`：点击 EN 后英文界面与英文联系链接

---

## 4. 中英文体验与语言参数接口需求

### 4.1 设计台当前实际语言能力（无痕实测）

| 操作 | 实测结果 |
|---|---|
| 全新无痕直接打开 `/workbench` | 默认中文界面，`中文` 选中，`html lang="zh"`，联系链接 `/zh/contact/` |
| 点击顶部 `EN` | 标题、菜单、参数标签、状态、底部说明全部切为英文（如 `ZhongSai Steel | INTELLIGENT DESIGN WORKBENCH`、`Building length L m`、`Model matches latest input`）；`EN` 选中；联系入口变 `Contact` / `Contact ZhongSai` 且链接为 `https://zhongsai-steelstructure.com/en/contact/`；localStorage `zs-c12-proto.lang="en"`；参数值 72 × 30 × 8 m 保持不变 |
| 切换后 `document.documentElement.lang` | **仍为 `"zh"`**，未同步为 `"en"`（可访问性小问题，非阻断） |
| 全新无痕打开 `/workbench?lang=en` | 仍显示中文界面，`中文` 选中，存储 `zh`，`html lang="zh"`；URL 语言参数当前不支持 |
| 页面既有参数 | 前期只读核对与实测一致：设计台未读取 `lang / locale / utm_*`，仅识别既有 `tab` 参数 |

### 4.2 英文客户实际体验

- 从官网英文页点击进入设计台：由于官网按规范未附加任何无效参数，落地为裸 `/workbench`，首次访问（本地无存储）显示中文界面。
- 但顶部 `中文/EN` 切换入口明显可寻，英文客户点击一次 `EN` 即可完整切换为英文界面，且联系入口同步切到英文联系页，三维模型与已改参数不丢失。
- 结论：**可用、无阻断，但不是 English-first**；属于一键切换可兜底的体验缺口。若业务负责人把“英文访客落地即英文界面”作为上线硬标准，则该项需等设计台支持 `?lang=en`；若接受“显眼 EN 切换入口 + 后续排期”则为非阻断体验优化。请业务负责人明确取舍。

### 4.3 官网侧处理与接口需求

- 官网入口地址集中在 `src/data/configurator-link.ts`，`configuratorHref(lang)` 当前忽略 `lang` 并返回裸 `https://design.zhongsai-steelstructure.com/workbench`；未虚构、未附加无效查询参数。
- 已形成《[设计台语言参数接口需求.md](./设计台语言参数接口需求.md)》，由业务负责人转交智能设计项目，核心内容：
  - `lang=en` / `lang=zh`（建议兼容 `zh-CN`），优先级 URL 合法 `lang` > localStorage > 默认中文；
  - 保留既有 `tab` 等其他参数，不刷新页面、不重置参数；
  - 全界面语言、联系入口与 `document.documentElement.lang` 同步，首屏稳定后不回跳中文；
  - 提供 L-01～L-08 验收用例；设计项目上线后官网只需在集中配置源按页面语言补参数，再走官网构建/SEO/Preview 流程。
- 设计项目支持前，官网保持裸 `/workbench` 链接，设计台内以明显 `中文/EN` 入口兜底。

---

## 5. 营销事件与 GTM-KTPL3HPN 配置

### 5.1 GTM 只读核查结果

通过 GTM API 只读 scope（`tagmanager.readonly`）读取，快照资料无 token；汇总证据见 `evidence/supplement/gtm-audit-summary.json`：

| 项目 | 核查结果 |
|---|---|
| 账号 | 中赛钢构（accountId 6436409632） |
| 容器 | 中赛钢构官网（containerId 326876399，publicId `GTM-KTPL3HPN`） |
| 工作区 | Default Workspace（workspaceId 3，fingerprint 1796809160991） |
| 现有标签 | 仅 1 个：`GA4 配置 - 中赛官网`（tagId 3，type `googtag`，measurementId `G-KHMJM1QRCT`，firingTriggerId `["2147479573"]`，`oncePerEvent`） |
| 自定义触发器 / 变量 / 文件夹 | 触发器 0、变量 0、文件夹 0 |
| 内置变量 | `pageUrl`、`pageHostname`、`pagePath`、`referrer`、`event` |
| `configurator_click` 现状 | 容器中**尚未配置**任何 `configurator_click` 触发器或事件标签 |
| 权限与写操作 | 服务账号读取 `user_permissions` 返回 403；本轮未获业务负责人修改/发布正式 GTM 容器的授权，**未进行任何写操作或发布** |

另：另一容器 `GTM-KMHJN4F5`（account 6436654589 / container 327048969）仅见 2 个 `dest_ga` 配置标签，无可用事件标签样例。实际官网页面加载容器为 `GTM-KTPL3HPN`（生产构建审计确认）。

### 5.2 待发布配置（已提交，未应用）

文件：`docs/WEB-DESIGN-01/gtm/pending-configurator-click.json`（与补01代码同提交于 `c1e6a07`）：

- 4 个 Data Layer Variables：`source_page`、`entry_position`、`language`、`destination`；
- 1 个 Custom Event 触发器：`{{_event}} equals configurator_click`；
- 1 个 GA4 事件标签：type `gaawe`，`measurementIdOverride: G-KHMJM1QRCT`，`eventName: configurator_click`，事件参数绑定上述 4 个 DLV；
- 附带授权发布后的验证清单；
- 状态字段：`status: pending_publish_not_applied`、`appliedToContainer: false`、`published: false`。
- 未改动容器内既有 GA4 配置标签或其他营销标签；未触发 `generate_lead` 或 Meta Lead。

### 5.3 事件代码口径与验证

- 代码变更（`c1e6a07`，4 files changed）：
  - `src/scripts/configurator-track-core.mjs`：`buildConfiguratorClickPayload({ source, href, pagePath, language })` 输出精确 5 键：
    ```json
    {
      "event": "configurator_click",
      "source_page": "<location.pathname>",
      "entry_position": "<归一化入口位置>",
      "language": "<zh-CN 或 en>",
      "destination": "design.zhongsai-steelstructure.com"
    }
    ```
    `destination` 取 `new URL(href).hostname`，与既有外链事件口径一致；旧字段 `configurator_source / cta_text / link_url / page_path / page_language` 已全部移除。
  - `src/scripts/configurator-track.js` 同步新参数名；
  - `tests/configurator-track.test.mjs` 断言精确 5 键、四个参数、无 `generate_lead` / `lead_source`。
- `npm test`：**15/15 PASS**。
- 最终 Preview 真实浏览器 8 个入口点击样本（dataLayer）全部精确 5 键、`leadLeaked: false`：

| 入口样本 | source_page | entry_position | language | destination |
|---|---|---|---|---|
| 中文桌面首屏 | `/zh/` | `hero` | `zh-CN` | `design.zhongsai-steelstructure.com` |
| 中文桌面首页模块 | `/zh/` | `home_module` | `zh-CN` | 同上 |
| 英文桌面首页模块 | `/en/` | `home_module` | `en` | 同上 |
| 英文手机首屏 | `/en/` | `hero` | `en` | 同上 |
| 英文厂房页 | `/en/steel-workshop/` | `product` | `en` | 同上 |
| 英文联系页 | `/en/contact/` | `contact` | `en` | 同上 |
| 中文落地页 | `/zh/configurator/` | `landing` | `zh-CN` | 同上 |
| 英文落地页 | `/en/configurator/` | `landing` | `en` | 同上 |

- **验证边界**：以上验证的是代码载荷、单测与 Preview 本地 dataLayer；正式容器尚未写入/发布，因此“GTM 触发 → GA4 实际接收”需在业务负责人授权并发布后，用 GTM Preview + GA4 DebugView 实测补证。

### 5.4 Preview 分析隔离（与生产营销数据隔离）

- Preview 构建环境设置 `PUBLIC_IS_PREVIEW=true`；最终 Preview 构建日志与静态检查确认：
  - 16 个关键页面（中英首页、中英 6 组内页、中英 configurator 落地页）全部含 `noindex, follow`，HTML 中无 GTM 字面/脚本，均含设计台链接；3 张 800w AVIF 均 HTTP 200（公网 HTTP 19 项，FAIL=0，GTM_HITS=0，NOINDEX_MISS=0）。
  - `HomeV3` 首页不含 Analytics；`configurator/contact` 等旧页面 HTML 内联 `__GA_BUILD__` 中虽带 `measurementId="G-KHMJM1QRCT"`，但 `isPreview=true`，运行时 `__GA4_ALLOWED__=false`，不会加载 GA4。因此准确表述是：**Preview 运行时分析硬关闭、无任何 GTM/GA 网络加载**，而非简单声称“HTML 中无 GA4 ID”。
  - 真实浏览器 QA：146 checks / 0 failures，`networkAnalytics=0`、`httpFailures=0`，无 googletagmanager / google-analytics / facebook 网络请求。
- 生产模式构建（隔离候选目录，无 `PUBLIC_IS_PREVIEW`）信号：`zh/index.html`、`en/index.html` 为 `noindex=false`、含 `GTM-KTPL3HPN`；`zh/configurator`、`en/configurator`、`zh/contact`、`en/contact` 为 `noindex=false`、`gtm=true`、`ga=true`，`__GA_BUILD__` flags `isDev=false, buildPreview=false, cfBranch=""`。
- 结论：**Preview 的 noindex 与分析隔离不会继承到正式生产构建**；正式部署必须通过有授权的生产构建流程生成，不能把 Preview 构建产物当生产包发布。

---

## 6. 发布保护、提交内容与回滚候选

### 6.1 首轮及补01提交内容核查

| 提交 | 文件数 | 实际内容 | 性质 |
|---|---:|---|---|
| `049a84b12d1232e7b223b719d064358acb65b681` | 80 | 官网智能设计入口功能实现：集中配置源、入口组件、首页展示模块、中英文页面接入、样式/脚本、单测、`public/images/design-tool/` 响应式素材、`docs/WEB-DESIGN-01/` 截图/证据/原始捕获图 | 功能 + 素材 + 文档；不含设计台源码、不含 Access/Cloudflare/GTM/自动化配置 |
| `67248ed522990eabf1929b1c67dde93394e4297d` | 10 | 首轮验收与交付报告、`live-preview-smoke.json`、8 张改造前 `before/` 截图 | 仅文档与截图，无运行时变更 |
| `c1e6a07e7691edafd22fbd1e888b8fa07556a52f` | 4 | `configurator-track-core.mjs`、`configurator-track.js`、`configurator-track.test.mjs`、`gtm/pending-configurator-click.json` | 补01 事件参数收口 + GTM 待发布配置 |

- 代码候选为 `c1e6a07`；其上有 1 个仅包含本报告、语言接口需求、补01证据与截图的 docs 收口提交（不改动构建输入，故发布代码候选 SHA 仍记为 `c1e6a07`）。`main` 与 `origin/main` 仍为 `ee35b52`，未合并、未推送。
- Cloudflare Pages 最新 Production 部署仍为 `6dd7b1db-ad0a-4b32-9df4-d4476477228d`（branch main，commit `ee35b52`）；正式站未变化。
- 旧 Preview `139a139a-406a-4311-888e-4ab3e35cf0f2` 是上一轮 `049a84b` 构建，不是补01候选；补01唯一候选 Preview 为 `2dc060f6`（分支别名指向最新部署）。

### 6.2 工作树保护

- 构建后 `functions/_routes.js`、`src/data/faq-schema.json` 出现行尾（EOL）噪声；经 `git diff --ignore-space-at-eol` 确认为纯 EOL 变更后，已用 `git checkout -- functions/_routes.js src/data/faq-schema.json` 恢复，无内容丢失。
- 既有未跟踪文件 `docs/google-api-access.md`、`scripts/google-service-account-token.ps1` 原样保留，未修改、未删除、未提交。
- 当前 `git status --short` 仅剩上述两个既有未跟踪文件；本次 docs 收口 commit 按显式路径暂存，未使用 `git add .`，未改动这两个文件。
- 说明：Preview 部署日志中的 wrangler「working directory has uncommitted changes」警告来自上述既有未跟踪文件与构建 EOL 噪声，不影响已由 `c1e6a07` 构建的 Preview 产物；正式发布必须在干净工作树重新执行生产构建与部署。

### 6.3 正式发布候选与回滚方案

- 正式发布候选：分支 `feat/web-design-01-design-tool-entry` 的 **`c1e6a07e7691edafd22fbd1e888b8fa07556a52f`**（包含 `049a84b` + `67248ed` + `c1e6a07`），已通过构建、测试、SEO、公网 Preview HTTP 与浏览器 QA。
- 回滚分层：
  1. **部署前回滚（当前状态）**：`main` 未变、Production 未动，无需回滚；只需不合并该分支即可。旧 Preview `139a139a`（`049a84b` 构建）仍可作为上一版上一轮预览对照，但包含旧事件字段，不应作为补01候选。
  2. **上线后功能级快速回滚开关**：在构建环境设置 `PUBLIC_DESIGN_TOOL_ENABLED=false` 重新构建并部署。`src/data/configurator-link.ts` 是唯一配置源，关闭后全站入口降级为不可点击的「暂未开放 / Coming Soon」态（`configuratorHref` 返回空字符串、链接 `aria-disabled`，相关文案切关闭态），不会删除已有数据或改动其他功能。
  3. **Cloudflare Pages 部署级回滚**：回滚/重新部署上一个已知良好 Production 部署 `6dd7b1db-ad0a-4b32-9df4-d4476477228d`（`ee35b52`）。
  4. **GTM 回滚**：因本轮未改 GTM，无需操作；若后续业务负责人授权发布 `configurator_click` 标签后需回退，应在 GTM 中暂停/撤回该事件标签并重新发布容器，不影响既有 GA4 配置标签。

### 6.4 原有 SEO、询盘表单、悬浮联系方式与文章自动发布

- **SEO**：`npm run seo:check` PASS（sitemap 374、paired en/zh 374、single-language 0、dangling alternates 0、redirects 71、错误目标 0）；16 个直接改动页面 canonical + `en`/`zh-CN`/`x-default` hreflang 完整；路由与 sitemap 集合零增减。生产构建无 Preview 的 `noindex` 与分析关闭标记。
- **询盘表单**：`main..HEAD` 未修改询盘/表单相关组件；最终 Preview 中 `zh/contact` 与 `en/contact` 的 `form` 存在、可见字段≥3、可编辑字段≥3、有提交按钮；首页报价入口可点击且指向 `steel-structure-quote` 页面；QA 未提交表单，不污染数据。
- **悬浮联系方式**：桌面 `.contact-rail` 可见；手机底部 `.mobile-bar` 可见（WhatsApp / 微信 / 邮箱）。
- **文章自动发布**：`main..HEAD` 对 `.github`、`functions`、`tools`、`scripts`、`wrangler.toml`、`astro.config.mjs`、`package.json` 无改动；未触碰官网自动发文脚本、定时任务或发布流程，不受本次入口改动影响。

---

## 7. 最终反馈（8 项）

### 7.1 构建 384 页的原因及 URL 变化清单

- 384 = 382 个 `index.html`（192 英文 + 188 中文 + `admin/index.html` + `design/d/zh/index.html`）+ 根 `404.html` + `oauth-callback.html`；383 routes = 382 个 index 路由 + `oauth-callback.html`；374 sitemap `<loc>` 为 canonical 收录口径，排除 9 条（见 1.2 列表）。
- 生产基线与候选均为 384 HTML / 383 routes / 374 sitemap；**新增 0、删除 0**；routes 与 sitemap 集合完全一致。
- 382 个 HTML 哈希变化 = 16 个直接内容改动页面（`/zh/`、`/en/`、`/zh|en/configurator/`、`/zh|en/steel-workshop/`、`/zh|en/steel-warehouse/`、`/zh|en/project-planning/`、`/zh|en/engineering-design/`、`/zh|en/contact/`、`/zh|en/steel-structure-quote/`）+ 其余共享导航/页脚/资源哈希变化；`admin/index.html`、`oauth-callback.html` 未变。
- 无重复页面、无错误语言路由、无 SEO 异常，无未经授权研发成果混入；`seo:check` PASS。

### 7.2 首页中英文及手机端实际截图

- 已从最终 Preview 实拍 8 张并归档于 `screenshots/supplement/`：中/英文 × 桌面/手机 × 首屏/展示模块；交付时同步附图展示（中文与英文、桌面与手机对照）。
- 内容复核：三张展示素材为设计台真实捕获的同一栋 60×30×8 m 厂房（完整建筑/钢结构骨架/X 光透视）；桌面三宫格清晰，手机端文字、CTA 清晰无溢出；手机端底部联系栏正常；原询价主 CTA 仍为首要入口且可点击。英文桌面设计副 CTA 换行位于原报价按钮下方，属已验收布局。

### 7.3 设计台匿名访问结果

- 全新无痕（未登录）打开 `https://design.zhongsai-steelstructure.com/workbench`：无注册/登录/邮箱验证码阻断，URL 不跳转；title 正常，`html lang="zh"`；WebGL 2 正常（canvas 1022×477，100 FPS），无失败请求/console error。
- 真实点击+键盘改建筑长度 60→72 m：输入值、摘要 `72 m × 30 m × 8 m`、模型/面积（2,160 m² / 屋面 2,171 m²）、状态「模型与最新输入一致」、本地存储 `L=72` 同步；顶部/底部联系中赛入口指向 `/zh/contact/`（英文模式指向 `/en/contact/`）。
- 结论：匿名访问通过；未修改设计台 Access 配置。

### 7.4 英文客户进入设计台的实际体验

- 从官网英文页进入（裸 `/workbench`）：首次默认中文界面；顶部有醒目 `中文/EN`，点击 `EN` 后全界面英文、联系入口切 `/en/contact/`、参数保持、`EN` 高亮，`localStorage.zs-c12-proto.lang="en"`。
- 不足：切换后 `document.documentElement.lang` 仍为 `"zh"`；当前不支持 `?lang=en`（全新无痕带参仍中文）；官网未伪造参数。属“可用但非 English-first”，一键 EN 可兜底；若业务要求落地即英文，需设计项目按《设计台语言参数接口需求》实现。
- 建议：作为非阻断体验优化排期；业务负责人确认是否接受一键切换兜底。

### 7.5 GTM 配置及事件验证结果

- `GTM-KTPL3HPN` 只读核查：仅 1 个既有 `googtag` 标签 `GA4 配置 - 中赛官网`（G-KHMJM1QRCT，trigger `2147479573`，oncePerEvent）；自定义触发器/变量/文件夹均为 0；无 `configurator_click` 配置。服务账号读 `user_permissions` 403；本轮未获授权，**未写容器、未发布**。
- 待发布配置已提交 `docs/WEB-DESIGN-01/gtm/pending-configurator-click.json`：4 个 DLV（`source_page / entry_position / language / destination`）+ Custom Event 触发器（`{{_event}} equals configurator_click`）+ GA4 事件标签（`gaawe`，`G-KHMJM1QRCT`，事件名 `configurator_click`），状态 pending_publish_not_applied。
- 事件代码：精确 5 键（`event` + 四参数），只输出 `destination: design.zhongsai-steelstructure.com`，无 `generate_lead` / Meta Lead 字段；`npm test` 15/15 PASS；最终 Preview 8 个入口点击样本全部符合。
- Preview 与生产营销隔离：16 个关键页面 `noindex`、无 GTM 加载；浏览器 QA 146 checks / 0 failures、`networkAnalytics=0`；`__GA_BUILD__` 在 config/contact 页虽带 measurementId 但 `isPreview=true` 且运行时关闭，无任何分析网络请求。正式 GA4 实际接收需授权发布 GTM 后用 GTM Preview / GA4 DebugView 验证。

### 7.6 正式发布候选 SHA

- 候选分支：`feat/web-design-01-design-tool-entry`
- **正式发布候选 SHA：`c1e6a07e7691edafd22fbd1e888b8fa07556a52f`**（代码候选；其后仅追加 docs/证据/截图的收口提交，不改变候选代码与构建输入）
- 基线：`main` / `origin/main` @ `ee35b52600020e7ad982c30cfbe7db17b0aa8d4a`（未动）
- Preview：`https://2dc060f6.zhongsai-website-v2.pages.dev`（分支别名 `https://feat-web-design-01-design-to.zhongsai-website-v2.pages.dev`）

### 7.7 是否已经具备正式上线条件

**具备受控正式上线条件（有条件通过），但尚未正式上线。**

- 技术与代码侧无阻断：候选构建（384 页）、单测（15/15）、`seo:check`、16 页 canonical/hreflang、HTTP 19/19、浏览器 QA 146/146、设计台匿名访问、Preview 隔离与生产构建信号审计均通过；回滚开关与回滚部署路径已准备。
- 尚待完成的业务门禁：
  1. 业务负责人验收最终 Preview 并明确授权部署 Production、推送 GitHub；
  2. 若上线需要正式采集 `configurator_click`，需业务负责人授权修改/发布 `GTM-KTPL3HPN` 并完成容器验证；
  3. 英文首屏语言策略需业务负责人确认（接受一键 EN 兜底，或要求设计台先支持 `?lang=en`）。
- 未获授权前不推 `main`、不部署 Production、不改/不发布 GTM。

### 7.8 剩余阻断项及非阻断项

| 分类 | 事项 | 性质/说明 | 需谁处理 |
|---|---|---|---|
| 阻断正式发布（业务门禁） | 业务负责人验收最终 Preview 并授权部署 Production、推送 GitHub | 流程门禁；本轮按要求未推 main/未发 Production | 业务负责人 |
| 阻断正式发布（若首日需事件采集） | `GTM-KTPL3HPN` 尚未获授权应用并发布待发布配置，`configurator_click` 尚未在正式环境生效 | 流程/授权门禁；非官网代码缺陷。若业务接受先上线后补埋点，可转非阻断 | 业务负责人授权 + 有权限账号应用/发布并验证 |
| 阻断或非阻断待业务确认 | 设计台不支持 `?lang=en`，英文访客首次默认中文（需点 EN） | 若上线硬标准是“英文落地即英文”则阻断；接受“一键 EN 兜底 + 接口需求排期”则非阻断 | 业务负责人决策；设计项目按语言接口需求实现 |
| 非阻断 | 切换 EN 后 `document.documentElement.lang` 仍为 `zh` | 可访问性小问题；已写入语言接口需求验收项 L-01/L-06 | 设计项目 |
| 非阻断 | 旧报告/旧 QA 脚本/旧证据仍使用旧事件 5 字段；旧报告“Preview 无 GA4 ID”表述不准确 | 文档/测试债；补01 报告已取代并说明；旧报告已加存档说明；旧脚本复跑前需更新字段 | 官网维护侧后续整理 |
| 非阻断 | 服务账号读取 GTM `user_permissions` 返回 403 | 只读权限限制；不影响有权限账号在控制台/API 应用待发布配置 | 业务负责人/GTM 管理员 |
| 非阻断 | 首页仅静态三图，视频位为空 | 符合首期“真实静态素材即可，不等待视频”要求；视频位已预留渐进增强 | 后续按需补充 |
| 发布执行要求（非缺陷） | 正式上线必须从 `c1e6a07`（或仅在其上追加 docs 收口提交的干净 HEAD）的干净生产构建（无 `PUBLIC_IS_PREVIEW`、不设 `PUBLIC_DESIGN_TOOL_ENABLED=false`）部署，不能用 Preview 构建产物 | Preview 为 noindex/分析关闭；生产构建审计已确认信号正确 | 发布执行人 |

---

## 8. 证据与附件索引

以下路径均相对 `docs/WEB-DESIGN-01/`：

- 报告与需求：`WEB-DESIGN-01补01-正式上线前最终收口报告.md`（本文件）、`设计台语言参数接口需求.md`
- 构建/URL 差异与生产/预览信号：`evidence/supplement/supplement-build-url-diff.json`
- 最终 Preview 浏览器 QA（146 checks、8 个点击样本）：`evidence/supplement/live-preview-smoke-supplement.json`
- 最终 Preview HTTP 检查（19 项）：`evidence/supplement/preview-http-supplement.json`
- 设计台探测：`evidence/supplement/design-tool-probe.json`、`design-tool-interaction.json`、`design-tool-param-test.json`、`design-tool-lang-param-test.json`
- GTM 只读审计汇总：`evidence/supplement/gtm-audit-summary.json`；待发布配置：`gtm/pending-configurator-click.json`
- 构建/SEO/部署日志：`evidence/supplement/final-preview-build.log`、`final-preview-seocheck.log`、`final-preview-deploy.log`
- 最终 Preview 首页截图（8 张）：`screenshots/supplement/supplement-home-{zh,en}-{desktop,mobile}-{hero,showcase}.jpg`
- 设计台交互截图（3 张）：`screenshots/supplement/design-tool-{01-initial,02-length-72,03-english}.png`
- 首轮存档（旧事件字段，已被本报告取代）：`WEB-DESIGN-01-验收与交付报告.md`、`evidence/browser-qa-report.json`、`evidence/live-preview-smoke.json`、`screenshots/before/` 与 `screenshots/after-*.jpg`

工作目录（D 盘，不属于仓库）：`D:\中赛钢构官网\WEB-DESIGN-01-WORK\`，含隔离构建基线/候选目录、验证脚本、原始 GTM 只读快照及未精简日志。

---

## 9. 本轮变更记录

- 记录 9 条不收录 sitemap 的既有路由（`/admin/`、`/design/d/zh/`、`/zh/404/`、`/oauth-callback.html`、`/zh|en/thank-you/`、`/zh/tx-quote/`、`/zh|en/steel-supermarket-mall/`）用于解释 383 routes 与 374 sitemap 差异；未新增/删除任何路由。
- 修改 `configurator_click` 载荷为精确 5 键（`event` + `source_page / entry_position / language / destination`），同步脚本与单测；新增 `docs/WEB-DESIGN-01/gtm/pending-configurator-click.json`（未应用/未发布）。
- 最终 Preview 重新构建并部署（`2dc060f6`），完成 16 页 HTTP 与 9 页面/视口浏览器 QA；报告、语言接口需求、补01证据 JSON、8 张首页截图与 3 张设计台截图归档进 `docs/WEB-DESIGN-01/`。
- 未推 `main`、未推送 GitHub、未部署 Production、未修改设计台或 GTM 容器。