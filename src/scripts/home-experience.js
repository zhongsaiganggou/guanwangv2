// WEB-EXPERIENCE-01 · HomeExperience 交互
// 真实交互：导航/抽屉、滚动揭示、Hero 视差、数字计数、方案联动、案例展厅、
// 制造工序滚动叙事、3D 结构浏览器按需加载。尊重 Reduced Motion；JS 关闭时内容仍可读。
(function () {
  'use strict';
  var doc = document;
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches || doc.documentElement.getAttribute('data-rm') === '1';

  /* ---------- header solid ---------- */
  var header = doc.getElementById('zxHeader');
  function onScrollHeader() { if (header) header.classList.toggle('is-solid', window.scrollY > 40); }
  onScrollHeader();

  /* ---------- drawer ---------- */
  var drawer = doc.getElementById('zxDrawer');
  var toggle = doc.getElementById('zxToggle');
  function openDrawer() { if (!drawer) return; drawer.dataset.open = 'true'; drawer.setAttribute('aria-hidden', 'false'); if (toggle) toggle.setAttribute('aria-expanded', 'true'); var c = drawer.querySelector('.zx-drawer-close'); if (c) c.focus(); doc.body.style.overflow = 'hidden'; }
  function closeDrawer() { if (!drawer) return; drawer.dataset.open = 'false'; drawer.setAttribute('aria-hidden', 'true'); if (toggle) { toggle.setAttribute('aria-expanded', 'false'); toggle.focus(); } doc.body.style.overflow = ''; }
  if (toggle) toggle.addEventListener('click', function () { drawer.dataset.open === 'true' ? closeDrawer() : openDrawer(); });
  if (drawer) {
    drawer.querySelectorAll('[data-drawer-close]').forEach(function (b) { b.addEventListener('click', closeDrawer); });
    drawer.querySelectorAll('.zx-drawer-link').forEach(function (a) { a.addEventListener('click', closeDrawer); });
  }
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawer && drawer.dataset.open === 'true') closeDrawer(); });

  /* ---------- solutions dropdown ---------- */
  var navItem = doc.getElementById('zxSolutionsItem');
  if (navItem) {
    var trigger = navItem.querySelector('.zx-nav-trigger');
    function setNav(open) { navItem.dataset.open = open ? 'true' : 'false'; if (trigger) trigger.setAttribute('aria-expanded', open ? 'true' : 'false'); }
    navItem.addEventListener('mouseenter', function () { setNav(true); });
    navItem.addEventListener('mouseleave', function () { setNav(false); });
    if (trigger) trigger.addEventListener('click', function (e) { e.preventDefault(); setNav(navItem.dataset.open !== 'true'); });
    navItem.addEventListener('focusout', function (e) { if (!navItem.contains(e.relatedTarget)) setNav(false); });
  }

  /* ---------- reveal ---------- */
  var revealEls = [].slice.call(doc.querySelectorAll('.zx-reveal'));
  if ('IntersectionObserver' in window && !RM) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); ro.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { ro.observe(el); });
  } else { revealEls.forEach(function (el) { el.classList.add('is-in'); }); }

  /* ---------- hero parallax + counters + scroll cue ---------- */
  var heroMedia = doc.querySelector('.zx-hero-media');
  var ticking = false;
  function onScroll() {
    onScrollHeader();
    if (!ticking) {
      window.requestAnimationFrame(function () {
        if (heroMedia && !RM && window.scrollY < window.innerHeight) {
          heroMedia.style.transform = 'translateY(' + (window.scrollY * 0.18) + 'px)';
        }
        ticking = false;
      });
      ticking = true;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  var counters = [].slice.call(doc.querySelectorAll('[data-count]'));
  if ('IntersectionObserver' in window && !RM) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, target = parseInt(el.getAttribute('data-count'), 10), t0 = null;
        function step(ts) { if (!t0) t0 = ts; var p = Math.min((ts - t0) / 1200, 1); el.textContent = Math.round(target * p); if (p < 1) requestAnimationFrame(step); }
        requestAnimationFrame(step); co.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { co.observe(el); });
  }

  /* ---------- solutions feature switch ---------- */
  var solItems = [].slice.call(doc.querySelectorAll('.zx-sol-item'));
  var solImg = doc.getElementById('zxSolImg');
  var solTitle = doc.getElementById('zxSolTitle');
  var solDesc = doc.getElementById('zxSolDesc');
  function setSol(item) {
    solItems.forEach(function (i) { i.classList.toggle('is-active', i === item); });
    if (solImg && item.dataset.img) { solImg.style.opacity = '0'; setTimeout(function () { solImg.src = item.dataset.img; solImg.alt = item.dataset.title || solImg.alt; solImg.style.opacity = '1'; }, 200); }
    if (solTitle) solTitle.textContent = item.dataset.title || '';
    if (solDesc) solDesc.textContent = item.dataset.desc || '';
  }
  solItems.forEach(function (item) {
    item.addEventListener('mouseenter', function () { setSol(item); });
    item.addEventListener('focus', function () { setSol(item); });
    item.addEventListener('click', function (e) { if (window.innerWidth < 1024) { /* mobile: follow link */ } else { e.preventDefault(); setSol(item); } });
  });

  /* ---------- case gallery ---------- */
  var caseDataEl = doc.getElementById('zxCaseData');
  var CASES = [];
  try { CASES = JSON.parse(caseDataEl ? caseDataEl.textContent : '[]'); } catch (e) { CASES = []; }
  var caseState = { filter: 'all', idx: 0 };
  function filtered() { return caseState.filter === 'all' ? CASES : CASES.filter(function (c) { return c.cat === caseState.filter; }); }
  var caseImgs = [].slice.call(doc.querySelectorAll('.zx-case-visual img'));
  var elMeta = doc.getElementById('zxCaseMeta'), elTitle = doc.getElementById('zxCaseTitle'), elSpecs = doc.getElementById('zxCaseSpecs'), elScope = doc.getElementById('zxCaseScope'), elCount = doc.getElementById('zxCaseCount'), elLink = doc.getElementById('zxCaseLink'), elTag = doc.getElementById('zxCaseTag');
  function renderCase() {
    var list = filtered(); if (!list.length) return;
    caseState.idx = (caseState.idx + list.length) % list.length;
    var c = list[caseState.idx];
    caseImgs.forEach(function (img) { var on = img.getAttribute('data-slug') === c.slug; if (on && !img.getAttribute('src') && img.getAttribute('data-src')) img.setAttribute('src', img.getAttribute('data-src')); img.classList.toggle('is-active', on); });
    if (elMeta) elMeta.textContent = c.meta;
    if (elTitle) elTitle.textContent = c.name;
    if (elTag) elTag.textContent = c.tag;
    if (elScope) elScope.textContent = c.scope;
    if (elCount) elCount.textContent = (caseState.idx + 1) + ' / ' + list.length;
    if (elLink) elLink.setAttribute('href', c.href);
    if (elSpecs) { elSpecs.innerHTML = ''; c.specs.forEach(function (s) { var d = doc.createElement('div'); d.className = 'zx-case-spec'; d.innerHTML = '<dt></dt><dd></dd>'; d.querySelector('dt').textContent = s.label; d.querySelector('dd').textContent = s.value; elSpecs.appendChild(d); }); }
  }
  var tabs = [].slice.call(doc.querySelectorAll('.zx-case-tab'));
  tabs.forEach(function (tab) { tab.addEventListener('click', function () { tabs.forEach(function (t) { t.setAttribute('aria-pressed', t === tab ? 'true' : 'false'); }); caseState.filter = tab.dataset.filter; caseState.idx = 0; renderCase(); }); });
  var prev = doc.getElementById('zxCasePrev'), next = doc.getElementById('zxCaseNext');
  if (prev) prev.addEventListener('click', function () { caseState.idx--; renderCase(); });
  if (next) next.addEventListener('click', function () { caseState.idx++; renderCase(); });
  if (CASES.length) renderCase();

  /* ---------- manufacturing scroll narrative ---------- */
  var mfgSteps = [].slice.call(doc.querySelectorAll('.zx-mfg-step'));
  var mfgImgs = [].slice.call(doc.querySelectorAll('.zx-mfg-visual img'));
  var mfgFill = doc.getElementById('zxMfgFill');
  var mfgNum = doc.getElementById('zxMfgNum');
  function setMfg(i) {
    mfgSteps.forEach(function (s, k) { s.classList.toggle('is-active', k === i); });
    mfgImgs.forEach(function (img, k) { var on = k === i; if (on && !img.getAttribute('src') && img.getAttribute('data-src')) img.setAttribute('src', img.getAttribute('data-src')); img.classList.toggle('is-active', on); });
    if (mfgFill) mfgFill.style.height = ((i + 1) / mfgSteps.length * 100) + '%';
    if (mfgNum) mfgNum.textContent = ('0' + (i + 1)).slice(-2);
  }
  if (mfgSteps.length) {
    setMfg(0);
    if ('IntersectionObserver' in window) {
      var mo = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { var i = mfgSteps.indexOf(en.target); if (i >= 0) setMfg(i); } });
      }, { threshold: 0.5, rootMargin: '-20% 0px -30% 0px' });
      mfgSteps.forEach(function (s) { mo.observe(s); });
    }
    mfgSteps.forEach(function (s, i) { s.addEventListener('click', function () { setMfg(i); }); });
  }

  /* ---------- building viewer (lazy) ---------- */
  var stage = doc.getElementById('zxStage');
  var loadBtn = doc.getElementById('zxStageLoad');
  var viewer = null;
  var compName = doc.getElementById('zxCompName'), compDesc = doc.getElementById('zxCompDesc');
  var asmSteps = [].slice.call(doc.querySelectorAll('.zx-asm-step'));
  function wireViewer(v) {
    viewer = v;
    stage.classList.add('is-live');
    doc.querySelectorAll('.zx-mode').forEach(function (b) {
      b.addEventListener('click', function () {
        doc.querySelectorAll('.zx-mode').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        v.setMode(b.dataset.mode);
      });
    });
    asmSteps.forEach(function (b, i) {
      b.addEventListener('click', function () {
        asmSteps.forEach(function (x, k) { x.setAttribute('aria-current', k === i ? 'true' : 'false'); });
        v.setStage(i);
      });
    });
    var reset = doc.getElementById('zxReset'); if (reset) reset.addEventListener('click', function () { v.reset(); });
    var rot = doc.getElementById('zxRotate'); if (rot) rot.addEventListener('click', function () { var on = rot.getAttribute('aria-pressed') !== 'true'; rot.setAttribute('aria-pressed', on ? 'true' : 'false'); v.setAutoRotate(on); });
  }
  function loadViewer() {
    if (viewer || !stage) return;
    if (loadBtn) { loadBtn.disabled = true; loadBtn.querySelector('span').textContent = loadBtn.dataset.loading || 'Loading…'; }
    import('./building-viewer.js').then(function (m) {
      var i18n = window.__ZX_BUILD_I18N || {};
      var v = m.initBuildingViewer(stage, {
        reducedMotion: RM,
        i18n: i18n,
        onPick: function (d) { if (compName) compName.textContent = d.name; if (compDesc) compDesc.textContent = d.desc; },
      });
      // wire AFTER init returns: onReady fires synchronously inside init, before `v` is assigned.
      if (v) wireViewer(v);
    }).catch(function (err) {
      if (loadBtn) { loadBtn.disabled = false; loadBtn.querySelector('span').textContent = loadBtn.dataset.retry || 'Retry'; }
      var note = doc.getElementById('zxStageFallback'); if (note) note.hidden = false;
      if (window.console) console.warn('3D viewer unavailable, static poster kept:', err);
    });
  }
  if (loadBtn) loadBtn.addEventListener('click', loadViewer);
  // 进入视口后预热（不自动加载，保留用户控制与性能）
  if (stage && 'IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { stage.classList.add('is-near'); so.disconnect(); } }, { rootMargin: '200px' });
    so.observe(stage);
  }

  /* ---------- back to top ---------- */
  var top = doc.getElementById('zxBackTop');
  if (top) top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); });
})();