# HANDOVER — 网站交接文档

> 交接基准日：2026-12-12。本文档面向接手本站开发/部署的同事。
> 所有结论均经线上实测或仓库源码核对，未经验证的说法不写入。

## 1. 系统概览

| 项 | 值 |
|---|---|
| 生产域名 | `zhongsai-steelstructure.com`（双语多页站，`/zh/` `/en/` 前缀） |
| 承载 | Cloudflare Pages 项目 `zhongsai-website-v2`（**直传模式**，未接 Git 自动部署） |
| 源码仓库 | GitHub `zhongsaiganggou/guanwangv2`（public） |
| 框架 | Astro 静态站 + Pages Functions（`functions/`：询盘 API、admin、D1 + R2） |
| 构建产物 | `dist/` ≈ 456MB，379 条路由 / 380 页（含 125 篇中文文章 + 对应英文） |
| 统计 | 仅 GTM 容器 `GTM-KTPL3HPN`（容器内 GA4 `G-KHMJM1QRCT`）；**站内不得直连 gtag('config')**，否则 page_view 双计 |

## 2. 当前版本状态（2026-12-12）

- **分支 `homepage-v3` = 线上生产版本**。关键提交：
  - `5fa9941` `_redirects` 精确规则上移（zh blog → /zh/resources/）
  - `0b57927` `functions/_middleware.js` legacy 正则锚定 + 分语言修复
- 分支 `main` 仍是首页整合前的状态（旧首页 SchemeD 布局）。
- 新首页 = HomeV3（`src/designs/HomeV3.astro` + `src/styles/home-v3-*.css` + `public/images/home-v3/` 29 张图）。旧首页 SchemeD 仍保留在仓库，回滚只改 `src/pages/zh/index.astro` / `src/pages/en/index.astro` 的入口指向。
- 发布门禁基线：`npm run seo:check` 全绿（sitemap hreflang 0 dangling；redirect 遮蔽 FAIL 0，两条同目标 benign 遮蔽为已知豁免项）。

## 3. 最重要的一个概念：push ≠ 上线

Pages 项目是直传模式：**推代码到 GitHub 只改源码，不会触发部署**。上线必须本地构建后 `wrangler pages deploy`。因此：

- 改源码 → 提交 GitHub（留档）
- 上线 → 本地构建 + wrangler 直传（见 §5）

两步缺一不可，只做第一步会让"仓库和线上不一致"。

## 4. 本地构建环境

```bash
npm install        # 注意：sharp 不在 package.json，需单独 npm i sharp
npm run build      # 含图片优化 + astro build + generate-routes（生成 functions/_routes.js）
```

构建环境变量（缺失会导致 GTM/表单行为不对）：

| 变量 | 用途 |
|---|---|
| `PUBLIC_GA_MEASUREMENT_ID` | `G-KHMJM1QRCT`（旧 Analytics 组件用；HomeV3 不直连 GA4） |
| `PUBLIC_TURNSTILE_SITE_KEY` | 报价表单 Turnstile（见 `src/components/TurnstileWidget.astro`） |
| `PUBLIC_IS_PREVIEW` | 预览构建设 `true`：GTM 不装、noindex；生产构建**不设或 false** |
| `ASTRO_TELEMETRY_DISABLED` | 建议设 `1`（受限环境否则构建失败） |

沙箱/CI 注意：`dist/` 由 Astro 构建自清 outDir，**不要用 rm -rf 清理**（部分受限环境禁止删该目录）。

## 5. 发布流程（每次上线照抄）

1. `npm run build`
2. `npm run seo:check` → 必须全绿才发布
3. 部署：

```bash
CLOUDFLARE_API_TOKEN=<部署专用令牌> \
CLOUDFLARE_ACCOUNT_ID=9af6fa79254dc65458026924d8698775 \
npx wrangler pages deploy dist --project-name=zhongsai-website-v2 --branch=main --commit-dirty=true
```

- Account ID 完整值以此为准，**不要凭记忆补全**（填错会退出码 1；wrangler 日志会回显正确 ID）。
- `wrangler pages deploy` 会从当前目录打包 `functions/`：改了中间件无需重建静态资源，直接重发即可。
- 令牌安全：**令牌永不入库、不进聊天记录**；每名协作者用自己账号/最小权限令牌；最高权限令牌明文出现过一次就视为半暴露，用完轮换。

## 6. 上线验证清单（部署后 10 分钟内做完）

```bash
D=zhongsai-steelstructure.com
# 1. 双语首页 200，且是新版本（home-v3 样式已加载）
curl -s https://$D/zh/ | grep -c 'home-v3'; curl -s https://$D/en/ | grep -c 'home-v3'
# 2. GTM 在、无 gtag 直连（应为 1 和 0）
curl -s https://$D/zh/ | grep -c 'GTM-KTPL3HPN'
curl -s https://$D/zh/ | grep -c "gtag('config'" || echo 0
# 3. 301 矩阵（全部 4 行都必须命中以下目标，详见 §7）
curl -sI https://$D/zh/steel-building-solutions/blog/           | grep -i location   # /zh/resources/
curl -sI https://$D/zh/steel-building-solutions/steel-warehouse.html | grep -i location # /zh/solutions/
curl -sI https://$D/en/steel-building-solutions/blog/           | grep -i location   # /en/solutions/
curl -sI https://$D/zh/steel-workshop/                          | grep -i HTTP       # 200
curl -s -o /dev/null -w '%{http_code}\n' https://$D/sitemap.xml                      # 200
```

## 7. 已知坑（每条都真实踩过）

1. **排查重定向：先查 `functions/_middleware.js`，再查 `_redirects`。** 中间件跑在静态 `_redirects` 之前；PATTERNS 里的正则曾因未锚定 + 不分语言，把 `/zh/steel-building-solutions/*` 整批 301 到 `/en/solutions/`，表现为"本地 seo:check 绿、线上目标错"。规范：PATTERNS 一律 `^` 锚定 + 分语言；EXACT 表按目录形式（尾部 `/`）匹配。离线验证法：node 里用 ROUTES + PATTERNS 模拟决策流；用 `*.pages.dev` 部署别名复测可排除 zone 级规则干扰。
2. **raw.githubusercontent 有 CDN 缓存**：核对远端文件内容用 Git Data API 的 blob sha 比对，不要信 raw 直拉。
3. **仓库根目录含大量 Google Ads/GSC 截图且 public 可见**（历史遗留），建议清理或转 private 仓。
4. **seo-redirects/ 目录**有重定向治理文档（`REDIRECT_GOVERNANCE.md`、`DASHBOARD_IMPORT.md`），改 `_redirects` 前先读治理规则。
5. 旧路径废弃时 301 到**对应语言的内容页或栏目页**，不要整站 301 到首页（Google 判软 404）。
6. `npm test`（`tests/*.test.mjs`）与 `npm run seo:check` 是发布门禁的一部分，改动 Functions/重定向后都要跑。

## 8. 回滚手段

- **代码层回滚**：首页入口切回 SchemeD（改 `src/pages/zh/index.astro` / `src/pages/en/index.astro` 的指向），重新构建部署。
- **部署层回滚**：Cloudflare Dash → Pages → zhongsai-website-v2 → Deployments → 回退到历史部署（秒级生效，最应急）。

## 9. 运营资产（按需向业主申请权限）

| 资产 | 位置 | 说明 |
|---|---|---|
| GTM 容器 | Google 账号 6436409632 / 容器 326876399（`GTM-KTPL3HPN`） | 容器内 GA4 配置标签负责 page_view；GA4 事件标签在容器侧配置 |
| GA4 | 属性对应 G-KHMJM1QRCT | 站内事件经 dataLayer.push（generate_lead / contact_* / phone_click） |
| Search Console | Google | 覆盖率/抓取监控；上线后观察 1–2 天 |
| 域名 DNS | 注册商（若托管 CF 则随账号） | 改 DNS 需相应权限 |
| CF 账号 | Cloudflare | 账号 ID 见 §5；成员邀请走 Manage Members |

## 10. 历史提交索引（homepage-v3 分支）

| 提交 | 内容 |
|---|---|
| `52c84ab` | HomeV3 整合主体（首页替换 + 样式 + 脚本 + 29 图） |
| `1f803ab` | 整合后首次 _redirects 调整 |
| `5fa9941` | zh blog 精确规则上移（解除通配遮蔽） |
| `0b57927` | 中间件 legacy 正则锚定 + 分语言（生产 301 修正） |
