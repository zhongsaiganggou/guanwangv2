# 04 · 中英文报价页 CRO 审计

> 审计对象：英文 src/pages/en/steel-structure-quote/index.astro、中文 src/pages/zh/steel-structure-quote/index.astro，均使用 QuoteFormLight。
> 本轮纯只读，不改任何字段规则与 CRM 映射。

## 1. 实际 URL 与路由

| 路径 | 实际行为 |
|---|---|
| /steel-structure-quote/ | 137 字节，302 重定向到 /en/steel-structure-quote/ |
| /en/steel-structure-quote/ | 英文报价页 |
| /zh/steel-structure-quote/ | 中文报价页 |

中英文页面结构完全对应，同用 QuoteFormLight，字段、文案、流程一致，**双语一致性良好**。

## 2. 首屏与表单位置
- 表单在 Hero 之后即出现（id="quote-form"），无需长滚动即可看到，位置较好；但首屏未内嵌表单。
- 信任声明（20+ 年 / 1000+ 项目 / 60+ 国 / EN1090 / CWB / CIDB）属营销口径，本轮不展开。

## 3. 明确 UX 障碍（按严重度）

### 障碍 1：文案承诺"上传图纸"，但页面无上传入口（最明确矛盾）
- 页面文案：英文 prepChecklist "Upload drawings if you have them"、process "Upload drawings or share..."；中文"有图纸直接上传""上传图纸"。
- 实际：QuoteFormLight **没有文件上传控件**，has_file 恒为 false，客户找不到上传入口。
- 影响：客户按提示找上传却找不到，产生挫败与放弃；这是文案与功能的直接冲突，应优先处理。

### 障碍 2：无"有图纸 / 无图纸"路径分流
- 主 QuoteForm 有 pathBtns（有图纸 / 无图纸），QuoteFormLight 无。
- 有完整图纸 / BOQ 的工程公司无法直接附资料，只能先提交文字，再转微信 / 邮件，增加往返。

### 障碍 3：微信必填，对无微信的海外业主是门槛
- wechat 字段 required + 提交时再校验（QuoteFormLight 354–360 行）；building_type 同样必填。
- 对习惯用 WhatsApp / Email 的海外业主，强制微信是真实门槛。
- **按任务书约束，本轮不得删除该规则、不改 CRM 字段映射**，仅记录并建议后续评估（如改为"微信 / WhatsApp / Email 至少填一项"）。

### 障碍 4：前端校验不完整，多一次往返
- 表单 novalidate 关闭原生校验；提交 JS 只校验 wechat，未在前端校验 building_type，依赖后端 VALIDATION_ERROR 返回，用户多一次网络往返，对应 form_error 可能上升。

### 障碍 5：移动端断点较粗
- 仅 768px 媒体查询使 form-row 转单列、max-width 500 自适应，无独立 390px 断点。
- 390 / 768 / 1440 真机视觉本轮未验证，需在 Preview 阶段真机核验（静态 CSS 分析未见明显溢出，但不能替代真机）。

## 4. 有图纸 / 无图纸客户引导评估
- 无图纸客户：可直接填文字需求，路径基本顺畅。
- 有图纸客户：**引导不合理**——文案引导上传，实际无入口，且无路径分流，是当前最影响高价值工程客户的环节。

## 5. 建议（先出方案，批准后在隔离 Preview 实施）
1. 二选一消除矛盾：要么在 QuoteFormLight 增加文件上传控件并接 has_file / drawing_upload；要么删除"上传图纸"文案，改为"提交后通过 WhatsApp / 邮件发送图纸"。
2. 引入有图纸 / 无图纸路径分流（与主 QuoteForm 对齐），有图纸客户直接附文件。
3. 补齐 building_type 前端校验，减少无效往返。
4. 评估微信必填的替代方案（多渠道至少填一项），需同步 CRM 映射，单独立项。
5. 增加 390px 断点并在 Preview 真机验收中英双语。

## 6. 边界
本轮仅静态审计与出方案，未修改报价页 / 表单组件，未改字段规则与 CRM 映射，未 Git 操作、未部署。
