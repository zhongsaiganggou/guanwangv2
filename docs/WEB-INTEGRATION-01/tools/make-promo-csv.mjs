import fs from 'node:fs';
const j=JSON.parse(fs.readFileSync('docs/WEB-INTEGRATION-01/evidence/build-inspect-integration.json','utf8'));
const rows=[];
const newZhLegacy=new Set(['zh/blog/gangjiegou-changfang-zaojia-zhinan/index.html','zh/blog/gangjiegou-gongchang-xuanze-zhinan/index.html']);
const staticReasons={
  'en/engineering-design/index.html':'工程设计/深化核心服务页，A级主推，保留大型 banner 与三图展示；主询盘 CTA 保留',
  'zh/engineering-design/index.html':'工程设计/深化核心服务页，A级主推，保留大型 banner 与三图展示；主询盘 CTA 保留',
  'en/project-planning/index.html':'项目前期规划核心页，A级主推，保留 banner；适合无图纸早期客户',
  'zh/project-planning/index.html':'项目前期规划核心页，A级主推，保留 banner；适合无图纸早期客户',
  'en/steel-warehouse/index.html':'钢结构仓库产品页，A级主推，仓库布局与在线配置高度相关，保留 banner',
  'zh/steel-warehouse/index.html':'钢结构仓库产品页，A级主推，仓库布局与在线配置高度相关，保留 banner',
  'en/steel-workshop/index.html':'钢结构厂房产品页，A级主推，厂房方案探索相关，保留 banner',
  'zh/steel-workshop/index.html':'钢结构厂房产品页，A级主推，厂房方案探索相关，保留 banner',
  'en/commercial-public-steel-buildings/index.html':'商业/公共建筑解决方案页，B级辅助卡片；不抢制造采购 CTA',
  'zh/commercial-public-steel-buildings/index.html':'商业/公共建筑解决方案页，B级辅助卡片；不抢制造采购 CTA',
  'en/steel-mining-factory/index.html':'矿业/工业厂房方案页，B级辅助卡片；前期布局相关',
  'zh/steel-mining-factory/index.html':'矿业/工业厂房方案页，B级辅助卡片；前期布局相关',
  'en/markets/malaysia/index.html':'马来西亚国家页，存在 CIDB/本地规范前期规划需求，B级辅助卡片',
  'zh/markets/malaysia/index.html':'马来西亚国家页，存在 CIDB/本地规范前期规划需求，B级辅助卡片',
  'en/special-custom-steel-structures/index.html':'特殊/定制钢结构方案页，B级辅助卡片；前期形态探索相关',
  'zh/special-custom-steel-structures/index.html':'特殊/定制钢结构方案页，B级辅助卡片；前期形态探索相关',
  'en/projects/index.html':'工程案例列表页，C级轻量文字链接；让位案例浏览，不插入大图板块',
  'zh/projects/index.html':'工程案例列表页，C级轻量文字链接；让位案例浏览，不插入大图板块',
  'en/contact/index.html':'询盘联系页，D级移除设计台 promo，避免分流图纸/表单主转化',
  'zh/contact/index.html':'询盘联系页，D级移除设计台 promo，避免分流图纸/表单主转化',
  'en/steel-structure-quote/index.html':'报价落地页（Google Ads），D级移除设计台 promo，保护询盘转化',
  'zh/steel-structure-quote/index.html':'报价落地页（Google Ads），D级移除设计台 promo，保护询盘转化'
};
const tierOrder=['A','B','C','D'];
for(const t of tierOrder){ for(const p of j.promo.pages[t]){
  const lang=p.startsWith('zh/')?'zh':'en';
  const type=p.includes('/blog/')?'blog':(p.match(/^en\/|^zh\//)&&p.split('/').length===3?'产品/服务页':'其他');
  let display, action, reason;
  if(t==='A'){ display='DesignToolPromo banner（tier A）'; action='保留/升级为 A 级：大型视觉横幅 + 三图 + 双 CTA（设计台 + 询盘）'; reason=staticReasons[p]||'高相关场景页，保留 A 级展示'; }
  else if(t==='B'){
    if(p.includes('/blog/')){ display='DesignToolPromo compact（tier B）'; action='旧模板 promo 统一改为 B 级简洁卡片'; reason='场景型/布局类文章，读者处于规划前期，辅助展示且不打断阅读'; }
    else { display='DesignToolPromo compact（tier B）'; action='保留并统一为 B 级简洁卡片'; reason=staticReasons[p]||'相关辅助展示'; }
  }
  else if(t==='C'){
    display='DesignToolInline（tier C）'; action=p.includes('/blog/')?'移除模板 promo，改为 C 级轻量文字链接':'移除 promo，改为 C 级轻量文字链接';
    reason=p.includes('/blog/')?'技术选型/图纸/结构对比类文章，仅少量读者有前期方案需求，避免大型 promo 干扰技术阅读':'案例列表页，以浏览案例为主，轻量链接足够';
  }
  else {
    display='无（promo 已移除）'; action='移除设计台 promo';
    reason=staticReasons[p]||'强交易/采购/成本/交付/安装/法规/CIDB 等意图，优先保护询盘与专业内容，不主动分流';
  }
  rows.push({page:'/'+p.replace(/index\.html$/,''),lang,type,oldRange:newZhLegacy.has(p)?'否（本轮补识别，原旧正则漏计）':'是',tier:t,display,action,reason});
}}
const esc=v=>'"'+String(v).replaceAll('"','""')+'"';
const csv='\uFEFF'+['页面路径,语种,页面类型,旧275页范围,分级,最终展示形式,处理动作,理由'].concat(rows.map(r=>[r.page,r.lang,r.type,r.oldRange,r.tier,r.display,r.action,r.reason].map(esc).join(','))).join('\n')+'\n';
fs.writeFileSync('docs/WEB-INTEGRATION-01/04-275页设计推广分级清单.csv',csv,'utf8');
console.log('rows',rows.length,'tiers',Object.fromEntries(tierOrder.map(t=>[t,rows.filter(r=>r.tier===t).length])));
