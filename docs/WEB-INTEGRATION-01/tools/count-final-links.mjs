import fs from 'node:fs';
const pages=['en/contact','zh/contact','en/export-delivery/shipments','zh/export-delivery/shipments','en/steel-structure-quote','zh/steel-structure-quote','en/configurator','zh/configurator'];
const out=[];
for(const p of pages){
  const html=fs.readFileSync(`dist/${p}/index.html`,'utf8');
  const main=(html.match(/<main[\s\S]*?<\/main>/i)||[html])[0];
  const links=new Set([...main.matchAll(/href="(\/[^"#?]+)"/g)].map(m=>m[1]).filter(h=>!h.startsWith('/_') && !/\.(css|js|png|jpg|jpeg|webp|avif|svg|ico)$/i.test(h) && h!==`/${p}/` && h!==`/${p}`));
  out.push({page:`/${p}/`, internalLinksUnique:links.size, links:[...links].slice(0,12)});
}
fs.writeFileSync('docs/WEB-INTEGRATION-01/evidence/final-internal-link-counts.json',JSON.stringify(out,null,2));
console.log(JSON.stringify(out,null,2));
