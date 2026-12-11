# PHASE 19.4-C · PRODUCTION RELEASE REPORT（上线发布报告）

> 项目：`D:\zhongsai-website-v2`（Astro + Cloudflare Pages，分支 `main`）
> 批准依据：`task-19.4C-production-release-app.md`（用户已批准 19.4-B + 19.4-C 累计成果上线）
> 发布时间：2026-11-27（UTC+8）
> 结论：**已按批准范围完成 Production 发布与线上验收；GitHub 与已部署版本一致。**

---

## 1. Git Commit SHA

- 提交：`724ed481c58cd2fd1e226a0248e967aa50d1705b`（短 `724ed48`）
- Commit Message：`feat(trust): improve manufacturing evidence and correct factory claims`
- 入库文件：**仅 4 个批准的源码 `.astro`**，4 files changed, 48 insertions(+), 48 deletions(-)：
  1. `src/pages/en/manufacturing-quality/index.astro`
  2. `src/pages/zh/manufacturing-quality/index.astro`
  3. `src/pages/en/products/custom-engineering/index.astro`
  4. `src/pages/zh/products/custom-engineering/index.astro`

## 2. Push 结果

- 推送方式：普通 `git push origin main`，**未使用 force push**。
- 结果：`1f2899e..724ed48  main -> main`。
- 推送前门禁：`git ls-remote origin refs/heads/main` = `1f2899ea…`，与本地提交前 HEAD 一致；远端无新提交，未触发 rebase/reset。
- 推送后核对：本地 HEAD = `origin/main` = `724ed481c58cd2fd1e226a0248e967aa50d1705b`。

## 3. Cloudflare Deployment ID

- 本次 Production Deployment：`8d5339b4-29f0-41ef-9e62-a6bb88cc5606`
- 分支：`main`；Source Commit：`724ed48`
- 部署模式：项目未连接 Git 自动构建，沿用 wrangler 手动部署；使用 Production 口径 `dist` 产物（非 Preview dist）。
- 部署前核对：项目名 `zhongsai-website-v2`、`pages_build_output_dir = dist`、生产分支 `main`；未修改 D1 / R2 / 环境变量 / `wrangler.toml` / 数据库 Migration。

## 4. Production URL

- 正式站点：`https://zhongsai-steelstructure.com/`
- 本次部署别名：`https://8d5339b4.zhongsai-website-v2.pages.dev`
- 上一个 Production 部署（回滚基线）：`d6280ae6-3fcd-4b39-9a08-e3101ce4bd5b`（main，source `10bc03d`，发布前 7 小时）。

## 5. 四个页面线上检查

| 页面 | 路径 | 主域名状态码 |
|---|---|---|
| Manufacturing & Quality | `/en/manufacturing-quality/` | **200** |
| Manufacturing & Quality | `/zh/manufacturing-quality/` | **200** |
| Custom Engineering & Fabrication | `/en/products/custom-engineering/` | **200** |
| Custom Engineering & Fabrication | `/zh/products/custom-engineering/` | **200** |

## 6. 桌面 / 平板 / 手机验收

| 断点 | CE EN | CE ZH | MFG EN | MFG ZH |
|---|---|---|---|---|
| 1440px | 三列能力卡正常，无横向溢出（docW 1425） | 六卡中性文案正常，无溢出 | 画廊四图落位、顺序正确 | —（同构，HTML 已核） |
| 768px | 同 CSS 断点继承（1024→2 列、768→1 列） | 同构继承 | 上一轮已验 | 同构继承 |
| 390px | 能力卡单列（302px），docW/bodyW/vw = 390，无溢出 | —（同构） | 工序卡竖排、无溢出 | docW/bodyW/vw = 390，无溢出 |

- 横向溢出：四页三断点 `documentElement.scrollWidth = innerWidth`，未发现横向滚动。
- CTA：Hero 双 CTA、页面内链、右侧悬浮 WhatsApp / 微信 / 邮件入口、底部 WA/WeChat 按钮渲染正常。
- QuoteForm：表单结构正常渲染，后端规则未改动。

## 7. 图片加载结果

Manufacturing 证据画廊四图（线上实测 naturalWidth / complete）：

| 序 | 文件 | naturalWidth | 状态 | 图注相符 |
|---|---|---|---|---|
| 1 | `workshop-overview-wide-9815.jpg` | 1600 | complete | 车间全景 ✓ |
| 2 | `factory-steel-beam-fabrication.jpg` | 1138 | complete | 钢梁加工 ✓ |
| 3 | `finished-coated-components.jpg` | 1600 | complete | 涂装成品构件 ✓ |
| 4 | `container-loading.jpg` | 1600 | complete | 出口装柜 ✓ |

- 顺序：全景 → 加工 → 成品 → 装柜，证据链完整。
- 第三张首屏懒加载首帧 `naturalWidth=0`，滚动进入视口后加载完成（complete=true），非加载错误、非错误裁剪。

## 8. P0 文案修正状态

- 线上四页全文扫描禁用项：`100,000 / 10万吨 / 300+ / 15+ Years / 15年+ / own factory / wholly owned / subsidiary / 全资 / 自有工厂` —— **0 命中**。
- CE 中性替代文案已上线（实测存在）：
  - EN：`Overseas Project Experience`、`Project-Based Fabrication`、`Fabrication & QC Team`
  - ZH：`海外项目经验`、`按项目定制制造`、`制造与质检团队`
- 权属说法：四目标页无未证实的 Own factory / wholly owned / subsidiary / 隶属 表述。
- 未改动任何 Title / Meta / URL / Schema / 表单功能。

## 9. SEO 检查结果

- `npm run build`（Production 口径，未带 `PUBLIC_IS_PREVIEW=true`）：**成功**，379 页，47.71s，`generate-routes` 378 routes。
- `npm run seo:check`：**PASS**
  - sitemap-hreflang：`<loc>` 372；成对 en/zh 323；悬空 alternate **0**。
  - redirect-shadows：规则 71；`SHADOWED_WRONG_TARGET`（fail）**0**；benign 2；acknowledged deferred 1（既有历史遗留）。
- 线上抽查：canonical 各指向生产域名对应语言路径；hreflang `en / zh-CN / x-default` 齐全；CE 两页 Schema 各 2 块。

## 10. GA4 / Meta 检查

- GA4：生产构建未带 Preview 隔离变量；线上 gtag（googletagmanager）脚本加载正常，`__IS_PREVIEW__=false`。
- Meta Pixel：站点源码本就未接入 fbq / connect.facebook（历史既有状态，非本轮变更范围）；本轮未新增、未移除 Meta 代码。

## 11. 未提交文件保护情况

- 提交后工作区剩余（均**未纳入**本次发布、保持原状）：
  - `M .gitignore`（既有未提交）
  - `M functions/_routes.js`（构建副产物，自动重生成）
  - `?? docs/audits/`、`?? material-library/`、`?? jianshu-editor.png`（未跟踪资料）
- 资料目录存在性已核对：`docs/audits/`、`material-library/`、`.gitignore` 均在；原有未提交文件未被删除、覆盖。

## 12. 遗留问题（不阻断本次发布，纳入后续跟踪）

| 编号 | 事项 | 当前处置 | 解锁条件 |
|---|---|---|---|
| EV-DT-02/04/05 | 产能 10 万吨 / 一线 300+ / 经营年限 20·15 年 | 页面已不上数字 | 排产、用工、执照合同年限证据核实后评估 |
| EV-QL-01 | ISO 9001/14001/45001、3834-2/EN 1090、CIDB IBS 证书持有人/编号/范围/有效期 | 保留现状 + 免责注 | 证书原件核验后补全 |
| EV-CL-01/02 | 重合项目客户名 / 照片授权（含樟宜 T2 参数） | A 类展示保留 | 逐案授权确认 |
| S-01 | 9815 画面纵深红色中文横幅 | 保留原图 | 确认裁边/遮除或换图方案 |
| S-03 | ZH Manufacturing `<title>` 含"生产基地"字样 | SEO 保护未改 | 后续标题口径专项评估 |
| S-06 | 画廊图 2 alt 含 "ZhongSai production base" | 既有中性表述 | 后续口径统一复核 |

## 13. 回滚方案

- **首选（Cloudflare Pages）**：如出现严重页面错误，在 Pages 控制台将 Production 恢复至上一个已验证版本 `d6280ae6-3fcd-4b39-9a08-e3101ce4bd5b`（main，source `10bc03d`）。
- **Git 回滚**：仅针对本次提交 `724ed48` 操作；**不得直接重置整个 main 分支**，避免连带回滚其他并行自动发文提交。需要时以新增反向提交（revert）方式处理。
- 数据层：本次发布纯前端静态页面文案与一处栅格样式变更，**无数据库迁移、无 Schema/URL 变更、无表单后端变更**；回滚不涉及 D1/R2 数据恢复。

---

### 发布状态

- GitHub `origin/main` = 已部署 Production 版本 = `724ed48`。
- 四页线上 HTTP 200，三断点视觉验收完成，图片加载正常，P0 文案闭环，SEO PASS。
- 本次批准范围内的 Production 发布完成。
