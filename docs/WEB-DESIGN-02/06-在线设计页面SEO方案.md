# 06｜在线设计页面 SEO 方案

- 日期：2026-12-25
- 状态：**完成（14 项验收内容已落地，详见任务 §23 验收清单对应关系）**

## 结论摘要

`/zh/configurator/` 与 `/en/configurator/` 保留原 URL 与路由，不再新建重复页面，避免与既有页面蚕食；页面由薄 Hero+三图升级为完整的“概念配置器说明页”。SEO 层面：Title/Desc 去“免费/Free Online Tool”承诺并明确“概念方案”；保留 canonical、`en`/`zh-CN`/`x-default` hreflang；新增 WebPage + WebApplication + FAQPage JSON-LD；正文以真实边界与责任划分为主，不编造客户、面积、吨位、交期、认证或价格。

## 实际完成

### 1. 页面结构与内容（中英对称）

`src/components/ConfiguratorLanding.astro` 新建，`/zh/configurator/index.astro` 与 `/en/configurator/index.astro` 改为薄包装（保留 URL/路由）。中英字典覆盖：

1. 工具是什么 / 不是什么（概念配置，不是结构计算软件、施工图、报价单）
2. 适合哪些客户（无图纸前期、已有初步尺寸、想和团队对齐方案等）
3. 6 类用途 + 对应内链（厂房、仓库、商业/公共建筑、夹层/改造、项目参考、马来西亚市场等）
4. 6 类可调参数与边界（用途、长/宽/檐口高、门窗、屋面/墙面等；不提供结构验算）
5. 4 步使用说明
6. 无图纸客户的 3 步路径
7. 已有图纸客户的资料清单 + CTA
8. 概念方案 vs 正式工程设计 6 行对比表
9. 6 条限制说明
10. 制造出口 6 步 + 中赛/当地责任边界
11. 8 条 FAQ（`<details>`，中英各 8 条）
12. 双 CTA（开始设计我的建筑 / 已有图纸提交需求）
- 页面内 8 个设计台链接全部带 `?lang=zh|en` 与 `landing` source，无未支持参数；无旧图引用；无旧“免费设计”文案。
- 设计展示复用 `DesignToolShowcase source="landing" sectionId="tool-demo"`，页面顶部用锚点导航串联长内容，移动端顺序与桌面一致。

### 2. Title / Description / H1

| 页面 | Title | H1 | 字数/篇幅 |
|---|---|---|---|
| `/zh/configurator/` | 在线钢结构建筑配置工具｜概念方案示意｜中赛钢构 | 在线配置钢结构建筑初步方案 | 正文约 4,235 字符（中文按字符计） |
| `/en/configurator/` | Online Steel Building Configurator \| Concept Planning \| ZhongSai | Configure Your Steel Building Concept Online | 约 1,988 英文词 / 13,307 字符 |

- Description 长度：中文 70 字符、英文 215 字符（模板/字典原文，均在展示范围内）。
- OG 图：使用 `exterior-1600` 概念图（1600×900）。

### 3. 结构化数据（JSON-LD）

- 保留：Organization、BreadcrumbList、WebSite。
- 新增：`WebPage` + `WebApplication`（`isAccessibleForFree: true`，指向设计台 URL；不含聚合评分、价格、下载量等无依据字段）+ `FAQPage`（8 组 Question/Answer）。
- `BaseLayout.astro` 新增可选 `schema` prop 逐项输出 JSON-LD，不改变既有页面 Organization/Breadcrumb/FAQ 逻辑。
- 未添加虚假 Review/AggregateRating/Offer/SoftwareApplication 下载量；未声称通过认证或排名。

### 4. 技术 SEO 与路由

- 路由/URL 不变：原 `/zh/configurator/`、`/en/configurator/` 保留；未新增页面、未删除历史内容、未改重定向。
- canonical 指向生产正式 URL；hreflang 三个（en / zh-CN / x-default）齐全，18 个关键页面复核通过。
- 构建 384 页；sitemap `<loc>` 374、paired en/zh 374、dangling alternates 0；redirects 71（静态 50、动态 21）、错误目标 0；`npm run seo:check` PASS。
- Preview 构建：全部 18 个 HTML 页面 `X-Robots-Tag: noindex, nofollow` 与 meta `noindex, follow` 同时存在；正式生产构建不会继承 Preview noindex（构建由业务批准后按生产模式重新执行）。

### 5. 英文排版修复

- 修复英文 Landing 中弯引号 `’ “ ”` 在中文骨架/英文字体栈下出现全角间距的渲染问题，改为 ASCII 引号/连字符；Preview 截图与 QA 复核通过。

## 未完成

- 未做 Production 上线后的 GSC 请求索引、收录与排名追踪（需上线与时间）。
- 未做内链来源新增/优化（除页面内锚点与场景 promo 外，不改既有文章正文）。
- 未做外部反向链接/外链推广（不在本任务范围）。

## 技术限制与数据缺口

- FAQPage/WebApplication 富结果是否展示由 Google 决定；Google 对 FAQ 富结果展示范围已收缩，不能保证 SERP 样式。
- `WebApplication.url` 指向独立设计台域名；官网不控制该域名的可索引性/内容变化，仅作为功能入口引用。
- 页面文本量大、中文词数统计脚本按空格分词为 338“词”，不代表实际中文词频；真实中文篇幅按 4,235 字符计。
- 关键词搜索量/KD：**DATA GAP**（见 05 报告）。

## 证据

- 源码：`src/components/ConfiguratorLanding.astro`、`src/pages/zh/configurator/index.astro`、`src/pages/en/configurator/index.astro`、`src/layouts/BaseLayout.astro`
- `evidence/build-inspect.json`：两页 title/h1/字数、`faqDetails=8`、`ldTypes` 含 WebPage/WebApplication/FAQPage、`designLinkCount=8`、`hasOldFreeClaim=false`、`hasOldVisual=false`
- `evidence/seo-check.log`：sitemap 374/374、dangling 0、redirects 71、wrong target 0
- `evidence/preview-verify.json`：18 页 200、canonical/hreflang、design links 8/8 带 `?lang=`、无旧免费文案、无风险词
- `evidence/qa-preview-report.json`：zh/en config 7 视口无横向溢出、单 H1、8 FAQ、schema 检查、CTA 协议检查
- 截图：`screenshots/qa-preview/zh-config-1440.jpg`、`en-config-1440.jpg`、`zh-config-390.jpg`、`zh-config-360.jpg`、`en-config-390.jpg`

## 风险与影响

- 新页面内容从极薄升级为长内容，若未来设计台能力/边界变化，需同步更新页面，避免文案与产品不一致（尤其“免费使用”“无需注册登录”口径）。
- 保留原 URL 是正确选择，但上线后原页面历史若有极少曝光可能短期波动；未改 URL/重定向，风险低。
- 结构化数据中 `WebApplication` 的 `url` 与官网页面分离，需确保设计台可公开匿名访问；2026-12-25 已由前序 WEB-DESIGN-01 验证匿名可访问，本轮未再改设计台。

## 需业务负责人确认事项

1. 确认 Title/H1 的“配置工具/概念规划”定位与不承诺“免费设计/结构软件”的口径。
2. 确认上线后提交 GSC 索引请求并安排 4–8 周数据复盘。
3. 确认 FAQ 与限制说明中所有责任边界表述符合公司法务/业务口径（尤其“不替代当地注册工程师审批”）。