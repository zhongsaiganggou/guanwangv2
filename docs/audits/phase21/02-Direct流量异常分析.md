# 02 · Direct 流量异常分析

> 区间：2026-10-30 → 2026-11-26（28 天，GA4）。结论严格区分"有证据的异常信号"与"无法定性"。

## 1. Direct 总体

| 指标 | 当期 | 对比期 |
|---|---:|---:|
| 会话 | 849 | 399 |
| 占总会话 | **71.2%** | 56.4% |
| 参与率 | 16.73% | 33.33% |
| 平均每会话时长 | 9.0s | — |
| generate_lead 转化 | 1 | 7 |

全部 Direct 会话 source/medium 均为 `(direct)/(none)`。

## 2. 多维度下钻

### 浏览器
| 浏览器 | 会话 | 参与 | 平均时长 |
|---|---:|---:|---:|
| Chrome | 711 | 103 | 9.1s |
| Android Webview | 57 | 5 | 4.6s |
| Safari | 39 | 20 | 17.5s |
| (not set) | 17 | 0 | 0.0s |
| Safari (in-app) | 10 | 5 | 9.1s |
| Edge | 9 | 7 | 5.4s |

### 国家（前 10）
| 国家 | 会话 | 参与 | 平均时长 |
|---|---:|---:|---:|
| United States | 394 | 81 | 10.3s |
| China | 242 | 29 | 6.6s |
| Singapore | 102 | 1 | **0.1s** |
| Malaysia | 14 | 9 | 66.6s |
| Thailand | 10 | 4 | 17.1s |
| United Kingdom | 9 | 1 | 0.0s |
| Nigeria | 6 | 5 | 8.2s |
| UAE | 6 | 1 | 13.8s |

### 主要落地页
/en 128、/zh 47、/zh/resources 39、anchor-bolt 博客 23、/zh/agricultural 23（0.4s）、/zh/steel-structure-quote 23、MTC 博客 20、/zh/blog/steel-storage-silo 19（0.0s）。

## 3. Singapore 专项（重点核查对象）

| 维度 | 观察 |
|---|---|
| Direct 会话 | 102，仅 1 参与，平均 0.1s |
| 全渠道会话 | 124（Direct 102、google/organic 16、其余 referral/bing 等少量） |
| 浏览器 | Chrome 115 为主 |
| 设备 | desktop 115、mobile 9 |
| Region | 全部 (not set) |
| 落地页 | 高度分散在十几个页面，每页仅 2–9 会话，无单一集中页 |

## 4. 证据评估

### 支持"非真人 / 自动化 / 监控 / 异常客户端"的信号
- Singapore 102 会话平均 0.1s、参与率约 1%、桌面 Chrome、region not set、来源 direct/none、落地页分散。
- 浏览器标识 (not set) 的 17 个会话全部 0 互动。
- Direct 849 会话仅 1 转化，对比期 399 会话有 7 转化，效率显著下降。

### 支持"真实但无 referer 流量"的可能（不能据此判机器人）
- Android WebView（57）、Safari in-app（10）说明部分流量来自 App 内置浏览器，天然不带 referer。
- 直接输域名 / 书签 / 无 UTM 的 WhatsApp、名片、邮件链接，在桌面 Chrome 同样显示 direct/none。
- US / China 首页会话有一定时长，Malaysia 14 会话平均 66.6s、参与 9，属高质量真人。

## 5. 判定：INCONCLUSIVE（无法定性）

按任务书要求，**不仅凭国家、IP 位置或停留时间断定机器人流量**。当前缺少会话级 IP / UA 明细、服务端访问日志交叉、内部测试与监控任务清单，无法证实或排除自动化来源，故标记 **INCONCLUSIVE**。

## 6. 已知干扰项（与 01 号文档关联）

预览 *.pages.dev 与本地 dev 未做 GA4 隔离，测试浏览 / 点击会进入生产数据并可能归入 Direct。在隔离修复前，Direct 口径必须保留这一污染干扰，不能把异常全部归因于外部机器人。

## 7. 后续核查动作（不在本轮执行）
1. 先修复 Preview / 本地隔离（见 01），再观察 SG Direct 是否持续。
2. 核对服务端访问日志 / 监控 / 心跳任务，排查是否存在以 SG 节点发起的定时请求。
3. 对 WhatsApp / 名片 / 邮件等推广链接统一补 UTM，减少 (direct)/(none) 黑盒。
4. 拉长周期观察 SG Direct 的持续性与落地页分布。
5. 不删除、不回写任何原始数据。
