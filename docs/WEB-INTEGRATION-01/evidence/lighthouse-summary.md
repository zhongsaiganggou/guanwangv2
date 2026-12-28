# Lighthouse 汇总（性能）

生成时间：2026-12-25T07:37:56.179Z

口径：Lighthouse 12.8.2 / performance only / mobile simulate / 每页 3 次取中位数；测试地址为集成 Preview（优化后）`https://80456a97.zhongsai-website-v2.pages.dev`；优化前对照为 DESIGN-02 Preview `https://0382c53a.zhongsai-website-v2.pages.dev` 同机同参数 3 次中位数。

| 页面 | 性能分（3次） | LCP ms | CLS | TBT ms | 总传输 KB | 图片 KB | JS KB | 请求数 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| en-home | 0.91 (0.99/0.91/0.91) | 2,058 | 0 | 10 | 470 | 388 | 5 | 19 |
| zh-home | 0.96 (0.98/0.88/0.96) | 1,650 | 0 | 165 | 470 | 388 | 5 | 19 |
| en-configurator | 0.98 (0.97/0.99/0.98) | 1,348 | 0 | 0 | 169 | 62 | 13 | 13 |
| zh-configurator | 0.96 (0.96/0.96/0.98) | 1,591 | 0 | 0 | 170 | 62 | 14 | 13 |
| en-manufacturing | 0.58 (0.58/0.56/0.67) | 13,371 | 0 | 0 | 2,674 | 1,833 | 42 | 21 |
| en-engineering | 0.61 (0.64/0.56/0.61) | 7,175 | 0 | 0 | 2,288 | 1,403 | 43 | 25 |
| en-workshop | 0.64 (0.59/0.72/0.64) | 8,393 | 0 | 0 | 1,545 | 701 | 43 | 19 |
| en-warehouse | 0.72 (0.70/0.74/0.72) | 5,908 | 0 | 15 | 1,497 | 699 | 43 | 19 |
| en-thailand | 0.99 (0.98/0.99/1.00) | 1,340 | 0 | 0 | 123 | 29 | 12 | 8 |
| en-contact | 0.70 (0.76/0.70/0.59) | 5,509 | 0 | 45 | 1,543 | 755 | 42 | 18 |
| en-article-eave | 0.94 (0.94/0.88/0.97) | 1,997 | 0.0054 | 0 | 1,799 | 1,697 | 14 | 14 |
| zh-article-cost | 0.94 (0.94/0.97/0.79) | 2,255 | 0 | 9 | 1,461 | 441 | 43 | 19 |

## 优化前对照（EN 首页，mobile）

| 指标 | 优化前中位数（DESIGN-02 Preview） | 优化后中位数（集成 Preview） | 变化 |
|---|---:|---:|---:|
| 性能分 | 0.90 | 0.91 | 1 pts |
| LCP ms | 2,869 | 2,058 | -811 ms |
| CLS | 0 | 0 | 0.0000 |
| TBT ms | 0 | 10 | 10 ms |
| 总传输 KB | 783 | 470 | -313 KB |
| 图片 KB | 702 | 388 | -314 KB |
| JS KB | 4 | 5 | 1 KB |
| 请求数 | 21 | 19 | -2 |

优化后 LCP 元素：`main#main > section#top > picture.hero-bg > img`；{TTFB:969ms, Load Delay:0ms, Load Time:433ms, Render Delay:24ms}

优化前 LCP 元素：`body > main#main > section#top > img.hero-bg`；{TTFB:1533ms, Load Delay:0ms, Load Time:1636ms, Render Delay:93ms}

优化后主要图片：eng-kingpost-1750.jpg (127,452B)、hero-960.avif (56,488B)、h-beam-assembly-machine-grid-800.avif (39,946B)、exterior-1000.avif (33,690B)

优化前主要图片：hero-1536.jpg (201,659B)、eng-kingpost-1750.jpg (127,452B)、hero-960.jpg (85,589B)、frame-1000.avif (47,915B)

## 桌面版基线（EN 首页，单次）

性能分 0.68，LCP 2,544 ms，CLS 0.0000，TBT 0 ms，总传输 470 KB，图片 388 KB，JS 5 KB，请求 19；LCP 元素 `main#main > section#top > picture.hero-bg > img`。
