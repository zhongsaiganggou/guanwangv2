# 09 · PHASE 21.1 Preview 验收报告

> 任务：GA4 生产追踪隔离修复（P0）。本报告汇总任务书第十三节全部 14 项必备内容，并给出最终就绪结论。

## 1. 问题根因
旧实现仅依赖构建期变量 PUBLIC_IS_PREVIEW，而 Cloudflare Pages git 预览 / Direct Upload 不一定注入该变量，且缺少运行时 hostname 兜底与 DEV 判断，导致预览与本地开发仍加载生产 gtag（G-KHMJM1QRCT），测试数据污染生产 GA4。

## 2. 实际修改文件
- 新增 src/scripts/ga4-env.js（判定纯函数）
- 修改 src/components/Analytics.astro（受控初始化 + 安全 no-op）
- 新增 tests/ga4-env.test.mjs（12 项回归测试）
- 修改 package.json（新增 test 脚本）

## 3. 核心修改逻辑
双重隔离：构建期（DEV / PUBLIC_IS_PREVIEW / CF_PAGES_BRANCH）任一非生产信号即拒绝；运行时以精确生产域名允许列表（zhongsai-steelstructure.com、www.zhongsai-steelstructure.com）兜底，DEFAULT DENY。仅在确认生产后才动态加载并初始化 gtag；非生产环境不加载、不初始化、不发任何事件，追踪函数为安全 no-op。

## 4. Cloudflare 环境配置情况
本轮用 wrangler 部署到非生产分支 phase21-isolation，未改动 Production 配置。该 Direct Upload 未注入 PUBLIC_IS_PREVIEW，仍靠 hostname 兜底成功拒绝。建议（待批准）：Preview 设 PUBLIC_IS_PREVIEW/PREVIEW_MODE=true，Production 不设；hostname 兜底独立生效。

## 5. Production 域名测试结果
生产域名 → 允许由单测第 1、2 项覆盖（精确匹配，www 同样放行）；仿冒 / 拼接域名被第 10 项拒绝。当前生产站未改动、未部署，行为保持不变。

## 6. Preview 网络请求测试结果
分支别名与唯一 URL 两个 *.pages.dev 环境，真实浏览器主世界核查：__GA4_ALLOWED__=false、gtag=undefined、googletagmanager / google-analytics / g/collect 请求均为 0。

## 7. 本地开发测试结果
localhost:4321 真实浏览器核查：__GA4_ALLOWED__=false、gtag=undefined、GA 请求 0；isDev=true 拒绝路径由单测第 7 项覆盖。

## 8. 未知域名拦截测试
单测第 5、10、12 项确认：未知域名、空 host、.evil.com 等全部拒绝；第 6 项确认构建变量缺失时仍拒绝。

## 9. 表单功能是否受影响
未受影响。报价页（QuoteFormLight，21 字段）中英文结构一致、模拟输入正常；Contact 主表单（32 字段，含文件控件）正常渲染；非生产环境调用 trackEvent / trackLeadConversion 实测不抛错（noop_safe）；未做真实提交，未向 D1 / CRM / Meta 写入测试数据。

## 10. Build 结果
`npm run build` 成功：379 页面构建完成，generate-routes 正常，无构建错误。

## 11. SEO 检查结果
`npm run seo:check` 双项 PASS：sitemap/hreflang（372 条，0 悬空）、redirect shadows（0 错误目标）。未修改 URL / Title / Meta / H1 / Canonical / hreflang / Schema / Sitemap / Redirect。

## 12. Preview URL
- 分支别名：https://phase21-isolation.zhongsai-website-v2.pages.dev
- 唯一 URL：https://9f50422f.zhongsai-website-v2.pages.dev

## 13. Git 状态
- 当前 HEAD：724ed481c58cd2fd1e226a0248e967aa50d1705b（main），未 add/commit/push。
- 已修改：src/components/Analytics.astro、package.json；未跟踪：src/scripts/、tests/。
- 历史遗留保持：.gitignore、functions/_routes.js（构建生成）；docs/audits、material-library、tools/google-growth-data 等未跟踪项原样保留。
- 远端提示：origin/main 已前进至 b560e4f（3 个提交，仅涉及 NDT 博客与文档，与本任务文件不重叠），本轮未 rebase/merge，留待用户决定整合方式。

## 14. 回滚方案
`git checkout -- src/components/Analytics.astro package.json`，删除 src/scripts/ga4-env.js 与 tests/ga4-env.test.mjs；删除非生产 Preview 分支部署。不触碰数据库 / CRM / 真实线索，生产站全程运行基线版本。

## 15. 独立发现（非本次引入，需单独决策）
真实浏览器在所有页面观察到控制台错误：`TurnstileError: Invalid value for parameter "size" ... got "invisible"`，根因为 TurnstileWidget.astro 第 43 行 `size:'invisible'`，当前 Turnstile API 仅接受 compact/flexible/normal。该缺陷在基线 724ed48 已存在，与 GA4 隔离无关，且涉及表单安全组件，超出本轮授权，故未擅改。它可能影响 Turnstile token 渲染，需用户确认是否一并修复（最小改动为改为 'flexible'）。

## 16. 最终结论

**NOT READY**

- GA4 隔离修复本身已全部验证通过（自动化 12/12、真实浏览器三类非生产环境零 GA 请求、表单功能无回退、Build 与 SEO 双 PASS），该修复可独立回滚、质量达标。
- 综合判定 NOT READY 的唯一原因：验收标准要求零 Console Error，而发现基线既有的 Turnstile size 缺陷需用户先决策是否一并修复或确认其不影响提交。
- 待用户就 Turnstile 项给出指示并确认后，再部署 Production 并按要求处理 Git；在此之前不上线、不推送。
