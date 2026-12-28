import fs from 'node:fs';
const src = fs.readFileSync('src/data/projects-data.ts', 'utf8');
const slugs = ['singapore-airport-t2-connect','cnpc-cracking-furnace','cnooc-pr6-pipe-rack','singapore-j102-mrt-station','zhanjiang-logistics-port','shantou-luxshare-electronics-center'];
for (const s of slugs) {
  const i = src.indexOf("slug: '" + s + "'");
  const chunk = src.slice(i, i + 1200);
  const m = chunk.match(/image: `\$\{P\}([^`]+)`/);
  const img = m ? m[1] : null;
  const exists = img ? fs.existsSync('public/images/projects/' + img) : false;
  console.log(s, '=>', img, exists ? 'OK' : 'MISSING');
}