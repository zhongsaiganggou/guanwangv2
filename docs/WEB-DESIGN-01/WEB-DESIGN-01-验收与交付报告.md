# WEB-DESIGN-01 验收与交付报告
## 官网智能设计入口及首页引流模块

> **存档说明（2026-12-25）**：本报告记录首轮开发交付（`049a84b` / `67248ed`，旧 Preview `139a139a`），其中 `configurator_click` 的旧事件字段口径（`configurator_source / cta_text / link_url / page_path / page_language`）以及“Preview 无 GA4 Measurement ID”的旧表述已被《[WEB-DESIGN-01补01-正式上线前最终收口报告.md](./WEB-DESIGN-01补01-正式上线前最终收口报告.md)》取代。最新候选与验收结论以补01报告为准。

- 任务日期：2026-12-24
- 仓库：`D:\中赛钢构官网\zhongsai-website-v2`
- 分支：`feat/web-design-01-design-tool-entry`（基于 `main` @ `ee35b52`）
- 代码提交：`049a84b` feat(web-design-01): integrate 3D design tool entry across zh/en site
- 当前状态：**本地开发、验证与受控 Preview 已完成；未部署 Production、未推送 main、未向 GitHub 推送任何提交，等待业务负责人验收 Preview 后决定正式上线。**
- Preview（稳定分支别名）：https://feat-web-design-01-design-to.zhongsai-website-v2.pages.dev
- Preview（本次部署唯一地址）：https://139a139a.zhongsai-website-v2.pages.dev

---

## 1. 结论摘要

已按任务要求把智能设计台正式地址 `https://design.zhongsai-steelstructure.com/workbench` 接入中赛钢构官网，并作为可实际获客的技术能力模块呈现：

- 首页新增独立 3D 展示模块（真实设计台三图 + 完整文案 + CTA），首屏增加次级 CTA，不替代原有询盘主入口。
- 顶部桌面导航、手机抽屉、页脚增加入口；中文「在线设计」/ 英文「3D Building Designer」。
- 6 组中英文内页（厂房、仓库、项目规划、工程深化、联系、询价）自然嵌入入口，未全站铺量重复。
- 中英文 `/configurator/` 落地页同步升级，保留原 URL、canonical、hreflang、sitemap 与 robots 结构。
- 所有入口为真实 HTML `<a>`，统一由 `src/data/configurator-link.ts` 管理 URL/开关/文案/图片；新窗口打开并带 `rel="noopener noreferrer"`。
- 新增独立分析事件 `configurator_click`，只写 `dataLayer`，不触发 `generate_lead` 或 Meta Lead。
- 本地 `npm test`、`npm run build`、`npm run seo:check`、真实 Chrome 浏览器验收全部通过；Preview 部署完成且 16 个关键页面、3 张入口图片均 HTTP 200；Preview 实机浏览器冒烟 24 项检查 0 失败。
- Preview 构建已关闭 GTM/GA4 网络加载并输出 `noindex, follow`；未改动智能设计系统源码、设计台 Pages 项目、DNS 或 Cloudflare Access；未发送任何真实测试询盘。

---

## 2. 执行前核查与边界

### 2.1 设计台公开可用性核查（本轮未修改设计台）

- 公开版 V2 已部署 Production：commit `c87f3f3dea6c89842af2b11996e162db2244cb30`，分支 `release/public-01`。
- 匿名访问验收 15/15 PASS；`https://design.zhongsai-steelstructure.com/workbench` 返回 HTTP 200；无需注册、无需登录、无需邮箱验证。
- 设计台当前只读取 `searchParams.get('tab')`，语言取本地存储，不读取 `locale/lang/utm_*`；因此官网中英文统一指向裸地址 `/workbench`，未虚构 URL 语言参数。

### 2.2 任务边界

- 未修改智能设计系统任何源码。
- 未修改设计台 Cloudflare Pages 项目、DNS、Cloudflare Access。
- 未在首页嵌入完整 Three.js 设计台；未引入 Three.js。
- 保留原有询盘表单、悬浮联系方式、CRM、SEO、文章自动发布机制。
- 保留既有未跟踪文件原样：`docs/google-api-access.md`、`scripts/google-service-account-token.ps1`。
- 未推送 main、未部署 Production、未向 GitHub 推送提交、未发送真实测试询盘。

---

## 3. 改动清单

### 3.1 集中配置与组件

| 文件 | 作用 |
|---|---|
| `src/data/configurator-link.ts` | 集中管理 `CONFIGURATOR_BASE`、`CONFIGURATOR_ENABLED`、`configuratorHref(lang)`、外链属性、3 张展示图元数据、六套内页中英文文案、落地页文案、`DESIGN_TOOL_VIDEO` 视频预留 |
| `src/components/DesignToolGallery.astro` | 三图多宫格展示；AVIF/WebP `<picture>` + `srcset` + `sizes`；显式 `width/height`；非首屏 `loading="lazy"`；桌面 3 列，≤760px 横向 scroll-snap；预留视频渐进增强容器 |
| `src/components/DesignToolShowcase.astro` | 首页独立暗色展示模块（`id="configurator"`、`data-configurator-source="home_module"`），三图 + 主副文案 + CTA + 辅助说明 |
| `src/components/DesignToolPromo.astro` | 内页入口组件：`banner`（深色双栏 + 3 张多宫格小图）与 `compact`（白底铜边横条无图） |
| `src/scripts/configurator-track-core.mjs` | 纯函数载荷构造与来源白名单 |
| `src/scripts/configurator-track.js` | 捕获阶段监听 `a[data-configurator-link]` 点击，只 `push` 到 `window.dataLayer` |
| `tests/configurator-track.test.mjs` | 3 个单测：载荷字段/来源白名单、非法来源回落 `other`、无 href 不触发 |
| `src/designs/HomeV3.astro` | 首屏次级 CTA、导航/抽屉/页脚入口、独立展示模块、tracker 引入 |
| `src/components/DesktopNav.astro`、`MobileNav.astro`、`Footer.astro` | 透传 `data-configurator-link` 与 `data-configurator-source`；页脚外链箭头样式 |
| `src/data/nav-items.ts` | 第 5 项导航入口：中文「在线设计」/ 英文「3D Building Designer」，`configuratorSource: 'nav'` |
| `src/layouts/BaseLayout.astro` | 全站页面引入 tracker（支持内页入口点击统计） |
| `src/styles/home-v3.css`、`src/styles/site-d.css` | hero 次级按钮、移动端 hero 2 列 grid、英文顶栏 1280+ 压缩、内页英文导航压缩、旧 `.cfg-*` 关闭态样式清理、footer 外链箭头、compact CTA 不换行 |
| `src/data/seo-structure.ts` | `/zh/configurator/` 与 `/en/configurator/` 面包屑文案更新 |
| `src/pages/zh/configurator/index.astro`、`src/pages/en/configurator/index.astro` | 两语落地页升级：新 SEO 标题/描述、H1、正文、CTA（source `landing`）、Gallery、浅底面包屑配色修复 |

### 3.2 入口页面及位置清单

| 页面（中英文各一份） | 入口形式 | context | source | 插入位置 |
|---|---|---|---|---|
| 首页 `/zh/`、`/en/` | 首屏次级 CTA | — | `hero` | hero `.hero-actions` 主 CTA 之后 |
| 首页 `/zh/`、`/en/` | 独立展示模块 `DesignToolShowcase` | — | `home_module` | 原 S8T 预留位置，`id="configurator"` |
| 首页顶部导航（桌面 + 手机抽屉） | 导航项 | — | `nav` | nav 第 5 项；手机抽屉含外链标识 |
| 首页页脚 | 页脚外链 | — | `footer` | footer-nav 外链 |
| `/zh/steel-workshop/`、`/en/steel-workshop/` | `banner` + 3 小图 | `workshop` | `product` | `#quote-info` 段后、原流程区块前 |
| `/zh/steel-warehouse/`、`/en/steel-warehouse/` | `banner` + 3 小图 | `warehouse` | `product` | `#quote-info` 段后、原下一区块前 |
| `/zh/project-planning/`、`/en/project-planning/` | `banner` + 3 小图 | `planning` | `planning` | 阶段自检段后、原下一区块前 |
| `/zh/engineering-design/`、`/en/engineering-design/` | `banner` + 3 小图 | `engineering` | `planning` | 资料段后、原下一区块前 |
| `/zh/contact/`、`/en/contact/` | `compact` 横条 | `contact` | `contact` | `QuoteForm` 深色段后、Section 03 前 |
| `/zh/steel-structure-quote/`、`/en/steel-structure-quote/` | `compact` 横条 | `quote` | `contact` | `QuoteFormLight` 段后、准备资料区块前 |
| `/zh/configurator/`、`/en/configurator/` | 落地页主 CTA | — | `landing` | 落地页首屏；下方 Gallery 展示三图 |

首页首屏移动端（≤767px）为 2 列 grid，第一行主询盘 CTA + 电话按钮，第二行 3D 设计按钮整行展示，首屏可见且不与主 CTA 重叠。

### 3.3 展示素材

- 素材来自智能设计项目真实公开版 V2，同一栋示例厂房（60 × 30 × 8 m）三种真实画布视图：
  - 完整建筑效果：`building-exterior-{800,1200}.{avif,webp}`
  - 专业钢结构骨架：`steel-frame-{800,1200}.{avif,webp}`
  - X 光透视：`xray-view-{800,1200}.{avif,webp}`
- 共 12 个优化文件，位于 `public/images/design-tool/`；原始捕获图 3 张存于 `docs/WEB-DESIGN-01/assets/`（`design-tool-{exterior,frame,tech}-raw.png`，2328×1154）。
- 未使用无关建筑图片冒充系统成果；未使用设计台水印截图。

### 3.4 改动前后可见变化

| 位置 | 改动前 | 改动后 |
|---|---|---|
| 首页首屏 | 主 CTA + 电话按钮；无设计台入口 | 保留主询盘 CTA 与电话；新增次级 3D 设计按钮（中英文） |
| 首页原 S8T 位置 | 旧关闭态文案块，无真实展示 | 独立暗色展示模块：真实三图多宫格、主副标题、描述、CTA、无需注册/登录说明 |
| 顶部导航/手机抽屉/页脚 | 无设计台入口 | 新增「在线设计」/「3D Building Designer」外链 |
| 6 组内页 | 无设计台入口 | 厂房/仓库/项目规划/工程深化用 banner 三图；联系/询价用 compact 横条 |
| `/zh|en/configurator/` 落地页 | 仅有基础文案的旧页面，浅底面包屑继承白字几乎不可见 | 新 SEO 标题/描述、完整首屏、真实三图、主 CTA；浅底面包屑高对比可见 |
| 英文内页 compact CTA | 250px 限制下英文按钮两行 | `max-width: 300px` + 桌面 `nowrap`，单行显示（高度 ≤50px） |

---

## 4. 集中链接配置与功能开关

配置文件：`src/data/configurator-link.ts`

| 配置项 | 值 / 行为 |
|---|---|
| `CONFIGURATOR_BASE` | `https://design.zhongsai-steelstructure.com/workbench`（中英文共用裸地址） |
| `CONFIGURATOR_ENABLED` | 环境变量 `PUBLIC_DESIGN_TOOL_ENABLED`：仅精确 `'false'` 为关闭；未设置或其他值默认开启 |
| `configuratorHref(lang)` | 开启返回正式地址；关闭返回空字符串 `''` |
| `CONFIGURATOR_LINK_ATTRS` | `{ target: '_blank', rel: 'noopener noreferrer' }` |
| `DESIGN_TOOL_IMAGES` | 三图 AVIF/WebP 800/1200、`alt`/`title`/`note`、宽高 |
| `DESIGN_TOOL_VIDEO` | 仅预留 `{ src: '', poster: ... }`，当前 `src` 为空，未输出视频、不产生视频请求 |
| `configuratorCopy(lang)` | 首页/导航/落地页中英文文案 |
| `DESIGN_TOOL_PROMO_COPY` | workshop / warehouse / planning / engineering / contact / quote 六套中英文文案 |
| `designToolPromoCopy(key, lang)` | 开关关闭时返回关闭态文案，不暴露失效外链 |

### 回滚方式

1. 设置 `PUBLIC_DESIGN_TOOL_ENABLED=false`，重新执行 `npm run build` 与 `npm run seo:check`，按发布规则重新部署。
2. 关闭态行为：所有入口输出空 `href`、`aria-disabled="true"`，使用关闭态文案，无法聚焦/跳转；点击监听不会产生 `configurator_click`。
3. 该开关仅影响官网入口展示，不修改设计台本身，也不影响原有主询盘 CTA、表单、电话/WhatsApp 等悬浮联系方式。

---

## 5. 分析事件 `configurator_click`

### 5.1 事件字段

| 字段 | 说明 |
|---|---|
| `event` | 固定 `configurator_click` |
| `configurator_source` | 入口来源：`home_module` / `hero` / `nav` / `footer` / `product` / `planning` / `contact` / `landing` / `other`（白名单，非法值回落 `other`） |
| `cta_text` | 被点击链接的文本（trim 后） |
| `link_url` | `https://design.zhongsai-steelstructure.com/workbench` |
| `page_path` | 当前页面路径（`location.pathname`） |
| `page_language` | 当前页面语言（`zh-CN` / `en`） |

### 5.2 隔离与来源映射

- 仅向 `window.dataLayer` 推送自定义事件；不调用 `gtag` 转化，不包含 `generate_lead`、`lead_source` 或任何表单/CRM 字段。
- 测试与真实营销数据隔离：浏览器 QA 在本机浏览器 / Preview（GTM/GA4 已关闭）执行；不提交表单、不发送真实询盘。
- 来源映射：
  - 首页展示模块 `home_module`
  - 首屏次级 CTA `hero`
  - 顶部导航与手机抽屉 `nav`
  - 页脚 `footer`
  - 厂房/仓库内页 `product`
  - 项目规划/工程深化内页 `planning`
  - 联系/询价内页 `contact`
  - 两语落地页 `landing`
- 无 `href`（开关关闭）时点击不触发事件。
- GTM 自动追加的 `gtm.uniqueEventId` 属正常现象；QA 断言"必需字段齐全且无 lead/conversion 字段"，不要求键集合完全相等。

### 5.3 GTM 容器侧待配置项

- 仓库与本地只负责把事件写入 `dataLayer`，**当前未在 GTM 容器 `GTM-KTPL3HPN` 内创建触发器或 GA4 标签**。
- 正式上线前需在 GTM 容器配置：
  1. 触发器：Custom Event，事件名称 `configurator_click`；
  2. 标签：GA4 Event，事件名称 `configurator_click`，事件参数带入 `configurator_source`、`cta_text`、`link_url`、`page_path`、`page_language`；
  3. 在 Preview 不加载 GTM，正式上线后通过 GA4 DebugView / Realtime 验证事件到达与参数完整。

---

## 6. 验证结果

### 6.1 单元测试

命令：`npm test`

- 结果：**15/15 PASS，0 fail**。
- 其中新增 `tests/configurator-track.test.mjs` 3 个用例，覆盖事件载荷、来源白名单与回落、无 href 不触发。

### 6.2 本地构建

命令：`npm run build`

- 结果：**成功，384 pages built**。
- `check-en-cjk`：PASS（`dist\en\configurator\index.html` 本页自有内容无中日韩字符残留；共享外壳中文为既有无回归项）。
- 路由生成：`383 routes -> functions/_routes.js`。
- 图片检查：`public/images/design-tool/*` 12 个文件均复制到 `dist/images/design-tool/`。
- 构建后因行尾（LF/CRLF）产生的 `functions/_routes.js`、`src/data/faq-schema.json` 噪声已恢复为 HEAD，未纳入提交。

### 6.3 SEO 检查

命令：`npm run seo:check`

- 结果：**PASS**。
- Sitemap：`<loc>` 374 / paired 374 / dangling 0。
- Redirects：71 条规则；`SHADOWED_WRONG_TARGET 0`；仅有 2 条既有同目标 benign 遮蔽（`/countries/*` → `/en/markets/`），与本任务无关。
- 既有 URL、canonical、hreflang、sitemap、robots 结构保留；未新增 URL，未改变既有页面路径。
- 新旧入口均为真实 HTML `<a href>`，不依赖 JS 点击跳转；中英文锚文本分别为「在线设计」/「3D Building Designer」等对应文案。

### 6.4 本地真实 Chrome 浏览器验收

- 工具：CDP 驱动真实 Chrome（脚本 `D:\中赛钢构官网\WEB-DESIGN-01-WORK\scripts\verify-web-design-01.mjs`）。
- 范围：**34 个页面/视口场景，0 failures**。
- 报告：`docs/WEB-DESIGN-01/evidence/browser-qa-report.json`。
- 覆盖项：
  - 中英首页桌面 1440×900 与手机 390×844：入口 href/target/rel/source、三张 design-tool 图片加载与 `alt`、横向溢出、手机 hero 按钮不重叠且首屏可见、手机抽屉入口可见可用。
  - 英文首页/联系/厂房/落地页在 1280 / 1366 / 1440 / 1536 宽度下导航不溢出、不重叠。
  - 首页 4 个来源（`hero` / `home_module` / `nav` / `footer`，中英各 4）真实点击 `dataLayer` 事件；另 2 个内页来源点击验证（`product` / `contact`）。
  - 12 个内页桌面与手机场景：banner 有 3 图、compact 无图、CTA 在视口内。
  - 两语 `/configurator/` 落地页桌面与手机：title/H1/CTA、3 图加载、非 noindex（本地生产模式预期）、canonical + hreflang、浅底面包屑计算颜色亮度断言。
  - 英文联系/询价页 compact 按钮高度 ≤50px 断言。
  - `dist` 原始 HTML 静态属性抽查通过。
- 实测 `dataLayer` 示例：
  ```json
  {"event":"configurator_click","configurator_source":"hero","cta_text":"免费3D设计我的建筑 ↗","link_url":"https://design.zhongsai-steelstructure.com/workbench","page_path":"/zh/","page_language":"zh-CN"}
  ```
- 全部点击用例无 `generate_lead` / `lead_source` 字段。

### 6.5 Preview 构建与部署

- 构建命令：`PUBLIC_IS_PREVIEW=true` + 生产同款 `PUBLIC_GA_MEASUREMENT_ID`、`PUBLIC_TURNSTILE_SITE_KEY`，`npm run build` 成功后执行 `npm run seo:check`。
- Preview 信号断言：
  - HTML 含 `<meta name="robots" content="noindex, follow">`（首页、内页、落地页）。
  - 无 `GTM-KTPL3HPN`、无 GA4 Measurement ID、无 `googletagmanager` / `google-analytics` 网络请求；仅保留既有内联 `gtag` stub 与 `dataLayer` 初始化（不发起分析请求）。
  - 设计台外链与 `data-design-tool-promo` 仍正常输出。
- 部署命令：
  `wrangler pages deploy dist --project-name=zhongsai-website-v2 --branch=feat/web-design-01-design-tool-entry`
- 部署结果：
  - 唯一地址：https://139a139a.zhongsai-website-v2.pages.dev
  - 分支别名：https://feat-web-design-01-design-to.zhongsai-website-v2.pages.dev
- 公网 HTTP 验证（分支别名，传播完成后）：
  - 16 个关键页面全部 HTTP 200：中英首页、12 个内页、2 个落地页。
  - 3 个抽样入口图片（AVIF/WebP）全部 HTTP 200。
  - 16/16 无失败；首页 `noindex=true`、无 GTM 容器、设计台链接存在。
- Preview 实机浏览器冒烟（真实 Chrome，报告 `docs/WEB-DESIGN-01/evidence/live-preview-smoke.json`）：
  - **24 项检查，0 failures**。
  - 覆盖：中文首页桌面（无溢出、`noindex`、hero 链接属性、三图加载、无 GTM/GA 网络请求、点击事件 `hero` 且无 lead 字段）；英文首页手机（无溢出、CTA 首屏可见、三图加载）；英文厂房页桌面（banner 三图、CTA source `product`）；英文联系页桌面（compact CTA 高度 ≤50px、source `contact`）；中文落地页手机（title/H1、`noindex`、CTA source `landing`、三图加载）。

### 6.6 跳转测试

- 所有入口真实 HTML 链接检查通过：`href="https://design.zhongsai-steelstructure.com/workbench"`、`target="_blank"`、`rel="noopener noreferrer"`。
- 点击测试通过 `preventDefault` 阻止实际离开官网，仅验证事件载荷，避免污染数据或误触外部页面；设计台正式地址另经 HTTP 200 与公开版验收记录核实。
- Preview 冒烟中再次确认点击事件正常写入 `dataLayer`，且无 `generate_lead` / `lead_source`。

---

## 7. 性能对比

| 指标 | 实测 |
|---|---|
| 800w AVIF 三图合计 | 47,278 bytes（约 46.2 KB） |
| 1200w AVIF 三图合计 | 80,259 bytes（约 78.4 KB） |
| 图片格式 | AVIF 优先 + WebP 回退，`<picture>` + `srcset` + `sizes`，显式 `width`/`height` |
| 加载策略 | 展示图在首屏下方，`loading="lazy"`；非首屏截图/点击才触发加载 |
| 新增跟踪脚本构建产物 | `dist/_astro/configurator-track.ChKKH3tH.js`，966 bytes |
| Three.js | 未引入；无完整设计台嵌入 |
| 首页桌面全页高度 | 中文：改造前 10042px → 改造后 10321px（约 +279px）；英文：10709px → 11051px（约 +342px） |
| 视频预留 | `src` 为空，不输出 `<video>` 请求；后续启用需按轻量化压缩与低性能回退方案另行验收 |

---

## 8. 截图索引

全部截图位于 `docs/WEB-DESIGN-01/screenshots/`（改造后 34 张）与 `docs/WEB-DESIGN-01/screenshots/before/`（改造前 8 张）。

### 8.1 改造前基线（8 张）

- `before/before-home-zh-desktop-hero.jpg`：中文首页桌面 1440×900 首屏
- `before/before-home-zh-desktop-full.jpg`：中文首页桌面全页 1440×10042
- `before/before-home-en-desktop-hero.jpg`：英文首页桌面 1440×900 首屏
- `before/before-home-en-desktop-full.jpg`：英文首页桌面全页 1440×10709
- `before/before-home-zh-mobile-hero.jpg`：中文手机首页 390×844 首屏
- `before/before-home-en-mobile-hero.jpg`：英文手机首页 390×844 首屏
- `before/before-home-zh-configurator.jpg`：中文首页旧 S8T 关闭态 1440×424
- `before/before-home-en-configurator.jpg`：英文首页旧 S8T 关闭态 1440×424

### 8.2 首页改造后（12 张）

- 中文桌面：`after-home-zh-desktop-hero.jpg`、`after-home-zh-desktop-showcase.jpg`、`after-home-zh-desktop-full.jpg`
- 中文手机：`after-home-zh-mobile-hero.jpg`、`after-home-zh-mobile-showcase.jpg`、`after-home-zh-mobile-drawer.jpg`
- 英文桌面：`after-home-en-desktop-hero.jpg`、`after-home-en-desktop-showcase.jpg`、`after-home-en-desktop-full.jpg`
- 英文手机：`after-home-en-mobile-hero.jpg`、`after-home-en-mobile-showcase.jpg`、`after-home-en-mobile-drawer.jpg`

### 8.3 两语落地页（6 张）

- 中文：`after-landing-zh-desktop-hero.jpg`、`after-landing-zh-desktop-full.jpg`、`after-landing-zh-mobile-hero.jpg`
- 英文：`after-landing-en-desktop-hero.jpg`、`after-landing-en-desktop-full.jpg`、`after-landing-en-mobile-hero.jpg`

### 8.4 内页入口（16 张）

- 中文厂房：`after-promo-zh-steel-workshop-desktop.jpg`、`after-promo-zh-steel-workshop-mobile.jpg`
- 英文厂房：`after-promo-en-steel-workshop-desktop.jpg`、`after-promo-en-steel-workshop-mobile.jpg`
- 中文仓库：`after-promo-zh-steel-warehouse-desktop.jpg`
- 英文仓库：`after-promo-en-steel-warehouse-desktop.jpg`
- 中文项目规划：`after-promo-zh-project-planning-desktop.jpg`
- 英文项目规划：`after-promo-en-project-planning-desktop.jpg`
- 中文工程深化：`after-promo-zh-engineering-design-desktop.jpg`
- 英文工程深化：`after-promo-en-engineering-design-desktop.jpg`
- 中文询价：`after-promo-zh-steel-structure-quote-desktop.jpg`
- 英文询价：`after-promo-en-steel-structure-quote-desktop.jpg`
- 中文联系：`after-promo-zh-contact-desktop.jpg`、`after-promo-zh-contact-mobile.jpg`
- 英文联系：`after-promo-en-contact-desktop.jpg`、`after-promo-en-contact-mobile.jpg`

---

## 9. 遗留问题与正式上线条件

### 9.1 遗留问题

1. **GTM 容器配置未在代码仓库完成**：`GTM-KTPL3HPN` 内需人工/容器侧新增 `configurator_click` Custom Event 触发器与 GA4 Event 标签；上线前无法从仓库侧验证容器配置结果。
2. **设计台不读取 URL 语言/来源参数**：英文站访客首次进入 `/workbench` 可能先看到中文界面；本轮未虚构 `lang/locale/utm_*` 参数，建议设计台侧后续支持 URL 语言参数与首访语言识别。
3. **视频能力仅预留未启用**：`DESIGN_TOOL_VIDEO.src` 为空，后续如需启用视频需提供压缩视频与 poster，并补充低性能/`prefers-reduced-motion` 回退验收。
4. **英文顶栏在 1280px 处于紧凑边界**：已通过压缩 gap/padding/letter-spacing 使 1280–1536px 不溢出、不重叠；若后续再新增导航项，需重新做多宽度回归。

### 9.2 正式上线条件（需业务负责人确认）

- [ ] 业务负责人审阅本 Preview 链接并明确同意正式发布。
- [ ] 设计台 `/workbench` 仍保持匿名可访问、HTTP 200、无登录/邮箱验证阻断。
- [ ] GTM 容器已配置 `configurator_click` 触发器与 GA4 标签，并安排上线后验证。
- [ ] 按 `PRODUCTION_RELEASE_RULES.md`：从干净工作区基于合入 main 的发布提交执行生产构建 + `npm run seo:check`，先部署 Production 并验证，再按确认推送 GitHub。
- [ ] 生产上线后抽查首页/落地页/内页 CTA 跳转、GA4 事件、原有询盘表单与悬浮联系方式无回归。
- [ ] 若需回滚入口：使用 `PUBLIC_DESIGN_TOOL_ENABLED=false` 重新构建部署（不改设计台）。

---

## 10. Git 信息

- 仓库：`D:\中赛钢构官网\zhongsai-website-v2`
- 基线：`main` @ `ee35b52`
- 分支：`feat/web-design-01-design-tool-entry`
- 代码提交 SHA：`049a84b`（`feat(web-design-01): integrate 3D design tool entry across zh/en site`，80 files changed）
- 本报告、Preview 冒烟证据与改造前截图随后以 docs 提交追加到同一分支。
- 未推送 main、未向 GitHub 推送该分支或任何提交。
- 未跟踪保护文件：`docs/google-api-access.md`、`scripts/google-service-account-token.ps1`（未提交、未改动）。

---

## 11. 可直接转发 GPT 的中文反馈摘要

中赛钢构官网 WEB-DESIGN-01 已完成本地开发与受控 Preview：把智能设计台正式地址 `https://design.zhongsai-steelstructure.com/workbench` 接入官网，新增首页独立 3D 展示模块、首屏次级 CTA、顶部导航与手机抽屉、页脚入口，并在中英文厂房/仓库/项目规划/工程深化/联系/询价 6 组内页及两语 `/configurator/` 落地页加入真实 HTML 外链入口；所有地址与开关集中在 `src/data/configurator-link.ts`，可用 `PUBLIC_DESIGN_TOOL_ENABLED=false` 一键回滚，中英文与移动端均已完成真实浏览器验收。新增 `configurator_click` 自定义事件仅写入 `dataLayer`，不触发 `generate_lead` 或 Meta Lead，GTM 容器侧还需配置 Custom Event 触发器与 GA4 标签。验证结果：单测 15/15、构建 384 页、SEO 检查 PASS（sitemap 374 项 0 悬挂、重定向 0 错目标）、本地真实 Chrome 34 场景 0 失败、Preview 公网 16 个关键页面与 3 张图片均 200、实机冒烟 24 项 0 失败；Preview 已关闭 GTM/GA4 并输出 `noindex`。代码在分支 `feat/web-design-01-design-tool-entry`，代码提交 `049a84b`，Preview 地址：https://feat-web-design-01-design-to.zhongsai-website-v2.pages.dev 。当前未部署 Production、未推 main、未推送 GitHub，待业务负责人验收 Preview 并确认上线；遗留项为 GTM 容器配置、设计台暂不支持 URL 语言参数（英文访客可能先见中文界面）、视频能力仅预留未启用。