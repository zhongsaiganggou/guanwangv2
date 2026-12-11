# ZHONGSAI PHASE 19.4-C FINAL ACCEPTANCE
# 最终内容、视觉与生产发布范围核查

当前Preview：
https://6df3d56b.zhongsai-website-v2.pages.dev

项目：
D:\zhongsai-website-v2

本轮目标：
完成19.4-C最后一轮发布前验收。
修正明确的P0事实表述问题。
不得扩大页面改造范围。

一、首先读取

docs/audits/zhongsai-huijing/phase-19.4C/

重点：

19 图文上下文映射
20 页面布局分析
21 中赛复刻改造矩阵
22 Manufacturing实际改造记录
24 Preview验收报告
huijing-to-zhongsai-comparison.html

同时读取19.4-B遗留问题记录。

二、原站与新站逐模块比较

针对Manufacturing中英文页面：

1. 查看汇景原页面真实截图。
2. 查看中赛原页面截图。
3. 查看中赛最新Preview截图。
4. 对照所用Asset_ID。
5. 对照原始图片旁边的标题、说明和技术描述。
6. 判断新图片是否真正对应新文案。
7. 判断是否提升客户对制造能力的理解。
8. 判断是否出现信息重复或无效堆砌。

对每个改造模块给出：

KEEP / IMPROVE / REVERT

如现有设计已经合理，不要为追求改动数量继续重构。

三、P0事实问题

检查Custom Engineering中英文页面。

定位：

100,000 tons / 10万吨
300+ workers / 300+工人

如果证据状态仍为未核实，
制作不含具体数字的中性替代文案。

仅允许修改对应文案。
不能修改Title、Meta、URL、Schema或其他功能。

同时核查：

Own factory
自有工厂
Wholly owned
其他未经证实的权属说法

注意：
“生产基地”本身不必一律删除，
应结合上下文判断是否暗示未经证实的所有权。

四、图片问题

重点检查Asset_ID 9815。

如果出现不适合中赛页面的横幅、
其他公司品牌或第三方标识：

优先评估换图或合理裁剪。

不允许修改证书权属、
虚构项目主体或掩盖实质性来源信息。

检查四图是否构成清晰证据链：

工厂全景
加工现场
构件成品
包装装柜

每张图必须与实际文字相符。

五、验证

运行：

npm run build
npm run seo:check

重新生成独立Preview。

使用真实浏览器检查：

1440px
768px
390px

共检查：

Manufacturing EN/ZH
Custom Engineering EN/ZH

核验：

图片
文案
CTA
内链
Canonical
hreflang
Schema
LCP
CLS
移动端排版

六、Git与部署保护

先检查：

git status
git diff
git rev-parse HEAD
git ls-remote origin main

保留已有19.4-B和19.4-C修改。

不覆盖未提交文件。
不擅自处理自动发文提交。
不将docs/audits或material-library
误加入Production提交。

不Push main。
不部署Production。

七、最终交付

输出：

PHASE 19.4-C FINAL RELEASE READINESS REPORT

包括：

1. 最终修改的文件
2. P0修正结果
3. 原站与中赛的视觉对照
4. 实际改善的页面模块
5. 四页最终Preview URL
6. 390/768/1440截图
7. Build与SEO结果
8. 性能对比
9. 仍待核实的信息
10. Production拟发布文件清单
11. 回滚方案

最终只给出：

READY FOR PRODUCTION

或

NOT READY

完成后等待用户批准。