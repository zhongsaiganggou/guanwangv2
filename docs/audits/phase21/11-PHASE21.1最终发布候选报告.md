# 11 · PHASE 21.1 最终发布候选报告

> 任务：PHASE 21.1-R — TURNSTILE FIX + GA4 ISOLATION RELEASE CANDIDATE。
> 目标：① 最小修复 Turnstile 无效 `size` 参数；② 将已验收的 GA4 隔离方案安全整合到最新 `origin/main`；③ 重新构建与测试；④ 独立 Preview 多断点验收；⑤ 给出最终就绪结论。
> 硬边界：不 push main、不部署 Production、不 reset --hard、不 force push、不覆盖用户未提交文件。

## 1. 执行方式与基线

为避免污染主工作区并精确控制改动范围，采用**隔离 git worktree** 完成整合：

- 主工作区：`D:\zhongsai-website-v2`，HEAD 保持 `724ed48`（未提交、未推送）；
- 隔离 worktree：`D:\zhongsai-rc`，基于最新 `origin/main` = **`b560e4f`**（detached HEAD）；
- `origin/main` 领先本地基线的 3 个提交（NDT 博客、baseline 文档）与本任务文件不重叠，整合过程**无冲突**。

## 2. 批准移植文件清单（仅 5 项）

| 文件 | 类型 | 说明 |
|---|---|---|
| `src/scripts/ga4-env.js` | 新增 | GA4 环境判定纯函数，DEFAULT DENY |
| `src/components/Analytics.astro` | 修改 | 受控初始化 + 非生产安全 no-op |
| `src/components/TurnstileWidget.astro` | 修改 | `size: 'invisible'` → `'flexible'`（本次修复） |
| `tests/ga4-env.test.mjs` | 新增 | 12 项零依赖回归测试 |
| `package.json` | 修改 | 仅新增 `"test": "node --test tests/*.test.mjs"` |

明确排除、未带入 worktree 的内容：`functions/_routes.js`（构建产物，build 时自动重新生成）、`.gitignore` 改动、`material-library/`、`tools/google-growth-data/`、`jianshu-editor.png`、其他未跟踪 docs。

worktree 最终改动经 `git status` 核对，仅含上述 5 项加构建自动生成的 `functions/_routes.js`，无越界文件。

## 3. GA4 隔离方案结论

双重隔离、DEFAULT DENY：

- 构建期：`isDev` / `isPreview` / `CF_PAGES_BRANCH`（非 main）任一非生产信号即拒绝；
- 运行时：以精确生产域名允许列表（`zhongsai-steelstructure.com`、`www.zhongsai-steelstructure.com`，`includes` 精确匹配，非模糊匹配）兜底；
- 仅在确认生产且存在 measurementId 时才动态加载 gtag 并初始化；非生产环境不加载、不初始化、不发任何事件，`trackEvent` / `trackLeadConversion` 为安全 no-op。

## 4. Turnstile 修复结论

详见 `10-Turnstile最小修复报告.md`。最小修复为 `size: 'invisible'` → `'flexible'`，未改变验证模式、未关闭验证、未改动服务端强制校验。修复后控制台错误消除，控件自动出 token 并正常工作。

## 5. 自动化测试

`npm test`（Node 内置 test runner，零第三方依赖）：

```
# tests 12
# pass 12
# fail 0
```

覆盖生产主/www 域名放行、localhost / pages.dev / 未知域名 / 空 host / 仿冒拼接域名拒绝、构建变量缺失兜底、DEV 强制拒绝、preview 与非 main 分支拒绝、允许列表常量冻结、自定义允许列表替身等全部场景。

## 6. 生产构建

`npm run build` 成功：

```
[build] 379 page(s) built
generate-routes: 378 routes -> functions/_routes.js
```

无构建错误；`functions/_routes.js` 由构建自动重新生成，未手动移植。

## 7. SEO 检查

`npm run seo:check` 双项 **PASS**：

- sitemap / hreflang：372 个 `<loc>`，配对 en/zh 323 组，悬空 alternate 0；
- redirect shadows：71 条规则，错误目标（SHADOWED_WRONG_TARGET）0。

未修改任何 URL / Title / Meta / H1 / Canonical / hreflang / Schema / Sitemap / Redirect。

## 8. Preview 部署

通过 wrangler Direct Upload 到非生产分支 `phase21-rc`（使用 Preview 环境独立 D1 / R2 与 `PREVIEW_MODE` / `PUBLIC_IS_PREVIEW` 隔离变量）：

- 分支别名：https://phase21-rc.zhongsai-website-v2.pages.dev
- 唯一 URL：https://af393c04.zhongsai-website-v2.pages.dev

未改动 Production 配置，未部署 Production。

## 9. 多断点与功能验收（真实浏览器）

| 验收维度 | 1440 | 768 | 390 |
|---|---|---|---|
| 横向溢出 | 无 | 无 | 无 |
| Turnstile 控件 | 自适应正常 | 自适应正常 | 自适应正常 |
| Turnstile token | 816 字符 | 816 字符 | 816 字符 |
| 表单布局 | 多列 | 收缩 | 单列 |

补充验收：

- **GA4 网络请求**：干净重载后 73 个请求中 `googletagmanager` / `google-analytics` / `g/collect` 请求均为 **0**；主世界 `gtag`、`dataLayer` 均 `undefined`，无 GA 脚本标签，measurementId 为空；
- **表单输入**：姓名、邮箱、微信、项目类型等字段模拟填写并回读正确，21 字段完整，输入后无控制台错误；
- **服务端强制校验**：无 token 直接 POST `/api/project-inquiry` 返回 HTTP 400 `TURNSTILE_MISSING`，在 D1 写入前拦截；
- **控制台**：干净状态下错误 0 条（原 Turnstile size 错误已消除）。

## 10. 数据与安全保护核对

- 未向生产 / Preview D1 写入任何测试记录，未触发真实 CRM、企微、webhook、Meta CAPI；
- 未在客户端写入任何 secret；服务端密钥仍仅存于环境变量；
- 未真实提交表单，所有交互均为只读 / 模拟输入 / 预期内的 400 拒绝；
- 零成本：未引入任何付费 API 或新依赖。

## 11. Git 门禁核对

- 主工作区 HEAD 仍为 `724ed48`，未 add / commit / push；
- 本地 main 与 `origin/main` 未做 rebase / merge，整合方式留待用户决定；
- 未 force push、未 reset --hard；
- 主工作区用户未提交文件（含 PHASE 19.5-A 产物及其他未跟踪项）原样保留；
- 本次新产物仅落在 `docs/audits/phase21/`（10、11 两份）与隔离 worktree。

## 12. 风险与遗留事项

1. 本地 main（`724ed48`）落后 `origin/main`（`b560e4f`），最终上线前需由用户确认整合 / 提交方式；本任务已用 worktree 证明在最新 `b560e4f` 上可干净构建、无冲突。
2. Production 上线与 GitHub 推送属用户决策项，本任务未执行，等待明确批准。
3. 隔离 worktree（`D:\zhongsai-rc`）与非生产 Preview 保留用于复核；如不再需要可在用户确认后清理。

## 13. 最终结论

# READY FOR PRODUCTION

- 09 报告 NOT READY 的唯一原因（Turnstile 非法 `size`）已用最小、合规、可逆方式修复，验证模式与安全强度不变；
- GA4 隔离在最新 `origin/main` 上成功整合：自动化测试 12/12、构建 379 页、SEO 双 PASS、三断点无溢出、非生产环境零 GA 请求、Turnstile 与表单全流程正常、服务端强制校验有效；
- 全部硬边界得到遵守，未越权、未污染数据、未上线、未推送。

**该发布候选技术上已具备上线条件。是否部署 Production、推送 GitHub 及处理本地 main 整合，请用户明确批准后执行。**
