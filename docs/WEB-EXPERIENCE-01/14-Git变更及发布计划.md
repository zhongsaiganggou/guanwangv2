# 14 · Git 变更及发布计划

- 工作区：`D:\zhongsai-worktrees\web-experience-01`（worktree，主仓 `D:\中赛钢构官网\zhongsai-website-v2`）
- 分支：`feature/web-experience-01`｜基线：`4828962`（WEB-INTEGRATION-01 tip）｜origin/main：`61a3af7`
- 本专项提交：`17222c0`（首页+报告+证据）→ `5973355`（性能优化+报告06/10/11/12/14+perf/func/viewport/录屏证据）
- 对应 Preview Deployment：`894fb4c8`（alias feature-web-experience-01）

## 一、代码变更清单（4828962..17222c0，259 文件 / +6770 / -10）

**源码（功能）**
| 文件 | 变更 | 说明 |
|---|---|---|
| src/designs/HomeExperience.astro | +611 | 新首页组件（中英双语、7 段叙事、复用 SEOHead/WeChat/nav-items/projects-data） |
| src/styles/home-experience.css | +368 | 体验层设计体系（--zx- 令牌、响应式 1023/767/380、reveal、reduced-motion） |
| src/scripts/home-experience.js | +195 | 导航/抽屉/揭示/视差/计数/方案联动/案例展厅/制造叙事/3D 按需 import |
| src/scripts/building-viewer.js | +293 | Three.js 参数化 PEB 刚架（三模式/组装/点选/降级） |
| src/pages/en/index.astro | ±8 | 切换至 HomeExperience |
| src/pages/zh/index.astro | ±8 | 切换至 HomeExperience |
| package.json / package-lock.json | +4/+16 | 新增 three@0.188.0、gsap@3.15.1（gsap 已装未打包进首页，预留） |

**保留未改**：HomeV3.astro（回滚对照）、home-v3-tokens.css、home-v3.css/js、全部内页、projects-data.ts、SEOHead/WeChatQrOverlay/nav-items/configurator-link/seo-structure、询盘/表单/Turnstile 逻辑、wrangler.toml、functions。

**文档/证据**：docs/WEB-EXPERIENCE-01/ 下 01–14 报告 + tools/（审计/研究/交互/录屏/性能/视口/回归脚本）+ evidence/（audit、research、home-test、comparison、concepts、recordings、perf、func、viewports、build.log）。

## 二、依赖与许可

- three@0.188.0（MIT）、gsap@3.15.1（Webflow 标准许可，含全部插件；非 OSI；禁竞品/禁删署名）。首页动效实际用原生 IO/rAF，three 按需动态 import；gsap 未打包进首页。详见 03。

## 三、发布计划（门禁严格）

1. **本轮（已完成）**：本地构建 + seo:check + test 全过 → 本地 commit → 隔离 Preview（feature-web-experience-01 / b7056109，noindex、生产统计关闭）。**未 push GitHub、未合 main、未部署 Production。**
2. **阶段 E（待业务）**：业务负责人对 Preview 视觉确认。未确认 → 不批量推广全站。
3. **确认后（未来轮次）**：按推广分级（A8/B80/C21/D168）分批将体验层推广到代表页→全站；每批 build+seo:check+Preview→确认→Production+push GitHub。
4. **真实3D（待素材）**：正式 GLB/glTF 交付后替换参数化演示模型（BLOCKED BY ASSET）。
5. **回滚**：首页路由切回 HomeV3.astro 即可（保留）；Preview 独立 branch/alias，不影响 INTEGRATION Preview 与 Production。

## 四、风险与遗留

- INTEGRATION 八项 P0 遗留（人工 Turnstile、GTM 双发、证书原件、webhook 补录、legacy 表单、iris@ vs zb@、重图页性能债、生产部署核对）涉及业务决策，本专项不擅自处理。
- 重图内页（manufacturing 等）性能债为全站遗留，非本首页引入；首页自身性能见 10。