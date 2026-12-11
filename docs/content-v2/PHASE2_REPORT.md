# PHASE 2 报告：企业事实治理 + 国际标准知识库 + 工程证据体系

日期：2026-11-28　仓库：D:\zhongsai-website-v2　分支：main（HEAD 9ec7dc1）　Production：未改动、未部署

## 一、已完成并验证的工作
1. 重写 `COMPANY_FACTS_REGISTRY.json` 为 9 字段治理结构（字段名/中英表述/来源/证明/核验状态/公开许可/核验日期/涉及页面），JSON 校验通过。
2. 全站企业信息一致性核查：grep 联系方式、产能、认证、责任边界，产出 `CERTIFICATION_VERIFICATION.csv` 与 `COMPANY_INFORMATION_CONFLICTS.csv`。
3. 379 页口径核实：en 190 + zh 186（内容页 376 = 静态约 133 + 博客 243）+ 系统页 3（404、admin、oauth-callback）。静态 index.astro 实际 en 70 / zh 65（含动态 blog 路由）。
4. 标准优先级、证据完整度、方案增强、内容重复审计 4 份矩阵完成。
5. 本地 `npm run build`（379 页）与 `npm run seo:check`（sitemap/hreflang、redirect 均 PASS）。

## 二、已完成但尚未验证的工作
- 全部新增页面均为草稿，未进 src 路由，未做线上/移动端真机验证（详见 QA 报告）。
- 资质与项目参数因缺证明无法闭环，标记 PENDING/待补，未对外发布。

## 三、实际制作的标准知识页面草稿（中英，3 个）
- `drafts/standard-astm-steel-grades-draft.md`（ASTM A36/A572/A992，对应 GSC 真实词）
- `drafts/standard-aws-d11-welding-draft.md`（AWS D1.1，明确为焊接规范非认证）
- `drafts/standard-cidb-malaysia-hub-draft.md`（CIDB 枢纽，聚合现有 3 篇避免蚕食）

## 四、实际制作的案例与解决方案草稿
- 案例：`drafts/project-t2-case-draft.md`（T2 核查门禁 + 中英草稿，未转正式）。
- 方案：`drafts/solution-3-pilots-draft.md`（厂房/仓库/平台，参数三分类，中英）。

## 五、自动发文质量门禁真实运行状态
- 门禁规则已生效并用于本阶段全部产出；资质/真实项目/安全参数/企业事实变更强制专项审核，不自动发布。
- 本阶段未触发自动发文、未做新部署；运行证据见 `CONTENT_QUALITY_GATE_REPORT.md`。

## 六、Preview 地址及验收
- 现有隔离 Preview：https://t2-case-preview.zhongsai-website-v2.pages.dev（可访问，未上 Production）。
- 草稿无独立 Preview URL；本地构建与 SEO 检查通过，移动端三断点待转页面后验收。

## 七、需负责人提供的真实资料
完整清单见 `OWNER_REQUIRED_MATERIALS.md`（17 项），核心：营业执照、ISO9001/CIDB 等证书、场地/产能/用工证明、T2 的 CHS/4600t/Kingpost/授权、其余项目真实参数、WhatsApp 统一口径拍板。

## 八、尚未解决的风险
1. 资质认证（EN1090/CWB/ISO3834/ISO9001/CIDB）均无证明，存在误写为已认证的红线，已全部锁 PENDING。
2. T2 的 CHS 规格、4600t 口径、209 Kingpost、客户授权、竣工状态未决。
3. 两个 WhatsApp 号码（悬浮轮播 vs 页脚固定）口径未统一，未擅自替换。
4. src 下 5 个未提交改动为前序主线（19.5-B/21.1-R）遗留，本阶段未新增 src 改动。

## 九、Git 与 Production 状态
- 本阶段仅新增/更新 docs/content-v2 下文件；未改 URL/Canonical/301/hreflang/联系方式，未部署 Production，未 push。
- 工作区仍存前序未提交改动，保持原样。

## 十、下一阶段最值得执行的三个任务
1. 负责人补齐资质与 T2 证明材料，完成事实闭环并拍板 WhatsApp 口径。
2. 在独立分支将 3 个标准草稿转为实际中英页面，部署隔离 Preview，完成三断点/Schema/内链验收。
3. 同步将厂房/仓库/平台三方案草稿转页面并参数化，验证询盘路径与 GEO 首段直答。

## 十一、交付物清单（本阶段）
新增：CERTIFICATION_VERIFICATION、COMPANY_INFORMATION_CONFLICTS、STANDARD_PRIORITY_MATRIX、PROJECT_EVIDENCE_COMPLETENESS、SOLUTION_ENHANCEMENT_PLAN、CONTENT_DUPLICATION_AUDIT、CONTENT_QUALITY_GATE_REPORT、OWNER_REQUIRED_MATERIALS、PREVIEW_QA_REPORT、PHASE2_REPORT；更新：COMPANY_FACTS_REGISTRY；草稿 5 份。
