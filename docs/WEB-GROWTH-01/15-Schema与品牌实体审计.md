# 15 Schema 与品牌实体审计

日期：2026-12-25　依据：生产只读审计 `evidence/site-audit-2026-12-25.json`（374 页 HTML JSON-LD 解析）、`src/data/faq-schema.json`、本地生产模式构建验证（`evidence/build-production-mode-verify.log`）、`public/llms.txt`

## 1. 生产基线 Schema 计数

| Schema 类型 | 命中次数/页数（生产基线） | 说明 |
|---|---:|---|
| Organization | 374 | 全站注入（每页） |
| BreadcrumbList | 370 | 导航/面包屑页（首页等 4 页无） |
| ListItem | 370 | 随 BreadcrumbList |
| WebSite | 2 | 首页中英（/en、/zh） |
| FAQPage | 38 | 硬编码/已生成的 FAQ 页；本轮后本地生产模式构建为 42 页 |
| Question | 38 | 随 FAQPage（FAQPage 页均含） |
| BlogPosting | 255 | 博客文章 |
| Article | 8 | 非博客文章类内容 |
| CreativeWork | 38 | 项目/案例等 |

- 审计未发现生产页 canonical 非自指、robots noindex、title/description 重复（0/0）。
- Schema 注入受 `BaseLayout` 的 `effectiveNoindex` 影响：`PUBLIC_IS_PREVIEW=true` 的 Preview 页面带 `<meta name="robots" content="noindex, follow">`，并抑制 generated FAQ schema 注入（Preview 审计只看到 6 页硬编码 FAQPage 属预期）；本地生产模式构建（不带 PUBLIC_IS_PREVIEW）验证 12 目标页中 10 页含 FAQPage，全站 42 页含 FAQPage；2 篇锚栓博客无 FAQ 属预期。

## 2. 本轮 Schema 变化

- `tools/generate-faq-schema.mjs` 重新生成 `src/data/faq-schema.json`：输出 **36 routes, 230 questions**（改动前基线待对照，本轮新增/改动 FAQ：manufacturing 2、detailing 2、trusses 2、thailand 6 等；`agricultural` 保留 7 条；anchor blog 无 FAQ）。
- 制造页原动态 `faqs.map` 渲染改为静态 `.faq-item` 按钮（仍由 FAQ 生成器收录），确保首屏 HTML 可直接读取问答。
- 泰国页 6 条 FAQ 用 `<details class="faq-item">`，在本地生产模式构建中进入 `faq-schema.json`/FAQPage（已验 10/12 目标页）。
- 注意：以上 schema 变化**尚未上线**（feature 分支未合并/未部署 Production）；Preview 是较早的 noindex 构建，不代表生产注入状态。

## 3. 品牌实体一致性审计

| 实体/字段 | 已确认口径（允许使用） | 站内现状/风险 |
|---|---|---|
| 品牌名 | 中赛钢构 / ZhongSai Steel Structure | 全站/llms.txt 使用一致 |
| 法定名 | 深圳市中赛钢结构进出口有限公司 | `/zh/about` 等应有；Organization `legalName` 字段本轮未单独核验，不宣称已验证；下一批检查 Schema 与 about/页脚一致 |
| 品牌事实 | 钢结构 20 年、出口 15 年、年产 10 万吨、300+ 工人、CE EN 1090 / CSA CWB / CIDB、销往 40+ 国家（用户给定口径）；llms.txt 列 20 年/15 年/东莞+惠州基地/服务范围/责任边界/邮箱/WhatsApp | 证书/认证为 P0 待业务确认；不得把合作方认证写成中赛自身；不得恢复未经核实面积/产能/人数/年限/出口国家数 |
| 制造基地 | 东莞、惠州（`llms.txt`、泰国页沿用“Dongguan and Huizhou manufacturing bases”） | 使用 `manufacturing bases/制造基地`，禁止 `own factory/自有工厂` |
| 联系方式 | `zb@zhongsai-steelstructure.com`、WhatsApp `wa.me/8613192007378`；正文不写微信、不放个人 Gmail | 站内历史悬浮含微信点击事件（GA4 28d 15 次），需业务确认是否保留入口；至少不新增正文微信文案 |
| 责任边界 | 中赛负责工程协调/深化、制造/质检、编号/包装/装柜、出口协调、安装技术指导；当地负责许可、注册工程师、基础土建、当地劳务/现场安装、政府报批 | 本轮已写入制造/详图/泰国页 FAQ；需在 about/服务/方案页保持统一措辞 |
| 外部档案（sameAs） | 本轮未核验 | 若 Schema 中已有社交/地图链接，需逐条确认属于官方账号；未确认不添加；不编造评分/评论/认证 |

## 4. P0 认证口径详表（本轮未修改这些页面，只登记）

| 页面 | 观察到的措辞/元素（仅记录审计命中，不代表核实） | 处理建议 |
|---|---|---|
| `/zh/about` | 含“CE认证…证书编号：1381-CPR-902 有效期：2024-持续有效”“ISO 3834-2”等具体表述（审计命中） | **最高优先**：业务提供证书原件/持有人/范围/有效期；若不能公开或不是中赛自身，立即改为中性可核验口径（如“按项目适用标准与合同约定执行；第三方检验/证书按项目与供应商文件确认”） |
| `/en|/zh/manufacturing-quality` | 证书展示含持有人“惠州市东弘钢构有限公司 / CFS Trading & Construction Sdn. Bhd. / 惠州汇景工厂”；页面已有 Note 声明不声称不适用实体/范围认证 | 保留并强化持有人/范围/不适用声明；业务确认展示与措辞；不得写“中赛拥有 CE/ISO/CWB/CIDB”若无凭证 |
| `/en|/zh` 首页 | `certification_wording_check` 命中（CE/CWB/CIDB 等） | 核实后统一为品牌事实口径，不把“可做/合作”写成“已认证” |
| `/en|/zh/markets/uae` | `certification_wording_check`（EN/ZH 均命中） | P0 核实后再扩写市场页 |
| `/en|/zh/steel-structure-quote`、`project-planning`、`resources`、`/zh/projects` 等 | `certification_wording_check` 命中（合计 38 页中的一部分） | 逐页区分“教育性引用标准（保留但加条件）”与“公司自我认证声明（需凭证或改写）”；不擅自全局替换法律/合规文本 |

## 5. 建议与门禁

1. **Schema 回归**：每次构建运行 `generate-faq-schema.mjs` 后，`npm run seo:check` + 抽查 5 个页面 JSON-LD（Organization/Breadcrumb/FAQPage/BlogPosting）是否有效、无重复/空 FAQ、无 Preview noindex 泄漏到生产构建。
2. **FAQ 格式统一**：静态 HTML 优先；问答与可见内容一致；不写“最好/最便宜/保证通过”等；FAQ 答案不新增未经证实数字。
3. **品牌实体核对**：下一批核对 Organization 的 `name/legalName/url/logo/contactPoint/sameAs` 与 `public/llms.txt`、about、页脚一致；发现不一致先记录再统一修改（需业务确认）。
4. **验证边界**：本轮只做本地 build 验证，未部署 Production、未推 main；Preview URL 是 `PUBLIC_IS_PREVIEW=true` 的构建，noindex 属预期，不应把 Preview 的 schema 数量当生产状态。