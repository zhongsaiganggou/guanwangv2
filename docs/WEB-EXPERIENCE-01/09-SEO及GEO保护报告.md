# 09 · SEO 及 GEO 保护报告

- 专项：WEB-EXPERIENCE-01｜阶段 C/D
- 结论：首页视觉重构**未损失任何搜索资产**；Title/Meta/H1/canonical/hreflang/Schema 与基线逐字一致；Preview 全隔离 noindex、生产统计关闭。

## 一、搜索资产逐字保护（源码核对）

| 资产 | 基线 HomeV3 | 新 HomeExperience | 一致性 |
|---|---|---|---|
| EN Title | ZhongSai Steel Structure \| Design, Fabrication & Export | 同 | ✅ 逐字 |
| ZH Title | 中赛钢构｜钢结构设计、深化、制造与出口交付 | 同 | ✅ 逐字 |
| EN Meta description | Integrated structural steel design support… | 同 | ✅ 逐字 |
| ZH Meta description | 中赛钢构是钢结构出口制造商… | 同 | ✅ 逐字 |
| EN H1 | From drawings<br>to construction site. | 同（home-test 实测 textContent 一致） | ✅ |
| ZH H1 | 从图纸<br>到施工现场。 | 同 | ✅ |
| canonical / hreflang | SEOHead 组件 | 复用同一 SEOHead | ✅ |
| Organization / WebSite JSON-LD | seo-structure buildOrganizationJsonLd/buildWebSiteJsonLd | 复用同一函数 | ✅ |
| URL | /en/ 、/zh/ | 不变 | ✅ |
| 语言切换 | EN/中文 互链 hreflang | 顶栏+抽屉+footer 三处，hreflang 保留 | ✅ |

## 二、内容 HTML 化（GEO/AEO 友好）

- 全部叙事文案、案例数据（吨位/跨度/长度/ scope）、方案描述、制造工序、认证口径均以**服务端 HTML** 输出（Astro SSR 静态），不依赖 JS 渲染 → 爬虫/AI 可直接读取。
- 3D 为增强层：无 JS/WebGL 时静态封面+文字说明仍在（`html:not(.js)` 兜底），不影响内容可抓取。
- 案例事实零改：6 案例 slug/数据来自 projects-data.ts（INTEGRATION 事实台账），仅改展示形式。
- 认证治理口径保留：EN1090-1 EXC2 / ISO3834-2 第三方持证（PEAKKONG）、CIDB IBS（CFS TRADING，Distributor）；未核实项（CSA CWB/东弘/EXC1-3）不宣传。

## 三、构建期 SEO 门禁（实测 PASS）

- `npm run seo:check:sitemap`：loc 374 / url blocks 374 / paired en-zh 374 / single-language 0 / dangling alternates 0 → **PASS**。
- `npm run seo:check:redirects`：rules 71（static 50 + dynamic 21）/ SHADOWED_WRONG_TARGET 0 → **PASS**。
- `tools/check-en-cjk.mjs`：EN 页自有内容无 CJK 残留 → **PASS**。
- `generate-routes`：383 routes → functions/_routes.js（与基线路由集合一致，未新增/删除 URL）。
- 单元测试：17 pass / 0 fail（含"Preview 域名禁止统计""非 main 分支禁止统计"子测试）。

## 四、Preview 隔离（不污染正式站 SEO）

- 构建期 `PUBLIC_IS_PREVIEW=true` → SEOHead 输出 `<meta name="robots" content="noindex, follow">`；GTM-KTPL3HPN 与 GA4 脚本**不注入**（实测 dist/en/index.html 无 GTM/GA 字符串）。
- 边缘中间件对 `*.pages.dev` 追加 `X-Robots-Tag: noindex, nofollow`（线上实测响应头确认）。
- 独立分支别名 `feature-web-experience-01`，**未覆盖** INTEGRATION 验收 Preview（a12e0404 / feature-web-integration-01）。
- 生产域名 zhongsai-steelstructure.com 未改动、未部署。

## 五、GEO/品牌实体

- Organization/WebSite JSON-LD 保留品牌实体（名称/域名/联系/基地），利于 AI 引擎实体识别。
- 首页新增"参数化演示·非项目实模"明确标注，避免 AI/用户误认真实项目模型（事实治理）。
- 双语文案对齐，hreflang 配对完整，利于多语言 GEO。

## 六、遗留 SEO 相关（不在本轮擅自处理）

- 重图页性能债（manufacturing LCP 13371ms）属 INTEGRATION P0，阶段 J 统一处理。
- 邮箱口径 iris@ vs zb@ 待业务定（本轮沿用基线 iris@）。