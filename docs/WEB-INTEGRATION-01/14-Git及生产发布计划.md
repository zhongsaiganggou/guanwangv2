# 14 Git 及生产发布计划

- 日期：2026-12-25
- 当前状态：**仅隔离 Preview，未 push main、未部署 Production、未改生产配置**
- 依据：本轮授权与最终门禁（见 `16-最终交付及剩余问题.md`）

## 1. Git 状态与提交拓扑

| 引用 | 提交 | 说明 |
|---|---|---|
| `origin/main` | `61a3af7` | 本轮未动；主仓 `D:\中赛钢构官网\zhongsai-website-v2` 未改 |
| 合并 DESIGN-02 | `ef9e27c` | `web-design-02` tip `7a3ecdd` 合入 |
| 合并 GROWTH-01 | `63495ea` | `feature/web-growth-01` tip `7e500a8` 合入 |
| 代码治理提交 | `d9c80b8` | 49 文件变更；统一推广分级/事实/SEO/Hero 性能 |
| 报告与证据 | 本地 docs 提交（feature 分支） | `docs/WEB-INTEGRATION-01/**`，不 push main；不夹带站点代码或临时文件 |

- 工作树：`D:\zhongsai-worktrees\web-integration-01`，分支 `feature/web-integration-01`。
- 隔离 Preview：`https://a12e0404.zhongsai-website-v2.pages.dev`（alias `https://feature-web-integration-01.zhongsai-website-v2.pages.dev`，Deployment ID `a12e0404-1795-4102-b63e-71c13e4f3247`）。
- 上一版集成 Preview：`80456a97-5781-4440-9fb4-6e033aa277b3`；DESIGN-02 对照 `0382c53a`；GROWTH-01 `59590205`；均未覆盖。
- Cloudflare Pages 项目：`zhongsai-website-v2`（account `9af6fa79254dc65458026924d8698775`）。截至本日部署列表最近记录：
  - Production 列表最新记录：`76684cc5-50d5-4e5f-a7e5-ca06dd20e882`（source `61a3af7`，`[CF-Pages-Skip]` 文档提交）；
  - 上一实际生产部署：`17f746a7-2d54-4616-9792-7a7c12442332`（source `662ebde`）。
  - **上线前必须重新核实当前真正承接生产域名的 canonical deployment**，不能把上述历史值当作永久回滚目标（见报告 15）。

## 2. 上线前仍需解除的条件（详见报告 16）

1. 业务负责人在最终 Preview 人工完成 1 次 Turnstile 表单测试并核对 Preview D1/R2 增量、生产零新增（报告 08）；
2. 业务负责人确认已审阅最终 Preview 并批准正式发布；确认证书原件/授权资料是否作为上线前后补办事宜、是否需要先补 GTM Admin 核验；
3. 重新核实生产环境配置：`PREVIEW_MODE` 与 `PUBLIC_IS_PREVIEW` 不为 true、生产 D1 `fadaebf1-1310-4512-9e8c-1cd415cf34eb` / R2 `zhongsai-lead-files` 绑定正确、`PUBLIC_GA_MEASUREMENT_ID` 生效（只读核对，**不修改生产环境变量**）；
4. 核对 `origin/main` 是否有新提交（尤其每日自动发文定时任务可能产生内容提交）、Cloudflare 是否有排队/进行中的 production build、是否启用 GitHub 自动构建；
5. 明确唯一发布执行人，禁止 GitHub 自动构建与 `wrangler pages deploy` 同时向 Production 写入。

## 3. 生产发布步骤（获批后执行）

### 3.1 冻结与基线核对

1. 通知相关自动化（自动发文/定时任务）在发布窗口暂停写入 main，或确认发布窗口内无新提交；记录当前 `origin/main`、`git status`、Cloudflare 生产部署 ID。
2. `git fetch origin`；确认待发布提交链：`61a3af7` → 合并 `ef9e27c` / `63495ea` → `d9c80b8`（+ docs commit 不改变站点）→ 集成合并提交（见 3.2）。
3. 只允许一个负责人执行生产部署；若 Cloudflare Pages 已开启 main 自动构建，则选择“推送 main 触发唯一一次构建”，不再手工 `wrangler pages deploy`；若走手工 wrangler，则先确认自动构建不会并发。

### 3.2 集成到 main 的 Git 操作（需单独获批，不在本轮）

- 推荐通过 PR/受保护分支流程把 `feature/web-integration-01` 合入 `main`，保留完整合并历史，不 force push、不重写 main 历史。
- 合并后重新在 `main` 上执行（生产标志，**不要带 `PUBLIC_IS_PREVIEW=true`**）：

```powershell
cd D:\中赛钢构官网\zhongsai-website-v2
git fetch origin
git checkout main
git pull --rebase --autostash origin main
npm ci
npm test
npm run build
npm run seo:check
```

- 生产环境构建审核预期与 Preview 不同：`noindex` 应为 false（公开页），GTM/GA4 生产标志应生效；核对 sitemap 374 个 URL、redirect 71、`SHADOWED_WRONG_TARGET` 0、EN CJK 检查 PASS、无意外 `Disallow: /`。具体检查以生产构建实际输出为准；如生产标志未生效，暂停上线，不改生产环境变量，先回报。

### 3.3 部署与上线后核验

1. 部署后记录新的 Production Deployment ID、时间、source commit，并核对生产域名响应。
2. 冒烟（只读、不制造测试线索）：
   - EN/ZH 首页、about、manufacturing-quality、contact、projects、configurator、quote、shipments、3 篇配对/补链文章均 200；canonical/hreflang/robots 正确；`/en/` 与 `/zh/` 不串语种；
   - `sitemap-index.xml` / `sitemap-0.xml` 200 且 `<loc>` 数与上线前一致（374）；redirect 抽查 302 目标正确；
   - Production HTML 含 GTM `GTM-KTPL3HPN` 与 GA4 配置，无 `noindex`（除既有应 noindex 页）；Preview 的 `noindex=true` / 无 GTM 不得出现在生产；
   - 关键 CTA/悬浮联系方式/移动底栏/设计台链接与配置页 200；
   - 联系页表单与 Turnstile 组件加载（不在生产随意提交测试线索；如需提交测试须业务批准并标记 `v2 qa test` 后由负责人核对生产 D1 增量并评估清理）。
3. 上线后 24–72 小时观察：Cloudflare Pages 构建/运行时错误、Functions 日志、D1 新增与 `test_record` 比例、R2 对象、webhook/WeCom 通知、GA4 Realtime 与 `generate_lead`、GSC 抓取异常；记录基线便于对比。
4. 若任一关键门禁失败或出现严重视觉/表单/SEO 事故，按报告 15 立即回滚。

## 4. 明确禁止事项（本轮及上线执行中）

- 禁止 force push / 重写 `origin/main` / 覆盖自动发文产生的合法提交；
- 禁止同时运行多次 Production 部署或绕过审批直接发布；
- 禁止修改生产 GTM、GA4、DNS、D1/R2 数据、环境变量（本轮均未授权）；
- 禁止修改 `design.zhongsai-steelstructure.com` 设计系统或第二官网；
- 禁止把 Preview 分支部署到 production 环境或把 `PUBLIC_IS_PREVIEW=true` 带入生产构建；
- 禁止把本报告里的历史 deployment ID 当作无需复核的当前生产版本。

## 5. 发布回执模板（上线后填写）

- 批准人 / 日期：
- `origin/main` 发布前/后提交：
- 集成合并提交 / 生产 Deployment ID：
- 构建/测试/seo:check 结果与日志路径：
- 上线后 200 检查 / canonical / hreflang / noindex / GTM / GA4 结果：
- D1/R2/webhook 上线后 24h 观察：
- 是否触发回滚（是/否，原因与目标 deployment）：