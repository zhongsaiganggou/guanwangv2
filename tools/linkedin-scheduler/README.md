# LinkedIn 官方 API 预定时发布工具（支持 MP4 视频 + 图文）

> 走 LinkedIn 官方 REST API（Posts API + Videos API + Images API），零月费。
> 当前接入的是**阎喜政个人号**（`w_member_social`，`urn:li:person:LJUVyUssE-`）。
> 中赛钢构暂时没有 LinkedIn 公司主页，且当前账号被「工作场所验证」拦截无法新建公司主页 → 拿到公司主页后再建新应用并申请 Community Management API（`w_organization_social`）才能发到公司页。

## 0. 当前状态（2026-12-30）
- 开发者应用：`ZhongSai Steel Structure Publisher`（App ID `264695352`，Client ID `86k449hfrckgbk`），产品：Share on LinkedIn + Sign in with LinkedIn using OpenID Connect（openid / profile / w_member_social）。
- 回调地址：`http://localhost:8787/callback`（Auth 页已添加）；`.env.local` 保存 Client ID / Secret（已 gitignore）。
- `token.json`：2026-12-30 授权成功，**有效期 60 天（至 2027-02-28 左右）**，过期前重跑 `auth.mjs`。
- 排期：`schedule.json` 10 条 9:16 视频（2026-12-30 → 2027-01-08，每天 20:30 北京时间）；第 1 条 12-30 09:16 已发出，其余 pending。
- 自动调度：`daemon.mjs`（每 15 分钟跑一次 `publish.mjs`），由 `start-daemon.vbs` 隐藏启动，已写入 `HKCU\...\Run` 的 `ZhongSaiLinkedInScheduler` 实现登录后自启。
  - 注：`schtasks` 在这台机器报 Access denied（当前会话 Medium 完整性、非提权），所以不用计划任务，改用用户级 Run 启动项 + 常驻 node 进程。若某次重启后守护进程不在，可手动执行 `wscript start-daemon.vbs` 或 `run-publish.cmd`。
- **网络**：本机直连 `api.linkedin.com` 鉴权后会返回 451 Restricted Location；必须走本机代理 `127.0.0.1:10808`。Node 需要 `NODE_USE_ENV_PROXY=1` + `HTTP_PROXY/HTTPS_PROXY`（系统 Node v26.15.1 在 `C:\Program Files\nodejs\node.exe`）。
- **API 版本**：`LinkedIn-Version: 202610`（202505 已报 426 NONEXISTENT_VERSION；每月记得核对当前有效版本）。

## 1. 文件说明
| 文件 | 用途 |
| --- | --- |
| `auth.mjs` | 一次性 OAuth 授权：本地起 8787 回调换 token，写 `token.json` |
| `publish.mjs` | 读 `schedule.json`，到点的条目上传视频/图片并发帖，回写 `status/postUrn/publishedAt`（支持 `--dry-run`） |
| `daemon.mjs` | 每 15 分钟调用一次 `publish.mjs`，日志写 `logs/daemon.log` |
| `start-daemon.vbs` | 隐藏窗口启动 `daemon.mjs`（登录自启入口） |
| `run-publish.cmd` | 手动执行一次发布（等价于 daemon 的一次 tick） |
| `.env.local` | Client ID / Secret（gitignore，勿提交） |
| `token.json` | OAuth token（gitignore，勿提交） |
| `schedule.json` | 排期表（status: pending → published / failed） |
| `media/` | 待发视频（gitignore；源文件在 `E:\中赛\新筛选广告-成品\00_全量成品\`） |

## 2. 重新授权（token 约 60 天过期，或需要重新登录时）
```powershell
cd "D:\中赛钢构官网\zhongsai-website-v2\tools\linkedin-scheduler"
$env:HTTP_PROXY='http://127.0.0.1:10808'; $env:HTTPS_PROXY='http://127.0.0.1:10808'; $env:NODE_USE_ENV_PROXY='1'
node auth.mjs
```
它会在控制台打印授权链接并尝试用系统浏览器打开。**必须把链接放到已登录 LinkedIn 的内置浏览器里打开**：登录 → 点允许 → 回调 `localhost:8787/callback` 成功后生成 `token.json`。
（2026-12-30 经验：授权页会要求重新输密码，需本人操作。）

## 3. 新增排期
在 `schedule.json` 里追加一条：
```json
{
  "id": "li-d11-xxx",
  "scheduledAt": "2027-01-09T20:30:00+08:00",
  "mediaType": "video",
  "mediaPath": "./media/11-xxx.mp4",
  "mediaTitle": "Video title",
  "text": "英文正文…\n\n—\n\n中文正文…\n#Hashtags",
  "status": "pending"
}
```
- `mediaPath` 相对本目录；`mediaType` 为 `video` 或 `image`。
- 视频规格（Videos API）：MP4/MOV，3 秒–30 分钟，75KB–500MB。
- 文案口径：中英双语 + 官网 `https://zhongsai-steelstructure.com/` + WhatsApp `https://wa.me/8613192007378`；不得用绝对化承诺。
- 发布前可先 `node publish.mjs --dry-run` 检查到点条目。
- 失败条目 `status` 会变 `failed` 并带 `error`；修好后把 status 改回 `pending`。

## 4. 自动调度（当前已启用）
登录后自启：`HKCU\Software\Microsoft\Windows\CurrentVersion\Run` → `ZhongSaiLinkedInScheduler` = `wscript.exe "…\start-daemon.vbs"`。
- 确认守护进程在跑：`Get-CimInstance Win32_Process | ? CommandLine -match 'linkedin-scheduler\\daemon.mjs'`
- 看日志：`Get-Content logs\daemon.log -Tail 20`
- 重启守护进程：`Stop-Process` 旧的 then `wscript "…\start-daemon.vbs"`
- （若以后有管理员权限，也可以改回 Task Scheduler，但当前 `schtasks /Create` 报 Access denied。）

## 5. 技术备注
- `publish.mjs`：上传后 `finalizeUpload` → 轮询 `GET /rest/videos/{urn}` 直到 `status=AVAILABLE`（最多 10 分钟）才创建 post。
- Windows 中文路径：用 `fileURLToPath(import.meta.url)`（旧的 `new URL(...).pathname` 会变 %E4%B8%AD… 编码导致读不到文件，已修）。
- 直连 LinkedIn API 会 451 Restricted Location；本机必须带代理 env（见上）。
- 若未来要发公司页：需要公司主页（需账号能通过 LinkedIn 工作场所验证）→ 应用关联该公司页 → 申请 Community Management API → `w_organization_social`，届时新建应用并修改 `publish.mjs` 的 owner/author 为 `urn:li:organization:xxx`。