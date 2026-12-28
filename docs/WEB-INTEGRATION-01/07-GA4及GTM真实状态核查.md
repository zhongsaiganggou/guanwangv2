# 07 GA4 及 GTM 真实状态核查

- 核查日期：2026-12-25
- 对象：生产站 `https://zhongsai-steelstructure.com`；GA4 property `553028259`；Measurement ID `G-KHMJM1QRCT`；GTM 容器 `GTM-KTPL3HPN`
- 证据：`evidence/ga4-events-audit.json`、`evidence/build-inspect-integration.json`、生产公开 HTML/JS 只读抓取、源码 `src/layouts/BaseLayout.astro`、`src/components/Analytics.astro`、`src/designs/HomeV3.astro`、`src/scripts/configurator-track.js`、`src/pages/en/configurator.astro` 等
- 限制：本轮未对生产站点制造任何测试访问/点击（除公开静态资源只读抓取）；未修改任何 GTM / GA4 / 广告配置

## 1. 结论摘要

1. **“生产 GTM 未发布”的说法已过时**：生产公开 HTML 已加载容器 `GTM-KTPL3HPN`，公开容器 JS 显示为 live 容器（v4），内含 Google tag `G-KHMJM1QRCT` 与 `configurator_click` 事件标签；因此不能再说生产 GTM 没有发布。
2. **GTM 后台未发布草稿、Workspace 与 4 个自定义维度无法独立核验**：本轮没有 GTM Admin API 授权，也没有登录后台截图，故不对“后台是否还有未发布改动”“4 个自定义维度是否存在”做肯定或否定结论。
3. **`configurator_click` 在 GA4 近 7/28/90 天均为 0**：可能原因包括实际无点击、GTM 触发器/标签未触发、参数未映射到 GA4 自定义维度、或点击事件被增强型测量/拦截影响；现有数据不能区分。本轮没有在生产制造测试点击。
4. **发现生产内页可能重复加载 GA4（高风险待确认）**：`BaseLayout.astro` 同时注入 GTM 与 `<Analytics />` 的直接 gtag 初始化；而公开 GTM 容器又包含 GA4 `G-KHMJM1QRCT` 的 Google tag。内页可能同时由 GTM 与 gtag.js 各发一次 `page_view`，并存在事件重复计数的风险；首页 `HomeV3.astro` 只用 GTM，不含 `<Analytics />`，不受此双重配置影响。需要用 GTM 后台/Preview 验证后再做最小修复，本轮未改生产。
5. **GA4 与 D1 不一致已有实证**：12-20 的真实询盘没有对应 GA4 `generate_lead`，12-07 有；GA4 是前端行为数据，D1 是询盘真源。
6. **Direct 占比高（GROWTH-01 04 记录 79.3%）不能直接认定为机器人**，本轮不创建排除过滤器、不改归因模型、不删数据、不改广告主转化。

## 2. 生产 GTM / GA4 公开代码核实

| 项目 | 核实结果 | 依据 |
|---|---|---|
| GTM 容器 ID | `GTM-KTPL3HPN` 出现在生产公开 HTML | 生产公开 HTML 只读抓取 |
| 容器版本/状态 | 公开容器 JS 标识 v4，含 Google tag 与事件标签 | 公开容器 JS 只读抓取 |
| GA4 Google tag | `G-KHMJM1QRCT` | 容器 JS 与 `Analytics.astro` 生产逻辑一致 |
| `configurator_click` | 容器内存在相关标签/配置 | 容器 JS；事件参数名含 `source_page`、`entry_position`、`page_language`、`destination` |
| GTM 后台 Workspace、未发布变更、4 个自定义维度 | **未独立核验** | 无 GTM Admin API 授权；未登录后台 |
| GTM 生产配置变更 | 无 | 本轮未获授权且未操作 |

### 源码加载路径

- `src/components/Analytics.astro`（本轮未改）：按生产 hostname / 构建标志控制 `shouldLoadGa4`；Preview 构建不加载生产 GA4。
- `src/layouts/BaseLayout.astro`：注入 GTM 脚本，并渲染 `<Analytics />`（生产页直接 gtag，`anonymize_ip: true`、`send_page_view: true`）。
- `src/designs/HomeV3.astro`：只注入 GTM，没有 `<Analytics />`（首页不会双重直接加载）。
- `src/scripts/configurator-track.js`（及页面内联逻辑）：向 `dataLayer.push({ event: 'configurator_click', ... })`；部分代码通过 `window.trackEvent` 走 gtag。
- 构建审核（最终 Preview `a12e0404`）：EN/ZH 均 `gtmPresent=false`、`ga4MeasurementPresent=false`、`noindex=true`，Preview 与生产统计隔离成立。

## 3. GA4 事件审计（property 553028259）

数据文件：`evidence/ga4-events-audit.json`（生成 2026-12-25T14:15:51）。

| 事件 | 近 7 天 | 前 7 天 | 近 28 天 | 前 28 天 | 近 90 天 | 前 90 天 |
|---|---:|---:|---:|---:|---:|---:|
| `generate_lead` | 0 | 0 | 1 | 9 | 18 | 4 |
| `project_form_submit` | 0 | 0 | 1 | 9 | 18 | 2 |
| `project_form_start` | 0 | 0 | 20 | 71 | 174 | 37 |
| `form_start` | 8 | 1 | 13 | 31 | 77 | 42 |
| `form_submit` | 0 | 0 | 0 | 5 | 5 | 0 |
| `form_error` | 0 | 0 | 1 | 6 | 7 | 0 |
| `drawing_upload` | 0 | 0 | 1 | 7 | 8 | 0 |
| `configurator_click` | 0 | 0 | 0 | 0 | 0 | 0 |
| `wechat_click` | 0 | 1 | — | — | — | — |
| `whatsapp_click`（WA） | — | — | 17 | 20 | 50 | 0 |
| `wechat`（WX） | — | — | 15 | 23 | 38 | 0 |
| `email` | — | — | 7 | 2 | 11 | 0 |
| `phone` | — | — | — | 10 | 28 | 0 |
| `page_view` | 2,485 | 1,297 | 5,011 | 1,799 | 8,182 | 1,531 |
| `session_start` | 990 | 909 | 2,865 | 1,191 | 4,791 | 480 |

- 前 90 天 WA/WX/email/phone 全为 0 而近 90 天出现 nonzero，说明前期渠道点击事件埋点不完整；因此 GA4 不适合做长周期同口径趋势结论。
- `generate_lead` 与 D1：近 28 天 GA4 1 vs D1 真实 2；近 90 天 GA4 18 vs D1 真实 19；差距在不同窗口不稳定，且 12-20 的 D1 线索明确未进 GA4。
- `configurator_click` 全周期 0：不能据此判断设计台无点击；GA4 实时的 `page_view` 与 `session_start` 也不能单独证明是否重复计数（需看 GTM/gtag 双发的实际网络请求或 GA4 DebugView）。

## 4. 重复加载风险验证建议与最小修复方案（仅建议，未执行）

### 4.1 先取证据（不修改生产）

1. **申请 GTM Admin 只读权限**（或由业务负责人提供以下只读截图/导出）：
   - 容器 `GTM-KTPL3HPN` 当前 Workspace、Version 列表与当前发布版本；
   - 所有 Tags：GA4 Configuration / Google Tag（`G-KHMJM1QRCT`）、GA4 Event（`configurator_click` 等）及其 Trigger；
   - Data Layer Variables：`source_page`、`entry_position`、`page_language`（或 `language`）、`destination`；
   - GA4 自定义维度列表（确认 4 个事件参数维度是否已建、名称与 scope）。
2. **在不影响生产的前提下用 GTM Preview / Tag Assistant** 打开一个生产内页（如 `/en/about/`）与首页，查看：
   - 每个页面实际发出的 GA4 请求数量（`/g/collect`）与 `tid=G-KHMJM1QRCT`；
   - `page_view` 是否在一个页面加载中收到两次（区分 GTM 容器与 gtag.js 请求来源）；
   - 点击一次设计台 CTA 是否产生 `configurator_click` 到 GA4，参数是否带全。
3. 也可在 GA4 DebugView 中筛选 `G-KHMJM1QRCT` 观察同一 session 的事件重复情况（只读观察）。

### 4.2 根据核验结果二选一统一来源

- **方案 A（倾向，若 GTM 已完整配置 GA4 与转化事件）**：保留 GTM 作为唯一 GA4 配置来源，移除生产内页 `BaseLayout.astro` 对 `<Analytics />` 的直接 gtag 初始化（或让 `Analytics.astro` 在 GTM 已加载时不再加载 gtag），保留非生产/回退路径需显式开关。避免重复 `page_view` 与重复事件。
- **方案 B（若核验发现 GTM 只有部分配置、不建议大改时）**：反向保留直接 gtag 初始化，删除/暂停 GTM 中重复的 GA4 Google Tag 与重复事件标签；但需确认 GTM 中其他非 GA4 标签仍可保留。
- 两种方案都必须先在隔离 Preview 或 GTM Preview 中验证：每页 1 次 `page_view`、`generate_lead`/`project_form_submit` 不重复、`configurator_click` 按其真实触发规则上报、参数映射到 GA4 自定义维度、`anonymize_ip` 与隐私口径一致。
- 不得：重复创建现有标签/维度；把 `generate_lead` 等改为广告主转化主事件；改广告账户归因或投放设置；直接在生产调试制造虚假线索。
- 部署前需得到业务负责人批准；生产 GTM 发布/生产部署本轮不授权（见报告 14 发布计划）。

## 5. Direct 占比研究结论（与报告 02 一致）

- GROWTH-01 04 记录 Direct 2,301、占比 79.3%、参与率 11.6%；Organic Search 347、参与率 55%（口径以 GROWTH-01 04 为准）。
- 高 Direct + 低参与率可能有多种正常/技术原因：
  1. 广告或社媒链接未带 UTM / 参数被重写；
  2. WhatsApp、微信、邮件客户端内置浏览器打开站点时 referrer 丢失；
  3. 跨子域/域名跳转、referrer policy、隐私浏览器与拦截插件；
  4. 内部访问与验收访问混入（Preview 已确认不加载生产 GA4，但生产自身访问、书签、直接输入仍计 Direct）；
  5. 真正的直接访问/品牌回访或无效流量。
- 本轮无法用单一指标证明“机器人”或“作弊流量”；不建议添加排除过滤器或改归因，先核对 GTM 与 gtag 双发、UTM 规范与 GA4 内部流量过滤（后者也需负责人确认）。

## 6. 证据与待办

- 证据：`evidence/ga4-events-audit.json`、`evidence/build-inspect-integration.json`（Preview `gtmPresent=false`、`ga4MeasurementPresent=false`）、生产公开 HTML/JS 只读核对记录（本轮工具输出）。
- 待业务负责人：GTM 后台只读授权或截图核验、GA4 自定义维度确认、是否批准后续最小修复；在核验前不把 `configurator_click=0` 归因为“配置页无点击”，也不对 GA4 数据做营销结论承诺。