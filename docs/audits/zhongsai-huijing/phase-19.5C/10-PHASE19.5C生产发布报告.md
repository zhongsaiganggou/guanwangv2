# PHASE 19.5-C PRODUCTION RELEASE REPORT

- 项目：中赛钢构官网（`zhongsai-website-v2`）
- 正式站点：https://zhongsai-steelstructure.com/
- 隔离工作区：`E:\zhongsai-195c`
- 报告日期：2026-11-30
- 批准范围：仅 2 个源码文件、3 个项目（J102 / J107 / 中油六建裂解炉）中英案例，未扩展到其他案例。

---

## 总体判定

**DEPLOYED TO PRODUCTION · STATIC / HTTP / CONTENT VERIFIED · BROWSER RENDER / CONSOLE / PERFORMANCE PENDING（受限待补）**

- 代码门禁、Git 精确提交与快进推送、Production 部署、线上 HTTP/内容/SEO 静态核验、回归页与保护对象核查均已通过。
- 未达到 SOP 第十二节「LIVE & VERIFIED」的全部条件：本轮浏览器设备通道在本机不可用，**三断点真实渲染截图、浏览器 Console 错误实时读取、Lighthouse LCP/CLS 实测**三项未能执行；按 SOP 第五节如实标注为未量化/未采集，未编造性能数据。阻断项与状态见第 8、9 项。

---

## 1. 最终 Commit SHA

| 项 | 值 |
|---|---|
| Release Commit | `b586e95b2cef0f039844ef3998dfa1a49be9d725` |
| 父提交 | `e71ab5b245a840c1ea344929d76b2ae9232e6358` |
| Commit message | `feat(projects): enhance J102 J107 and CNPC case studies` |
| 文件范围 | `src/data/projects-data.ts`、`src/components/ProjectDetailLayout.astro`（仅 2 文件，+103 / −21） |
| 推送方式 | 快进推送 `release-final:main`，**未使用 force push**；GitHub `main` 已核实等于 `b586e95`。 |

- 执行前核对：`f2f01627` 为远端 main 直接祖先；`f2f01627 → e71ab5b2` 区间提交仅改动两篇博客 md（equipment-foundations、crane-runway-beam）与 docs 台账，未触碰 `src/` 组件/数据/功能/环境变量，整合无冲突、未覆盖他人改动。

## 2. Cloudflare Deployment ID

| 项 | 值 |
|---|---|
| 新 Production Deployment | `a73ced01-c58b-4957-a7b5-e2f2ea33a410` |
| Branch | `main` |
| Source commit | `b586e95` |
| 部署别名 | https://a73ced01.zhongsai-website-v2.pages.dev |
| 部署方式 | GitHub push **未触发**自动构建（本项目 Production 走 wrangler 本地构建产物上传），已用 `npx wrangler pages deploy dist --project-name=zhongsai-website-v2 --branch=main` 手动上传。 |

## 3. 六个页面线上验证结果（HTTP 200 + 内容在位）

| 语言 | 项目 | URL | 状态 |
|---|---|---|---|
| EN | 裂解炉 CNPC Cracking Furnace | `/en/projects/cnpc-cracking-furnace/` | 200 ✓ |
| ZH | 裂解炉 CNPC 裂解炉 | `/zh/projects/cnpc-cracking-furnace/` | 200 ✓ |
| EN | J102 Singapore MRT | `/en/projects/singapore-j102-mrt-station/` | 200 ✓ |
| ZH | J102 新加坡地铁站 | `/zh/projects/singapore-j102-mrt-station/` | 200 ✓ |
| EN | J107 Singapore LTA MRT | `/en/projects/singapore-j107-mrt-station/` | 200 ✓ |
| ZH | J107 新加坡 LTA 地铁站 | `/zh/projects/singapore-j107-mrt-station/` | 200 ✓ |

页面真实图片资源逐一 HEAD 核验全部 200（裂解炉 4 张主体 + 液体炉/aerial + CNOOC 管廊；J102/J107 主体与 Related 配图），无坏图。

## 4. 工程参数验收结果（逐项命中，无跨项目混淆）

**裂解炉 `cnpc-cracking-furnace`（石化能源，广东）**
- EN：`6,000` / `22 levels` / `77.7` / `17.3` / `40.7`；责任边界 `on-site civil works and erection were excluded` 在位。
- ZH：`6000` / `22层` / `77.7` / `17.3` / `40.7` / 边界文案在位。
- 液体炉 `cnpc-liquid-furnace` 仍为 **4100t**，本批未改参数，仅被 Related 引用；未与裂解炉 6000t 混淆。

**J102 `singapore-j102-mrt-station`**
- EN：`1,900` / `15,000`（法兰）；描述 Overseas Projects / Singapore；4 个新加坡内链在位。
- ZH：`1900` / `15000` 在位；RTO 驻厂监造、ITA 全过程监督表述为配合报验。

**J107 `singapore-j107-mrt-station`**
- EN：`1,300` / `LTA` / `company record`；时态矛盾句 `successfully delivered` 已消除（absent ✓）。
- ZH：`1300` / `LTA` / `公司记录` 在位；LTA 验收 outcome 标注「（公司记录）」。
- 外部监理/验厂机构职责未表述为中赛自行执行的认证工作；Company Record 未等同第三方验证。

## 5. JSON-LD 回归检查

- 裂解炉英文描述：`Energy & Petrochemical steel structure project in Guangdong. ZhongSai provided structural steel detailing, fabrication and supply.` ✓
- J107 EN name：`Singapore LTA J107 MRT Station`；ZH name：`新加坡LTA J107地铁站` ✓
- T2 EN name：`Singapore Changi Airport T2 Connect` ✓
- 抽查未发现跨项目参数、跨项目图片或虚构项目主体。
- Canonical：六页指向正式域名对应语言路径；hreflang 含 `en / zh-CN / zh / x-default` ✓。

## 6. T2 回归结果

- 英文 `/en/projects/singapore-airport-t2-connect/`：`CHS950` / `4,600` / `209` 在位；旧错误规格 `CHS50` 已消除（absent ✓）。
- 中文 `/zh/projects/singapore-airport-t2-connect/`：`4600` 在位。
- Projects 列表中英 `/en/projects/`、`/zh/projects/` 均 200。

## 7. GA4 / Turnstile 检查

- Contact 中英页 200；Turnstile 容器与 site key `0x4AAAAAAEqsUE0gIcgV1fbT` 在位；表单字段 `name / email / whatsapp / project-inquiry` 在位。
- 正式域名 GA4 measurementId `G-KHMJM1QRCT` 已注入（Contact 中英命中）。
- 未修改环境变量；未改 D1/R2；未执行数据库 migration。
- 本轮未制造任何真实测试询盘。
- 预览域名禁止发送生产 GA4 的隔离逻辑属既有前端实现，本次未改动；该隔离在真实浏览器中的发送行为本轮未实测（见第 8 项受限）。

## 8. 1440 / 768 / 390 截图

**未采集（受限）。** 浏览器设备通道（`computer_use_tool`、`omni_device_use` 及 deferred 执行器）在本机返回 not found，已验证不可用。三断点（1440px 桌面 / 768px 平板 / 390px 移动）真实渲染截图、移动端排版的真实视口确认本轮无法完成；仅完成 HTML/内容层面的静态核验。需在可用浏览器环境补做三断点截图与排版复核。

## 9. Lighthouse 结果 / 未量化说明

**未量化（受限）。** 本轮未运行 Lighthouse，无可信 LCP / CLS 实测数据，未与上一 Production 基线对比；按 SOP 第五节，不编造性能数值，亦不下「无性能退化」结论。需在可用浏览器环境补测 LCP / CLS 并对照基线 `d8efe526`（source `4a823f1`）。

## 10. 未提交文件保护状态

- 主仓 `D:\zhongsai-website-v2` 全部既有未提交 WIP（`.gitignore`、`functions/_routes.js`、`package.json`、`Analytics.astro`、`ProjectDetailLayout.astro`、`TurnstileWidget.astro`、`projects-data.ts`）与 FAQ 双列改造的页面/样式改动、各 untracked 资产，发布全程未写入主仓，状态完整保留。
- 隔离区工作树残留：`M functions/_routes.js` 仅 LF→CRLF 行尾脏标记（`git diff HEAD` 为空，未暂存、未进 commit）；`?? docs/audits/` 为 untracked 审计文档，不进发布。
- 本次 commit 严格仅含批准的 2 个文件；未使用 `git add .` / `git add -A`。

## 11. 临时浏览器标签清理情况

本轮浏览器通道不可用，**未创建任何自动化临时标签**，故无标签需关闭；未按域名批量关闭任何标签，未关闭浏览器。用户原有标签未受影响。

## 12. 澳门项目图片错配待办

已建立独立 P1 待办，本批**未顺手替换图片**：

- 待办文件：`docs/audits/zhongsai-huijing/phase-19.5C/09-澳门图片错配P1待办.md`
- `macau-londoner`（澳门伦敦人）：现引用 `/images/projects/overseas/macau-londoner.jpg`，图内实为新濠影汇二期内容（水上乐园主体及幕墙、剧院，5000 吨，扎哈·哈迪德团队）。
- `macau-city-of-dreams-phase2`（新濠影汇二期）：现引用 `/images/projects/overseas/macau-city-of-dreams.jpg`，图内实为新加坡 LTA 四宫格（DE112 天桥、ER499 立柱、N1008 站棚、PT247 雨棚）。
- 修复条件：取得经核实的真实项目照片并人工比对图内可辨识标识后，下一批单独修复；未核实授权前不得用其他项目照片冒充。

## 13. 回滚基线

| 用途 | Deployment ID | Source commit |
|---|---|---|
| 发布前线上最新 Production（首选回滚） | `d8efe526-90fd-481e-b508-688b1bc481a6` | `4a823f1` |
| 更早稳定版（次级回滚） | `48b4e56b-77a8-48f3-8b11-a2005f8134e4` | `f2f0162` |

- 严重错误时优先恢复上一稳定 Production 版本；Git 回滚仅针对本次 commit `b586e95`，不重置整个 main。

---

## 附：本批夹带范围说明

本次 wrangler 部署基于隔离区相对 `e71ab5b2` 基线构建，顺带把 GitHub main 此前已合并、但线上滞后的两篇博客优化（equipment-foundations、crane-runway-beam）与 docs 台账带到 Production。这些是 GitHub 既成合并内容，**非本批批准的项目案例改动**；区间内无 `src/` 功能/组件/数据/环境变量变更。

## 附：门禁记录

- `npm test`：12/12 PASS。
- `npm run build`：379 页 Complete。
- `npm run seo:check`：sitemap 372 loc、dangling 0、SHADOWED_WRONG_TARGET 0，PASS；既有 benign 2 + deferred 1 为基线存量。
- 两个发布文件 SHA256 与 Preview 验收快照逐字节 MATCH。

## 待补闭环项（受限解除后）

1. 可用浏览器环境下补 1440 / 768 / 390 三断点真实截图与移动端排版复核。
2. 采集浏览器 Console 错误（零 Console Error 目标）。
3. 补 Lighthouse LCP / CLS 实测并对照基线 `d8efe526`，确认无明显性能退化。
4. 第 1–3 项全部通过后，方可将状态升级为 `LIVE & VERIFIED`。
