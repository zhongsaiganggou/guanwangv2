# WEB-DESIGN-01 FINAL 补充｜正式中英文入口上线报告

- 日期：2026-12-25（Asia/Shanghai）
- 任务：WEB-DESIGN-01 FINAL 补充｜正式中英文入口更新与官网引流语言适配
- 仓库：`D:\中赛钢构官网\zhongsai-website-v2`
- 分支：`main`（已推送 GitHub `origin/main`）
- 生产 Git 提交：`8c1a9d0ddc08d6b43cc93f64191a203daa719ba5`（`8c1a9d0`）
- 正式域名：`https://zhongsai-steelstructure.com`
- 正式中英文入口：
  - 中文官网：`https://zhongsai-steelstructure.com/zh/`
  - 英文官网：`https://zhongsai-steelstructure.com/en/`
  - 设计台入口：`https://design.zhongsai-steelstructure.com/workbench?lang=zh` / `https://design.zhongsai-steelstructure.com/workbench?lang=en`
- Preview 部署：`ec9ed1d4-426d-45b2-adb1-e39029d2632c`（`https://ec9ed1d4.zhongsai-website-v2.pages.dev`）
- 正式 Production 部署：初始部署 `41cae56e-79fd-4cd5-a2b4-e987bac85c0b`（`https://41cae56e.zhongsai-website-v2.pages.dev`）；当前正式域名规范部署 `859ffbf2-fc68-437b-bf9f-332d3ec4a3ad`（`https://859ffbf2.zhongsai-website-v2.pages.dev`，同为 commit `8c1a9d0`）
- 正式域名当前规范部署（canonical deployment，验证时）：`859ffbf2-fc68-437b-bf9f-332d3ec4a3ad`
- 正式上线时间：2026-12-25 09:28（部署创建）；正式域名规范部署切换完成约 09:40（Asia/Shanghai）
- 结论：**正式上线完成并验收通过**。设计台入口已统一带 `?lang=zh|en`；真实无痕浏览器生产验收 687 checks / 0 failures；GTM 容器已发布最终版本 4，GA4 已实际收到 `configurator_click` 事件与页面语言参数。

---

## 1. 本次变更

### 1.1 设计台入口统一带语言参数

- `src/data/configurator-link.ts`：使用 `new URL(CONFIGURATOR_BASE)` + `searchParams.set('lang', lang)`，统一输出 `https://design.zhongsai-steelstructure.com/workbench?lang=zh` 或 `?lang=en`，不产生重复 `lang`。
- `src/data/nav-items.ts`：同步更新入口参数注释。
- 官网全部设计台入口（首页 hero、导航、页脚、展示模块、产品/规划/联系/询价/落地页）统一复用该入口，不再输出裸 `/workbench`。

### 1.2 UTM 与广告归因参数保留

- `src/scripts/configurator-track-core.mjs`：新增白名单 `CONFIGURATOR_ATTRIBUTION_PARAMS`（复用 QuoteForm 现有字段：`utm_source / utm_medium / utm_campaign / utm_content / utm_term / gclid / gbraid / wbraid / fbclid / cta_source`）及 `mergeConfiguratorAttribution(href, sourceParams)`：
  - 使用 `URLSearchParams` 合并；目标链接已有参数不覆盖，`lang` 不重复、不被外部 `lang=en` 改写；
  - 白名单外字段直接丢弃，不传递 `email / phone / name` 等客户隐私或联系方式；
  - 不新增任何客户数据采集。
- `src/scripts/configurator-track.js`：页面加载及点击捕获时读取当前 URL 与既有 first-party cookie `zs_utm_data` 的白名单字段并合并到所有 `a[data-configurator-link][href]`；事件仍只推 `configurator_click` 精确 5 键。
- `tests/configurator-track.test.mjs`：新增归因合并与隐私字段过滤测试。

### 1.3 官网行为边界

- 语言参数只作用于设计台 URL；不修改官网建筑参数、设计方案或本地保存数据。
- 正式域名设计台入口无需注册、无需登录、无需邮箱验证码即可访问。
- 未改变官网既有询价表单、WhatsApp/联系入口、文章页面与 SEO 结构。

---

## 2. 构建与测试

| 项目 | 结果 |
|---|---|
| `npm test` | 17 / 17 PASS |
| 生产构建 | 384 pages、`generate-routes: 383 routes`、`check-en-cjk PASS` |
| `npm run seo:check` | PASS（sitemap 374、single-language 0、paired 374、dangling alternates 0、redirects 71、SHADOWED_WRONG_TARGET=0） |
| 16 个入口页静态链接检查 | 全部为对应 `?lang=zh|en`、单一 `lang`、带 `data-configurator-link` + `source` + `_blank` + `noopener`；全站无裸 `/workbench` 锚点 |
| Preview 真实浏览器验收 | 574 checks / 0 failures（`final2-preview-qa.json`） |

---

## 3. 正式域名真实无痕浏览器验收

使用全新 Chrome profile、无痕状态、真实访问 `https://zhongsai-steelstructure.com` 执行 `scripts/verify-final2-production.mjs`：

| 项目 | 结果 |
|---|---|
| 总检查数 | **687 checks / 0 failures** |
| 桌面端 16 个入口页 | 16 / 16 通过；每页 4–5 个设计台入口全部为对应 `?lang=zh|en`，无重复 `lang`，无横向溢出，非 noindex，含 GTM 字面量 |
| 手机端 5 个代表页（390×844） | 5 / 5 通过；横向溢出均为 0；入口链接与语言正确 |
| `configurator_click` dataLayer 事件 | 16 桌面 + 5 手机 + 1 UTM 测试页全部精确为 `event + source_page / entry_position / language / destination`（GTM 自动附加 `gtm.uniqueEventId` 除外），无 `generate_lead / lead_source` |
| UTM 合并 | `utm_source / medium / campaign / content / term / gclid` 全部保留；`email / phone / lang=en` 被过滤，最终仅单一 `lang=zh` |
| Cookie `zs_utm_data` 归因回退 | `utm_campaign / utm_medium / gclid` 合并成功；`email / phone` 被过滤；`lang=en` 保持单一 |
| 真实点击中文首页 hero | 进入 `https://design.zhongsai-steelstructure.com/workbench?lang=zh`，`html lang=zh-CN`，canvas 1022×390，无登录/邮箱输入框，中文界面，联系入口 `/zh/contact/` |
| 真实点击英文首页 hero | 进入 `.../workbench?lang=en`，`html lang=en`，canvas 1022×370，无登录/邮箱输入框，英文界面，联系入口 `/en/contact/` |
| 真实点击英文手机端抽屉导航 | 进入 `.../workbench?lang=en`，canvas 372×229，英文界面，无需登录 |
| 正式站首页 HTTP/静态资源 | 无第一方 HTTP ≥400 错误 |

生产验收截图（均可访问）：`final2-production-zh-home.jpg`、`final2-production-en-home.jpg`、`final2-production-mobile-zh-home.jpg`、`final2-production-mobile-en-home.jpg`、`final2-production-design-zh.jpg`、`final2-production-design-en.jpg`、`final2-production-design-mobile-en.jpg`。

---

## 4. GTM / GA4 状态

### 4.1 已发布配置

- 容器：`GTM-KTPL3HPN`（account `6436409632` / container `326876399`）
- 已发布容器版本：**`4`（`WEB-DESIGN-01 FINAL - configurator_click page_language`）**
- 前置已发布版本 `3`：`WEB-DESIGN-01 FINAL - configurator_click GA4 event`
- 触发器：`Custom Event - configurator_click`（triggerId `8`）
- 变量：`DLV - source_page` / `DLV - entry_position` / `DLV - language` / `DLV - destination`（ids `4–7`）
- 标签：`GA4 Event - configurator_click`（tagId `9`，type `gaawe`，measurementIdOverride `G-KHMJM1QRCT`，`oncePerEvent`，无 Lead/Conversions 关联）
- 原 GA4 配置标签 tagId `3` 保持不变。

### 4.2 GA4 实际采集验证

- 正式站真实无痕浏览器验证中，GTM 容器脚本 `https://www.googletagmanager.com/gtm.js?id=GTM-KTPL3HPN` 返回 200；共捕获 31 次 GA4 `collect` 请求，其中包含 `en=configurator_click` 的请求。
- **发现并修复一项映射问题**：GA4 把 `language` 作为内置浏览器语言保留参数，最初 GA4 collect 中缺少自定义 `ep.language`。最终在 GTM 容器版本 4 中将 dataLayer `language` 映射为 GA4 自定义事件参数 `page_language`；dataLayer 载荷本身仍保持 `language` 键名不变。
- 2026-12-25 09:53 针对性真实点击复验（`final2-ga4-language-verify.json`，PASS）：
  - 中文首页：`en=configurator_click`、`tid=G-KHMJM1QRCT`、`ep.source_page=/zh/`、`ep.entry_position=hero`、`ep.page_language=zh-CN`、`ep.destination=design.zhongsai-steelstructure.com`
  - 英文首页：`en=configurator_click`、`tid=G-KHMJM1QRCT`、`ep.source_page=/en/`、`ep.entry_position=hero`、`ep.page_language=en`、`ep.destination=design.zhongsai-steelstructure.com`
- 服务账号 GTM 容器权限在发布后已恢复为 `read`。
- 边界：验证依据为真实浏览器网络层 GA4 `collect` 请求；未额外登录 GA4 控制台查看 DebugView/Realtime 报表，也未把事件登记为 GA4 转化。

---

## 5. 部署异常与处理

- 推送 `main@8c1a9d0` 后，Cloudflare Git 集成创建了 `github:push` 构建 `8ee6b077-a553-4162-88f7-3007fbcbc6d1`，该构建长期处于 `queued` 后消失；期间正式域名 canonical 仍指向旧部署 `56831218-3850-4ae3-8e60-8b6b0edc207b`（commit `8589d79`），导致自定义域名一度仍返回裸 `/workbench` 链接。
- 通过 Cloudflare API 将正式域名规范部署切回已验收的 `41cae56e-79fd-4cd5-a2b4-e987bac85c0b`（与 `main@8c1a9d0` 一致），正式域名 `/zh/` 返回 5 个 `?lang=zh` 链接、`/en/` 返回 5 个 `?lang=en` 链接，已复核通过。
- 随后 Cloudflare 规范部署为 `859ffbf2-fc68-437b-bf9f-332d3ec4a3ad`（同为 commit `8c1a9d0`），正式域名中英文入口链接复核仍为 5×`?lang=zh` / 5×`?lang=en`。
- 文档提交 `53b6286` 推送 GitHub 后，Cloudflare Git 集成创建构建 `331768f8-a00a-4d80-942c-232f9c7783c9`（commit `53b6286`，仅 docs 变更，站点代码与 `8c1a9d0` 相同）；如该构建完成并成为规范部署，页面行为不变。
- 注意：GitHub 后续推送可能再次触发 Cloudflare Git 集成构建；只要构建成功的源码仍为 `8c1a9d0` 或其后兼容提交，页面语言链接行为不变。若出现新的构建排队，canonical 保持为已验收部署时仍是正确版本。

---

## 6. 版本记录与回滚保护

### 6.1 本次版本链

| 项目 | 版本 / ID |
|---|---|
| 官网代码基线（合并前） | `1dba1b2` |
| 自动发文提交（并行） | `8589d79` |
| 本次发布提交 | `8c1a9d0` |
| 发布文档提交 | `53b6286` |
| 本次初始 Production 部署 | `41cae56e-79fd-4cd5-a2b4-e987bac85c0b` |
| 当前正式域名规范部署（同 commit `8c1a9d0`） | `859ffbf2-fc68-437b-bf9f-332d3ec4a3ad` |
| 文档提交触发的 Git 构建（验证时构建中） | `331768f8-a00a-4d80-942c-232f9c7783c9`（commit `53b6286`） |
| 前一个正式部署（旧链接版本） | `56831218-3850-4ae3-8e60-8b6b0edc207b` |
| 本次 Preview | `ec9ed1d4-426d-45b2-adb1-e39029d2632c` |
| GTM 当前已发布版本 | `4`（`WEB-DESIGN-01 FINAL - configurator_click page_language`） |
| GTM 前一个已发布版本 | `3`（`WEB-DESIGN-01 FINAL - configurator_click GA4 event`） |

### 6.2 回滚方法

- 官网部署回滚：Cloudflare Pages 项目 `zhongsai-website-v2` → 将 canonical deployment 切回/回滚到指定部署 ID。若需撤销本次语言入口改动，可回滚到 `56831218-3850-4ae3-8e60-8b6b0edc207b`（commit `8589d79`，该版本不含本次语言参数）；仅在确认放弃本次入口更新时使用。
- 代码回滚：`git revert 8c1a9d0`，重新本地构建 + 测试 + SEO 检查后部署。
- GTM 回滚：通过 GTM API/Dashboard 恢复发布容器版本 `3`，可撤回 `page_language` 参数映射（版本 3 仍含 `configurator_click` 事件但 GA4 不会收到 `ep.page_language`）。
- 回滚后必须重新核查：正式域名中英文入口链接、16 个入口页、移动端、`configurator_click` 事件及 GA4 collect。

---

## 7. 证据文件

保存在 `D:\中赛钢构官网\WEB-DESIGN-01-WORK\`：

- `final2-production-qa.json` / `final2-production-qa-run.log`：生产真实无痕浏览器验收（687 checks / 0 failures）
- `final2-ga4-language-verify.json` / `final2-ga4-language-verify.log`：GTM 版本 4 的 GA4 `page_language` 真实点击验证
- `final2-gtm-page-language-update.json`：GTM 版本 4 发布与权限恢复记录
- `final2-gtm-apply.json`：GTM 版本 3 发布记录
- `final2-preview-qa.json`：Preview 验收（574 checks / 0 failures）
- `final2-lang-links-check.json` / `final2-release-lang-links-check.log`：16 个入口页静态链接检查
- `final2-release-test.log`、`final2-release-build.log`、`final2-release-seocheck.log`、`final2-release-deploy.log`：测试、构建、SEO 检查与部署日志
- `final2-production-screenshots\`：生产验收截图
- `final2-screenshots\`：Preview 验收截图
- 仓库文档：`docs\WEB-DESIGN-01\gtm\pending-configurator-click.json` 已更新为 `published_applied` 并记录最终版本 4 配置。

---

## 8. 未验证事项与边界

- 未使用业务负责人账号人工登录 Google Analytics 控制台检查 DebugView/Realtime 报表；GA4 收数以正式站真实浏览器网络层 `collect` 请求为证。
- 未将 `configurator_click` 标记为 GA4 转化/关键事件，也未新增任何 Lead/Meta 转化关联。
- 官网本次未新增页面、未改动文章自动发布与既有表单业务逻辑；官网其他页面与历史功能未做全站人工点击回归，回归范围为本报告列明的 16 个入口页、5 个手机端代表页及真实设计台点击路径。