# 01 · GA4 / Preview 追踪隔离核查

> 项目：D:\zhongsai-website-v2　基线：724ed48　GA4 Property：553028259（Measurement G-KHMJM1QRCT）
> 方法：源码核查 + 对实际生产 / 预览域名返回的 HTML 做真实抓取验证，不依赖历史结论。

## 1. 结论速览

| 环境 | 是否向生产 GA4 上报 | 判定 |
|---|---|---|
| Production（zhongsai-steelstructure.com） | 是 | **正常**（生产本应上报） |
| Cloudflare Pages git 自动预览（*.pages.dev 唯一别名，如 30ec57e9…） | 是 | **未隔离（缺口）** |
| 本地开发（npm run dev） | 是 | **未隔离（缺口）** |
| 后端 Functions（/api/project-inquiry） | 预览有 PREVIEW_MODE 防御 | 后端隔离基本到位 |

本轮未发现 P0 级"完全错误的生产追踪"，但存在两个会污染生产数据的真实隔离缺口，建议按 P1 处理。

## 2. 前端代码层隔离逻辑（本身正确）

`src/components/Analytics.astro`：

- 第 12 行：`const isPreview = import.meta.env.PUBLIC_IS_PREVIEW === 'true';`
- 第 15 行：仅当 `enabled && !isPreview` 才渲染 gtag.js；isPreview 时页面不输出任何 GA4 脚本。
- `window.trackEvent`、`window.trackLeadConversion` 内部首条判断均为 `if (window.__IS_PREVIEW__) return;`，预览下事件全部 no-op。
- 出站点击委托整体包裹在 `if (!window.__IS_PREVIEW__)` 中，预览下不注册。

**即：只要构建期 `PUBLIC_IS_PREVIEW` 为 'true'，前端隔离机制是完整有效的。问题不在判断代码，而在该变量没有被真正注入到预览构建。**

## 3. 真实抓取验证（关键证据）

对实际域名返回的 HTML 抓取后：

- 预览 `https://30ec57e9.zhongsai-website-v2.pages.dev/en/` 内联脚本为：
  `const isPreview = false;`，且 HTML 含 `<script async src="https://www.googletagmanager.com/gtag/js?id=G-KHMJM1QRCT">`。
- 生产 `https://zhongsai-steelstructure.com/en/` 同样 isPreview=false、加载 G-KHMJM1QRCT（符合生产预期）。

**实测确认：该预览部署把测试浏览 / 点击当作生产流量上报进了 G-KHMJM1QRCT。**

## 4. 根因分析

1. `import.meta.env.PUBLIC_IS_PREVIEW` 是 Astro **构建期静态替换**变量，需在构建进程环境中存在才会写入产物。
2. Cloudflare Pages 的 git 集成自动预览（每个 commit / 分支生成的 *.pages.dev 唯一别名）其构建环境变量来自 **Pages 仪表盘 → Settings → Environment variables → Preview**。
3. 仓库 `wrangler.toml` 虽有 `[env.preview.vars] PUBLIC_IS_PREVIEW="true"`，但该块主要作用于 `wrangler` 直接部署的命名环境，**对 Pages git 自动构建的前端构建期变量不保证生效**；仪表盘 Preview 环境变量若未设置，构建产物即 isPreview=false。
4. 本地 `.env` 含 `PUBLIC_GA_MEASUREMENT_ID=G-KHMJM1QRCT`，且 Analytics.astro **未判断 `import.meta.env.DEV`**，故 `npm run dev` 时 enabled=true、isPreview=false，本地浏览也上报生产。

## 5. 后端 Functions 隔离（已具备的防御）

- `functions/api/project-inquiry.js`：`isPreviewEnv = env.PREVIEW_MODE==='true'`，预览下强制 isTest=1，并跳过 LEAD_WEBHOOK、企微 webhook、FB CAPI。
- `functions/_middleware.js`：`isPreviewHost = host.endsWith('.pages.dev')`，已能按域名识别预览。
- 即后端已有"按 PREVIEW_MODE / 域名"的运行时防御，前端却缺少同等的运行时兜底。

## 6. 最小改动方案（本轮不直接改，先评审）

> 涉及事件追踪链路，按任务书第九节先出方案，批准后只在隔离 Preview 验证，不关闭生产统计。

- **方案 A（配置侧，治本）**：在 Cloudflare Pages 仪表盘为 **Preview 环境**添加构建变量 `PUBLIC_IS_PREVIEW=true`、`PREVIEW_MODE=true`，重新触发一次预览构建，再抓取预览 HTML 确认 `const isPreview = true` 且无 gtag 标签。
- **方案 B（代码侧防御，不依赖仪表盘，推荐与 A 叠加）**：
  1. Analytics.astro 增加 `import.meta.env.DEV` 判断，本地 dev 不渲染 gtag；
  2. 增加运行时 hostname 兜底：`location.hostname.endsWith('.pages.dev')` 时视为预览（与 _middleware.js 的 isPreviewHost 口径一致）；为使 gtag 标签本身不加载，需把 gtag 注入改为运行时按 host 动态加载，或在 frontmatter 用 `Astro.url.hostname` 判断。
- **方案 C（本地环境）**：将 GA ID 移至 `.env.production`，`.env` 不设生产 ID，确保 dev 默认不连生产属性。

## 7. 验收方式

1. 预览域名抓取结果：`const isPreview = true`、无 googletagmanager 引用；在预览页点击 / 提交后生产 GA4 无该 host 会话。
2. 本地 dev 网络面板无对 googletagmanager / google-analytics 的请求。
3. 生产站行为不变，仍正常上报；正式线索事件计数连续。
4. 所有测试提交带测试标记，不进入真实销售线索。

## 8. 边界

本轮仅核查与出方案，未修改 Analytics.astro、未改 Cloudflare 配置、未改构建脚本，未 Git add/commit/push，未部署。
