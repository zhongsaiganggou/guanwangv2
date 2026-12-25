// Build old-vs-new visual comparison contact sheets (sharp).
import sharp from 'sharp';
import fs from 'node:fs'; import path from 'node:path';
const A='docs/WEB-EXPERIENCE-01/evidence/audit/screenshots';
const B='docs/WEB-EXPERIENCE-01/evidence/home-test/screenshots';
const OUT='docs/WEB-EXPERIENCE-01/evidence/comparison'; fs.mkdirSync(OUT,{recursive:true});
async function pair(oldF,newF,out,label){
  const w=720;
  const old=await sharp(path.join(A,oldF)).resize(w,null,{fit:'inside'}).jpeg({quality:80}).toBuffer();
  const nw=await sharp(path.join(B,newF)).resize(w,null,{fit:'inside'}).jpeg({quality:80}).toBuffer();
  const om=await sharp(old).metadata(), nm=await sharp(nw).metadata();
  const h=Math.max(om.height,nm.height);
  const pad=async(buf,mw,mh)=>sharp({create:{width:mw,height:mh,channels:3,background:'#111'}}).composite([{input:buf,top:0,left:0}]).jpeg({quality:80}).toBuffer();
  const ob=await pad(old,w,h), nb=await pad(nw,w,h);
  const gap=8;
  await sharp({create:{width:w*2+gap,height:h,channels:3,background:'#111'}})
    .composite([{input:ob,top:0,left:0},{input:nb,top:0,left:w+gap}])
    .jpeg({quality:82}).toFile(path.join(OUT,out));
  console.log('wrote',out,label);
}
await pair('prod-en-d0.jpg','en-d-hero.jpg','old-vs-new-en-hero.jpg','EN hero: left=Production(old) right=Experience(new)');
await pair('prod-zh-d0.jpg','zh-d-hero.jpg','old-vs-new-zh-hero.jpg','ZH hero: left=old right=new');
await pair('prod-en-m0.jpg','en-m-hero.jpg','old-vs-new-en-mobile.jpg','EN mobile: left=old right=new');
await pair('prod-en-steel-workshop-d0.jpg','en-d-cases.jpg','old-workshop-vs-new-cases.jpg','left=old workshop card-wall right=new case gallery');
console.log('DONE');