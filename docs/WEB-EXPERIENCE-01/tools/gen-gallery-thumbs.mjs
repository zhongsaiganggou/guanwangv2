// WEB-EXPERIENCE-01 · generate 900w webp gallery thumbs to cut homepage initial bytes.
import sharp from 'sharp'; import fs from 'node:fs'; import path from 'node:path';
const SRC = [
 '/images/products/01-industrial.jpg','/images/products/04-warehouse-logistics.jpg','/images/products/02-mining-energy.jpg','/images/products/05-agriculture-special.jpg','/images/products/03-commercial-public.jpg','/images/products/06-custom-engineering.jpg',
 '/images/projects/overseas/clean/t2-kingpost.jpg','/images/projects/overseas/clean/j102-station.jpg','/images/projects/cnpc-sixth-construction-cracking-furnace-aerial-view.jpg','/images/projects/cnooc-pr6-pipe-rack-frame-aerial-rendering.jpg','/images/projects/shenzhen-international-zhanjiang-logistics-port-aerial-rendering.jpg','/images/projects/shantou-luxshare-precision-electronics-aerial-rendering.jpg',
 '/images/home-v3/mfg-1-cnc-cutting.jpg','/images/home-v3/fct-3-assembly.jpg','/images/home-v3/mfg-2-welding.jpg','/images/home-v3/mfg-4-painting.jpg','/images/home-v3/mfg-3-qc.jpg','/images/export/container-loading-310_web.jpg',
 '/images/export/loading-truck_web.jpg'
];
const outDir='public/images/home-exp'; fs.mkdirSync(outDir,{recursive:true});
let total=0;
for(const s of SRC){
  const base=path.basename(s).replace(/\.(jpg|jpeg|png|webp)$/i,'');
  const out=path.join(outDir, base+'-900.webp');
  const src=path.join('public', s);
  if(!fs.existsSync(src)){ console.log('MISS',src); continue; }
  await sharp(src).resize({width:900,withoutEnlargement:true}).webp({quality:72}).toFile(out);
  const kb=Math.round(fs.statSync(out).size/1024); total+=kb;
  console.log(base, kb+'KB');
}
console.log('THUMBS DONE totalKB', total);