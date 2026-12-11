# 22 · Manufacturing 中英文实际改造记录（PHASE 19.4-C PART B）

> 仓库：`D:\zhongsai-website-v2`（Astro + Cloudflare Pages，分支 `main`）
> 基线 HEAD：`1f2899ea7af01d02a208b431b1c6b4b86a0fbb7e`
> 执行时间：2026-11-27
> 状态：**隔离 Preview 已部署并通过真实浏览器验收；本轮未部署 Production、未 Push main、未 Git commit。**
> 范围限定：仅 `Manufacturing & Quality` 中英两页及其必要局部样式；其他页面只出方案（见 `23-其他页面后续改造计划.md`）。

---

## ① 改动边界说明（19.4-B 既有成果 vs 本轮 19.4-C 新增）

本阶段在 19.4-B 已完成改动之上叠加，**不覆盖、不回退** 19.4-B 成果。两层分界如下：

### A. 19.4-B 已完成、本轮原样保留（不在本轮新增范围内）
- Hero 主文案权属句中性化（"在东莞惠州制造基地完成" → "通过东莞惠州生产协作资源配合完成"）。
- Hero 下统计行：未核实规模数字（约 10 万㎡ / 约 10 万吨 / 300+）降级为四条定性能力标签。
- 证据画廊归属句、证书段标题与正文中性化。
- 两张 B 类项目参考卡未核实参数行移除（广州高端装备基地 `60m 跨度 · ~9,800 t`；湛江综合物流港 `~100,000 m² · ~3,160 t`），卡片标题/地点/保守职责口径保留。

> 上述改动的逐条记录见 `../phase-19.4B/19.4B-PREVIEW-REPORT.md` ①②⑧⑪。

### B. 本轮 19.4-C 实际新增改动
| # | 模块 | 改动内容 | 依据（矩阵行 / 任务书） |
|---|---|---|---|
| 1 | 工序卡 01 材料准备 | 文案补齐材质证明与追溯限定（按牌号进场、具备条件时配套材质证明、按项目留存追溯记录），不写牌号、精度、产能 | 矩阵 `Manufacturing · 02 Process`；任务书 §6；15 库 §3.2 |
| 2 | 工序卡 06 编号 / 包装 / 交付准备 | 文案补齐图纸编号、构件 ID、按包装单元与集装箱分组装箱清单、超长构件按需分段并以螺栓拼接 | 矩阵 `Manufacturing · 02 Process`；15 库 §3.2 |
| 3 | 证据画廊 3 → 4 图 | 新增自有宽幅车间全景 `workshop-overview-wide-9815.jpg`，形成"全景 → 加工 → 成品 → 装柜"四阶段证据链；复用 `public` 既有资源，未新增图片文件 | 矩阵 `Manufacturing · 03 Evidence`；任务书 §6 |
| 4 | 画廊栅格 CSS | 桌面 4 列；`≤1024px` 2 列；`≤768px` 单列；与站点既有网格断点体系一致 | 任务书 §10（1440/768/390） |

---

## ② 本轮新增改动明细（中英对照）

### 2.1 工序卡 01 · Material Preparation / 材料准备

**EN** — `src/pages/en/manufacturing-quality/index.astro`
```diff
- desc: 'Steel plates, sections and supporting materials are received, identified and prepared according to project specifications and material grade requirements.',
+ desc: 'Plates, sections and supporting materials are received, identified against grade requirements and supported by mill certificates where available; traceability records are maintained per project.',
```

**ZH** — `src/pages/zh/manufacturing-quality/index.astro`
```diff
- desc: '钢板、型钢及配套材料按项目规格和材质要求进场、标识并准备，确保材料符合项目要求。',
+ desc: '钢板、型材及辅料按牌号要求进场标识，并在具备条件时配套材质证明；按项目留存追溯记录。',
```

> 口径说明：未写具体钢号 / 材质等级、未写材料精度；"mill certificates where available / 具备条件时配套材质证明"为 SOURCE/INFERENCE 边界内的中性限定，未升级为 FACT 承诺。

### 2.2 工序卡 06 · Marking, Packing & Delivery Preparation / 编号、包装与交付准备

**EN**
```diff
- desc: 'Components are marked and numbered based on shop drawings and installation sequence, grouped and packed for export, with packing lists included.',
+ desc: 'Each component is marked with its drawing reference and member ID; components are grouped by pack and container with packing lists, and over-length members may be segmented with bolted splices where required for export shipping.',
```

**ZH**
```diff
- desc: '构件按加工图和安装顺序编号标识，按类型与装柜顺序分组包装，附带装箱清单，为出口交付做准备。',
+ desc: '每件构件标注图纸编号与构件 ID；构件按包装单元和集装箱分组并附装箱清单；超长构件按需分段并以螺栓拼接，便于出口运输。',
```

> 口径说明：螺栓拼接分段为出口运输常规做法，文案以 "may be / 按需" 限定；未写具体编号规则、未写构件精度。

### 2.3 证据画廊 · Evidence Gallery（4 图）

**EN / ZH 同结构，新增首图：**

| 序 | Asset_ID | 路径 | 图注 EN | 图注 ZH | 阶段 |
|---|---|---|---|---|---|
| 1（本轮新增） | ZS-HOME-04 | `/images/manufacturing/real/workshop-overview-wide-9815.jpg` | Workshop panorama | 车间全景 | 全景环境 |
| 2 | ZS-ABOUT-01 | `/images/company/factory-steel-beam-fabrication.jpg` | Steel beam fabrication | 钢梁构件工厂加工 | 加工 |
| 3 | ZS-MFG-12 | `/images/components/finished-coated-components.jpg` | Surface treated components | 表面处理成品构件 | 成品 |
| 4 | ZS-HOME-05 | `/images/container-loading.jpg` | Container loading for export | 出口装柜准备 | 装柜交付 |

**CSS（两页同构）：**
```diff
  .evidence-strip {
    display: grid;
-   grid-template-columns: repeat(3, 1fr);
+   grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    margin-top: 28px;
  }

  /* @media (max-width: 1024px) 块内新增 */
+ .evidence-strip { grid-template-columns: repeat(2, 1fr); }

  /* @media (max-width: 768px) 块内既有规则 */
  .evidence-strip { grid-template-columns: 1fr; }
```

### 2.4 本轮未改动的 SEO / 表单 / 内链
- URL、`title`、Meta Description、H1、Canonical、hreflang、Schema 均未改动。
- QuoteForm 表单规则与后端未改动；既有内链（Export Delivery、相关能力、项目参考卡、类型 chips）未改动。

---

## ③ KEEP 保留清单（本轮核对后确认不动）

| 模块 | 现状处置 | 证据/口径 |
|---|---|---|
| Hero 厂房全景背景 + H1 + 双 CTA | KEEP | 自有素材 ZS-MFG-01；双 CTA 图纸提交 / 出口交付内链正常 |
| 6 步工序卡其余 5 卡（切割钻孔 / 组立焊接 / 尺寸检验 / 表面处理 / 编号配图） | KEEP | 自有素材与画面一一对应；卡 5 表面处理配图为喷砂前道，关系正确 |
| QC 分阶段表（7 行） | KEEP | 阶段—活动—要点对应；免责注保留 |
| 焊接与装配控制（图 + 5 条要点） | KEEP | 焊工资格 / NDT 按项目要求表述，未写具体 NDT 类型 |
| 表面处理与防腐（喷砂/喷涂 + 4 条要点 + 免责注） | KEEP | 涂层体系按项目环境 / 腐蚀类别 / 规范 / 年限选用 |
| 编号与交付准备（图 + 4 条要点 + 装柜说明） | KEEP | 图纸号 / 构件 ID / 包装组 / 安装序列要点齐全 |
| 证书墙（6 证卡 + 持有人 / 有效期 / 免责注） | KEEP | 持有人标注待 EV-QL-01 原件核验，页面已有"以原件为准"免责注 |
| 项目类型 chips（8 类）与内链 | KEEP | 标签沿用现有文案 |
| 供应范围与当地责任边界双栏 | KEEP | 中赛提供 / 当地职责口径不变 |
| 相关能力内链（8 条）与项目参考卡（3 张） | KEEP | B 类卡仅写制造协调与供货；A 类樟宜 T2 参数列入待授权复核 |
| FAQ（7 条）与 QuoteForm | KEEP | 长尾问答与询盘链路不变 |

---

## ④ 证据闸门复核（本轮两页实测）

### 4.1 禁用权属词 / 未核实数字扫描
对 `en/zh/manufacturing-quality/index.astro` 全文扫描：`Own factory` / `wholly owned` / `100% owned` / `subsidiary` / `Affiliated factory` / `Equity-owned` / `自有工厂` / `全资子公司` / `隶属` / `100,000 m²` / `100,000 t` / `10万吨` / `300+` / `60+` / `40+` / `20 years` / `15 years` —— **两页文案均 0 命中**（仅 CSS `width/height: 100%` 等样式值除外）。

### 4.2 证据分级
| 文案要素 | 分级 | 说明 |
|---|---|---|
| 六步工序环节名称（下料 / 组立 / 焊接 / 检验 / 表面处理 / 编号包装） | FACT | 页面既有结构，与自有实拍素材对应 |
| 材质证明、追溯记录 | SOURCE/INFERENCE 边界 | 以 "where available / 具备条件时" 限定，未承诺为固定交付项 |
| 超长构件螺栓拼接分段 | INFERENCE（常规做法） | 以 "may be / 按需" 限定 |
| 基地面积 / 产能 / 人数 / 国家数 / 经营年限 | PENDING | 本轮两页未上屏；待证据解锁后评估 |
| 证书持有人 / 编号 / 范围 / 有效期 | PENDING | 待 EV-QL-01 原件核验 |
| 重合项目客户名 / 照片授权 | PENDING | EV-CL-01/02 逐案确认 |

### 4.3 素材授权
- 本轮画廊新增首图 `9815` 为 ①INTERNAL 自有素材（19.4-A 精选清单 ZS-HOME-04 轨道），未引入任何汇景候选图（HJ-* 素材全部 NOT-AUTHORIZED，不进公开 Preview）。
- 画面备注：`9815` 中部偏右有一条中文红色横幅，本轮未做裁边 / 遮除（范围限定为"经过确认的图片网页副本"，未新增图片处理文件）；如验收要求去除横幅，需另行确认图片处理方案。

---

## ⑤ 改动文件清单（本轮 + 既有未提交）

| 文件 | 状态 | 说明 |
|---|---|---|
| `src/pages/en/manufacturing-quality/index.astro` | M | 本轮工序卡 01/06 文案 + 画廊第 4 图 + 栅格 CSS（叠加 19.4-B 既有改动） |
| `src/pages/zh/manufacturing-quality/index.astro` | M | 与 EN 成对同口径改动 |
| `src/pages/en/products/custom-engineering/index.astro` | M | 19.4-B 既有 P0 变更，本轮未触碰 |
| `src/pages/zh/products/custom-engineering/index.astro` | M | 19.4-B 既有 P0 变更，本轮未触碰 |
| `functions/_routes.js` | M | 构建副产物，由 `tools/generate-routes.mjs` 自动重生成 |
| `.gitignore` | M | 既有未提交，本轮未触碰 |
| `docs/audits/` / `material-library/` / `jianshu-editor.png` | 未跟踪 | 既有，未纳入本轮变更 |

> 未改动任何冻结页面、`projects-data.ts`、其他产品 / 案例 / 博客页面与表单后端。

---

## ⑥ 待确认 / 遗留项（不在本轮擅自处理）

| 编号 | 事项 | 当前处置 | 解锁条件 |
|---|---|---|---|
| S-01 | `9815` 画面中文横幅是否去除 | 保留原图 | 确认图片裁边 / 遮除方案后处理 |
| S-02 | CE 页产能 `100,000 Tonnes / 10万吨`、人数 `300+` | 19.4-B 遗留，本轮未动 | 产能 / 用工证据核实后决定降级或保留 |
| S-03 | ZH Manufacturing `<title>` 仍含"生产基地"字样 | SEO 保护，本轮不改 Title | 纳入后续标题口径专项评估 |
| S-04 | 证书持有人标注（ISO 9001/14001/45001；3834-2/EN 1090；CIDB IBS） | 保留现状 + 免责注 | EV-QL-01 原件核验后补全 |
| S-05 | 樟宜 T2 参数 `~4,600 t · 209 Kingposts` | A 类现有展示保留 | 客户名 / 照片授权逐案确认 |
| S-06 | 画廊图 2 alt 含 "ZhongSai production base" | 既有中性表述，未影响首屏 | 后续口径统一时一并复核 |
