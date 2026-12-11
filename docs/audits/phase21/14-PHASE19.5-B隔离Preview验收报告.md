# PHASE 19.5-B — CLOUD PREVIEW ACCEPTANCE REPORT

- 项目：中赛钢构官网（Astro + Cloudflare Pages，project `zhongsai-website-v2`）
- 内容：新加坡樟宜机场 T2 连接（Singapore Changi Airport T2 Connect）案例
- 报告日期：2026-11-28
- 隔离工作区：`D:\zhongsai-195b`（独立 worktree，detached HEAD）
- **最终结论：PREVIEW READY — 未经下次批准不得部署 Production / 不得 push main**

---

## 1. 基线与隔离环境

| 项 | 值 |
|---|---|
| 基线 Commit SHA（最新 main） | `5e6e58f1595cf22cc2934766eec7a50683aceaea` |
| 工作区路径 | `D:\zhongsai-195b`（detached HEAD，独立 worktree） |
| Preview Deployment ID | `e9119f25-bf21-4e4a-b1a7-2662aa489550` |
| 部署环境 / 分支 | Preview / `t2-case-preview`（非 main） |
| 部署直链 | https://e9119f25.zhongsai-website-v2.pages.dev |
| 稳定别名 | https://t2-case-preview.zhongsai-website-v2.pages.dev |

工作区建立方式：从最新 main（`5e6e58f`）`git worktree add --detach`，再以文件复制仅迁移两个 19.5-B 文件。`git status` 确认工作区**只有这两个文件改动**，无越界；GA4/Turnstile 基线文件保持 main 版本未被覆盖。

## 2. 修改文件（仅 2 个）

| 文件 | 改动 |
|---|---|
| `src/data/projects-data.ts` | +64 / −11，新增/扩展 T2 案例数据结构 |
| `src/components/ProjectDetailLayout.astro` | +182，新增工程亮点、相关项目、证据标签、JSON-LD 等模块 |

合计 2 files，+235 / −11。未触碰 GA4、Turnstile、NDT 等其他模块；无冲突即停条件未触发。

## 3. 工程参数与证据

所有参数证据等级标记为 `cr`（Company Record，公司记录），渲染为"公司记录 / Company record"标签。

| 参数 | 值 | 证据 |
|---|---|---|
| 用钢量 Steel Tonnage | 约 4,600 吨（Approx. 4,600 tonnes） | cr |
| Kingpost 数量 | 209 支（209 units） | cr |
| 通用梁 Universal Beams | UB914×419×446.4 | cr |
| 栓钉 Shear Studs | 约 110,000 颗 D25×100 | cr |
| 材质 Material Grade | S355 | cr |
| 项目类型 | 机场扩建 Airport Expansion | cr |
| 结构形式 | 钢结构连接/支撑框架 | cr |
| 工作范围 Scope | 设计深化、制作与出口供应 Detailing, Fabrication & Export Supply | cr |

数据来源：公司 PPT 第 16 页 T2C-Kingpost 构件实拍与材料明细表。用钢量据 PPT 采用 **4,600 吨（非 460 吨）**。

## 4. 图片对应

- 唯一真实项目图：`public/images/projects/overseas/singapore-airport-t2-connect.jpg`（Test-Path 存在，来源公司 PPT 第 16 页）。
- 该图同时用于案例 Hero 与 Gallery（label：T2C-Kingpost 构件制造与材料明细），页面渲染确认 2 处引用 src 正确、可加载（200）。
- 未使用 AI 生成图或小型项目无关图。

## 5. 新增模块（ProjectDetailLayout）

1. **证据标签系统**：`cr / confirmed / pending` → 公司记录 / 已核实 / 待补。
2. **项目型 JSON-LD**：`@type: CreativeWork`，仅含名称、分类、地点、语言、定性描述等可证事实，**不写入未证实吨位数字**，publisher 引用组织实体。
3. **工程亮点 Engineering Highlights**：Challenge / Approach / Outcome（难点/应对/结果）三段式，含大批量栓钉焊接、重型 UB 构件处理、Kingpost 与 CHS 协同三个亮点。
4. **相关项目 Related Projects**：基于 `relatedProjectSlugs` 仅渲染真实存在页面，T2 配置 4 个新加坡相关 slug（J102、J107 MRT、SATS BUP、MCC InnoCentre）。
5. **Gallery 网格与样式**：响应式多宫格，含证据标签与数据值对齐样式。

## 6. 三端与功能核查（真实浏览器）

- 英文页 `/en/projects/singapore-airport-t2-connect/`：H1、8 项参数、4,600 / 209 / 110,000 / S355 均正确呈现，2 张 T2 图可加载。
- 中文页 `/zh/projects/singapore-airport-t2-connect/`：H1「新加坡樟宜机场T2连接」，参数与 lang=zh-CN 正确。
- 三断点 1440 / 768 / 390：`scrollWidth ≤ innerWidth`，**无水平溢出**。
- GA4 在 Preview 域名 `__GA4_ALLOWED__=false`、gtag undefined，隔离正确（Preview 不污染分析数据）。
- 控制台无功能性错误。`/favicon.ico` 404 为全站既有基线、与本次无关。

## 7. SEO 检查

| 检查项 | 结果 |
|---|---|
| `npm run build` | 379 pages，Complete |
| sitemap-hreflang | 372 loc，dangling = 0，PASS |
| redirect-shadows | SHADOWED_WRONG_TARGET = 0，PASS |
| canonical / hreflang | 案例页自指 canonical，随全站双语规则输出 |
| JSON-LD | CreativeWork 结构化数据，无未证实数字 |

## 8. 待确认事实（需用户拍板）

1. **CHS 规格**：数据现写 `CHS50*50mm`，与历史记录中 `CHS950×50` 存在差异，需以原始材料表最终确认后再上 Production。
2. **用钢量**：已据 PPT 采用 4,600 吨，建议上线前再确认一次口径。
3. **图片数量**：樟宜 T2 目前仅 1 张真实图片（Hero/Gallery 复用），是否补充更多真实构件图由用户决定；不补则保持现状。

## 9. Production 就绪判断

- 隔离 Preview 功能、双语、移动端、SEO、GA4 隔离、证据标签均已验收通过。
- 但存在第 8 节待确认事实（尤其 CHS 规格），且任务书硬边界要求**未经用户下次批准不得 push main、不得部署 Production**。
- 故当前状态为 **PREVIEW READY / PRODUCTION NOT APPROVED**。待待确认项澄清并获得明确上线批准后，再按 `PRODUCTION_RELEASE_RULES.md` 走干净构建与生产发布。

---

**PHASE 19.5-B 隔离 Preview 已部署并验收：READY（Preview）；Production 暂不发布，等待确认与批准。**
