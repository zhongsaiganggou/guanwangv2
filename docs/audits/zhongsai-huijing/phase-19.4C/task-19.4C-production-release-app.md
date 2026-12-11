# ZHONGSAI PHASE 19.4-C
# PRODUCTION RELEASE — APPROVED

用户已批准 PHASE 19.4-B + 19.4-C 累计成果上线。

项目：
D:\zhongsai-website-v2

当前已验收Preview：
https://3ad1dc8f.zhongsai-website-v2.pages.dev

正式网站：
https://zhongsai-steelstructure.com/

==================================================
一、批准范围
==================================================

仅允许提交和发布以下四个页面对应的源码：

1. /en/manufacturing-quality/
2. /zh/manufacturing-quality/
3. /en/products/custom-engineering/
4. /zh/products/custom-engineering/

先从实际路由确认对应的4个 .astro 文件路径。

允许包含19.4-B和19.4-C在这4个文件中
已经通过验收的全部累计修改。

不得增加其他改动。

==================================================
二、发布前Git门禁
==================================================

当前报告中的本地HEAD：
1f2899e

但远端main尚未核对成功。

必须重新检查：

git status
git rev-parse HEAD
git diff
git ls-remote origin refs/heads/main

确认远端实际提交。

如果Git内存不足：

可尝试低资源参数或
使用隔离worktree检查远端。

不得强制Push。
不得覆盖远端新提交。
不得因为网络或内存失败跳过核对。

如果远端main已有新提交：

先确定新增提交内容。

使用安全的隔离工作区，
将本次4文件修改应用到最新main。

不得在包含用户未提交文件的工作区中
直接执行可能覆盖数据的rebase或reset。

如发生冲突，停止并报告。

==================================================
三、精确提交
==================================================

只暂存4个获批准的 .astro 文件。

禁止：

git add .
git add -A

不得包含：

.gitignore
docs/audits/
material-library/
截图
审计报告
其他临时文件
其他源码改动
构建副产物

提交前执行：

git diff --cached --name-status
git diff --cached

确认仅包含本次批准的4个文件。

推荐Commit Message：

feat(trust): improve manufacturing evidence and correct factory claims

完成Commit后记录SHA。

==================================================
四、Production构建
==================================================

确认使用Production构建口径。

不得带入：

PUBLIC_IS_PREVIEW=true

执行：

npm run build
npm run seo:check

要求：

- Build成功
- SEO检查PASS
- 0 dangling
- 0 wrong-target
- GA4/Meta生产代码不被Preview配置屏蔽
- 不新增未批准的路由或页面变更

确认生产构建内容与已验收Preview一致。

若重新构建结果与Preview出现重大差异，
停止部署。

==================================================
五、GitHub Push
==================================================

再次核实远端main没有新的冲突提交。

将批准的Commit推送至main。

禁止force push。

推送后记录：

- Commit SHA
- origin/main SHA
- GitHub Push结果

==================================================
六、Cloudflare Production部署
==================================================

首先确认项目现有部署模式。

检查GitHub Push是否已自动触发
Cloudflare Pages Production部署。

如果自动部署成功：

直接核实该Deployment，
不得重复手动部署。

如果现有项目使用手动Wrangler部署：

核实Cloudflare项目名称、
生产分支及构建目录后，
使用正式Production构建产物部署。

不得使用Preview dist。

不得修改：

D1
R2
环境变量
wrangler.toml
数据库Migration

记录：

Deployment ID
Production URL
实际发布SHA
发布时间

==================================================
七、Production真实验收
==================================================

检查：

/en/manufacturing-quality/
/zh/manufacturing-quality/
/en/products/custom-engineering/
/zh/products/custom-engineering/

四页必须全部HTTP 200。

重点：

1. 工厂权属中性文案正确
2. CE未核实数字已移除
3. 中英文内容对应
4. Manufacturing四图全部正常加载
5. 图片没有错误裁剪
6. 证据画廊顺序正确
7. 工序说明准确
8. CE能力卡响应式正确
9. CTA正常
10. 现有QuoteForm正常渲染
11. Canonical正确
12. hreflang正确
13. Schema保持正常
14. 生产GA4/Meta正常加载

实际浏览器检查：

Desktop 1440px
Tablet 768px
Mobile 390px

检查横向溢出和图片加载错误。

不得以HTTP 200代替视觉验收。

==================================================
八、最终工作区保护
==================================================

检查：

git status
git rev-parse HEAD
git rev-parse origin/main

确认：

GitHub与已部署版本一致。

原有未提交文件未删除、未覆盖。

docs/audits/
material-library/
.gitignore

等现有工作区资料保持原状。

==================================================
九、回滚
==================================================

发布前记录上一个Production Deployment ID。

如果出现严重页面错误：

优先通过Cloudflare Pages
恢复上一个已验证Production版本。

如需Git回滚，
只针对本次提交操作，
不得直接重置整个main分支。

注意避免将其他并行自动发文提交一起回滚。

==================================================
十、最终报告
==================================================

输出：

PHASE 19.4-C PRODUCTION RELEASE REPORT

1. Git Commit SHA
2. Push结果
3. Cloudflare Deployment ID
4. Production URL
5. 4个页面线上检查
6. 桌面/平板/手机验收
7. 图片加载结果
8. P0文案修正状态
9. SEO检查结果
10. GA4/Meta检查
11. 未提交文件保护情况
12. 遗留问题
13. 回滚方案

如果线上视觉验收未完成，
不得声称全面验收成功。

现在开始执行本次获批Production发布。