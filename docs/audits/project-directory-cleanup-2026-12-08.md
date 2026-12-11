# 中赛钢构官网项目目录盘点与治理方案

**盘点范围**：`D:\` 下全部 `zhongsai*` 目录  
**盘点方式**：只读检查；未删除、未移动、未移除 Worktree、未改分支、未部署生产  
**数据快照**：目录与 Git 状态以本次检查时的实际结果为准；最近目录写入时间为 2026-12-08 12:19（文件系统时间）  
**正式主仓**：`D:\zhongsai-website-v2`  
**GitHub 远程**：`https://zhongsaiganggou@github.com/zhongsaiganggou/guanwangv2.git`  
**Cloudflare 生产项目**：`zhongsai-website-v2`

---

## 一、结论摘要

1. D 盘实际存在 **15 个** `zhongsai*` 目录，不是最初列出的 14 个；多出的是 `D:\zhongsai-c11-clean`。
2. 15 个目录合计 **14,504,746,114 字节，约 13.51 GiB**，共 **128,172 个文件**。
3. `D:\zhongsai-website-v2` 是唯一正式主仓，当前 `main` / `origin/main` 均为 `2cafb5d`，**必须保留**。
4. `D:\zhongsai-phase23c11` 是当前唯一活跃开发工作区，C11 分支有 **3 个未合并提交**，**必须保护**。
5. `D:\zhongsai-c11-clean` **不是独立 clone**，`.git` 文件指向 C11 的 Worktree 元数据；3,225 个内容文件与 C11 逐项路径/字节大小一致，**没有发现独有文件**。它仍是 C11 的临时验证副本，暂不清理。
6. `zhongsai-phase23c9`、`zhongsai-phase23c-c8`、`zhongsai-phase23c`、`zhongsai-phase23`、`zhongsai-195b`、`zhongsai-195b-release`、`zhongsai-rc` 的 HEAD 都是 `main` 的祖先；这些目录没有未合并提交。但它们都有大量未提交文档、截图、审计证据或源码改动，**不能只凭“没有领先 main 的提交”删除**。
7. 只有 `zhongsai-phase23c11` 和 `zhongsai-c11-clean` 含 C11 的 3 个未合并提交；另有一个无工作区的本地分支 `wip/custom-page-image-replacement` 含 1 个未合并 WIP 提交，也不得删除。
8. 归档证据约 **1.26 GiB**；在保留主仓、C11、c11-clean 并完成归档后，其余目录回收预计释放 **约 7.39 GiB**；C11 完成后再回收 c11-clean，累计约 **8.10 GiB**。
9. 本轮**没有执行任何清理动作**。下面所有“建议清理”均为待确认清单。

---

## 二、判定口径

### 2.1 目录分类

| 分类 | 含义 | 本轮对应目录 |
|---|---|---|
| A | 正式主项目 | `zhongsai-website-v2` |
| B | 当前活跃开发工作区 | `zhongsai-phase23c11`；`zhongsai-c11-clean` 为 B/E 临时验证副本 |
| C | 已完成且已安全合并的历史工作区 | `zhongsai-phase23c9`、`zhongsai-phase23c-c8`、`zhongsai-rc` |
| D | 存在尚未保存成果的历史工作区 | `zhongsai-phase23c`、`zhongsai-phase23`、`zhongsai-195b`、`zhongsai-195b-release` |
| E | 临时构建、预览、测试目录 | 两个 `phase23-preview`、`phase23-scratch`、`195b-clone`、空的 `zhongsai` |
| F | 重要素材、审计报告、发布证据 | C8/C9/C10/C11/23-C/23 的 `docs`、`audits`、`delivery`、`screenshots`、设计素材、scratch 审计目录 |
| G | 用途尚未确认或结构异常 | `zhongsai-c11-clean`（用途待确认）、`zhongsai-195b-clone`（损坏骨架）、空的 `zhongsai` |

一个目录可能同时属于两类，例如 C9 既是 C，也包含 F 类证据。

### 2.2 检查方法

- `git worktree list`
- `git status --short -uall`
- `git remote -v`
- `git branch -avv`
- `git log --oneline`
- `git merge-base --is-ancestor`
- `git rev-list --left-right --count main...HEAD`
- 文件枚举、字节统计、目录间路径与大小比对
- Windows 计划任务查询、平台定时任务查询、运行中进程查询

本轮未做全量 SHA-256 校验；`c11-clean` 与 C11 只做了“路径 + 字节大小”全量比对，并对 `docs/tools/src/public` 做过重点核对。正式归档时应补 SHA-256 清单。

---

## 三、全部目录实际用途与占用

> 空间单位均为 GiB（1 GiB = 1024^3 字节），按 Windows 常见显示口径取两位小数。

| 目录 | 分类 | 实际用途 / 证据 | 占用 | 文件数 | 建议 |
|---|---|---:|---|---:|---:|---|
| `D:\zhongsai-website-v2` | A | 唯一正式主仓；Astro 官网；GitHub `main`；Cloudflare Production | 2.88 GiB | 32,462 | **保留，不移动** |
| `D:\zhongsai-phase23c11` | B/F | C11 Premium Interactive 活跃工作区；3 个独有提交；C11 源码、设计、视觉/视频证据 | 1.30 GiB | 15,526 | **保护，暂不清理** |
| `D:\zhongsai-c11-clean` | B/E/G | C11 的“干净副本”；`.git` 指向 C11 Worktree；3,225 个内容文件与 C11 路径/大小全一致；无独有文件 | 0.72 GiB | 3,226 | **暂缓；C11 完成后回收** |
| `D:\zhongsai-phase23c9` | C/F | C9 Motion / C10 Production 发布工作区；`ff01daf` 已在 main；15 份 C9 报告 + 1,514 个审计文件 + delivery | 1.55 GiB | 6,723 | **归档后移除 Worktree** |
| `D:\zhongsai-phase23c-c8` | C/F | C8.2 发布候选工作区；`9e369c8` 已在 main；9 份 C8 报告 + 161 个审计文件 | 1.61 GiB | 17,564 | **归档后移除 Worktree** |
| `D:\zhongsai-phase23c` | C/D/F | Phase 23-C Full UI 集成工作区；HEAD 已合并，但工作树有 54 个 tracked 改动 + 645 个未跟踪文件；20 份正式文档 + 569 个审计文件 | 1.25 GiB | 5,708 | **导出 patch + 归档后移除** |
| `D:\zhongsai-phase23` | D/F | Phase 23 设计 A/B/C/D 方案工作区；18 份审计报告、20 个设计源码、28 张设计素材；均未提交 | 1.02 GiB | 13,052 | **归档设计源码/素材后移除** |
| `D:\zhongsai-195b` | D/F | Phase 19.5-B 隔离 Preview/验收工作区；含最终验收与生产发布报告、9 张截图；2 个源码文件有内容差异 | 1.13 GiB | 15,692 | **归档 + unlock 后移除** |
| `D:\zhongsai-195b-release` | D/F | 19.5-B 发布验证工作区；同 detached `5e6e58f`；根目录 100 个证据文件（含 99.1 MB `dist.zip`） | 0.50 GiB | 1,719 | **归档非 dist 证据 + unlock 后移除** |
| `D:\zhongsai-rc` | C/E | Phase 21.1 隔离 Release Candidate；detached `5e6e58f`；工作树完全干净 | 1.12 GiB | 15,668 | **unlock 后直接移除** |
| `D:\zhongsai-phase23-scratch` | F/E | Phase 23 审计、截图、bench、PDF 缩略图临时目录；`audit` 180.5 MB、`shots23` 175.3 MB、`mods23` 19.8 MB、`bench` 16.8 MB、`pdfthumbs` 8.4 MB；`node_modules` 为指向 `zhongsai-phase23` 的 Junction | 0.39 GiB | 598 | **归档证据后回收；净释放≈0** |
| `D:\zhongsai-phase23-preview` | E | Phase 23 A/B/C 静态预览产物；无 `.git`；仅 `_astro/design/images` 与 `_headers/robots.txt` | 0.02 GiB | 63 | **确认后直接清理** |
| `D:\zhongsai-phase23-preview-d` | E/F | Phase 23 D 方案静态预览 + `design` 报告副本；无 `.git`；含 `.wrangler` 缓存 | 0.01 GiB | 152 | **核对文档为副本后清理** |
| `D:\zhongsai-195b-clone` | G/E | 未完成的 clone 骨架；只有 `.git` 19 个文件/27 KB；无 HEAD、无工作树、无 remote、有 `config.lock` | 0.00 GiB | 19 | **确认后清理** |
| `D:\zhongsai` | G/E | 空目录；无文件、无 `.git` | 0.00 GiB | 0 | **确认后清理** |

**合计：14,504,746,114 字节，约 13.51 GiB，128,172 个文件。**

---

## 四、Git 仓库、Worktree 与分支状态

### 4.1 主仓注册的 Worktree

`git -C D:\zhongsai-website-v2 worktree list` 当前返回 1 个主工作树 + 8 个 Worktree：

| 路径 | 分支 / HEAD | 状态 |
|---|---|---|
| `D:/zhongsai-website-v2` | `main` / `2cafb5d` | 主工作树 |
| `D:/zhongsai-195b` | detached `5e6e58f` | locked `initializing` |
| `D:/zhongsai-195b-release` | detached `5e6e58f` | locked `initializing` |
| `D:/zhongsai-phase23` | `phase23-design` / `6b28db4` | 正常 |
| `D:/zhongsai-phase23c` | `phase23c-full-ui` / `6b28db4` | 正常 |
| `D:/zhongsai-phase23c-c8` | `phase23c-c8-rc` / `9e369c8` | 正常 |
| `D:/zhongsai-phase23c11` | `phase23c11-premium-interactive` / `3dca640` | 正常，活跃 |
| `D:/zhongsai-phase23c9` | `phase23c9-motion` / `ff01daf` | 正常 |
| `D:/zhongsai-rc` | detached `5e6e58f` | locked `initializing` |

`D:\zhongsai-c11-clean` **不在上述 Worktree 列表中**。它的 `.git` 是一个 66 字节文本文件：

```text
gitdir: D:/zhongsai-website-v2/.git/worktrees/zhongsai-phase23c11
```

这说明它是 C11 工作树的“干净副本”，共享 C11 的 Worktree 元数据，不是独立 clone。  
`D:\zhongsai-195b-clone` 也不在 Worktree 列表中，并且 `git` 无法识别为仓库。

### 4.2 各目录 Git 状态

> “领先/落后”为 `main...HEAD` 的提交数，格式为 `领先 / 落后`。  
> “远程包含”指 `git branch -r --contains HEAD` 的结果。

| 目录 | 分支 / HEAD | 领先 / 落后 main | 远程是否包含 HEAD | 未合并提交 | 工作树变更数 |
|---|---|---|---:|---|---:|
| `zhongsai-website-v2` | `main` / `2cafb5d` | 0 / 0 | `origin/main` 是 | 无 | 538（未跟踪 513、未暂存 25、已暂存 0） |
| `zhongsai-phase23c11` | `phase23c11-premium-interactive` / `3dca640` | **3 / 5** | 否 | **3 个** | 285（未跟踪 276、未暂存 9） |
| `zhongsai-c11-clean` | 同上 / `3dca640` | **3 / 5** | 否 | 同 C11 的 3 个 | 285（与 C11 同步） |
| `zhongsai-phase23c9` | `phase23c9-motion` / `ff01daf` | 0 / 5 | `origin/main` 是 | 无 | 1,563（全部未跟踪） |
| `zhongsai-phase23c-c8` | `phase23c-c8-rc` / `9e369c8` | 0 / 14 | `origin/main` 是 | 无 | 2,442（未跟踪 2,430、已暂存 3、未暂存 9） |
| `zhongsai-phase23c` | `phase23c-full-ui` / `6b28db4` | 0 / 21 | `origin/main` 是 | 无 | 699（未跟踪 645、未暂存 54） |
| `zhongsai-phase23` | `phase23-design` / `6b28db4` | 0 / 21 | `origin/main` 是 | 无 | 93（全部未跟踪） |
| `zhongsai-195b` | detached `5e6e58f` | 0 / 54 | `origin/main` 是 | 无 | 14（未跟踪 11、未暂存 3） |
| `zhongsai-195b-release` | detached `5e6e58f` | 0 / 54 | `origin/main` 是 | 无 | 2（未暂存 2） |
| `zhongsai-rc` | detached `5e6e58f` | 0 / 54 | `origin/main` 是 | 无 | 0 |
| `zhongsai-195b-clone` | 无有效 HEAD | 无法计算 | 无 | 无 | 不是 Git 仓库 |

### 4.3 本地分支补充

主仓 `git branch -avv` 还显示两个不在当前 Worktree 中的本地分支，清理目录时不得误删：

| 分支 | HEAD | 与 main 关系 | 未合并提交 | 处置 |
|---|---|---|---|---|
| `phase-19.5-c` | `f2f0162` | 落后 53，HEAD 已在 main | 0 | 保留；本轮不动 |
| `wip/custom-page-image-replacement` | `95c2b22` | 领先 1 / 落后 284 | 1 个 WIP 提交 | **保留**；未获批准前不得删除 |

远程仓库当前只有 `main` 和 `preview-seo-phase4` 两个远程分支；`phase23c11` 没有 upstream，C11 的 3 个提交仅存在于本地。

### 4.4 未合并提交明细

只有 C11 分支存在未合并提交：

| Commit | 说明 |
|---|---|
| `fb730c1` | `feat(c11): premium interactive hero, project showcase and manufacturing experience` |
| `48d7c53` | `docs(c11): record candidate commit and release gate` |
| `3dca640` | `docs(c11): add delivery manifest and asset provenance` |

`wip/custom-page-image-replacement` 另有一个未合并 WIP 提交 `95c2b22`，但没有对应目录；建议保留分支，等待单独确认。

---

## 五、独有文件与未保存成果

> “独有”指不在 main 的 Git 历史中、且没有在本次盘点中确认存在于其他目录的成果。  
> 未跟踪文件不等于无价值，尤其审计截图和发布证据不能按普通临时文件处理。

### 5.1 C11：必须保护

- 工作区：`D:\zhongsai-phase23c11`
- 分支：`phase23c11-premium-interactive`
- HEAD：`3dca640`
- 3 个未合并提交；工作树另有 285 项变更：
  - `docs/` 264 项未跟踪变更；C11 的 `docs` 总量为 482 个文件/144.3 MB，含 `docs/phase23c11`、`docs/phase23c11-r1`、视觉矩阵、录屏、证据和 fixture；
  - `tools/` 12 项；
  - `src/` 8 个已修改文件；
  - `functions/_routes.js` 1 个修改文件（生成的 diff，不含实际内容变化）。
- C11 文档明确写明：**PREVIEW NOT PUBLISHED; PRODUCTION NOT AUTHORIZED**；R1 最终状态为 **PENDING PUBLIC PREVIEW**。
- 结论：C11 是当前唯一活跃开发成果，**不得清理、不得移动、不得覆盖**。

### 5.2 C11-clean：无独有文件，但用途需确认

- 3,225 个内容文件全部能在 C11 中找到，且相对路径和字节大小完全一致；没有缺失文件、没有大小差异。
- 无 `node_modules`、无 `dist`；根目录有 `dist.zip`、`build-final.log`、`build-preview.log` 等验证产物。
- `.git` 指向 C11 的 Worktree 元数据，**不是独立 clone**。
- 结论：它不是另一套源码，也没有独有文档；但可能是某个 AI/并行任务仍在使用的干净验证副本。**先保留，待 C11 完成且确认无进程占用后再回收。**

### 5.3 C9 / C10：发布证据必须归档

- 工作区：`D:\zhongsai-phase23c9`
- HEAD：`ff01daf`，已在 main 历史中；`phase23c9-motion` 是 `main` 的祖先，无未合并提交。
- 独有证据：
  - `docs/phase23c9/`：15 份官方报告，约 0.2 MB；
  - `docs/audits/`：1,514 个文件，533.5 MB；
  - `delivery/`：62 个文件，17.4 MB；
  - `tools/phase23c9/`：10 个工具文件。
- 发布事实：C10 报告记录 `ff01daf` 已推送 main、Production 部署 `7c5b7e61-7a28-4880-be16-8271dc958fab`，状态 **LIVE & VERIFIED**；当前 main 历史也确认 `ff01daf` 是其祖先。
- 结论：源码已在 Git 中；**文档/截图/发布证据必须先归档，再移除 Worktree**。不要保留整个 1.55 GiB 工作区作为“历史备份”。

### 5.4 C8：发布报告与审计证据必须归档

- 工作区：`D:\zhongsai-phase23c-c8`
- HEAD：`9e369c8`，已在 main；`phase23c-c8-rc` 无未合并提交。
- 独有证据：
  - `docs/phase23c8/`：9 份报告（编号 19–27）；
  - `docs/audits/`：161 个文件，25.7 MB；
- 另有 `dist-prod` 2,253 个生成文件、`dist` 2,250 个生成文件，均可重建。
- 结论：C8 是 C10 之前的发布候选/回滚基线；报告和审计证据归档后，工作区可回收。

### 5.5 Phase 23-C：有未提交源码，不能当纯历史目录

- 工作区：`D:\zhongsai-phase23c`
- HEAD：`6b28db4`，已在 main；但工作树有：
  - 54 个 tracked 文件改动（`git diff --stat`：54 files changed，453 insertions，971 deletions）；
  - 37 个已修改 `src`、9 个未跟踪 `src`；
  - 601 项 `docs` 变更（589 未跟踪、12 修改）；
  - 14 项 tools、2 项 functions、1 项 package、1 项 public。
- 独有文档：`docs/phase23c/` 20 份正式报告 + `docs/audits/` 569 个文件/239.9 MB。
- 结论：不能只因为 `6b28db4` 已在 main 就删除。必须先导出完整 patch、归档文档和未跟踪源码，再走正常 Worktree 移除。

### 5.6 Phase 23 设计：独有设计实验

- 工作区：`D:\zhongsai-phase23`
- HEAD：`6b28db4`，已在 main；但 93 项未跟踪文件全部是 Phase 23 设计成果：
  - `docs/audits/phase23/`：18 份审计/设计报告 + 27 个截图/资产；
  - `public/images/design/`：28 张设计素材，6.1 MB；
  - `src/designs/`、`src/pages/design/`、`src/styles/`：20 个设计页面/组件/样式文件；
  - `src/scripts/email-copy.js` 等。
- 结论：这是 A/B/C/D 四套首页方案的原始设计实验，**不能按临时目录删除**。应完整归档 `docs` + `public/images/design` + `src/designs` + `src/pages/design` + `src/styles`。

### 5.7 195b / 195b-release：发布验收证据

- `D:\zhongsai-195b`：
  - detached `5e6e58f`，main 的祖先；
  - `docs/PHASE19.5-B-FINAL-ACCEPTANCE.md`、`docs/PHASE19.5-B-PRODUCTION-RELEASE.md`；
  - `docs/screenshots/` 9 张截图；
  - `functions/_routes.js`、`src/components/ProjectDetailLayout.astro`、`src/data/projects-data.ts` 有未提交改动（2 个文件有实际内容差异：+237/−13）。
- `D:\zhongsai-195b-release`：
  - 同 detached `5e6e58f`；
  - 2 个源码文件修改（与 195b 相同的 release 改动）；
  - 根目录 100 个文件/111.7 MB，其中 `dist.zip` 99.1 MB（可重建），其余约 12.6 MB 为截图、CSV、表格脚本等证据；
  - `docs/` 152 个文件/1.2 MB。
- 结论：保留两份发布报告、截图和源码 patch；`dist.zip` 不需要归档。`195b` / `195b-release` 当前被 Git 标记 locked `initializing`，回收前必须先 `git worktree unlock`。

### 5.8 `zhongsai-rc`

- detached `5e6e58f`，main 的祖先；
- `git status` 为 0，工作树干净；
- 无独有文档/源码；`docs` 1.2 MB 与 main 的基础文档重复；
- 结论：C/E 类，可直接进入回收候选；因 locked，需先 unlock。

### 5.9 `phase23-scratch`

- 无 `.git`；
- 598 个文件，约 401 MiB；
- `audit/` 180.5 MB、`shots23/` 175.3 MB、`mods23/` 19.8 MB、`bench/` 16.8 MB、`pdfthumbs/` 8.4 MB；
- `node_modules` 是指向 `D:\zhongsai-phase23\node_modules` 的 Junction，不是独立依赖。
- 结论：属于 F 类证据，必须归档；由于归档体积与目录体积接近，**回收本身几乎不释放净空间**，不建议以“省空间”为目的删除。若 phase23 被回收，必须先处理该 Junction（否则形成悬空链接）。

### 5.10 主仓自身的未跟踪成果

主仓 `D:\zhongsai-website-v2` 当前有 538 项未提交变更：

- 未跟踪 513 项；
- 未暂存 25 项；
- 已暂存 0 项；
- 重点包括 `material-library/huijing-originals` 340 个文件/129.2 MB、`docs/` 143 个文件、`tools/` 28 个文件、`src/` 1 个文件、`jianshu-editor.png` 1 个文件。

这些不是旧工作区清理对象，而是**主仓自身待治理的未跟踪资产**。在清理旧目录时不得误删；后续应单独决定“纳入 Git / 移入归档 / 保持本地”。

---

## 六、必须保留的目录

| 目录 | 原因 | 保留期限 |
|---|---|---|
| `D:\zhongsai-website-v2` | 唯一正式主仓；本地定时任务、GSC、外链、构建脚本的固定路径 | 永久 |
| `D:\zhongsai-phase23c11` | C11 有 3 个未合并提交 + 285 项未提交成果；尚未发布 Preview/Production | 直至 C11 合并/发布完成并经确认 |
| `D:\zhongsai-c11-clean` | 当前无独有文件，但用途未确认，且与 C11 共享 Worktree 元数据 | 至少保留到 C11 完成；之后先于 C11 回收 |
| 各目录中的审计报告、发布报告、截图、设计素材 | 历史 SEO/工程/发布证据，不能由 Git 源码重建 | 先归档，后删除原工作区 |

**不能保留的旧工作区**：C9、C8、Phase 23-C、Phase 23、195b、195b-release、rc、两个 preview、scratch、195b-clone、空 `zhongsai`。它们应在归档/确认后回收，而不是继续作为完整网站副本长期保留。

---

## 七、建议归档清单

建议归档根目录：

```text
D:\zhongsai-archive\2026-12-08-pre-consolidation\
```

| 来源 | 归档内容 | 文件数 | 体积（MiB） | 归档理由 |
|---|---|---:|---:|---|
| `zhongsai-phase23c9\docs` | `docs/phase23c9` + `docs/audits` | 1,710 | 535.3 | C9/C10 发布、审计、回滚、截图证据 |
| `zhongsai-phase23c9\delivery` | `delivery/` | 62 | 17.4 | 发布交付清单/构建证据 |
| `zhongsai-phase23c-c8\docs` | `docs/phase23c8` + `docs/audits` | 350 | 27.3 | C8.2 发布候选与审计证据 |
| `zhongsai-phase23c\docs` | `docs/phase23c` + `docs/audits` | 749 | 241.3 | Phase 23-C 正式文档 + 569 个审计文件 |
| `zhongsai-phase23c` 源码 | `git diff` patch + 未跟踪 `src` 文件清单 | 54 tracked + 9 untracked | 约 1–5 | 防止未提交 UI 改动丢失 |
| `zhongsai-phase23\docs` | `docs/audits/phase23` 等 | 205 | 8.9 | 18 份设计审计/方案报告 |
| `zhongsai-phase23\public\images\design` | 28 张设计素材 | 28 | 6.1 | A/B/C/D 设计实验素材 |
| `zhongsai-phase23\src` | `src/designs`、`src/pages/design`、`src/styles`、`src/scripts` | 20 | 约 0.1 | 四套方案源码 |
| `zhongsai-195b\docs` | 最终验收、生产发布报告、截图 | 163 | 4.4 | 19.5-B 发布证据 |
| `zhongsai-195b-release\docs` | 发布文档 | 152 | 1.2 | 发布验证记录 |
| `zhongsai-195b-release` 根目录 | 除 `dist.zip` 外的截图/CSV/表格脚本 | 99 | 12.6 | 发布排查证据 |
| `zhongsai-phase23-scratch` | `audit`、`shots23`、`mods23`、`bench`、`pdfthumbs`、脚本 | 598 | 401.0 | 历史审计/截图/性能证据 |
| **合计（不含 C11）** |  | **约 4,199** | **约 1,255** | 约 1.26 GiB |

C11 的 `docs` 目录共 482 个文件/144.3 MiB，其中 `docs/phase23c11` 155 个、`docs/phase23c11-r1` 146 个，其余为 docs 下的其他文件；**本轮不归档、不移动**，保留在 C11 工作区；等 C11 合并/发布完成后再决定“并入主仓、归档或随 C11 一起回收”。

### 归档执行要求

1. 归档前生成 `manifest.csv`，至少包含：来源路径、归档目标、文件数、字节数、SHA-256（逐文件）。
2. 归档后逐项核对文件数和字节数；抽查图片/PDF/Markdown 可读性。
3. 归档目录不得包含 `.env`、`config.local.json`、`service-account.json` 等敏感配置。
4. 归档完成并在清单上签字/确认前，不删除原目录。
5. 归档不改变 Git 历史；源码 patch 应另行保存并验证可应用。

---

## 八、可安全清理候选（待确认）

> “净释放”= 目录当前占用 − 必须保留的归档体积。  
> 所有操作仍需用户确认；本轮未执行。

| 目录 | 当前占用 | 归档保留 | 预计净释放 | 前置条件 |
|---|---:|---:|---:|---|
| `zhongsai-phase23c9` | 1.55 GiB | 0.54 GiB | **1.01 GiB** | 归档 1,772 个证据文件并校验；`git worktree remove`（无 lock，正常移除） |
| `zhongsai-phase23c-c8` | 1.61 GiB | 0.03 GiB | **1.58 GiB** | 归档 350 个文档/审计文件；9 个源码改动导出 patch 后再移除 |
| `zhongsai-phase23c` | 1.25 GiB | 0.24 GiB | **1.01 GiB** | 归档 749 个文档 + patch；未跟踪 src 9 个文件先归档 |
| `zhongsai-phase23` | 1.02 GiB | 0.02 GiB | **1.01 GiB** | 归档 205 个 docs + 28 张设计素材 + 20 个源码文件 |
| `zhongsai-195b` | 1.13 GiB | 0.004 GiB | **1.12 GiB** | 归档 docs；先 `git worktree unlock`；关闭图片预览进程 |
| `zhongsai-195b-release` | 0.50 GiB | 0.014 GiB | **0.49 GiB** | 归档 docs + 非 dist 根目录证据；先 unlock；关闭 `verify-identity.png` 预览 |
| `zhongsai-rc` | 1.12 GiB | 0 | **1.12 GiB** | 工作树干净；先 `git worktree unlock`，再正常移除 |
| `zhongsai-phase23-preview` | 0.02 GiB | 0 | **0.02 GiB** | 确认仅为静态 A/B/C 预览；无源码/报告 |
| `zhongsai-phase23-preview-d` | 0.01 GiB | 0 | **0.01 GiB** | 先核对 `design` 报告与 phase23 文档一致；确认后清理 |
| `zhongsai-195b-clone` | 0.00003 GiB | 0 | **0.00003 GiB** | 确认仅为失败 clone 骨架；无 HEAD/remote/工作树 |
| `zhongsai` | 0 | 0 | **0** | 空目录，直接移除 |
| **小计（不含 c11-clean / scratch）** |  |  | **约 7.39 GiB** | 归档完成 + Worktree 正常回收 |
| `zhongsai-c11-clean` | 0.72 GiB | 0 | **0.72 GiB** | **仅在 C11 合并/发布完成、确认无进程占用后**；它是 C11 副本，必须先于 C11 回收 |
| `zhongsai-phase23-scratch` | 0.39 GiB | 0.39 GiB | **≈0** | 归档后回收；不建议为省空间单独删除；若 phase23 先删，先处理 Junction |
| **总计（含 c11-clean）** |  |  | **约 8.10 GiB** |  |

### 回收顺序建议

1. **先归档**：C9、C8、Phase 23-C、Phase 23、195b、195b-release、scratch。
2. **再回收无锁/干净对象**：C9、C8、Phase 23-C、Phase 23、previews、clone、空目录。
3. **处理 locked Worktree**：`195b`、`195b-release`、`rc` 先 unlock，再正常 remove；不得手工删除 `.git/worktrees` 注册目录。
4. **C11 完成后再回收 c11-clean**：因为 c11-clean 的 `.git` 指向 C11 的 Worktree 元数据；先删 c11-clean，再考虑 C11 自身的退出。
5. **最后复核**：`git worktree list` 应只剩主仓；`git status` 不得因清理出现新的 tracked 改动；磁盘占用与报告核对。

---

## 九、自动化脚本与路径依赖

### 9.1 本机 Windows 计划任务

本次查询本机 188 个计划任务，**没有发现**名称含 `ZhongSai` / `AutoPublisher` / `GrowthData` 的任务，也没有发现 Action 中引用 `zhongsai` 的计划任务。

仓库里存在安装脚本，但当前未注册：

- `D:\zhongsai-website-v2\tools\auto-publisher\install-scheduled-task.bat`
- `D:\zhongsai-website-v2\tools\google-growth-data\scripts\install-scheduled-task.bat`

这两个脚本都指向 `D:\zhongsai-website-v2`，不会依赖旧目录。

### 9.2 平台定时任务

当前 5 个平台定时任务中，与中赛直接相关的 3 个：

| 任务 | 运行环境 | 固定路径 / 依赖 | 是否受旧目录清理影响 |
|---|---|---|---|
| 中赛钢构云电脑自动发文 | 云电脑 | `/home/user/workspace/zhongsai/site`，独立 clone；`docs/CLOUD_AUTO_PUBLISH_TASK_v3.md` | **不受影响**；不依赖 D 盘旧目录 |
| 中赛钢构本地外链每日发布 | 本地电脑 | `D:\zhongsai-website-v2`；`docs/link-building/` | **不受影响**；只依赖主仓 |
| 中赛GSC周度SEO优化分析 | 本地电脑 | `D:\zhongsai-website-v2\tools\google-growth-data` | **不受影响**；只依赖主仓 |

另有 1 个已暂停的“询盘 48 小时无新线索告警”和 1 个已完成的 YouTube 补传任务，与本轮目录清理无关。

### 9.3 主仓内的路径依赖

| 文件 | 依赖 | 说明 |
|---|---|---|
| `scripts\fetch-playlist.ps1` | `D:\zhongsai-website-v2\src\data\playlist-videos.json` | 固定主仓路径 |
| `tools\auto-publisher\run-scheduled.bat` | `cd /d D:\zhongsai-website-v2` | 固定主仓路径 |
| `tools\google-growth-data\scripts\run-daily.bat` | `cd /d D:\zhongsai-website-v2\tools\google-growth-data` | 固定主仓路径 |
| `tools\qa\_purlin-verify.py` | `D:\zhongsai-purlin-verify\dist\...` | **该目录不存在**，属于过期 QA 脚本；不影响当前自动任务 |
| `docs\audits\phase21\...` | 文档正文引用 `D:\zhongsai-rc`、`D:\zhongsai-195b` | 历史审计记录，不是运行脚本；清理后路径会失效，需保留归档并标注历史 |

### 9.4 结论

- 旧目录没有被当前本地自动任务直接引用；移动/回收旧工作区不会破坏现有外链、GSC、云电脑发文任务。
- 仍必须保留 `D:\zhongsai-website-v2`，因为本地外链和 GSC 任务写死该路径。
- `D:\zhongsai-purlin-verify` 不存在，`tools/qa/_purlin-verify.py` 应单独标注为过期脚本；本轮不修改。

---

## 十、配置、凭证与运行中占用

### 10.1 本地配置 / 凭证

| 文件 | 所在位置 | 处理要求 |
|---|---|---|
| `.env` | 主仓、`zhongsai-195b` | 仅含 `PUBLIC_GA_MEASUREMENT_ID`（公开测量 ID），不是密钥；仍按环境文件管理 |
| `tools\auto-publisher\config.local.json` | 主仓 | 本地配置，已被 `.gitignore` 忽略；不得上传 GitHub，不得复制进归档包 |
| `tools\google-growth-data\config.local.json` | 主仓 | 本地配置，已被忽略；不得上传/打印 |
| `tools\google-growth-data\credentials\service-account.json` | 主仓 | GSC/GA4 服务账号凭证，已被忽略；**只在主仓保留，禁止进入归档或 GitHub** |

旧工作区没有发现上述 `config.local.json` / `service-account.json`。归档前应再次排除敏感文件。

### 10.2 Worktree 锁

`195b`、`195b-release`、`rc` 被标记为 locked `initializing`。这是历史初始化留下的锁，不是当前正在初始化。  
回收顺序必须是：

1. 归档/确认所有独有成果；
2. `git worktree unlock D:\zhongsai-195b` 等；
3. `git worktree remove D:\zhongsai-195b`（不加 `--force`）；
4. `git worktree prune` 复核。

不得手工删除 `.git/worktrees` 目录，否则会留下注册异常。

### 10.3 运行中进程

- 未发现其他 AI/构建/预览进程占用中赛目录。
- 检测到一个图片预览进程 `picpreview.exe`（PID 23792）正在打开 `D:\zhongsai-195b-release\verify-identity.png`。  
  这说明该目录可能正被人工查看；清理前请先关闭该预览窗口。
- `zhongsai-195b-clone\.git\config.lock` 是残留锁文件（0 KB，2026-11-28），但该目录不是有效 Git 仓库；随骨架一起处理，不影响主仓。

---

## 十一、最终统一目录结构

```text
D:\
├─ zhongsai-website-v2\                 # 唯一正式主仓（保留）
│  ├─ src\  public\  functions\  tools\  docs\
│  └─ .git\                             # GitHub main 的唯一版本中心
│
├─ zhongsai-worktrees\                  # 仅并行开发时创建（当前不存在）
│  └─ <任务编号>-<简短用途>\
│     ├─ ...工作树...
│     └─ REGISTRY.md                    # 工作区登记表
│
├─ zhongsai-archive\                    # 历史资料归档（当前不存在）
│  └─ 2026-12-08-pre-consolidation\
│     ├─ c9-c10-docs\
│     ├─ c8-docs\
│     ├─ phase23c-docs\
│     ├─ phase23-design\
│     ├─ 195b-release\
│     ├─ scratch-audit\
│     └─ manifest.csv
│
└─ （不再保留其他 zhongsai-* 完整网站副本）
```

**不要再创建**：`D:\zhongsai-*` 形式的第二阶段、第三阶段完整克隆。  
**普通任务**：在 `zhongsai-website-v2` 内开分支；**只有确实需要并行隔离**时才使用 `D:\zhongsai-worktrees`。

---

## 十二、未来工作区管理与回收规则

### 12.1 每个工作区必须登记

建议在 `D:\zhongsai-worktrees\REGISTRY.md` 维护：

| 字段 | 示例 |
|---|---|
| 任务编号 | `C12` / `SEO-2026-12` |
| 负责人 | 姓名或 Agent 标识 |
| 分支 | `phase23c12-...` |
| 基线 commit | `2cafb5d` |
| 创建日期 | `2026-12-08` |
| 用途 | 一句话说明 |
| 当前状态 | `active` / `review` / `merged` / `archived` |
| 回收条件 | 合并 + 归档 + 无进程 + 工作树 clean |

### 12.2 创建规则

1. 先 `git fetch origin`，从最新 `main` 创建分支。
2. 只有并行开发才 `git worktree add D:\zhongsai-worktrees\<task-id>-<purpose> <branch>`。
3. 创建后立即登记；禁止再出现 locked `initializing` 长期不处理。
4. 一个工作区只做一个任务；不要把多个阶段成果堆在同一个 Worktree。

### 12.3 回收检查

任务完成时必须逐项确认：

- [ ] 代码已提交并合并到 `main`，或已导出 patch 且确认不再需要。
- [ ] 审计报告、截图、发布证据已归档并校验 SHA-256。
- [ ] `git status --short -uall` 没有未确认的独有文件。
- [ ] `git worktree remove` 可正常执行（不加 `--force`）；如被锁，先 unlock。
- [ ] 归档清单记录了来源、目标、文件数、字节数、负责人、日期。
- [ ] 更新 `REGISTRY.md` 状态为 `archived` / `removed`。

### 12.4 禁止事项

- 禁止 `git reset --hard`、`git clean -fd`、`git push --force`。
- 禁止用 `Remove-Item -Force` / 直接删除目录来移除 Worktree。
- 禁止删除未合并分支、未提交源码、历史审计报告、品牌素材和发布证据。
- 禁止把 `.env`、`config.local.json`、`service-account.json` 复制到归档或 GitHub。
- 禁止把正式主仓移动到新路径；现有自动任务依赖 `D:\zhongsai-website-v2`。

---

## 十三、执行前确认清单

请确认以下事项后，才进入实际整理：

1. **保留主仓**：`D:\zhongsai-website-v2` 不动，GitHub/Cloudflare 生产配置不动。
2. **保护 C11**：`D:\zhongsai-phase23c11` 及 `phase23c11-premium-interactive` 分支保留，直至 C11 合并/发布完成。
3. **暂缓 c11-clean**：`D:\zhongsai-c11-clean` 先保留；C11 完成后再回收，且先于 C11 本身。
4. **归档范围**：确认 C9/C10、C8、Phase 23-C、Phase 23、195b、195b-release、scratch 的文档/截图/发布证据都要归档，不因“源码已在 Git”而丢弃。
5. **旧工作区回收**：确认 C9、C8、Phase 23-C、Phase 23、195b、195b-release、rc 不再作为独立工作区长期保留。
6. **临时目录**：确认两个 preview、`195b-clone`、空 `zhongsai` 可清理。
7. **分支**：本轮不删除任何分支；`wip/custom-page-image-replacement` 和 C11 分支尤其保留。
8. **敏感配置**：确认 `config.local.json`、`service-account.json` 只留在主仓，不进归档、不上 GitHub。
9. **人工占用**：清理 `195b-release` 前关闭正在查看 `verify-identity.png` 的图片预览窗口。
10. **执行方式**：确认后由我按“归档 → 校验 → unlock → 正常 worktree remove → 复核”的顺序执行，不使用强制删除。

---

## 十四、本次盘点的边界与限制

- 本轮为只读盘点；没有实际复制、归档、删除、移动、解锁或移除 Worktree。
- 目录大小按文件系统当前内容统计；NTFS 簇大小、硬链接、Junction 可能使资源管理器显示值与脚本统计值略有差异。
- `zhongsai-phase23-scratch\node_modules` 是指向 `zhongsai-phase23\node_modules` 的 Junction；统计时不应把它当作独立 136 MB 依赖。
- `c11-clean` 与 C11 的比对为全量路径 + 字节大小；正式清理前应补充 SHA-256 全量校验。
- 未读取/未打印任何密钥、Token、服务账号内容；只登记了文件名和大小。
- 历史文档中仍会出现 `D:\zhongsai-rc`、`D:\zhongsai-195b`、`D:\zhongsai-phase23c9` 等旧路径；这些是审计记录，不是当前自动任务依赖。回收后应在归档说明中标注“历史路径，已失效”，不要直接改写原始报告。
- `.git` 目录约 1.49 GiB，包含共享对象和 Worktree 元数据；移除工作区只释放工作区文件，不会自动缩小 `.git`。后续若要压缩 Git 仓库，需在确认所有分支/证据保留后再单独安排 `git gc`，本轮不执行。

---

## 十五、最终建议

**一句话方案**：保留 `D:\zhongsai-website-v2` 和 `D:\zhongsai-phase23c11`；把 C8/C9/C10/23-C/23/195b/scratch 的报告、截图、设计素材和源码 patch 集中归档到 `D:\zhongsai-archive\2026-12-08-pre-consolidation`；归档校验通过后，用正规 `git worktree unlock` + `git worktree remove` 回收旧工作区；C11 完成后再回收 `c11-clean`；从此不再创建完整网站副本作为阶段目录。

预计结果：

- 目录数量从 15 个收敛为 **1 个主仓 + 当前 C11 工作区 + 1 个归档根目录**；未来新工作区统一放入 `D:\zhongsai-worktrees`；
- 保留主仓 + C11 + 归档后，磁盘占用约 **5.4 GiB**；
- 相比当前 13.51 GiB，预计释放 **约 8.1 GiB**（含 c11-clean；不含 c11-clean 时约 7.4 GiB）；
- 不丢失 C8/C9/C10 发布证据、C11 活跃成果、Phase 23 设计素材和 195b 验收记录。

---

## 十六、实际执行结果（2026-12-09）

本轮已按批准方案执行“归档 → SHA-256 校验 → 正常 Worktree 回收 → 复核”。本报告原盘点结论保留，以下为实际结果。

### 1. 保留目录

- `D:\zhongsai-website-v2`：正式主仓，`main` / `origin/main` 仍为 `2cafb5d`，未移动。
- `D:\zhongsai-phase23c11`：C11 活跃工作区，分支 `phase23c11-premium-interactive`，HEAD `3dca640`；3 个独有提交 `fb730c1`、`48d7c53`、`3dca640` 完整保留，status 285 项未动。
- `D:\zhongsai-c11-clean`：按用户要求保留至 C11 正式发布验收后再回收；`.git` 仍指向 `D:/zhongsai-website-v2/.git/worktrees/zhongsai-phase23c11`。
- `D:\zhongsai-archive`：历史归档根。
- `D:\zhongsai-worktrees`：新建的长期临时 Worktree 根，仅放登记表，当前无新 Worktree。

### 2. 归档结果

归档根：`D:\zhongsai-archive\2026-12-08-pre-consolidation`。

- `manifest.csv`：4,269 条记录；`hashes.sha256`：4,269 行。
- 总字节：1,326,368,225（约 1.235 GiB）。
- 4,269 个归档路径全部存在，缺失 0；逐文件源/目标 SHA-256 比对无差异。
- 3 个 C8 认证图片从 HEAD 恢复后，`git hash-object` 与 Git blob SHA-1 完全匹配。
- 抽样 Markdown、PNG、JPG 均可读取。
- 未归档说明已写入 `08-no-archive\README.md`；`195b\public\images\optimized` 的 989 个文件与主仓逐路径 SHA-256 相同，未重复归档。

### 3. 已清理目录

以下目录已完成归档核验并移除：

- `D:\zhongsai-phase23c9`
- `D:\zhongsai-phase23c-c8`
- `D:\zhongsai-phase23c`
- `D:\zhongsai-phase23`
- `D:\zhongsai-195b`
- `D:\zhongsai-195b-release`
- `D:\zhongsai-rc`
- `D:\zhongsai-phase23-preview`
- `D:\zhongsai-phase23-preview-d`
- `D:\zhongsai-195b-clone`
- `D:\zhongsai`（空目录）
- `D:\zhongsai-phase23-scratch`

Worktree 回收使用 `git worktree unlock` + 正常 `git worktree remove`；未使用 `git worktree remove --force`、`git reset --hard`、`git clean -fd`。跟踪改动在归档后通过 `git restore` 还原；未跟踪文件逐项删除。`scratch` 归档前后均为 598 个非 `node_modules` 文件、420,508,370 字节，且无进程引用，确认后才回收。

### 4. 未能安全清理的目录

无。C11 与 `c11-clean` 属于按用户要求保留，不属于清理失败。

### 5. Git 与 Worktree 状态

- `git worktree list`：仅 `D:\zhongsai-website-v2`（main）和 `D:\zhongsai-phase23c11`（C11）。
- `.git\worktrees` 仅保留 `zhongsai-phase23c11` 元数据；`git worktree prune --dry-run` 无待清理项。
- 所有本地/远程分支均未删除；`phase23-design`、`phase23c-c8-rc`、`phase23c-full-ui`、`phase23c9-motion`、`phase-19.5-c`、`wip/custom-page-image-replacement` 均保留。
- `git fsck --no-progress --full` 退出码 0；仅有正常 dangling 对象，无引用损坏。
- 主仓 status 清理前 539 项；追加目录规则后 540 项，新增差异仅为 `PRODUCTION_RELEASE_RULES.md`，站点源码未新增变更。

### 6. 磁盘空间

- 清理前 D 盘可用：46,013,296,640 字节（42.853 GiB）。
- 清理后 D 盘可用：52,642,525,184 字节（49.027 GiB）。
- 实际释放：6,629,228,544 字节（6.174 GiB）。
- 原 15 个 `zhongsai*` 目录合计 14,504,746,114 字节（13.509 GiB）；归档 1,326,368,225 字节，C11 与 `c11-clean` 继续保留，因此释放量小于原目录总量。

### 7. 自动化与生产边界

- 未修改正式网站、GitHub main、Cloudflare Production、D1/R2、CRM、GA4、自动发文、Google 数据连接器或 Windows 定时任务。
- Windows 计划任务查询未发现引用旧工作区路径的任务；本地自动化仍只依赖主仓。
- 本机对 `https://www.zhongsaiganggou.com/` 的 HTTPS 检查因 DNS/SSL 失败，未能做线上 HTTP 复核；本轮没有对生产做任何写入。
- 未执行 GitHub push、Cloudflare 部署或远程分支操作。

### 8. 遗留说明

- C8 的 `diff-staged.patch` 反向检查受 Git 二进制删除补丁限制未通过；3 个完整图片已单独保存并通过 Git blob SHA-1 校验，不依赖该补丁恢复。
- C8、Phase 23-C 的 `diff-unstaged.patch` 需 `--ignore-whitespace` 反向校验（CRLF/LF 差异）；已在归档 README 说明。
- 目录管理规则已追加到 `PRODUCTION_RELEASE_RULES.md` 第 8 节，并在 `D:\zhongsai-worktrees\REGISTRY.md` 建立登记表；未新建重复的 PROJECT_CONTEXT 文档。
