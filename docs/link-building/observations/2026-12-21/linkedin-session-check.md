# 2026-12-21 LinkedIn 会话与网络核验记录

- 执行环境：本机 Windows（PC-20260610MKQX），Chrome 已运行实例 pid 42784；PowerShell 7.6.4。
- 目的：周一 Tier B 补发前核验 LinkedIn 登录态与可达性，决定是否发布报价单双语帖。

## 1. Chrome 配置清单（Local State → profile.info_cache）

| 目录 | 显示名 |
|---|---|
| Default | 用户1 |
| Profile 1 | bo |
| Profile 2 | zhongsai.steel |
| Profile 3 | 玉兰 |
| Profile 6 | bo |

## 2. 登录态

| 配置 | 核验方式 | 结果 |
|---|---|---|
| 用户1（Default） | 打开 `https://www.linkedin.com/feed/` | 302 → `https://www.linkedin.com/uas/login?session_redirect=https%3A%2F%2Fwww.linkedin.com%2Ffeed%2F`，**未登录** |
| Profile 1（bo） | 复制 `Network\Cookies` 后 ASCII 检索 | 无 `linkedin`/`li_at` 记录，从未登录 |
| Profile 3（玉兰） | 同上 | 无 linkedin 记录 |
| Profile 6（bo） | 同上 | 无 linkedin 记录 |
| Profile 2（zhongsai.steel） | 启动后打开 `https://www.linkedin.com/feed/` | 窗口显示 `Error 400 (Bad Request)!!1`，未取得会话；其 Cookies 文件被运行中 Chrome 独占，未能复制读取 |

## 3. 网络层（curl.exe，桌面 UA）

| URL | 状态 | 说明 |
|---|---|---|
| `https://www.linkedin.com/feed/` | 451 → `https://www.linkedin.cn/incareer/home` | 地域拦截 |
| `https://www.linkedin.com/feed/update/urn:li:share:7538072081113169920/` | 302 → linkedin.cn | #39 帖未能回读 |
| `https://www.linkedin.com/in/喜政-阎-a55a19438/recent-activity/all/` | 999 | 反爬/拦截 |
| `https://lnkd.in/gZXupjDg` | 200 | #39 EN 短链存活 |
| `https://lnkd.in/gxjM_zm5` | 200 | #39 ZH 短链存活 |
| `https://lnkd.in/gDvKAeQ2` | 200 | WhatsApp 短链存活 |

## 4. 结论

- LinkedIn 发布不可行：登录态失效（主用配置被踢回登录页，其余配置无会话），且域名层出现 451/302 → linkedin.cn 的地域重定向。
- #39（2026-12-14）的 7 日存活回读**未取得**，不据此判定帖子失效；状态维持 12-15 的 24h 200 结论，短链仍 200。
- 恢复条件：本人在本机 Chrome 完成 LinkedIn 登录（账号密码 + 短信/邮箱 OTP），我方不代填凭据、不绕过验证。
