# 10 · Turnstile 最小修复报告

> 任务：PHASE 21.1-R（TURNSTILE FIX + GA4 ISOLATION RELEASE CANDIDATE）。本报告记录 Turnstile 无效 `size` 参数的根因、最小修复方案、官方依据与验证结果。修复严格遵循最小改动原则：不改变验证模式、不关闭验证、不弱化服务端强制校验。

## 1. 缺陷描述

`src/components/TurnstileWidget.astro` 在显式渲染（`api.js?render=explicit` + `turnstile.render()`）时传入了非法参数：

```js
const widgetId = window.turnstile.render(widget, {
  sitekey,
  theme: 'light',
  size: 'invisible',   // 非法值
  // ...
});
```

真实浏览器在所有引用该组件的页面控制台报错：

```
TurnstileError: Invalid value for parameter "size" ... got "invisible"
```

该缺陷在基线 `724ed48` 已存在，并非 GA4 隔离改动引入；它是 09 验收报告给出 NOT READY 的唯一原因。

## 2. 根因分析

依据 Cloudflare 官方文档：

- 客户端 `size` 参数仅接受三个值：
  - `normal`：固定 300 × 65 px；
  - `flexible`：宽度 100%（最小 300 px）、高度 65 px，响应式；
  - `compact`：150 × 140 px。
- **Invisible 是在 Cloudflare 仪表盘按 widget 配置的验证模式（mode），不是 `size` 的合法取值**。真正的 invisible widget 无任何视觉足迹，并需在提交时由代码主动调用 `turnstile.execute()` 触发。
- `size` 仅适用于 Managed / Non-Interactive 这类可见控件。

## 3. 修复前的真实运行模式

修复前组件实际是**可见的 Managed / Non-Interactive 控件**，证据：

1. 存在可见容器 `.cf-turnstile`，CSS 最小高度 65 px；
2. 组件未传 `appearance` / `execution`，使用默认值（`appearance=always`、`execution=render`），即 `render()` 后自动执行验证；
3. `render()` 成功后经 callback 自动把 token 写入 `.cf-turnstile` 的 `data-token`、表单的 `data-turnstile-token` 及隐藏域 `cf-turnstile-response`；
4. 组件初始化路径本身不调用 `turnstile.execute()`（`QuoteFormLight` 仅在提交时若隐藏域为空才把 `execute` 作为兜底取 token 的手段）。

因此当前交互本就是“渲染即自动验证、可见”，并非 invisible 模式。错误仅在于给一个可见控件传了名为 invisible 的非法 `size`。

## 4. 最小修复方案

仅将非法值改为合法的 `flexible`，其余 callback / error-callback / expired-callback / theme 全部保持不变：

```js
const widgetId = window.turnstile.render(widget, {
  sitekey,
  theme: 'light',
  // Visible Managed/Non-Interactive widget. Valid size values are
  // normal/flexible/compact; 'invisible' is a widget mode (dashboard),
  // not a size, and previously threw a console error. 'flexible' fills
  // the 100%-width container and keeps the existing auto-challenge
  // behavior (execution defaults to render, appearance to always).
  size: 'flexible',
  // ...其余逻辑不变
});
```

选择 `flexible` 而非 `normal` 的原因：容器为 100% 宽度响应式布局，`flexible` 能随容器自适应，且 65 px 高度与现有 CSS 完全一致，视觉与交互零变化。

## 5. 明确未做的事（安全边界）

- 未改为 invisible 模式，未改动仪表盘 widget 配置；
- 未传 `appearance: 'execute'`，未改变“渲染即自动验证”的既有行为；
- 未关闭、跳过或绕过 Turnstile；
- 未改动服务端 `functions/api/project-inquiry.js` 的强制校验逻辑；
- 未把 `TURNSTILE_SECRET_KEY` 等任何密钥写入客户端；
- 未改动表单字段、提交流程与其他组件。

## 6. 验证结果

在独立 Preview（分支 `phase21-rc`，基线 `b560e4f` + 批准改动）真实浏览器验证：

| 验证项 | 结果 |
|---|---|
| 控制台 Turnstile / size 错误 | 0 条 |
| 全部控制台错误（干净重载后） | 0 条 |
| Turnstile 可见控件 | 正常渲染，iframe 存在 |
| 自动生成 token | 成功，长度 816 字符 |
| token 同步到表单 / 隐藏域 | 成功 |
| 1440 / 768 / 390 三断点 | 控件自适应，均无横向溢出 |
| 无 token 直接 POST 服务端 | HTTP 400 `TURNSTILE_MISSING`，写库前拦截 |
| 是否产生测试数据 | 否，未写入 D1 / CRM / 真实线索 |

## 7. 影响面与回滚

- 影响面：仅 `src/components/TurnstileWidget.astro` 一个参数值，作用于所有引用该组件的表单页面；不影响数据层、API、SEO 与其他脚本。
- 回滚：将该文件 `size: 'flexible'` 改回即可（但会恢复控制台报错，不建议）；亦可删除独立 Preview 部署，生产站全程运行基线版本，未受影响。

## 8. 结论

缺陷已用最小、可逆、符合官方规范的方式修复，验证模式与安全强度保持不变，原控制台错误消除，Turnstile 全流程工作正常。该修复满足发布候选的安全要求。
