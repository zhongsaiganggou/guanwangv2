# PHASE 19.5-B 交付报告 —— 樟宜机场 T2 中英文案例样板页

> 范围：将 PHASE 19.5-A 设计落地为真实双语工程案例页（Preview 实现）。
> 边界：保留原 URL；不改路由/表单/API/canonical/hreflang/redirect；不 commit 到 main、不 push、不部署 Production。
> 执行日期：2026-11-28。基线 HEAD：本地 `9ec7dc1`（工作区改动，未提交）。

---

## 一、Preview URL

- 本地预览（astro preview，已运行）：
  - EN：`http://localhost:4321/en/projects/singapore-airport-t2-connect/`
  - ZH：`http://localhost:4321/zh/projects/singapore-airport-t2-connect/`
- 云端 Cloudflare Pages Preview：当前环境的文件系统过滤层拦截 DELETE，git 多阶段操作（rebase/stash）与 wrangler 部署不可靠，**云端 Preview 待过滤层解除后再部署**；本报告先以本地 Preview 完成全部验收。

## 二、修改文件清单（仅 2 个源码文件，+235 / −11）

| 文件 | 改动 |
|---|---|
| `src/data/projects-data.ts` | 新增 `EngineeringHighlight` 接口、`EvidenceLevel` 类型；`ProjectData` 增加可选 `engineeringHighlights`、`relatedProjectSlugs`；`params` 项增加可选 `evidence`；更新樟宜 T2 数据 |
| `src/components/ProjectDetailLayout.astro` | 新增 05 Engineering Highlights、08 Related Projects 两段；参数证据等级小标；项目型 CreativeWork JSON-LD；修复 gallery class 既有 bug；桌面/平板/移动响应式 |

未新建任何重复案例页面，未改动其他 18 个项目的数据；新增的两段与 schema 在布局中做了"仅当数据存在才渲染"的可选处理，不影响无该数据的项目。

## 三、实际新增模块

1. **Engineering Highlights（05）**：4 张亮点卡，每卡按 Challenge → Approach → Outcome 组织：
   - 大批量栓钉焊接（约 11 万颗）
   - 重型 UB 构件处理（UB914×419×446.4）
   - Kingpost 与 CHS 协同（209 支）
   - 出口分段与防腐包装（装箱数留待装箱清单，不写死）
2. **Related Projects（08）**：4 张 ProjectCard，仅链真实存在的页面：
   - singapore-j102-mrt-station、singapore-j107-mrt-station、singapore-sats-bup-centre、singapore-mcc-innocentre
3. **证据等级小标**：参数行逐行标注 Company record（公司记录）。
4. **项目型 JSON-LD**：`CreativeWork`，仅含名称、分类、地点、用途、语言等定性可证事实，不写入未证实吨位数字。
5. **Gallery class bug 修复**：原代码 `gallery-count-{Math.min(...)}` 为未求值字面量，已改为正确动态表达式，单图页现正确应用 `gallery-count-1`。

## 四、真实图片来源

- 仅使用 1 张真实图片：`/images/projects/overseas/singapore-airport-t2-connect.jpg`（公司工程 PPT 第 16 页，含 T2C-Kingpost 工厂内构件实拍与材料明细表）。
- 图注已按实际内容修正为「T2C-Kingpost 构件制造与材料明细 / T2C Kingpost Fabrication & Material Schedule」，类型由不准确的 `site` 改为 `component`。
- 未借用其他项目或汇景图片；因只有 1 张可确认图片，未硬凑多图 Gallery。后续若补真实项目图，可再扩充。

## 五、工程证据状态（证据等级口径）

| 字段 | 值 | 等级 | 依据 |
|---|---|---|---|
| 用钢量 | 约 4600 吨 | Company Record | 公司 PPT 原文 + 材料明细合计 4600.00t |
| Kingpost | 209 支 | Company Record | 公司 PPT |
| 通用梁 | UB914×419×446.4 | Company Record | 公司 PPT 明细 |
| 栓钉 | 约 11 万颗 D25×100 | Company Record | 公司 PPT |
| 材质 | S355 | Company Record | 公司 PPT 明细表逐行标注（缺独立 MTC，未升级 Confirmed） |
| 结构形式 | 钢结构连接/支撑框架 | Company Record | 公司 PPT |
| 装箱数 | 不写具体值 | Pending | 待装箱清单 |

职责界定：中赛负责 design/detailing、fabrication/QC、marking/packing/container loading、export coordination、installation technical guidance；现场安装（如有）另行界定，当地 permits/土建/实装/报建由当地负责。页面未宣称总包或现场安装。

## 六、中英文内容

- 中英同构、字段一一对应；英文按海外 B2B 语境原创，非机器翻译。
- 已核实双语页面均正确渲染，面包屑、Hero、Scope、Overview、参数、亮点、图集、相关项目、CTA 完整对应。

## 七、SEO 检查结果

- `npm run build`：成功，379 页，无 TypeScript 错误。
- `npm run seo:check`：sitemap/hreflang **PASS**（372 loc，0 dangling）；redirect shadows **PASS**（0 wrong target）。
- 保留原 Title、Canonical、hreflang、URL 与搜索意图；未自动修改 Title/Meta。
- 新增 CreativeWork schema 与既有 Organization、BreadcrumbList 共存，无 sameAs 指向汇景。

## 八、三端验收结果（1440 / 768 / 390）

通过同域 iframe 在精确宽度下加载真实页面，读取计算布局：

| 断点 | 主区布局 | 亮点列数 | 相关项目 | 横向溢出 | 图片 |
|---|---|---|---|---|---|
| 1440 | 主+侧栏 2 列 | 2 | grid 4 列 | 无 | 全部加载 |
| 768 | 单列（侧栏转内容流） | 2 | grid 2 列 | 无 | 全部加载 |
| 390 | 单列 | 1 | flex 横向滑动 | 无 | 全部加载 |

- 真实浏览器 Console：**0 error / 0 warning**。
- 图片在离屏 iframe 初次报 naturalWidth=0 系 lazy 未触发，强制 eager 后 6 个视图全部加载成功，无真坏图。
- CTA 按钮与链接均指向现有 contact/#quote-form，未改表单业务规则。

## 九、待确认信息（需拍板，未自行升级为事实）

1. **吨位 4600 vs 460**：08 设计文档与 09 一处写 460t，但公司原始 PPT 明确「weighing 4600 tons」且明细合计 4600t，现有生产数据亦为 4600t。**本实现以 4600t 为准**，请确认 460t 为笔误。
2. **CHS 规格差异**：概述文字写 CHS50×50，材料明细表写 CHS950×50（2500t）。本实现保留现有概述口径，未新增 CHS950 断言，请确认正确规格。
3. 材质 S355 现为 Company Record，若需升级 Confirmed 需补 MTC 材质单。
4. 装箱数待装箱清单；现场安装指导是否含在本项目，需合同条款佐证。
5. 云端 Preview 部署待文件系统过滤层解除。

## 十、回滚方案

- 所有改动均为工作区未提交状态，未 commit、未 push、未部署。
- 回滚仅需还原两个文件：
  - `git checkout -- src/data/projects-data.ts src/components/ProjectDetailLayout.astro`
- 无新增文件、无数据库/路由/配置变更，回滚不影响其他功能与现有 Production。

---

## 结论

PHASE 19.5-B 樟宜 T2 双语样板页已按标准九段在本地 Preview 完整实现并通过构建、SEO 与三端验收，所有量化字段维持 Company Record 口径并显式标注，未虚构事实。**等待验收与上述待确认项澄清后，再决定云端 Preview 部署及后续 Production 上线。**
