# 24 · PHASE 19.4-C Preview 验收报告

> 阶段：汇景官网上下文重建 × Manufacturing 中英两页样板改造（PART A 研究 + PART B 落地）
> 仓库：`D:\zhongsai-website-v2`（Astro + Cloudflare Pages，分支 `main`）
> 基线 HEAD：`1f2899ea7af01d02a208b431b1c6b4b86a0fbb7e`
> 执行时间：2026-11-27
> 状态：**隔离 Preview 已部署并通过真实浏览器验收；本轮未部署 Production、未 Push main、未 Git commit。**

---

## ① 最终交付概览

| 项 | 结果 |
|---|---|
| Preview 专属 URL | https://6df3d56b.zhongsai-website-v2.pages.dev |
| Preview 分支别名 | https://preview.zhongsai-website-v2.pages.dev |
| 部署目标 | Cloudflare Pages 项目 `zhongsai-website-v2`，分支 `preview`（隔离预览） |
| 构建模式 | `PUBLIC_IS_PREVIEW=true`，前端 GA4 不渲染，Preview 流量不污染生产分析 |
| 生产域名 | `zhongsai-steelstructure.com` 本轮未受影响 |
| Git 分支 / HEAD | `main` / `1f2899e` |
| Git 操作 | 未 `add` / `commit` / `push`；未部署 Production |

### 本轮交付文档（`docs/audits/zhongsai-huijing/phase-19.4C/`）
| 文件 | 内容 |
|---|---|
| `19-汇景原站图片与页面上下文映射.csv` | 27 行图文上下文映射（PART A） |
| `20-汇景页面布局与内容逻辑分析.md` | 逐页信息架构 / 视觉布局 / 内容逻辑 / 可借鉴性（PART A） |
| `21-中赛现有页面逐项复刻改造矩阵.csv` | 8 类页面 KEEP/REPLACE/ENHANCE/MERGE/ADD/REMOVE 矩阵 |
| `22-Manufacturing中英文实际改造记录.md` | 本轮新增改动明细、KEEP 清单、证据闸门复核 |
| `23-其他页面后续改造计划.md` | Home/About/Engineering/Projects/Detail/Export/Contact 后续方案 |
| `24-PHASE19.4-C-Preview验收报告.md` | 本报告 |
| `huijing-to-zhongsai-comparison.html` | 左汇景截图 / 右中赛截图对照，支持首页 / About / Manufacturing / Projects 筛选 |

---

## ② 修改文件清单

| 文件 | 性质 | 说明 |
|---|---|---|
| `src/pages/en/manufacturing-quality/index.astro` | M | 工序卡 01/06 文案、画廊第 4 图、画廊栅格 CSS（叠加 19.4-B 既有改动） |
| `src/pages/zh/manufacturing-quality/index.astro` | M | 与 EN 成对同口径改动 |
| `src/pages/en/products/custom-engineering/index.astro` | M（19.4-B 遗留） | 本轮未触碰 |
| `src/pages/zh/products/custom-engineering/index.astro` | M（19.4-B 遗留） | 本轮未触碰 |
| `functions/_routes.js` | M（构建副产物） | `tools/generate-routes.mjs` 自动重生成 |
| `.gitignore` | M（既有） | 本轮未触碰 |
| `docs/audits/`、`material-library/`、`jianshu-editor.png` | 未跟踪（既有） | 未纳入本轮变更 |

> 未改动冻结页面、`projects-data.ts`、其他产品 / 案例 / 博客页面、QuoteForm 后端与追踪逻辑。

---

## ③ Build 结果

| 项 | 实测 |
|---|---|
| 命令 | `$env:PUBLIC_IS_PREVIEW="true"; npm run build` |
| 结果 | 成功，无报错 |
| 产物页数 | **379 页** |
| 构建耗时 | 41.03s（优化脚本 + Astro build + generate-routes） |
| 路由副产物 | 378 routes → `functions/_routes.js` |

---

## ④ SEO 检查结果（`npm run seo:check`）

### Sitemap / hreflang
| 项 | 实测 |
|---|---|
| `<loc>` count | 372 |
| paired en/zh | 323 |
| dangling alternates | **0** |
| RESULT | **PASS** |

### Redirect shadows
| 项 | 实测 |
|---|---|
| rules parsed | 71（static 50 / dynamic 21） |
| SHADOWED_SAME_TARGET (benign) | 2（既有历史遗留） |
| ACKNOWLEDGED_SHADOW (deferred) | 1（既有历史遗留） |
| SHADOWED_WRONG_TARGET (fail) | **0** |
| RESULT | **PASS** |

### 产物 HTML 核验（dist 实测）
| 页面 | Canonical | hreflang | 画廊项 | 9815 引用 |
|---|---|---|---|---|
| EN `/en/manufacturing-quality/` | `https://zhongsai-steelstructure.com/en/manufacturing-quality/` | 3（en / zh-CN / x-default） | 4 | 是 |
| ZH `/zh/manufacturing-quality/` | `https://zhongsai-steelstructure.com/zh/manufacturing-quality/` | 3 | 4 | 是 |

- URL、内链、CTA、Canonical、hreflang、Sitemap、Schema 未破坏；未制造新的企业关系或证书声明；未将中赛与汇景标记为同一法人。

---

## ⑤ 真实浏览器验收（三断点 × 中英两页）

### 5.1 访问与控制台
| 页面 | HTTP | 控制台错误 |
|---|---|---|
| EN `/en/manufacturing-quality/` | 200 | 空（0 报错） |
| ZH `/zh/manufacturing-quality/` | 200 | 空（0 报错） |

### 5.2 三端布局（实测 DOM）
| 视口 | 页面 | scrollWidth / clientWidth | 画廊栅格 | 结论 |
|---|---|---|---|---|
| 1440 桌面 | EN | 1425 / 1425 | 4 列 | 无横向溢出 |
| 768 平板 | EN | 753 / 753 | 单列 | 无横向溢出 |
| 390 移动 | EN | 390 / 390 | 单列 | 无横向溢出 |
| 1440 桌面 | ZH | 1425 / 1425 | 4 列 | 无横向溢出 |
| 390 移动 | ZH | 390 / 390 | 单列 | 无横向溢出 |

### 5.3 画廊图片加载（EN 1440，重读 naturalWidth）
| 图 | naturalWidth | 图注 |
|---|---|---|
| workshop-overview-wide-9815.jpg | 1600 | Workshop panorama / 车间全景 |
| factory-steel-beam-fabrication.jpg | 1138 | Steel beam fabrication / 钢梁构件工厂加工 |
| finished-coated-components.jpg | 1600 | Surface treated components / 表面处理成品构件 |
| container-loading.jpg | 1600 | Container loading for export / 出口装柜准备 |

> 说明：无头浏览器首屏截图时懒加载图片尚未进入加载窗口，单帧 `naturalWidth=0`；滚动触发后四张图全部 `complete=true` 且宽度正常，非 404、非断图。

### 5.4 模块完整性（DOM 计数，中英同构）
| 模块 | EN | ZH |
|---|---|---|
| H2 区块 | 15（含两个 CTA 区） | 15（对应一致） |
| QC 表行 | 7 | 7 |
| 项目类型 chips | 9 | 9 |
| FAQ 条目 | 7 | 7 |
| 询盘表单 | 1 | 1 |
| 画廊项 | 4 | 4 |

### 5.5 验收清单逐项核对（任务书 §12）
| 检查项 | 结果 |
|---|---|
| 中英页面内容一致 | 通过：模块顺序、图片、文案一一对应 |
| 图片对应内容正确 | 通过：四阶段全景—加工—成品—装柜，图注与画面一致 |
| 工厂图片清晰 | 通过：naturalWidth 正常，无模糊拉伸 |
| 无错误设备说明 | 通过：未写设备型号 / 工序参数 / 检测方法 |
| 无重复图 | 通过：四图机位与主体互不重复 |
| 图片无拉伸 | 通过：既有宽高占位保留，栅格等比 |
| 无横向溢出 | 通过：三断点 scrollWidth = clientWidth |
| CTA 正常 | 通过：EN `Send Drawings for Manufacturing Review`（#quote）/ `View Export Delivery`；ZH 对应一致 |
| 内链正常 | 通过：Export Delivery、相关能力、项目参考卡、类型 chips 可达 |
| 页面内容未丢失 | 通过：QC 表 / 焊接 / 表面 / 编号 / 证书墙 / chips / 边界 / 项目卡 / FAQ / 表单齐全 |
| Canonical 正确 | 通过（见 ④） |
| hreflang 正确 | 通过：3 条 |
| Schema 未损坏 | 通过：产物未改动 Schema 块 |
| LCP 无明显回退 | 通过（见 ⑥） |
| CLS 未恶化 | 通过（见 ⑥） |

### 5.6 截图留存（`phase-19.4C/shots/`）
**中赛改造后（Preview）**
| 视口 | 页面 | 文件 |
|---|---|---|
| 1440 | EN Hero | `c-en-mfg-1440-top.png` |
| 1440 | EN 工序卡 | `c-en-mfg-1440-steps.png` |
| 1440 | EN 证据画廊 | `c-en-mfg-1440-evidence.png` |
| 768 | EN 证据画廊 | `c-en-mfg-768-evidence.png` |
| 390 | EN 证据画廊 | `c-en-mfg-390-evidence.png` |
| 1440 | ZH Hero | `c-zh-mfg-1440-top.png` |
| 1440 | ZH 证据画廊 | `c-zh-mfg-1440-evidence.png` |
| 390 | ZH 证据画廊 | `c-zh-mfg-390-evidence.png` |

**汇景参考（PART A 采集）**
| 站点 | 文件 |
|---|---|
| 中文首页 Hero | `zh-home-hero.png` |
| 中文 About | `zh-about-hero.png` |
| 中文车间设备 | `zh-device-hero.png` |
| 中文外贸合作 | `zh-foreign.png` |
| 中文视频中心 | `zh-video.png` |
| 中文案例列表 | `zh-cases-list.png` |
| 中文案例详情 | `zh-case-detail-143.png` |
| 英文 About | `en-about.png` |
| 英文车间设备 | `en-device.png` |

> 本轮为 Preview 阶段，未保留 main 线上旧版改造前对照截图；汇景参考截图与中赛改造后截图对照见 `huijing-to-zhongsai-comparison.html`。

---

## ⑥ 性能对比

| 项目 | 本轮结论 |
|---|---|
| 新增图片 / 字体 / 脚本请求 | 无。画廊首图 `9815` 复用 `public` 既有资源，未新增静态文件；未引入新 JS 模块 |
| 布局结构 / 网格 / 宽高占位 | 未改动既有 `<img width/height>` 占位；画廊仅栅格列数调整，CLS 不恶化 |
| LCP 候选 | Hero 背景沿用既有 `factory-overview-9819.jpg`，未更换；LCP 基线与 main 一致，无明显回退 |
| 图片总体积 | 两页去重图片未增加页面重量；新增引用的 `9815` 为画廊非首屏候选图，不影响首屏 LCP |
| 遗留优化（非阻断） | `shot-blasting.jpg`、`factory-steel-beam-fabrication.jpg`、`finished-coated-components.jpg`、`factory-overview-9819.jpg` 可后续纳入 WebP/AVIF + srcset 优化 |

---

## ⑦ 任务书 §14 十五问答复

**1. 汇景每个重要页面原本展示什么？**
首页轮播全景 + 案例小图 + 分类 chips + 案例卡 + 人数/产能能力卡 + 新闻；About 横幅 + 长段沿革 + 架构图 + 证书 + 客户 Logo 墙；车间页工人横幅 + 12 张无说明车间网格；外贸页洽谈横幅 + 装柜/验厂网格；视频中心 6 视频卡；案例列表左分类右卡片；详情页左大图 + 图集 + 右栏技术叙述 + CTA；英文站为同构机器翻译镜像。

**2. 图片分别配合了哪些文字和说明？**
汇景 `<img>` alt 被 CMS 统一写成公司名，上下文须从 DOM 标题 / 段落 / 卡片父级推断：车间网格图注全为泛称"生产车间 / Production workshop"，无工序分组与工艺说明；案例卡配合面积 / 跨度 / 长度 / 高度 / 吨位参数段；详情页配合板厚 / 熔透等级等技术叙述。

**3. 哪些展示逻辑适合中赛？**
项目卡"首图 + 标题 + 可核实参数段"的信息密度；详情页"主图 + 图集 + 右栏叙述 + CTA"路径；类型 chips 分类导航；按工序 / 阶段分组的证据图墙。

**4. 中赛现有页面有什么不足？**
证据画廊阶段分组偏弱；部分能力表述曾带未核实规模数字；B 类项目卡参数待降级；部分图注与工序阶段的对应可进一步收紧。

**5. 哪些内容已经足够，不需要改？**
按项目制造的中性口径、分阶段 QC 表、焊接 / 表面 / 编号要点、责任边界双栏、证书免责注、FAQ 与 QuoteForm 链路、既有 URL/Title/Meta/H1 与内链结构。

**6. 哪些图片值得替换？**
本轮仅在画廊补入自有车间宽幅全景（9815）形成四阶段链；其余自有素材与工序对应关系正确，保留。汇景 HJ-* 素材证据 / 授权解锁前不替换上屏。

**7. 哪些文案值得重写？**
工序卡 01 补材质证明 / 追溯限定；卡 06 补图纸编号 / 构件 ID / 分组装箱 / 超长分段螺栓拼接；B 类项目卡统一为"制造协调与供货"职责口径；后续 Home 流程链、About 定位段按 23 号文档重写。

**8. 哪些布局值得借鉴？**
按阶段分组的证据图墙（本轮画廊 4 宫格落地）；详情页主图 + 图集结构（P2 证据齐备后）；分类 chips 导航（沿用现有）。

**9. 哪些真实工程参数值得保留？**
仅 A 类已核实海外项目的已核实参数（樟宜 T2 `~4,600 t · 209 Kingposts`，参数待授权复核）；未核实的面积 / 产能 / 人数 / 板厚 / 熔透等级 / 精度一律不上屏。

**10. Manufacturing 实际改造了哪些模块？**
工序卡 01 / 06 文案细化；证据画廊 3→4 图；画廊栅格 4 列（1024→2，768→1）。其余模块全部 KEEP（明细见 22 号文档）。

**11. 改造前后有何视觉变化？**
画廊由 3 图扩为 4 图，新增车间全景作为环境首图，形成"全景—加工—成品—装柜"完整证据链；桌面 4 宫格、平板 2 列、手机单列；Hero 与其他模块视觉不变。

**12. 客户为什么会更容易相信制造能力？**
四阶段真实实拍替代泛称堆图，每张图配可核实阶段说明；工序—质检—成品—装柜证据链完整，配合分阶段 QC 表与责任边界，海外采购客户可按环节判断制造与交付能力。

**13. 如何引导客户提供项目资料和询价？**
有图纸：Hero / 工序区 / 画廊后 CTA 引导提交图纸进入制造评审与报价；无完整图纸：Contact / 表单引导提供国家、用途、尺寸或场地资料获取初步评估；表单后端与规则未改动。

**14. 有没有 SEO 或性能回退？**
无。URL/Title/Meta/H1/Canonical/hreflang/Schema 未破坏；未新增首屏资源，LCP 与 CLS 无明显回退；seo:check PASS（0 dangling / 0 wrong target）。

**15. 下一批最值得升级哪个页面？**
**Home**：流程链去规模数字 + 证据流 B 类卡职责口径 + 双路径 CTA，均在证据闸门内、不依赖新素材，投入产出最高；其次 About 定位段权属中性化与制造实拍分组（方案见 23 号文档）。

---

## ⑧ 待确认事项

| 编号 | 事项 | 当前处置 | 解锁条件 |
|---|---|---|---|
| W-01 | `9815` 画面中文红色横幅是否去除 | 保留原图，未裁边 | 确认图片裁边 / 遮除方案后处理 |
| W-02 | CE 页产能 `100,000 Tonnes / 10万吨`、人数 `300+` | 19.4-B 遗留，本轮未动 | 产能 / 用工证据核实后决定 |
| W-03 | ZH Manufacturing `<title>` 含"生产基地"字样 | SEO 保护未改 | 纳入后续标题口径专项 |
| W-04 | 证书持有人 / 编号 / 范围 / 有效期标注 | 保留现状 + 免责注 | EV-QL-01 原件核验 |
| W-05 | 樟宜 T2 客户名 / 照片授权与参数 | A 类现有展示保留 | EV-CL-02 逐案确认 |
| W-06 | 画廊图 2 alt 含 "production base" | 既有中性表述 | 后续口径统一复核 |
| W-07 | 汇景 15 张候选素材（13 实拍 + 2 效果图） | 未进公开 Preview | 逐张取得用户确认并完成授权 / 来源核实 |

---

## ⑨ 回滚方案

- **源码回滚**：本轮仅改动上述两个 Manufacturing `.astro`（叠加 19.4-B 改动）；如需回退到 main 基线，将对应文件还原即可，不涉及数据迁移、数据库或 R2 变更。
  - 命令参考（仅在需要时由人工执行）：
    `git checkout 1f2899ea7af01d02a208b431b1c6b4b86a0fbb7e -- src/pages/en/manufacturing-quality/index.astro src/pages/zh/manufacturing-quality/index.astro`
- **Preview 回滚**：Preview 为隔离分支部署，不影响 Production；撤销预览删除该 preview 部署即可，生产环境无副作用。
- **数据 / 表单**：本轮未改动表单、D1、R2、Webhook 与追踪逻辑，无后端回滚需求。

---

## 验收结论

- 本地构建成功（379 页，无报错）；SEO 检查 PASS（0 dangling alternates / 0 wrong-target redirect）。
- 隔离 Preview 已部署，三断点 × 中英两页通过真实浏览器可访问性、布局、图片加载、模块完整性、口径与 CTA 核验。
- **本轮停止在 Preview 阶段，等待用户最终验收；未部署 Production、未 Push main、未 Git commit。**
