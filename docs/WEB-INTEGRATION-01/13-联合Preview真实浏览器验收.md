# 13 联合 Preview 真实浏览器验收

- 验收日期：2026-12-25
- 工具：本机真实 Google Chrome + CDP（非仅 curl/HTML 静态检查）
- 最终联合 Preview：`https://a12e0404.zhongsai-website-v2.pages.dev`（alias `https://feature-web-integration-01.zhongsai-website-v2.pages.dev`）
- 前一版集成 Preview：`https://80456a97.zhongsai-website-v2.pages.dev`（矩阵、截图、三模式交互采于此版；与最终版差异仅为 6 个页面各加 2 条内容区内链的 HTML）

## 1. 验收结果总览

| 验收项 | 测试对象 | 结果 |
|---|---|---|
| 84 行多页面 × 7 视口布局矩阵 | `80456a97` | **通过**：12 个页面 × 7 个视口（360 / 390 / 430 / 768 / 1024 / 1440 / 1920）= 84 行，`overflowFails=[]`，`maxOverflow=0`；每页标题稳定且非空 |
| EN 首页 7 视口专项 | `80456a97` | **通过**：7 档 `overflow=0`；截图 7 张 |
| 设计台三模式加载与切换 | `80456a97` | **通过**：初始仅 exterior 首帧加载，frame/xray 为透明 gif + `data-srcset/data-src`；滚动进入视口后 216ms 三帧全部加载（640w）；点击 frame 107ms 模式切换；xray 正常 |
| 最终 Preview 关键页复核 | `a12e0404` | **通过**：8 页 × 390/1440 = 16 行，`overflowFails=[]`、`maxOverflow=0`，全部 `noindex=true`；contact/shipments/quote/home 可见主内容内链 3/2/3/12 |
| 最终 Preview 标题唯一性与 H1 | `a12e0404` | **通过**：16 行中每个页面标题稳定、H1 正确；中英不串语种（`check-en-cjk` 构建也 PASS） |
| 交互回归探针 | `a12e0404` | **通过**：移动导航抽屉、微信二维码浮层、项目筛选、FAQ 展开/收起、语言链接、表单加载（见报告 12） |
| 设计台首屏与视口 | `a12e0404` | 布局 16 行通过；三模式交互未在 `a12e0404` 重测（代码未变，旧版已测） |
| 真实手机硬件 | — | **未做**；全部为桌面 Chrome 的移动视口仿真，需真机时另做 |

## 2. 84 行矩阵页面（`80456a97`）

- 页面：`/zh/`、`/en/about/`、`/zh/about/`、`/en/manufacturing-quality/`、`/zh/manufacturing-quality/`、`/en/projects/`、`/zh/projects/`、`/en/contact/`、`/zh/steel-structure-quote/`、`/en/blog/steel-structure-eave-height-clear-height-planning/`、`/zh/blog/gangjiegou-changfang-zaojia-zhinan/`、`/en/blog/steel-workshop-cost-factory-building-price/`
- 视口：360、390、430、768、1024、1440、1920 px
- 指标：`document.documentElement.scrollWidth - innerWidth` 全部为 0；`Favicon/字体/图像` 等资源加载不计入断言，外部统计/挑战脚本在探针中屏蔽。
- 证据：`evidence/browser-cdp-audit.json`、`evidence/browser-cdp-summary.txt`。

## 3. 最终 Preview `a12e0404` 冒烟（16 行）

数据：`evidence/final-preview-cdp-smoke.json`；脚本：`tools/final-preview-cdp-smoke.mjs`。

| 页面 | 390 溢出 | 1440 溢出 | 可见主内容内链数 | noindex |
|---|---:|---:|---:|---|
| `/en/contact/` | 0 | 0 | 3 | true |
| `/zh/contact/` | 0 | 0 | 3 | true |
| `/en/export-delivery/shipments/` | 0 | 0 | 2 | true |
| `/zh/export-delivery/shipments/` | 0 | 0 | 2 | true |
| `/en/steel-structure-quote/` | 0 | 0 | 3 | true |
| `/zh/steel-structure-quote/` | 0 | 0 | 3 | true |
| `/en/` | 0 | 0 | 12 | true |
| `/zh/` | 0 | 0 | 12 | true |

- 中英页面 title/H1 无串语种；`maxOverflow=0`、`overflowFails=[]`。
- 6 个新增内链页在 390/1440 下均检出新增链接；`/zh/blog/gangjiegou-gongchang-xuanze-zhinan/` 与 `/en/blog/how-to-choose-steel-structure-supplier/` 双向 hreflang 在部署后冒烟中确认。

## 4. 设计台三模式真实交互（`80456a97`）

- 初始状态（scrollY=0）：exterior 已加载（`exterior-1000.webp`，naturalWidth 358）；frame、xray 为 1×1 透明 gif，`data-src` 与 `<source data-srcset>` 保留但未请求。
- 滚动到展示区：`prewarmMs=216`，三帧均加载（`exterior-640.avif` / `frame-640.avif` / `xray-640.avif`，naturalWidth 358，`data-src` 清空，`source srcset` 还原）。
- 点击 frame：`switchFrameMs=107`；模式状态与截图均为框架视图；点击 xray 后透视视图正常。
- 截图：`evidence/screenshots/cdp-showcase-en-390-allpreloaded.png`、`...-frame.png`、`...-xray.png`。

## 5. 截图证据（`evidence/screenshots/`）

- 首页 EN 七视口：`cdp-home-en-360.png`、`-390.png`、`-430.png`、`-768.png`、`-1024.png`、`-1440.png`、`-1920.png`（另有 `home-en-*.png` 同名副本）。
- 中文首页 390：`cdp-home-zh-390.png`。
- 页面：`cdp-about-en-390.png`、`cdp-manufacturing-zh-1440.png`、`cdp-projects-en-1440.png`、`cdp-article-cost-zh-390.png`、`cdp-article-eave-en-390.png`。
- 设计台 390 三模式：`cdp-showcase-en-390-allpreloaded.png / -frame.png / -xray.png`。
- 表单阻塞：`preview-form-e2e-blocked.png`。
- **不作为结论依据**：`showcase-en-390-diag.png`、`chrome-headless-home-390x2400.png`（诊断/异常截图，保留仅作排查记录）。

## 6. 限制与未验证项

1. **CDP 模拟下响应式图片 `currentSrc` 偏差**：CDP 读取 `.hero-bg img.currentSrc` 在多个视口显示 `hero-1536.avif`，但同页 resource entries 出现对应宽度 preload（390/430→640、768→960、1024→1280）；HTML/preload/picture 标记正确，Lighthouse mobile 实际加载 `hero-960.avif`。倾向 CDP 模拟异常，但未在真机确认 390px 实际请求，列上线前可选复核项。
2. **未做真实手机硬件/地砖网络测试**：全部为桌面 Chrome 视口仿真；未测试 Safari/iOS、Android 微信内置浏览器等。
3. **交互覆盖边界**：三模式、布局、筛选、FAQ、移动菜单、浮层已实测；案例详情灯箱、制造工序动画逐帧、桌面 hover 二维码、邮箱复制、Turnstile 成功提交未逐项实测（见报告 12）。
4. **版本差异**：最终 `a12e0404` 只对关键 16 行与表单加载做了复核；完整 84 行矩阵与三模式交互采于 `80456a97`，两者差异仅为 6 页内链 HTML，不能把最终版说成“全量 84 行重新跑过”。
5. 探针屏蔽了 Google 统计与 Cloudflare 挑战脚本以稳定布局测试；Turnstile 真实挑战行为另见报告 08，未绕过任何验证码。