// WEB-EXPERIENCE-02B · 视觉缺陷与图片加载静态回归测试（Node 内置 test runner，零第三方依赖）
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

function walkAstro(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkAstro(p, out);
    else if (e.name.endsWith('.astro')) out.push(p);
  }
  return out;
}

test('site-d.css 不再用 background 简写 !important 抹掉内联背景图，且支持 project-img 内原生 img', () => {
  const css = read('src/styles/site-d.css');
  assert.equal(/background\s*:\s*var\(--d-paper-2\)\s*!important/.test(css), false, '禁止 background shorthand !important 覆盖背景图');
  assert.match(css, /\.site-d\s+\.project-img\s*>\s*img\s*\{[^}]*object-fit:\s*cover/);
});

test('全站普通案例卡 .project-img 使用原生 lazy img（有真实 src、alt、decoding=async），无残留背景图占位 div', () => {
  const files = walkAstro(path.join(root, 'src/pages'));
  let count = 0;
  for (const f of files) {
    const html = fs.readFileSync(f, 'utf8');
    assert.equal(/<div[^>]*class="project-img"[^>]*background-image/.test(html), false, `${f} 仍有 background-image div`);
    const blocks = [...html.matchAll(/<div class="project-img">([\s\S]*?)<\/div>/g)];
    for (const b of blocks) {
      const inner = b[1];
      const imgM = inner.match(/<img\b[^>]*>/);
      assert.ok(imgM, `${f} .project-img 内必须是 <img>`);
      const tag = imgM[0];
      const src = tag.match(/\ssrc="([^"]+)"/)?.[1];
      assert.ok(src && src.startsWith('/'), `${f} <img> 必须有非空站内 src`);
      assert.match(tag, /\bloading="lazy"/, `${f} ${src} 必须 loading="lazy"`);
      assert.match(tag, /\bdecoding="async"/, `${f} ${src} 必须 decoding="async"`);
      const alt = tag.match(/\salt="([^"]*)"/)?.[1] || '';
      assert.ok(alt.trim().length >= 2, `${f} ${src} 必须有真实 alt`);
      assert.ok(fs.existsSync(path.join(root, 'public', src)), `${f} 图片文件必须存在于 public/: ${src}`);
      count++;
    }
  }
  assert.equal(count, 45, '45 个普通案例卡应全部完成原生 img 转换');
});

test('中英文 steel-workshop 相关案例 section 有稳定锚点 id=related-projects 且四张项目图一一对应', () => {
  for (const lang of ['zh', 'en']) {
    const html = read(`src/pages/${lang}/steel-workshop/index.astro`);
    assert.match(html, /<section[^>]*id="related-projects"/);
  }
  const zhHtml = read('src/pages/zh/steel-workshop/index.astro');
  const section = zhHtml.match(/<section[^>]*id="related-projects"[\s\S]*?<\/section>/)?.[0] || '';
  const cards = [...section.matchAll(/<a\b[^>]*class="project-card[^"]*"[^>]*>([\s\S]*?)<\/a>/g)].map((m) => {
    const inner = m[1];
    return {
      title: inner.match(/<h3>(.*?)<\/h3>/)?.[1]?.trim() || '',
      img: inner.match(/<img\b[^>]*\bsrc="([^"]+)"/)?.[1] || '',
    };
  });
  const expect = [
    ['谢岗通用航空制造项目', 'shanghai-baoye-xiegang-aviation-manufacturing-aerial-rendering-clean.jpg'],
    ['广州高端装备研发生产基地', 'guangzhou-gongkong-high-end-equipment-base-aerial-rendering-clean.jpg'],
    ['逸仙生物科技高端制造厂房', 'guangdong-yixian-biotech-manufacturing-aerial-rendering-clean.jpg'],
    ['立讯精密电子信息产业中心', 'shantou-luxshare-precision-electronics-aerial-rendering-clean.jpg'],
  ];
  assert.equal(cards.length, expect.length, '相关案例卡数量应为 4 张');
  for (const [title, file] of expect) {
    const hit = cards.find((c) => c.title === title);
    assert.ok(hit, `缺少卡片 ${title}`);
    assert.ok(hit.img.endsWith(file), `${title} 必须配对应真实素材 ${file}，实际 ${hit.img}`);
  }
});

test('悬浮联系图标使用官方品牌色显式填充、白底、不用 CSS filter 变色、第4入口为 联系我们 / Contact Us', () => {
  const home = read('src/designs/HomeExperience.astro');
  const css = read('src/styles/home-experience.css');
  const dCss = read('src/styles/design-d.css');
  assert.match(home, /fill="#25D366"[^>]*><path d=\{WA_BRAND\}/);
  assert.match(home, /fill="#07C160"[^>]*><path d=\{WX_BRAND\}/);
  assert.match(home, /fill="#2563EB"/);
  assert.match(home, /fill="#1F4A70"/);
  assert.match(home, /support: '联系我们'/);
  assert.match(home, /support: 'Contact Us'/);
  assert.equal(/Online support/.test(home), false, '不再把联系页链接称作 Online support');
  // 按钮白底 + 选择器优先级压过 .zx-body a { color: inherit }
  assert.match(css, /\.zx-rail \.zx-rail-btn\s*\{[^}]*background:#ffffff/);
  assert.equal(/\.zx-rail-btn[^\n]*filter\s*:\s*(grayscale|brightness|invert)/.test(css), false, '禁止 filter 改变品牌图标颜色');
  assert.match(css, /\.zx-mobilebar\s*\{[^}]*background:#ffffff/);
  // 内页公共悬浮组件颜色
  assert.match(dCss, /\.dD \.float-wa-svg\s*\{[^}]*color:\s*#25D366/);
  assert.match(dCss, /\.dD \.float-wx-btn svg\s*\{[^}]*color:\s*#07C160/);
  assert.match(dCss, /\.dD \.float-email svg\s*\{[^}]*color:\s*#2563EB/);
  assert.match(dCss, /\.dD \.d-mobile-cta \.mobile-cta-wechat\s*\{[^}]*background:\s*#ffffff/);
  assert.equal(/#1a5c9e/.test(dCss), false, '内页不再用蓝色 #1a5c9e 充当微信图标色');
});

test('共用内页悬浮轨与首页/内页手机底栏均有第4入口电话听筒指向对应语言联系页，且手机底栏为4列白底', () => {
  const inner = read('src/components/SiteContactD.astro');
  const home = read('src/designs/HomeExperience.astro');
  const dCss = read('src/styles/design-d.css');
  const homeCss = read('src/styles/home-experience.css');
  assert.match(inner, /contactHref = lang === 'zh' \? '\/zh\/contact\/' : '\/en\/contact\/'/);
  assert.match(inner, /contact: '联系我们'/);
  assert.match(inner, /contact: 'Contact Us'/);
  assert.match(inner, /class="float-btn float-contact d-float-contact"[^>]*href=\{contactHref\}|href=\{contactHref\} class="float-btn float-contact d-float-contact"/);
  assert.match(inner, /class="mobile-cta-btn mobile-cta-contact"[^>]*href=\{contactHref\}|href=\{contactHref\} class="mobile-cta-btn mobile-cta-contact"/);
  assert.match(home, /<div class="zx-mobilebar"[\s\S]*?href=\{u\('contact\/'\)\}/);
  assert.equal((inner.match(/class="mobile-cta-btn /g) || []).length, 4, '内页手机底栏4个入口');
  assert.equal((home.match(/class="zx-mb-cell"/g) || []).length, 4, '首页手机底栏4个入口');
  assert.match(dCss, /\.dD \.d-mobile-cta\s*\{[^}]*grid-template-columns:\s*repeat\(4,\s*1fr\)/);
  assert.match(homeCss, /\.zx-mobilebar\s*\{[^}]*grid-template-columns:\s*repeat\(4,\s*1fr\)/);
});

test('二维码 180×180 浮层与按需加载、手机大图弹窗、联系方式指向保持不变', () => {
  const css = read('src/styles/home-experience.css');
  const home = read('src/designs/HomeExperience.astro');
  const inner = read('src/components/SiteContactD.astro');
  assert.match(css, /\.zx-rail-qr img\s*\{[^}]*width:180px;\s*height:180px/);
  assert.match(home, /data-src="\/images\/contact\/wechat-qr-iris\.png"/);
  assert.match(home, /data-src="\/images\/contact\/wechat-qr-export\.png"/);
  assert.match(home, /href="mailto:iris@zhongsai-steelstructure\.com"/);
  assert.match(home, /wa\.me\/8613113270408/);
  assert.ok(inner.includes('wechat-qr-iris.png') && inner.includes('wechat-qr-export.png'));
});

test('首页展厅与工序保留非首屏 loading="lazy" 且首图 SSR 可见、带原图 data-full 兜底与慢网非空白切换', () => {
  const home = read('src/designs/HomeExperience.astro');
  const js = read('src/scripts/home-experience.js');
  assert.match(home, /class:list=\{\{ 'is-active': i === 0 \}\} data-slug=\{cs\.slug\} data-src=\{thumb\(cs\.image\)\} data-full=\{cs\.image\} src=\{i === 0 \? thumb\(cs\.image\) : undefined\}[^>]*loading="lazy"/);
  assert.match(home, /data-src=\{thumb\(m\.img\)\} data-full=\{m\.img\}[^>]*loading="lazy"/);
  assert.equal(/data-full=\{m\.img\}[^>]*loading="eager"/.test(home), false, '非首屏工序图不得恢复 eager');
  assert.match(home, /id="zxCaseTitle">\{cases\[0\]\.name\}<\/h3>/);
  assert.match(js, /data-used-full/);
  assert.match(js, /function showWhenLoaded\(/);
  assert.match(js, /pre\.onerror = function/);
  assert.match(js, /window\.addEventListener\('pageshow'/);
});

test('慢网快切不闪空白：展厅/工序切换无 opacity 过渡低谷且案例文案随目标图就绪原子更新', () => {
  const homeCss = read('src/styles/home-experience.css');
  const js = read('src/scripts/home-experience.js');
  const caseRule = (homeCss.match(/\.zx-case-visual img\s*\{([^}]*)\}/) || [])[1] || '';
  const mfgRule = (homeCss.match(/\.zx-mfg-visual img\s*\{([^}]*)\}/) || [])[1] || '';
  assert.ok(caseRule && !/transition:[^;]*opacity/.test(caseRule), '展厅活动图不做 opacity 渐变避免连点透明低谷');
  assert.ok(mfgRule && !/transition:[^;]*opacity/.test(mfgRule), '工序活动图不做 opacity 渐变避免快切透明低谷');
  assert.match(js, /showWhenLoaded\(target, caseImgs, req, function \(\) \{ return caseImgReq; \}, applyMeta\)/);
});
