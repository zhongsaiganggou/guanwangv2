# 05 GSC 搜索表现分析

日期：2026-12-25　数据源：`evidence/data-{7d,28d,90d}/gsc-latest.json`、`evidence/data-summary-2026-12-25.json`、query-page 明细 `tools/google-growth-data/reports/gsc-query-page-2026-12-14.json`（926 行）

## 1. 周期概览

| 窗口 | Clicks | Impressions | 前周期 Clicks / Imp | 变化 |
|---|---:|---:|---|---|
| 7d（12-17→12-23） | 34 | 6,826 | 43 / 5,376 | 点击 -20.9%，曝光 +27.0% |
| 28d（11-26→12-23） | 153 | 25,759 | 133 / 17,697 | 点击 +15.0%，曝光 +45.6% |
| 90d（09-25→12-23） | 376 | 50,565 | 42 / 3,786 | 曝光大幅增长，点击基数仍低 |

- 28d CTR 仅 0.59%（153/25,759），说明大量曝光未转化为点击：标题/摘要吸引力、排名位置与查询意图匹配是核心问题。
- 28d 曝光最高的国家/地区：US 7,925（19 clicks，均位 16.4）、India 1,680（18，9.9）、Singapore 986（5，34.1）、Malaysia 898（21，11.5）、China 840（14，8.0）、Hong Kong 472（5，8.4）、Australia 428（4，12.7）、UAE 375（3，15.5）、Taiwan 310（5，7.5）、Japan 226（4，7.8）。US 曝光大但 CTR 0.24%、均位 16.4，说明英文技术内容有曝光但未进前列且摘要不够强。
- 28d 点击最高的页面：conveyor gallery 14 clicks/787 imp（均位 7.3）、anchor bolt installation guide 14/2176（10.0）、`/zh/` 12/88（5.8）、CIDB COA 10/417（5.7）、temporary bracing 6/237（5.5）、mill test certificate 5/600（26.2）、automated warehouse 4/53（14.2）、partition walls 4/199（17.0）。

## 2. 28d 高曝光低点击页面（CTR 优化池）

| 页面 | Impressions | Clicks | CTR | 均位 | 机会判断 |
|---|---:|---:|---:|---:|---|
| `/en/blog/steel-structure-anchor-bolt-installation-guide` | 2176 | 14 | 0.64% | 10.0 | 本轮已优化 title/meta、首段短答案；有 setting out/grouting/图片意图 |
| `/en/blog/steel-structure-erection-marks-guide` | 905 | 2 | 0.22% | 22.8 | 标题/meta 与安装编号实操意图需强化 |
| `/en/blog/steel-storage-silo-guide` | 843 | 0 | 0% | 27.7 | 高曝光零点击，需重写标题/摘要并核对 silo 词覆盖 |
| `/en/blog/conveyor-gallery-steel-structure-design` | 787 | 14 | 1.78% | 7.3 | 表现较好，opportunity 词 “conveyor gallery” 67 imp/0 click 排 6.6 |
| `/zh/blog/steel-warehouse-cost-guide` | 706 | 2 | 0.28% | 6.9 | 中文造价词进前 10 但点击弱，查价格类意图与 SERP 竞争 |
| `/zh/blog/gangjiegou-changfang-zaojia-zhinan` | 663 | 0 | 0% | 7.1 | 同样高曝光零点击，与上一页需做蚕食/差异化检查（见 07） |
| `/en/blog/steel-structure-detailing-shop-drawings-guide` | 619 | 0 | 0% | 70.1 | 排位极低但曝光大，需判断是泛曝光还是可提升长尾 |
| `/zh/blog/steel-grades-explained-q235-q345` | 619 | 0 | 0% | 6.8 | 中文材质词排位好却零点击，优先改标题/meta 与表格摘要 |
| `/en/blog/steel-structure-mill-test-certificate-guide` | 600 | 5 | 0.83% | 26.2 | 证书类查询，需核对合规口径与 CTE 摘要 |
| `/en/blog/steel-structure-corrosion-protection-coating-guide` | 584 | 0 | 0% | 31.9 | 涂层体系内容有曝光无点击 |
| `/en/blog/steel-structure-ndt-testing` | 505 | 0 | 0% | 35.5 | NDT 词偏专业，需强化检测类型/标准边界与摘要 |
| `/en/blog/purlin-selection-c-vs-z` | 470 | 0 | 0% | 57.2 | 排位靠后，先做内容更新/内链或暂缓 |
| `/en/blog/cidb-coa-imported-steel-structures` | 417 | 10 | 2.40% | 5.7 | 马来 CIDB 方向表现好，可扩展系列（见 12） |
| `/en/blog/steel-structure-temporary-bracing-guide` | 237 | 6 | 2.53% | 5.5 | 表现稳定，按“已验证主题”优先扩展 |

## 3. 28d 机会词（4–20 名，零/低点击）

- **4–10 名（30 个 query）**：`conveyor gallery` 67 imp/pos 6.6、`conveyor gallery structure` 32/5.3、`anchor bolt setting` 26/4.6、`吊车梁` 20/5.8、`guxin steel structures safety standards` 19/7.5、`bolt setting out` 17/7.8、`datacenter steel` 14/9.8、`筒仓` 14/8.4、`temporary bracing` 13/7.4、`bulk material storage silo design standards` 12/6.8、`storage silo steel` 12/9.3、`conveyor trestle` 11/8.6、`檩条` 11/7.0、`portal frame vs box beam for clearspan buildings` 10/6.7、`logistics storage steel warehouse` 9/7.2。
- **11–20 名（30 个 query）**：`steel storage silos` 24/19.2、`china steel structure for mining equipment` 21/15.8、`industrial steel structure for mining equipment` 17/16.8、`conveyor galleries` 16/10.3、`roof cladding systems` 16/11.8、`steel structure for mining equipment supplier` 16/14.1、`steel and concrete design` 15/12.2、`steel partition walls` 15/19.2、`steel structure workshop manufacturer` 8/18.0、`difference between portal frame and truss` 7/14.4、`ndt testing of ferrous parts` 7/18.4。
- 完整 88 个机会词及对应页面已落 `assets/keyword-library-2026-12-25.csv`。

## 4. 归因与行动

1. **CTR 优先**：锚栓指南本轮改标题为 `Anchor Bolt Installation: Setting Out, Grouting & Tolerances`、meta 加入 setting out/pre-pour/base plate grouting；发布后 24h/7–14d 观测 CTR 与均位，不改 URL。
2. **conveyor gallery 系列**：已有 787 imp/14 clicks/7.3 位；补“conveyor gallery structure / trestle”二级标题、结构选型表、与 mining/industrial 方案页内链，不必新建重复页。
3. **中文造价词**：`/zh/blog/steel-warehouse-cost-guide` 与 `gangjiegou-changfang-zaojia-zhinan` 同排 6–7 位且均低 CTR，先做 07 报告的意图分工（仓库造价 vs 厂房造价），避免相互蚕食。
4. **高曝光零点击专业词**：silo、coating、NDT、purlin 等先查 SERP 意图和摘要是否答非所问，再决定重写/合并/降权内链，不盲目新增。
5. **国家机会**：US 曝光最大但均位 16.4；先把英文技术文章的首答、表格、FAQ、内链做扎实（GEO/AEO 也受益），再考虑国别落地页；马来、印度、新加坡已有点击，可扩展 CIDB/进口/施工内容系列。