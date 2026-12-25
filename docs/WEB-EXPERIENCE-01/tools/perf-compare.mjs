// WEB-EXPERIENCE-01 · performance before/after via Lighthouse 12.8.2 (same method as INTEGRATION-01).
// mobile: simulate throttling, 3 runs median; desktop: single run. Blocks GA4/GTM not needed (lh isolated profile).
import { spawnSync } from 'node:child_process';
import fs from 'node:fs'; import path from 'node:path';
const OUT='docs/WEB-EXPERIENCE-01/evidence/perf'; fs.mkdirSync(OUT,{recursive:true});
const PREVIEW=process.argv[2]; const PROD='https://zhongsai-steelstructure.com';
const jobs=[
  {key:'en-home-mobile', url:PROD+'/en/', form:'mobile', runs:3},
  {key:'en-home-mobile-NEW', url:PREVIEW+'/en/', form:'mobile', runs:3},
  {key:'zh-home-mobile', url:PROD+'/zh/', form:'mobile', runs:2},
  {key:'zh-home-mobile-NEW', url:PREVIEW+'/zh/', form:'mobile', runs:2},
  {key:'en-home-desktop', url:PROD+'/en/', form:'desktop', runs:1},
  {key:'en-home-desktop-NEW', url:PREVIEW+'/en/', form:'desktop', runs:1},
];
const summary={method:'Lighthouse 12.8.2, only-categories=performance; mobile simulate throttling 3 runs median (zh 2 runs); desktop single run.', preview:PREVIEW, prod:PROD, pages:{}};
for(const j of jobs){
  const runs=[];
  for(let i=0;i<j.runs;i++){
    const op=path.join(OUT,`${j.key}-run${i+1}.json`);
    const args=['--yes','lighthouse@12.8.2',j.url,'--only-categories=performance','--output=json',`--output-path=${op}`,'--quiet',
      '--chrome-flags=--headless=new --no-sandbox --disable-gpu --disable-dev-shm-usage'];
    if(j.form==='mobile'){ args.push('--form-factor=mobile','--screenEmulation.mobile=true','--throttling-method=simulate'); }
    else { args.push('--preset=desktop'); }
    const r=spawnSync('npx',args,{stdio:'ignore',shell:true,timeout:240000});
    if(fs.existsSync(op)){
      const d=JSON.parse(fs.readFileSync(op,'utf8'));
      const a=d.audits;
      runs.push({
        perf:d.categories.performance.score,
        lcpMs:a['largest-contentful-paint'].numericValue,
        cls:a['cumulative-layout-shift'].numericValue,
        tbtMs:a['total-blocking-time'].numericValue,
        fcpMs:a['first-contentful-paint'].numericValue,
        siMs:a['speed-index'].numericValue,
        totalBytes:a['total-byte-weight'].numericValue,
        lcpSelector:(a['largest-contentful-paint-element']&&a['largest-contentful-paint-element'].details&&a['largest-contentful-paint-element'].details.items&&a['largest-contentful-paint-element'].details.items[0]&&a['largest-contentful-paint-element'].details.items[0].node&&a['largest-contentful-paint-element'].details.items[0].node.selector)||null,
      });
    } else { runs.push({error:'no output exit '+r.status}); }
    console.log(j.key,'run',i+1,JSON.stringify(runs[runs.length-1]).slice(0,160));
  }
  const ok=runs.filter(r=>!r.error);
  const med=k=>{ const v=ok.map(r=>r[k]).filter(x=>typeof x==='number').sort((a,b)=>a-b); return v.length? v[Math.floor(v.length/2)] : null; };
  summary.pages[j.key]={runs:runs.length, url:j.url, form:j.form,
    perfMedian:med('perf'), lcpMedianMs:med('lcpMs'), clsMedian:med('cls'), tbtMedianMs:med('tbtMs'), fcpMedianMs:med('fcpMs'), siMedianMs:med('siMs'), totalBytesMedian:med('totalBytes'),
    lcpSelector:ok[0]&&ok[0].lcpSelector, ranges:{ lcpMs:ok.map(r=>r.lcpMs), perf:ok.map(r=>r.perf), totalBytes:ok.map(r=>r.totalBytes) }, raw:runs };
  fs.writeFileSync(path.join(OUT,'perf-summary.json'),JSON.stringify(summary,null,1));
}
console.log('PERF DONE');