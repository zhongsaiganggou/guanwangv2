# 08 Preview 表单端到端验收

- 验收日期：2026-12-25
- 测试对象：隔离 Preview（表单 E2E 证据采于 `https://80456a97.zhongsai-website-v2.pages.dev`；最终联合 Preview `https://a12e0404.zhongsai-website-v2.pages.dev` 的 Functions 与表单组件代码相同）
- 结论：**未完成成功提交的端到端闭环（BLOCKED — Turnstile 在自动化环境不签发 token）**；未绕过验证码、未向任何环境写入测试记录；无生产副作用。

## 1. 环境隔离核实

通过 `wrangler pages download config` 临时副本核对（不提交、不含 secrets）：

| 项目 | Preview 环境 | Production 环境 |
|---|---|---|
| `PREVIEW_MODE` | `"true"` | 未设置/非 true |
| `PUBLIC_IS_PREVIEW` | `"true"` | 未设置/非 true |
| D1 `LEADS_DB` | `631b29f3-1bf3-47fa-9573-2a6e29ad75e1`（`zhongsai-leads-preview`） | `fadaebf1-1310-4512-9e8c-1cd415cf34eb`（`zhongsai-leads`） |
| R2 bucket | `zhongsai-lead-files-preview` | `zhongsai-lead-files` |
| 构建审核统计 | `gtmPresent=false`、`ga4MeasurementPresent=false`、`noindex=true` | 生产正常加载 GTM/GA4 |

> 说明：wrangler 导出的 Preview `database_name` 字段显示为 `LEADS_DB`（导出格式 quirk），实际 `database_id` 与 `zhongsai-leads-preview` 对应。Preview 的 Turnstile sitekey/secret 是否为 Cloudflare test key 无法通过下载配置确认（secret 不可下载）；若为 test key，只能验证链路，不能验证生产真人挑战。

## 2. 浏览器测试记录（合成数据，非真实客户）

- 工具：内置浏览器 + 本地 Chrome（headless/可见），打开 Preview `/en/contact/`，`#quote-form-form` 成功加载。
- 已填入合成数据（未提交）：
  - `projectType=Industrial Factory & Workshop`、`customerType=Project Owner / Investor`、`projectStage=planning`、`country=Malaysia`；
  - `name=v2 qa test WEB-INTEGRATION-01 preview`（含测试标记 `v2 qa test`，服务端据此强制 `test_record=1`）；
  - `email=qa-preview@zhongsai-steelstructure.com`（合成测试邮箱，非真实客户）、`phone=123456789`（占位）；
  - `hasCrane=Yes`、尺寸/描述合成（20×10×8、`TEST`）、`active_path=nodrawings`、honeypot 留空。
- 卡点：Turnstile 容器出现（旧 Preview 可见 `data-rendered=true`），但**不生成 iframe、不签发 token**；`window.turnstile` 为 `undefined`，等待 61 秒仍无 token。内置浏览器打开生产 `/en/contact/` 同样无 token/iframe，说明是自动化/网络环境问题，不是 Preview 独有故障。
- 未点击提交按钮，未绕过验证码；未尝试替用户完成登录、短信 OTP、扫码或证件验证。
- 证据：`evidence/preview-form-e2e.json`、`evidence/preview-form-e2e.log`、`evidence/preview-form-e2e.txt`、`evidence/screenshots/preview-form-e2e-blocked.png`。

## 3. API 边界测试（无 token，不写库）

- 请求：`POST https://80456a97.zhongsai-website-v2.pages.dev/api/project-inquiry`（无 Turnstile token）
- 响应：`HTTP 400`，`{"success":false,"code":"TURNSTILE_MISSING","message":"Verification token is required"}`
- 结果：服务端正确拒绝无 token 请求，未触发任何数据库写入。

## 4. D1 前后计数（无新增）

| 数据库 | 测试前 | 测试后 | 最新记录时间 |
|---|---|---|---|
| Production `zhongsai-leads` | total=50，test=10 | total=50，test=10 | 2026-12-20 00:59:47 |
| Preview `zhongsai-leads-preview` | total=11，test=11 | total=11，test=11 | 2026-12-07 10:33:04 |

- 无 R2 写入；未触发生产 GA4 测试事件；未调用生产 CRM/企微通知。
- 最终 Preview `a12e0404` 上未重复尝试提交（同一卡点、无写库路径；页面表单加载由 `evidence/regression-smoke.json` 复核：`formFound=true`、32 个字段、1 个文件输入、提交按钮存在）。

## 5. 代码路径核查（静态审阅）

`functions/api/project-inquiry.js`、`src/components/QuoteForm.astro`：

- **Preview / 测试保护**：请求 name 含 `v2 qa test` 或 `PREVIEW_MODE=true` 时强制 `test_record=1`，测试记录可区分。
- **通知隔离**：webhook、WeCom、Meta CAPI 均以 `!isPreviewEnv` 为条件，Preview 不触发生产通知/广告回传。
- **反垃圾**：honeypot 字段过滤；Turnstile token 缺失直接 400；未见绕过路径。
- **附件校验**：单文件上限 25MB、合计 75MB；扩展名与 MIME 校验；R2 绑定按环境隔离。
- **客户端防重**：`QuoteForm.astro` 必填校验、`dataset.submitting` 在途防重复提交、文件大小前置检查、Turnstile token 必需。
- **未实现**：跨次/重复提交的后端幂等去重（同一请求重放仍可能产生两条记录）；邮件通知逻辑未在仓库中发现（以 webhook/WeCom 为主）。不将其宣称为已解决。
- **legacy 表单**：`/en|zh/steel-structure-quote/` 仍使用 `QuoteFormLight`（旧文案/微信）；`/en|zh/contact/` 与 `/en/engineering-design/` 使用 v2 `QuoteForm`。本轮未改 legacy 页，列遗留风险。

## 6. 人工接管验收路径（解除阻塞条件）

请业务负责人在**普通桌面/手机浏览器**中按以下步骤完成一次隔离测试（不要用真实客户资料）：

1. 打开最终 Preview：`https://a12e0404.zhongsai-website-v2.pages.dev/en/contact/`（或 `/zh/contact/`）。
2. 填写合成数据：姓名必须包含 `v2 qa test`（例如 `v2 qa test WEB-INTEGRATION-01 manual`）；邮箱用测试邮箱；项目类型/国家/尺寸任意合成；可选附件可用小测试文件（用于核对 Preview R2）。
3. 等待并手动完成 Turnstile 验证（若出现挑战则按页面提示操作）；点击提交。
4. 把以下结果告知/截图给执行方核验：
   - 页面是否出现成功提示与 lead ID；
   - Preview D1 `zhongsai-leads-preview` 总数是否 +1、新行 `test_record=1`、`turnstile_verified=1`、`submission_status=complete`；
   - 若上传附件，Preview R2 `zhongsai-lead-files-preview` 是否有新对象；
   - Production D1 仍为 total=50/test=10，Production R2 无新增，生产 CRM/企微/GA4 无该测试记录。
5. 如页面无 Turnstile 组件或提交报错，记录浏览器控制台/网络报错截图，不重复刷验证。

## 7. 判定

- 门禁“询盘链路必要验收”**尚未完全满足**：已证明 Preview 隔离、表单加载、服务端缺 token 拒绝、测试标记与通知隔离代码；**尚未证明真人 Turnstile 通过后的成功提交与落库链路**。因此最终状态为 `PARTIAL — REMAINING ITEMS`，待人工完成上述一次测试后可将该项关闭。