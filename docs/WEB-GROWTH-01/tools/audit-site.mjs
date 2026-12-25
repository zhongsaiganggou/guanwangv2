import fs from 'node:fs';
import path from 'node:path';

const OUT='docs/WEB-GROWTH-01/evidence';
const BASE=process.env.AUDIT_BASE||'https://zhongsai-steelstructure.com';
const TAG=process.env.AUDIT_TAG||'2026-12-25';
const sm=fs.readFileSync('dist/sitemap.xml','utf8');
const urls=[...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);

// local valid paths from dist html
const validPaths=new Set();
const DIST=path.resolve('dist');
(function walk(d){ for(const e of fs.readdirSync(d,{withFileTypes:true})){ const p=path.join(d,e.name); if(e.isDirectory()) walk(p); else { const rel='/'+path.relative(DIST,p).replace(/\\/g,'/'); if(e.name==='index.html'){ const r=rel.replace(/index\.html$/,''); validPaths.add(r.endsWith('/')?r:r+'/'); } else if(e.name.endsWith('.html')) validPaths.add(rel); } } })(DIST);

const decode=s=>s.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|#39|apos|nbsp|ndash|mdash|hellip|rsquo|lsquo|ldquo|rdquo);/gi,(m,g)=>{ const k=g.toLowerCase(); if(k==='amp')return'&'; if(k==='lt')return'<'; if(k==='gt')return'>'; if(k==='quot')return'"'; if(k==='#39'||k==='apos')return"'"; if(k==='nbsp')return' '; if(k==='ndash')return'–'; if(k==='mdash')return'—'; if(k==='hellip')return'…'; if(k==='rsquo')return'’'; if(k==='lsquo')return'‘'; if(k==='ldquo')return'“'; if(k==='rdquo')return'”'; if(k.startsWith('#x'))return String.fromCodePoint(parseInt(k.slice(2),16)); if(k.startsWith('#'))return String.fromCodePoint(parseInt(k.slice(1),10)); return m; });
const stripTags=s=>decode(s.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ')).trim();
const attr=(tag,name)=>{ const m=tag.match(new RegExp(name+'\\s*=\\s*("([^"]*)"|\'([^\']*)\'|([^\\s>]+))','i')); return m?decode((m[2]??m[3]??m[4]??'')).trim():''; };
const metaMap=html=>{ const map={}; for(const m of html.matchAll(/<meta\b[^>]*>/gi)){ const t=m[0]; const n=(attr(t,'name')||attr(t,'property')||'').toLowerCase(); if(n) map[n]=attr(t,'content'); } return map; };
const jsonLdTypes=html=>{ const out=new Set(); for(const m of html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)){ try{ const j=JSON.parse(m[1].trim()); const walk=o=>{ if(Array.isArray(o))o.forEach(walk); else if(o&&typeof o==='object'){ if(o['@type']){ (Array.isArray(o['@type'])?o['@type']:[o['@type']]).forEach(t=>out.add(String(t))); } for(const k of ['@graph','mainEntity','itemListElement','hasPart','about','publisher','author','provider','offers','review','aggregateRating']) if(o[k]) walk(o[k]); } }; walk(j);}catch(e){} } return [...out]; };

function classify(p){
  if(p==='/en'||p==='/zh') return 'home';
  if(p.includes('/blog/')) return 'blog';
  if(p==='/en/products'||p==='/zh/products'||p.startsWith('/en/products/')||p.startsWith('/zh/products/')) return p.includes('/materials/')?'product_material':'product';
  if(p==='/en/components'||p==='/zh/components'||p.includes('/components/')) return 'component';
  if(p.includes('/services/')) return 'service';
  if(p==='/en/manufacturing-quality'||p==='/zh/manufacturing-quality') return 'manufacturing_quality';
  if(p.includes('/markets')) return 'market';
  if(p.includes('/projects')) return 'project';
  if(p.includes('/resources')) return 'resources';
  if(p.includes('/faq')) return 'faq';
  if(p.includes('/contact')) return 'contact';
  if(p.includes('/steel-structure-quote')) return 'rfq';
  if(p==='/en/privacy'||p==='/zh/privacy'||p==='/en/terms'||p==='/zh/terms') return 'legal';
  return 'capability_solution';
}
function inferAudience(type){ if(['home','faq','resources','legal'].includes(type)) return 'A+B+C / mixed'; if(type==='service'||type==='project'||type==='manufacturing_quality') return 'B (EPC/contractor/developer procurement) + A (owner due diligence)'; if(['product','component','rfq','contact'].includes(type)) return 'B (contractor/EPC buyer) + C (trader/distributor)'; if(type==='blog') return 'A+B+C (research intent)'; return 'A (owner/investor) + B (EPC/contractor)'; }
function inferStage(type,slug,title){ if(['home'].includes(type)) return 'S1–S2 awareness'; if(['service','manufacturing_quality'].includes(type)) return 'S3–S6 design/procurement due diligence'; if(type==='project') return 'S5–S8 proof / delivery confidence'; if(['contact','rfq'].includes(type)) return 'S5–S6 quote request'; if(['product','component'].includes(type)) return 'S2–S6 specification & sourcing'; if(type==='market') return 'S1–S6 market entry'; if(type==='faq'||type==='resources') return 'S1–S7 research'; if(type==='blog'){ const s=(slug+' '+title).toLowerCase(); if(/install|erection|bolt|weld|ndt|grout|bracing|toleran|crane|lifting|inspection|punch|acceptance|roof-access|safety|maintenance|repair/.test(s)) return 'S7–S8 installation / QA'; if(/cost|price|quote|quotation|import|supplier|manufacturer|procurement|rfq|payment|shipping|container|hs-code|export-document|packing|inspection/.test(s)) return 'S5–S6 procurement / import'; if(/detailing|drawing|design|code|wind-load|seismic|foundation|load|span|grid|bay|eave|truss|frame|silos|gallery|silo|purlin|section|grade|standard/.test(s)) return 'S3–S4 design / specification'; return 'S2–S4 awareness / research'; } return 'S2–S4 awareness / consideration'; }
function isCtaText(t){ return /^(get|request|send|contact|whatsapp|email|call|talk|discuss|ask|upload|download|view|see|read|explore|start|book|schedule|算|获取|咨询|联系|报价|发送|提交|上传|下载|查看|了解|预约|聊聊|沟通|马上|立即)/i.test(t) && t.length<=48; }

const S=await (await fetch(BASE+'/sitemap.xml')).text();
const liveUrls=[...S.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
console.log('live sitemap', liveUrls.length);

const rows=[]; let idx=0;
async function worker(){ while(idx<liveUrls.length){ const url=liveUrls[idx++]; const p=new URL(url).pathname.replace(/\/$/,'')||'/'; const lang=p.startsWith('/zh')?'zh':p.startsWith('/en')?'en':'other'; const fetchUrl=process.env.AUDIT_BASE?BASE+new URL(url).pathname:url; let html=''; try{ const r=await fetch(fetchUrl,{signal:AbortSignal.timeout(25000),headers:{'user-agent':'ZhongSai-Growth-Audit/1.0'}}); html=await r.text(); if(r.status!==200){ rows.push({url,path:p,lang,status:r.status}); continue; } }catch(e){ rows.push({url,path:p,lang,status:0,error:String(e.message||e)}); continue; }
  const head=html.match(/<head[^>]*>([\s\S]*?)<\/head>/i)?.[1]||'';
  const title=stripTags(head.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]||'');
  const metas=metaMap(head);
  const desc=metas['description']||'';
  const robots=metas['robots']||'';
  const canonical=(head.match(/<link\b[^>]*rel=["']canonical["'][^>]*>/i)?.[0]&&attr(head.match(/<link\b[^>]*rel=["']canonical["'][^>]*>/i)[0],'href'))||'';
  const hreflangs=[...head.matchAll(/<link\b[^>]*rel=["']alternate["'][^>]*hreflang=["']([^"']+)["'][^>]*>/gi)].map(m=>({lang:m[1],href:attr(m[0],'href')}));
  const mainHtml=(html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1])||html.replace(/^[\s\S]*?<body[^>]*>/i,'').replace(/<\/body>[\s\S]*$/i,'');
  const clean=mainHtml.replace(/<script\b[\s\S]*?<\/script>/gi,' ').replace(/<style\b[\s\S]*?<\/style>/gi,' ').replace(/<noscript\b[\s\S]*?<\/noscript>/gi,' ').replace(/<svg\b[\s\S]*?<\/svg>/gi,' ').replace(/<template\b[\s\S]*?<\/template>/gi,' ');
  const text=stripTags(clean);
  const cjk=(text.match(/[\u3400-\u9fff]/g)||[]).length;
  const latinWords=(text.replace(/[\u3400-\u9fff]/g,' ').match(/[A-Za-z0-9][A-Za-z0-9'’\-\/\.]*/g)||[]).length;
  const contentUnits=latinWords+Math.round(cjk/1.6);
  const h1s=[...clean.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(m=>stripTags(m[1]));
  const h2s=[...clean.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)].map(m=>stripTags(m[1])).filter(Boolean);
  const links=[...clean.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)].map(m=>({href:decode(m[1]),text:stripTags(m[2])}));
  const internal=links.filter(l=>l.href.startsWith('/')||l.href.startsWith(BASE));
  const internalPaths=new Set(internal.map(l=>{ let h=l.href.startsWith(BASE)?new URL(l.href).pathname:l.href.split('#')[0].split('?')[0]; if(!h.startsWith('/'))return null; if(!h.endsWith('/')&&!path.extname(h)) h+='/'; return h; }).filter(Boolean));
  const broken=[...internalPaths].filter(h=>h!=='/'&&!validPaths.has(h)&&!validPaths.has(h.replace(/\/$/,''))&&!/\.(pdf|jpg|png|webp|svg|xml|txt|docx?|xlsx?)$/i.test(h));
  const external=links.filter(l=>/^https?:\/\//.test(l.href)&&!l.href.startsWith(BASE));
  const ctaCandidates=[...new Set(links.filter(l=>{ const cls=(l.href+l.text); return isCtaText(l.text)||/\b(btn|cta|button|quote)/i.test(cls); }).map(l=>l.text).filter(t=>t&&t.length<=60))].slice(0,12);
  const buttons=[...clean.matchAll(/<button\b[^>]*>([\s\S]*?)<\/button>/gi)].map(m=>stripTags(m[1])).filter(t=>t&&t.length<=60);
  const imgs=[...clean.matchAll(/<img\b[^>]*>/gi)].map(m=>m[0]);
  const missingAlt=imgs.filter(t=>!/\balt\s*=/i.test(t)).length;
  const forms=(clean.match(/<form\b/gi)||[]).length;
  const ldTypes=jsonLdTypes(html);
  const trust=[]; const lower=text.toLowerCase();
  for(const [label,re] of [['EN 1090',/en\s*1090/i],['CSA/CWB',/csa|cwb/i],['ISO',/iso\s*(9001|3834|14001)?/i],['CIDB',/cidb/i],['CE marking',/\bce\s*(mark|marking|certif)/i],['SGS/BV/TUV',/\bsgs\b|\bbureau veritas\b|\bt[uü]v\b/i],['projects/cases',/project case|案例|项目案例|completed project/i],['factory/workshop',/manufacturing base|制造基地|workshop|车间/i]]){ const m=text.match(re); if(m){ const i=lower.indexOf(m[0].toLowerCase()); trust.push({label,snippet:text.slice(Math.max(0,i-45),i+75)}); } }
  const certHits=[]; for(const re of [/en\s*1090[^.]{0,80}/ig,/csa\s*(cwb)?[^.]{0,80}/ig,/iso\s*(9001|3834|14001)[^.]{0,80}/ig,/\bce\s*(marking|certif\w*)[^.]{0,80}/ig,/cwb[^.]{0,80}/ig]){ for(const m of text.matchAll(re)){ const s=m[0].trim(); if(!certHits.includes(s)) certHits.push(s); } }
  const banned=[]; for(const re of [/\bworld[- ]class\b[^.]{0,50}/ig,/\bleading\b[^.]{0,40}/ig,/\bno\.?\s*1\b[^.]{0,30}/ig,/\bcheapest\b[^.]{0,40}/ig,/\bcheap\b[^.]{0,40}/ig,/\bown factory\b[^.]{0,40}/ig,/自有工厂/g,/世界级/g,/领先/g,/最便宜/g,/第一品牌/g]){ for(const m of text.matchAll(re)){ const s=m[0].trim(); if(!banned.includes(s)) banned.push(s); } }
  const type=classify(p); const slug=p.split('/').pop()||'';
  const row={url,path:p,lang,type,status:200,title,titleLen:title.length,description:desc,descLen:desc.length,robots,h1:h1s[0]||'',h1Count:h1s.length,h1s:h1s.slice(0,3),h2Count:h2s.length,h2Sample:h2s.slice(0,8),canonical,canonicalSelf:canonical===url||canonical===url+'/'||canonical.replace(/\/$/,'')===url.replace(/\/$/,''),hreflangCount:hreflangs.length,hreflangs,wordCount:latinWords,cjkChars:cjk,contentUnits,mainTextSample:text.slice(0,220),schemaTypes:ldTypes,images:imgs.length,imagesMissingAlt:missingAlt,forms,internalLinksUnique:internalPaths.size,internalLinksBroken:broken.slice(0,12),brokenCount:broken.length,externalLinks:external.length,ctaCandidates:[...new Set([...ctaCandidates,...buttons])].slice(0,12),trustMentions:trust,certSnippets:certHits.slice(0,6),bannedSnippets:banned.slice(0,6),audienceInferred:inferAudience(type),stageInferred:inferStage(type,slug,title)};
  rows.push(row);
} }
await Promise.all(Array.from({length:6},worker));
rows.sort((a,b)=>a.path.localeCompare(b.path));

// data joins
const g=JSON.parse(fs.readFileSync(OUT+'/data-28d/gsc-latest.json','utf8')).data.reports.current;
const ga=JSON.parse(fs.readFileSync(OUT+'/data-28d/ga4-latest.json','utf8')).data.reports.current;
const ga90=JSON.parse(fs.readFileSync(OUT+'/data-90d/ga4-latest.json','utf8')).data.reports.current;
const qp=JSON.parse(fs.readFileSync('D:/中赛钢构官网/zhongsai-website-v2/tools/google-growth-data/reports/gsc-query-page-2026-12-14.json','utf8'));
const gm=new Map(g.pages.map(r=>[new URL(r.page).pathname.replace(/\/$/,'')||'/',r]));
const gam=new Map(ga.landing_pages.map(r=>[r.landingPage.replace(/\/$/,'')||'/',r]));
const ga90m=new Map(ga90.landing_pages.map(r=>[r.landingPage.replace(/\/$/,'')||'/',r]));
const qpm=new Map(); for(const r of qp){ const k=new URL(r.page).pathname.replace(/\/$/,'')||'/'; if(!qpm.has(k)) qpm.set(k,[]); qpm.get(k).push(r); }
for(const r of rows){ if(!r.path) continue; const gr=gm.get(r.path)||gm.get(r.path+'/'); r.gsc28={clicks:gr?.clicks||0,impressions:gr?.impressions||0,ctr:gr?.ctr||0,position:gr?.position||null}; const ar=gam.get(r.path)||gam.get(r.path+'/'); r.ga4_28={sessions:ar?.sessions||0,engagedSessions:ar?.engagedSessions||0,engagementRate:ar?.engagementRate||0,eventCount:ar?.eventCount||0}; r.ga4_90_sessions=ga90m.get(r.path)?.sessions||0; const qs=(qpm.get(r.path)||[]).slice().sort((a,b)=>b.impressions-a.impressions).slice(0,8); r.gscQueries=qs.map(x=>({q:x.query,clicks:x.clicks,imp:x.impressions,pos:+x.position.toFixed(1)})); r.primaryKeywordInferred=qs[0]?.q || (r.lang==='zh'?r.h1||r.title:r.title.split('|')[0].trim()); }

// duplicate detection
const dup=(key)=>{ const m=new Map(); for(const r of rows){ if(!r[key]) continue; if(!m.has(r[key])) m.set(r[key],[]); m.get(r[key]).push(r.path); } return [...m.values()].filter(v=>v.length>1); };
const dupTitles=dup('title'), dupDesc=dup('description');
const issuesOf=r=>{ if(!r.path)return [`HTTP_${r.status}`]; const a=[]; if(r.status!==200)a.push(`http_${r.status}`); if(/noindex/i.test(r.robots))a.push('robots_noindex'); if(!r.title)a.push('title_missing'); else if(r.titleLen>65)a.push('title_over_65'); else if(r.titleLen<20)a.push('title_under_20'); if(!r.description)a.push('meta_description_missing'); else if(r.descLen>170)a.push('desc_over_170'); else if(r.descLen<60)a.push('desc_under_60'); if(r.h1Count===0)a.push('h1_missing'); if(r.h1Count>1)a.push('h1_multiple'); if(!r.canonical)a.push('canonical_missing'); else if(!r.canonicalSelf)a.push('canonical_non_self'); if(r.lang!=='other'&&r.hreflangCount<3)a.push('hreflang_incomplete'); if(r.type==='blog'&&r.contentUnits<600)a.push('blog_thin_under_600'); if(r.type!=='blog'&&r.contentUnits<180)a.push('page_thin_under_180'); if(!r.ctaCandidates.length)a.push('cta_not_detected'); if(r.internalLinksUnique<2)a.push('internal_links_lt_2'); if(r.brokenCount>0)a.push('internal_link_target_missing'); if(r.imagesMissingAlt>0)a.push('img_missing_alt'); if(!r.schemaTypes.length)a.push('schema_missing'); if(dupTitles.some(v=>v.includes(r.path)))a.push('duplicate_title'); if(dupDesc.some(v=>v.includes(r.path)))a.push('duplicate_description'); if(r.certSnippets.length)a.push('certification_wording_check'); if(r.bannedSnippets.length)a.push('banned_superlative_check'); return a; };
for(const r of rows){ r.issues=issuesOf(r); const gr=r.gsc28||{impressions:0,clicks:0,position:null}; let score=0; if(gr.impressions>=300)score+=30; else if(gr.impressions>=100)score+=18; else if(gr.impressions>=30)score+=8; if(gr.impressions>=100&&(gr.clicks/Math.max(1,gr.impressions))<0.02)score+=22; if(r.ga4_28?.sessions>=20)score+=12; if(r.type==='blog')score+=4; if(['capability_solution','manufacturing_quality','service','market','product'].includes(r.type))score+=14; if(['home','rfp','rfq','contact'].includes(r.type))score+=8; if(r.geoPriority)score+=20; score+=Math.min(20,r.issues.filter(x=>!x.startsWith('certification_wording_check')&&!x.startsWith('banned_superlative_check')&&x!=='img_missing_alt'&&x!=='schema_missing'&&x!=='cta_not_detected').length*3); r.priorityScore=score; r.priority=score>=45?'P1':score>=25?'P2':score>=12?'P3':'P4'; }

const statusCounts=rows.reduce((a,r)=>{const k=String(r.status);a[k]=(a[k]||0)+1;return a;},{});
const typeCounts=rows.reduce((a,r)=>{a[r.type]=(a[r.type]||0)+1;return a;},{});
const issueCounts={}; for(const r of rows)for(const i of r.issues||[])issueCounts[i]=(issueCounts[i]||0)+1;
const schemaCounts={}; for(const r of rows)for(const s of r.schemaTypes||[])schemaCounts[s]=(schemaCounts[s]||0)+1;
const summary={generatedAt:new Date().toISOString(),source:process.env.AUDIT_BASE?'isolated Preview HTML via sitemap':'live production HTML via sitemap',total:rows.length,statusCounts,typeCounts,issueCounts,schemaCounts,dupTitleGroups:dupTitles.length,dupDescGroups:dupDesc.length,withGscClicks:rows.filter(r=>r.gsc28?.clicks>0).length,withGscImpressions:rows.filter(r=>r.gsc28?.impressions>0).length,withGa4Sessions:rows.filter(r=>r.ga4_28?.sessions>0).length,contentUnits:{min:Math.min(...rows.map(r=>r.contentUnits||0)),median:rows.map(r=>r.contentUnits||0).sort((a,b)=>a-b)[Math.floor(rows.length/2)],max:Math.max(...rows.map(r=>r.contentUnits||0))}};
fs.writeFileSync(OUT+`/site-audit-${TAG}.json`,JSON.stringify({summary,rows},null,1));
// CSV
const cols=['url','path','lang','type','status','robots','title','titleLen','description','descLen','h1','h1Count','h2Count','canonical','canonicalSelf','hreflangCount','contentUnits','wordCount','cjkChars','schemaTypes','forms','images','imagesMissingAlt','internalLinksUnique','brokenCount','ctaCandidates','trustMentions','certSnippets','bannedSnippets','audienceInferred','stageInferred','primaryKeywordInferred','gsc_clicks_28d','gsc_impressions_28d','gsc_position_28d','ga4_sessions_28d','ga4_engaged_28d','ga4_sessions_90d','priorityScore','priority','issues','mainTextSample'];
const esc=v=>{ let s=Array.isArray(v)?v.join('; '):v&&typeof v==='object'?JSON.stringify(v):String(v??''); s=s.replace(/"/g,'""'); return /[",\n\r]/.test(s)?`"${s}"`:s; };
const csv=[cols.join(',')].concat(rows.map(r=>cols.map(c=>{ if(c==='gsc_clicks_28d')return esc(r.gsc28?.clicks); if(c==='gsc_impressions_28d')return esc(r.gsc28?.impressions); if(c==='gsc_position_28d')return esc(r.gsc28?.position==null?'':r.gsc28.position.toFixed(1)); if(c==='ga4_sessions_28d')return esc(r.ga4_28?.sessions); if(c==='ga4_engaged_28d')return esc(r.ga4_28?.engagedSessions); if(c==='ga4_sessions_90d')return esc(r.ga4_90_sessions); return esc(r[c]); }).join(','))).join('\n');
fs.writeFileSync(OUT+`/site-audit-${TAG}.csv`,'\ufeff'+csv);
fs.writeFileSync(OUT+`/site-audit-summary-${TAG}.json`,JSON.stringify(summary,null,1));
console.log(JSON.stringify(summary,null,1));
console.log('\nTop P1:');
for(const r of rows.filter(r=>r.priority==='P1').sort((a,b)=>b.priorityScore-a.priorityScore).slice(0,50)) console.log(r.priorityScore,r.path,'| gsc',r.gsc28?.impressions,r.gsc28?.clicks,'| ga',r.ga4_28?.sessions,'|',r.issues.join(','));

