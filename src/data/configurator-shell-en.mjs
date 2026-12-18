// 由 configurator 源码 scripts/emit-shell-dict.mjs 从 DICT 生成，勿手改
// 用途：站内配置器页构建期按 lang 生成注入体，英文页首帧即为英文（不依赖 644KB bundle 到达）
export default {
  "brand.tag": {
    "zh": "参数化建筑设计 / Parametric Building Design",
    "en": "Parametric Building Design"
  },
  "brand.joint": {
    "zh": "参数化方案 · 3D / 图纸 / BOM 同源",
    "en": "Parametric scheme · 3D / drawings / BOM from one source"
  },
  "brand.warn": {
    "zh": "初步方案图 · 不得用于施工",
    "en": "Preliminary scheme only · not for construction"
  },
  "panel.open": {
    "zh": "参数设置",
    "en": "Parameters"
  },
  "panel.title": {
    "zh": "建筑参数",
    "en": "Building parameters"
  },
  "panel.close": {
    "zh": "收起参数",
    "en": "Hide parameters"
  },
  "panel.sub": {
    "zh": "改任一参数 → 3D / 图纸 / BOM 同源联动",
    "en": "Any change → 3D / drawings / BOM update from one source"
  },
  "panel.note": {
    "zh": "参数为几何输入，不含截面选型与结构计算；所有数量由统一 derive 层推导，3D 与图纸/BOM 只消费同一份结果。当前跨度复核提示阈值为 36 m，超过即提示须结构工程师复核。",
    "en": "Parameters are geometric inputs only — no section selection or structural calculation; every quantity is derived once in the unified derive layer and consumed by 3D, drawings and BOM. Span review threshold: 36 m — wider spans are flagged for structural engineer review."
  },
  "mode.build": {
    "zh": "建造演示",
    "en": "Build sequence"
  },
  "mode.explode": {
    "zh": "构件拆解",
    "en": "Exploded view"
  },
  "mode.inside": {
    "zh": "空间漫游",
    "en": "Walk inside"
  },
  "view.hero": {
    "zh": "透视总览",
    "en": "Perspective"
  },
  "view.front": {
    "zh": "正视",
    "en": "Front"
  },
  "view.plan": {
    "zh": "俯瞰",
    "en": "Top"
  },
  "vis.all": {
    "zh": "完整外观",
    "en": "Full"
  },
  "vis.frame": {
    "zh": "钢结构骨架",
    "en": "Steel frame"
  },
  "vis.envelope": {
    "zh": "围护系统",
    "en": "Envelope"
  },
  "fallback.title": {
    "zh": "当前环境不支持 WebGL，已切换图纸视图",
    "en": "WebGL unavailable — switched to drawing view"
  },
  "fallback.msg": {
    "zh": "3D 视图降级为 2D 图纸；参数、图纸与 BOM 仍由同一参数源驱动。",
    "en": "3D falls back to 2D drawings; parameters, drawings and BOM still come from the same source."
  },
  "stage.hint": {
    "zh": "拖拽旋转 · 滚轮缩放 · 点击构件查看",
    "en": "Drag to orbit · scroll to zoom · click a member"
  },
  "cons.title": {
    "zh": "同一参数源 · 三处一致",
    "en": "One source · three places"
  },
  "cons.sub": {
    "zh": "3D 构件 / 图纸派生 / BOM 行 逐项对照",
    "en": "3D members / drawing derivation / BOM rows, item by item"
  },
  "cons.item": {
    "zh": "项目",
    "en": "Item"
  },
  "cons.draw": {
    "zh": "图纸",
    "en": "Drawings"
  },
  "tab.drawings": {
    "zh": "8 类图纸",
    "en": "8 drawings"
  },
  "tab.bom": {
    "zh": "BOM",
    "en": "BOM"
  },
  "tab.derive": {
    "zh": "统一派生量",
    "en": "Unified derivation"
  },
  "tab.api": {
    "zh": "技术说明",
    "en": "Technical"
  },
  "cta.title": {
    "zh": "初步方案已生成，下一步可以这样走",
    "en": "Your preliminary scheme is ready — next steps"
  },
  "cta.sub": {
    "zh": "这是方案级初步资料，不用于施工与报审；复核与报价均由工程师人工确认，页面不给出任何价格。",
    "en": "This is scheme-level preliminary material, not for construction or permit submission. Review and pricing are confirmed by engineers; no price is shown on this page."
  },
  "cta.review": {
    "zh": "把这份初步方案交给工程师复核",
    "en": "Have this scheme reviewed by our engineers"
  },
  "cta.reviewHint": {
    "zh": "在下方导出 BOM CSV 或图纸 DXF，再在表单里上传",
    "en": "Export the BOM CSV or drawing DXF below, then upload it in the form"
  },
  "cta.quote": {
    "zh": "按这份清单询价",
    "en": "Request pricing from this list"
  },
  "cta.quoteHint": {
    "zh": "WhatsApp · 已预填当前尺寸",
    "en": "WhatsApp · current dimensions pre-filled"
  },
  "aria.panel": {
    "zh": "建筑参数",
    "en": "Building parameters"
  },
  "aria.mode": {
    "zh": "模式",
    "en": "Mode"
  },
  "aria.view": {
    "zh": "视角",
    "en": "View"
  },
  "aria.vis": {
    "zh": "显示",
    "en": "Display"
  },
  "aria.consistency": {
    "zh": "三处一致校验",
    "en": "Three-way consistency check"
  }
};
