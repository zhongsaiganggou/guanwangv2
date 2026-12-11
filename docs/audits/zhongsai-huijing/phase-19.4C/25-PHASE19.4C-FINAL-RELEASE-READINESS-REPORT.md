# PHASE 19.4-C · FINAL RELEASE READINESS REPORT（最终发布就绪报告）

> 仓库：`D:\zhongsai-website-v2`（Astro + Cloudflare Pages，分支 `main`）
> 基线 HEAD：`1f2899ea7af01d02a208b431b1c6b4b86a0fbb7e`
> 验收时间：2026-11-27
> 本轮边界：仅修正明确的 P0 事实表述问题与必要局部样式；**未部署 Production、未 Push main、未 Git commit**；保留 19.4-B 与 19.4-C 既有改动。
> 结论先行：**READY FOR PRODUCTION（待用户明确批准后上线）**；遗留 PENDING 项见 §9，不构成本轮 P0 阻断。

---

## 1. 最终修改的文件

| # | 文件 | 本轮改动性质 |
|---|---|---|
| 1 | `src/pages/en/manufacturing-quality/index.astro` | 工序卡 01/06 文案、画廊第 4 图（9815）、画廊栅格 CSS（叠加 19.4-B 既有中性化） |
| 2 | `src/pages/zh/manufacturing-quality/index.astro` | 与 EN 成对同口径改动 |
| 3 | `src/pages/en/products/custom-engineering/index.astro` | CE 能力卡 01/03/04 未核实数字中性化；能力卡栅格内联三列覆盖移除 |
| 4 | `src/pages/zh/products/custom-engineering/index.astro` | 与 EN 成对同口径改动 |

**不纳入 Production 提交的既有/副产物（本轮未触碰）：**
- `functions/_routes.js`（构建副产物，由 `tools/generate-routes.mjs` 自动重生成）
- `.gitignore`（既有未提交）
- 未跟踪：`docs/audits/`、`material-library/`、`jianshu-editor.png`

---

## 2. P0 事实表述修正结果

### 2.1 Custom Engineering 未核实数字中性化（任务书 §三）

证据闸门状态：EV-DT-02 年产能 10 万吨 = PENDING；EV-DT-04 一线 300+ = PENDING；EV-DT-05 经营年限 20/15 = PENDING。未核实前不上数字。

| 卡片 | 原表述（未核实数字） | 中性替代文案（本轮落地） |
|---|---|---|
| 卡 01 年限经验 | EN `15+ Years Export Experience` / ZH `15年+出口经验` | EN `Overseas Project Experience` / ZH `海外项目经验` |
| 卡 03 产能 | EN `100,000 Tonnes Annual Capacity` / ZH `10万吨年产能` | EN `Project-Based Fabrication` / ZH `按项目定制制造` |
| 卡 04 人数 | EN `300+ Frontline Workers` / ZH `300+一线工人` | EN `Fabrication & QC Team` / ZH `制造与质检团队` |

副文案同步改为工序化定性表述（EN/ZH 同构），未保留任何产能、人数、年限数字。

### 2.2 权属说法核查

- 对四个目标页面全文扫描：`Own factory` / `own factory` / `wholly owned` / `100% owned` / `subsidiary` / `affiliated factory` / `Equity-owned` / `全资子公司` / `自有工厂` / `隶属` —— **0 命中**。
- 站点其余两处 `own factory / 自有工厂` 字样位于博客选型科普文（`how-to-choose-steel-structure-supplier` 中英两版），为"生产型 vs 贸易型"方法论中立描述，**非中赛自我权属声明**，不在本轮 P0 范围，保留未动。
- "生产基地"字样：ZH Manufacturing `<title>` 仍含该词，按 SEO 保护本轮不改 Title；属后续标题口径专项评估项（S-03）。

### 2.3 未改动项确认

CE 两页的 `title`、Meta Description、URL、H1、Canonical、hreflang、Schema、QuoteForm 表单与后端均**未改动**；本轮仅改卡片 h3/p 文案与一处栅格样式。

---

## 3. 原站与中赛视觉对照

| 维度 | 汇景原站（采集样本） | 中赛改造前 | 中赛本轮 Preview | 判定 |
|---|---|---|---|---|
| 制造环境首图 | 车间设备网格 + 工人横幅 | 单张大图，证据感弱 | 自有宽幅车间全景 9815 作画廊首图 | IMPROVE |
| 加工现场 | 设备/工人实拍网格 | 构件图为主 | 钢梁加工实景（ZS-ABOUT-01） | KEEP |
| 成品构件 | 涂装/编号构件 | 缺独立成品图 | 灰色涂装成组构件（ZS-MFG-12） | IMPROVE |
| 出口装柜 | 装柜/物流场景 | 弱 | 双货柜装钢构件，车牌已模糊遮除（ZS-HOME-05） | KEEP |
| 文案—画面匹配 | 图注与环节对应 | 部分图文不符 | 四图图注分别对应全景/加工/成品/装柜，相符 | IMPROVE |

> 对照明细另见 `20-汇景页面布局与内容逻辑分析.md`、`21-中赛现有页面逐项复刻改造矩阵.csv` 与 `huijing-to-zhongsai-comparison.html`（左汇景 / 右中赛）。

---

## 4. 实际改善的页面模块

### Manufacturing & Quality（中英两页）
- **工序卡 01 材料准备**：补齐"按牌号进场、具备条件时配套材质证明、按项目留存追溯记录"，不写钢号/精度/产能。
- **工序卡 06 编号/包装/交付准备**：补齐图纸编号、构件 ID、按包装单元与集装箱分组装箱清单、超长构件按需分段并以螺栓拼接。
- **证据画廊 3 → 4 图**：形成"全景 → 加工 → 成品 → 装柜"完整证据链；栅格桌面 4 列 / ≤1024px 2 列 / ≤768px 单列。
- 其余模块（Hero、6 步工序卡、QC 分阶段表、焊接装配控制、表面处理防腐、证书墙、项目类型 chips、供应范围边界、相关能力内链、FAQ、QuoteForm）核对后 **KEEP 不动**。

### Custom Engineering & Fabrication（中英两页）
- 卡 01/03/04 未核实数字中性化（见 §2.1）。
- **栅格响应式修复**：能力卡区块原内联 `grid-template-columns: repeat(3, 1fr)` 覆盖了 CSS 媒体查询（1024→2 列、768→单列），导致移动端三列挤压；本轮移除该内联覆盖，恢复既有响应式断点。桌面仍为三列，无视觉回归。

---

## 5. 四页最终 Preview URL

本轮隔离 Preview（`preview` 分支，非 main / 非 Production）：

- 专属部署：`https://3ad1dc8f.zhongsai-website-v2.pages.dev`
- 别名：`https://preview.zhongsai-website-v2.pages.dev`

| 页面 | 语言 | 路径 |
|---|---|---|
| Manufacturing & Quality | EN | `/en/manufacturing-quality/` |
| Manufacturing & Quality | ZH | `/zh/manufacturing-quality/` |
| Custom Engineering & Fabrication | EN | `/en/products/custom-engineering/` |
| Custom Engineering & Fabrication | ZH | `/zh/products/custom-engineering/` |

---

## 6. 三断点截图留存

截图目录：`docs/audits/zhongsai-huijing/phase-19.4C/shots/`

| 页面 | 1440 | 768 | 390 |
|---|---|---|---|
| CE EN 能力卡 | `c-en-ce-1440-capability.png` | `c-en-ce-768-capability.png` | `c-en-ce-390-capability.png` |
| CE ZH 能力卡 | `c-zh-ce-1440-capability.png` | 同构继承（与 EN 同一 CSS 类、同一断点规则） | `c-zh-ce-390-capability.png` |
| MFG EN 证据/工序 | `c-en-mfg-1440-evidence-new.png`、`c-en-mfg-1440-steps.png` | `c-en-mfg-768-evidence.png` | `c-en-mfg-390-evidence-new.png` |
| MFG ZH 证据 | `c-zh-mfg-1440-evidence.png` | 上一轮已验 | `c-zh-mfg-390-evidence.png` |

移动端实测：三断点 `documentElement.scrollWidth === innerWidth === 390`，**无横向溢出**；能力卡 390 单列、画廊 390 单列，工序卡竖排正常。

---

## 7. Build 与 SEO 结果

### 7.1 本地构建（Preview 隔离，`PUBLIC_IS_PREVIEW=true`）
- 结果：**成功**，379 页，40.53s，`generate-routes` 378 routes → `functions/_routes.js`。
- 备注：构建首跑在 sharp/Vips 图片优化阶段出现一次 `VipsJpeg: Insufficient memory (case 4)`，属本机内存瞬时峰值问题；释放后重跑通过，非源码错误。

### 7.2 `npm run seo:check`
- **sitemap-hreflang：PASS** —— `<loc>` 372；成对 en/zh 323；单语言 10；悬空 alternate **0**。
- **redirect-shadows：PASS** —— 规则 71（静态 50 / 动态 21）；`SHADOWED_WRONG_TARGET`（fail）**0**；`SHADOWED_SAME_TARGET`（benign）2；`ACKNOWLEDGED_SHADOW`（deferred，既有历史遗留）1。

### 7.3 页面级 SEO 标签实测（Preview 抽样）
- Canonical：四页均指向生产域名对应语言路径，正确。
- hreflang：`en` / `zh-CN` / `x-default` 齐全。
- Schema：CE 两页各 2 条 `application/ld+json`。

---

## 8. 性能对比

| 指标 | 上一轮 19.4-C（首轮 Preview） | 本轮 FINAL | 说明 |
|---|---|---|---|
| 构建耗时 | 379 页 / 41.03s | 379 页 / 40.53s | 同规模，耗时持平 |
| 首屏 Hero | 未改动 | 未改动 | 无 LCP 回归来源 |
| 画廊/能力卡图片 | public 静态图 | 未新增大图 | 无额外优化负担 |
| 移动端重排风险 | 能力卡内联三列挤压 | 移除内联覆盖，恢复断点 | 降低 CLS 风险 |

> 诚实标注：本轮未采集真实 RUM / Core Web Vitals（LCP、CLS、INP）用户侧数值；以上为静态构建与结构观察结论。真实性能需上线后经 GA4 / 现场三断点复测确认。

---

## 9. 仍待核实的信息（PENDING，不在本轮擅自处理）

| 编号 | 事项 | 当前处置 | 解锁条件 |
|---|---|---|---|
| EV-DT-02 | 年产能 10 万吨 | 页面已不出现该数字 | 排产/产量依据核实后评估 |
| EV-DT-04 | 一线 300+ 工人 | 页面已不出现该数字 | 花名册/用工佐证核实后评估 |
| EV-DT-05 | 20 年制造 / 15 年出口年限 | 页面已不出现该数字 | 执照与合同年限可追溯后评估 |
| EV-QL-01 | ISO 9001/14001/45001、3834-2/EN 1090、CIDB IBS 证书持有人/编号/范围/有效期 | 页面保留 + "以原件为准"免责注 | 证书原件核验后补全 |
| EV-CL-01/02 | 重合项目客户名 / 照片授权（含樟宜 T2 `~4,600 t · 209 Kingposts` 参数） | A 类现有展示保留 | 逐案客户名与照片授权确认 |
| S-01 | 9815 画面纵深红色中文横幅 | 保留原图，未裁边/遮除 | 确认裁边/遮除或换图方案后处理 |
| S-03 | ZH Manufacturing `<title>` 含"生产基地"字样 | SEO 保护，未改 Title | 后续标题口径专项评估 |
| S-06 | 画廊图 2 alt 含 "ZhongSai production base" | 既有中性表述 | 后续口径统一时一并复核 |

---

## 10. Production 拟发布文件清单

上线提交**仅包含以下 4 个源码 `.astro` 文件**：

1. `src/pages/en/manufacturing-quality/index.astro`
2. `src/pages/zh/manufacturing-quality/index.astro`
3. `src/pages/en/products/custom-engineering/index.astro`
4. `src/pages/zh/products/custom-engineering/index.astro`

**明确排除：** `functions/_routes.js`（副产物，构建自动重生成）、`.gitignore`（既有未提交）、`docs/audits/`、`material-library/`、`jianshu-editor.png`（未跟踪，不入库）。

---

## 11. 回滚方案

- **回滚范围**：纯前端静态页面文案与一处栅格样式；**无数据库迁移、无 URL/Schema 变更、无表单后端变更**。
- **本地回滚**：在仓库根执行 `git checkout -- src/pages/en/manufacturing-quality/index.astro src/pages/zh/manufacturing-quality/index.astro src/pages/en/products/custom-engineering/index.astro src/pages/zh/products/custom-engineering/index.astro`，四文件即还原至基线 `1f2899e`。
- **线上回滚**：若已上线后需撤回，重新构建并部署上一稳定 Production 版本即可；无数据层回滚动作。
- **风险**：回滚不影响其他冻结页面、`projects-data.ts`、博客与案例页；样式回滚后桌面三列展示与基线一致。

---

## 验收结论

- P0 未核实数字 / 权属表述：**已闭环**，四目标页 0 残留。
- 图片证据链：**四图相符**；9815 横幅为待确认项，无清晰第三方品牌/客户标识。
- 构建 / SEO / 隔离 Preview / 三断点移动端：**通过**，无阻断性缺陷。
- 远端 main 引用核对：受本机 Git `malloc` 内存不足影响未能在线 `ls-remote`（非权限/仓库问题）；本地未 push、未 commit，工作区改动完整保留。

### **READY FOR PRODUCTION**

> 上线仍需按流程等待用户明确批准；批准后再执行 Production 部署与 GitHub 提交。§9 遗留 PENDING 项纳入后续证据跟踪，不阻断本轮 P0 验收结论。
