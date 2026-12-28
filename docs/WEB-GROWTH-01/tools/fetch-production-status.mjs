import fs from 'node:fs';
const sm = fs.readFileSync('dist/sitemap.xml','utf8');
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
console.log('urls', locs.length);
const out=[]; let i=0;
async function worker(){ while(i<locs.length){ const u=locs[i++]; try { const r=await fetch(u,{redirect:'manual',signal:AbortSignal.timeout(20000),headers:{'user-agent':'ZhongSai-Growth-Audit/1.0'}}); const t=await r.text(); out.push({url:u,status:r.status,location:r.headers.get('location'),bytes:t.length,title:(t.match(/<title[^>]*>([\s\S]*?)<\/title>/i)||[])[1]?.trim()||''}); } catch(e){ out.push({url:u,status:0,error:String(e.message||e)}); } } }
await Promise.all(Array.from({length:8},worker));
out.sort((a,b)=>locs.indexOf(a.url)-locs.indexOf(b.url));
const summary={fetchedAt:new Date().toISOString(),total:out.length,statusCounts:out.reduce((a,x)=>{a[x.status]=(a[x.status]||0)+1;return a;},{}),rows:out};
fs.writeFileSync('docs/WEB-GROWTH-01/evidence/production-http-2026-12-25.json',JSON.stringify(summary,null,1));
console.log(summary.statusCounts);
for(const x of out.filter(x=>x.status!==200)) console.log(x.status,x.url,x.location||x.error||'');
