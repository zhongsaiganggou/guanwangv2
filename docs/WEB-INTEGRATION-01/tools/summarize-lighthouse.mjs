import fs from 'node:fs';
import path from 'node:path';

const root = 'docs/WEB-INTEGRATION-01/evidence';
const read = (dir, slug) => [1, 2, 3].map(n => path.join(dir, `${slug}-m${n}.json`)).filter(f => fs.existsSync(f)).map(f => JSON.parse(fs.readFileSync(f, 'utf8')));
const med = arr => { const a = [...arr].sort((x, y) => x - y); return a.length ? a[Math.floor((a.length - 1) / 2)] : null; };
const r = v => v == null ? null : Math.round(v);
const extract = (j) => {
  const a = j.audits;
  const reqs = a['network-requests']?.details?.items || [];
  const bytesByType = {};
  let imageBytes = 0, scriptBytes = 0, docBytes = 0, cssBytes = 0, fontBytes = 0, total = a['total-byte-weight']?.numericValue || 0;
  for (const q of reqs) {
    const t = q.transferSize || 0;
    bytesByType[q.resourceType] = (bytesByType[q.resourceType] || 0) + t;
    if (q.resourceType === 'Image') imageBytes += t;
    if (q.resourceType === 'Script') scriptBytes += t;
    if (q.resourceType === 'Document') docBytes += t;
    if (q.resourceType === 'Stylesheet') cssBytes += t;
    if (q.resourceType === 'Font') fontBytes += t;
  }
  const lcpNode = a['largest-contentful-paint-element']?.details?.items?.[0]?.items?.[0]?.node;
  const lcpPhase = a['largest-contentful-paint-element']?.details?.items?.[1]?.items || [];
  const lcpImage = reqs.filter(q => q.resourceType === 'Image').map(q => ({ url: q.url.split('/').pop(), bytes: q.transferSize || 0 })).sort((x, y) => y.bytes - x.bytes).slice(0, 4);
  return {
    perf: j.categories?.performance?.score ?? null,
    lcp: a['largest-contentful-paint']?.numericValue ?? null,
    cls: a['cumulative-layout-shift']?.numericValue ?? null,
    tbt: a['total-blocking-time']?.numericValue ?? null,
    fcp: a['first-contentful-paint']?.numericValue ?? null,
    si: a['speed-index']?.numericValue ?? null,
    totalBytes: total,
    imageBytes, scriptBytes, docBytes, cssBytes, fontBytes,
    requests: reqs.length,
    lcpSelector: lcpNode?.selector || null,
    lcpSnippet: lcpNode?.snippet ? lcpNode.snippet.slice(0, 200) : null,
    lcpPhases: lcpPhase.map(p => `${p.phase}:${Math.round(p.timing)}ms`),
    topImages: lcpImage,
    url: j.finalUrl || j.requestedUrl,
  };
};
const summarize = (dir, slug) => {
  const files = read(dir, slug);
  if (!files.length) return null;
  const runs = files.map(extract);
  return {
    runs: runs.length,
    url: runs[0].url,
    perfMedian: med(runs.map(x => x.perf)),
    lcpMedianMs: r(med(runs.map(x => x.lcp))),
    clsMedian: Number(med(runs.map(x => x.cls)).toFixed(4)),
    tbtMedianMs: r(med(runs.map(x => x.tbt))),
    fcpMedianMs: r(med(runs.map(x => x.fcp))),
    siMedianMs: r(med(runs.map(x => x.si))),
    totalBytesMedian: r(med(runs.map(x => x.totalBytes))),
    imageBytesMedian: r(med(runs.map(x => x.imageBytes))),
    scriptBytesMedian: r(med(runs.map(x => x.scriptBytes))),
    docBytesMedian: r(med(runs.map(x => x.docBytes))),
    cssBytesMedian: r(med(runs.map(x => x.cssBytes))),
    fontBytesMedian: r(med(runs.map(x => x.fontBytes))),
    requestsMedian: r(med(runs.map(x => x.requests))),
    ranges: {
      perf: runs.map(x => x.perf),
      lcpMs: runs.map(x => r(x.lcp)),
      totalBytes: runs.map(x => r(x.totalBytes)),
    },
    lcpSelector: runs[0].lcpSelector,
    lcpSnippet: runs[0].lcpSnippet,
    lcpPhases: runs[0].lcpPhases,
    topImages: runs[0].topImages,
  };
};
const slugs = ['en-home','zh-home','en-configurator','zh-configurator','en-manufacturing','en-engineering','en-workshop','en-warehouse','en-thailand','en-contact','en-article-eave','zh-article-cost'];
const out = { generatedAt: new Date().toISOString(), method: 'Lighthouse 12.8.2, only-categories=performance, mobile simulate throttling; 3 runs per page; median reported. en-home desktop single run.', afterBase: 'https://80456a97.zhongsai-website-v2.pages.dev', beforeBase: 'https://0382c53a.zhongsai-website-v2.pages.dev', pages: {}, before: {}, desktop: null };
for (const s of slugs) out.pages[s] = summarize(`${root}/lighthouse`, s);
for (const s of ['en-home']) out.before[s] = summarize(`${root}/lighthouse-before`, s);
const dfile = `${root}/lighthouse/en-home-d1.json`;
if (fs.existsSync(dfile)) out.desktop = { enHome: extract(JSON.parse(fs.readFileSync(dfile, 'utf8'))) };
fs.writeFileSync(`${root}/lighthouse-summary.json`, JSON.stringify(out, null, 2));

const fmt = v => v == null ? '—' : v.toLocaleString('en-US');
let md = '# Lighthouse 汇总（性能）\n\n';
md += `生成时间：${out.generatedAt}\n\n`;
md += `口径：Lighthouse 12.8.2 / performance only / mobile simulate / 每页 3 次取中位数；测试地址为集成 Preview（优化后）\`https://80456a97.zhongsai-website-v2.pages.dev\`；优化前对照为 DESIGN-02 Preview \`https://0382c53a.zhongsai-website-v2.pages.dev\` 同机同参数 3 次中位数。\n\n`;
md += '| 页面 | 性能分（3次） | LCP ms | CLS | TBT ms | 总传输 KB | 图片 KB | JS KB | 请求数 |\n|---|---:|---:|---:|---:|---:|---:|---:|---:|\n';
for (const s of slugs) {
  const x = out.pages[s]; if (!x) continue;
  md += `| ${s} | ${x.perfMedian.toFixed(2)} (${x.ranges.perf.map(v=>v?.toFixed(2)).join('/')}) | ${fmt(x.lcpMedianMs)} | ${x.clsMedian} | ${fmt(x.tbtMedianMs)} | ${fmt(r(x.totalBytesMedian/1024))} | ${fmt(r(x.imageBytesMedian/1024))} | ${fmt(r(x.scriptBytesMedian/1024))} | ${x.requestsMedian} |\n`;
}
md += '\n## 优化前对照（EN 首页，mobile）\n\n';
md += '| 指标 | 优化前中位数（DESIGN-02 Preview） | 优化后中位数（集成 Preview） | 变化 |\n|---|---:|---:|---:|\n';
const b = out.before['en-home'], a = out.pages['en-home'];
if (b && a) {
  md += `| 性能分 | ${b.perfMedian?.toFixed(2)} | ${a.perfMedian?.toFixed(2)} | ${((a.perfMedian-b.perfMedian)*100).toFixed(0)} pts |\n`;
  md += `| LCP ms | ${fmt(b.lcpMedianMs)} | ${fmt(a.lcpMedianMs)} | ${fmt(a.lcpMedianMs-b.lcpMedianMs)} ms |\n`;
  md += `| CLS | ${b.clsMedian} | ${a.clsMedian} | ${(a.clsMedian-b.clsMedian).toFixed(4)} |\n`;
  md += `| TBT ms | ${fmt(b.tbtMedianMs)} | ${fmt(a.tbtMedianMs)} | ${fmt(a.tbtMedianMs-b.tbtMedianMs)} ms |\n`;
  md += `| 总传输 KB | ${fmt(r(b.totalBytesMedian/1024))} | ${fmt(r(a.totalBytesMedian/1024))} | ${fmt(r((a.totalBytesMedian-b.totalBytesMedian)/1024))} KB |\n`;
  md += `| 图片 KB | ${fmt(r(b.imageBytesMedian/1024))} | ${fmt(r(a.imageBytesMedian/1024))} | ${fmt(r((a.imageBytesMedian-b.imageBytesMedian)/1024))} KB |\n`;
  md += `| JS KB | ${fmt(r(b.scriptBytesMedian/1024))} | ${fmt(r(a.scriptBytesMedian/1024))} | ${fmt(r((a.scriptBytesMedian-b.scriptBytesMedian)/1024))} KB |\n`;
  md += `| 请求数 | ${b.requestsMedian} | ${a.requestsMedian} | ${a.requestsMedian-b.requestsMedian} |\n`;
  md += `\n优化后 LCP 元素：\`${a.lcpSelector}\`；{${a.lcpPhases.join(', ')}}\n`;
  md += `\n优化前 LCP 元素：\`${b.lcpSelector}\`；{${b.lcpPhases.join(', ')}}\n`;
  md += `\n优化后主要图片：${a.topImages.map(i=>`${i.url} (${fmt(i.bytes)}B)`).join('、')}\n`;
  md += `\n优化前主要图片：${b.topImages.map(i=>`${i.url} (${fmt(i.bytes)}B)`).join('、')}\n`;
}
if (out.desktop?.enHome) {
  const d = out.desktop.enHome;
  md += `\n## 桌面版基线（EN 首页，单次）\n\n性能分 ${d.perf?.toFixed(2)}，LCP ${fmt(r(d.lcp))} ms，CLS ${d.cls.toFixed(4)}，TBT ${fmt(r(d.tbt))} ms，总传输 ${fmt(r(d.totalBytes/1024))} KB，图片 ${fmt(r(d.imageBytes/1024))} KB，JS ${fmt(r(d.scriptBytes/1024))} KB，请求 ${d.requests}；LCP 元素 \`${d.lcpSelector}\`。\n`;
}
fs.writeFileSync(`${root}/lighthouse-summary.md`, md);
console.log(md);