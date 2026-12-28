// WEB-EXPERIENCE-01 · HomeExperience 交互
// 真实交互：导航/抽屉、滚动揭示、Hero 视差、数字计数、方案联动、案例展厅、
// 制造工序滚动叙事、3D 结构浏览器按需加载。尊重 Reduced Motion；JS 关闭时内容仍可读。
(function () {
  'use strict';
  var doc = document;
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches || doc.documentElement.getAttribute('data-rm') === '1';
  var conn = navigator.connection || {};
  var LOW = !!(conn.saveData || (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4));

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
  var revealAll = function () { revealEls.forEach(function (el) { el.classList.add('is-in'); }); };
  if ('IntersectionObserver' in window && !RM) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); ro.unobserve(en.target); } });
    }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
    revealEls.forEach(function (el) { ro.observe(el); });
    // 安全兜底：后台标签页/快滚/bfcache 等极端情况下不长期留白
    window.setTimeout(revealAll, 6000);
    window.addEventListener('pageshow', function (e) { if (e.persisted) revealAll(); });
  } else { revealAll(); }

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
  var solCta = doc.getElementById('zxSolCta');
  var solFeature = doc.querySelector('.zx-sol-feature');
  var solReq = 0;
  function setSol(item) {
    if (!item) return;
    solItems.forEach(function (i) {
      var on = i === item;
      i.classList.toggle('is-active', on);
      if (on) i.setAttribute('aria-current', 'true'); else i.removeAttribute('aria-current');
    });
    if (solTitle) solTitle.textContent = item.getAttribute('data-title') || '';
    if (solDesc) solDesc.textContent = item.getAttribute('data-desc') || '';
    if (solCta && item.getAttribute('href')) solCta.setAttribute('href', item.getAttribute('href'));
    if (solImg && item.dataset.img && solImg.getAttribute('src') !== item.dataset.img) {
      var req = ++solReq, url = item.dataset.img, alt = item.getAttribute('data-alt') || item.dataset.title || '';
      var pre = new Image();
      pre.onload = function () {
        if (req !== solReq) return;
        solImg.style.opacity = '0';
        setTimeout(function () {
          if (req !== solReq) return;
          solImg.src = url; solImg.alt = alt; solImg.style.opacity = '1';
        }, RM ? 0 : 140);
      };
      pre.src = url;
      pre.onerror = function () { if (req === solReq && solImg) solImg.style.opacity = '1'; };
    } else if (solImg && item.dataset.alt) {
      solImg.alt = item.dataset.alt;
    }
  }
  // 接近方案区时在后台空闲预载 7 张场景图，避免首次跨境加载导致快速划过图片滞后于标题
  (function preloadSolImages() {
    if (!solItems.length || !('IntersectionObserver' in window) || conn.saveData) return;
    var preloaded = false;
    var sobs = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting || preloaded) return;
      preloaded = true; sobs.disconnect();
      var urls = solItems.map(function (it) { return it.dataset.img; }).filter(Boolean);
      var idx = 0;
      function next() {
        if (idx >= urls.length) return;
        var im = new Image();
        im.onload = im.onerror = function () { setTimeout(next, 60); };
        im.src = urls[idx++];
      }
      next();
    }, { rootMargin: '600px' });
    sobs.observe(solFeature || solItems[0]);
  })();
  solItems.forEach(function (item) {
    item.addEventListener('mouseenter', function () { if (window.innerWidth >= 1024) setSol(item); });
    item.addEventListener('focus', function () { setSol(item); });
    item.addEventListener('click', function (e) {
      var isMobileLayout = window.innerWidth < 1024;
      if (isMobileLayout && !item.classList.contains('is-active')) {
        e.preventDefault();
        setSol(item);
        if (solFeature) solFeature.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'nearest' });
      } else if (!isMobileLayout) {
        e.preventDefault();
        setSol(item);
      }
      // mobile 第二次点击已激活项（或直接点特色卡 CTA）进入该类真实分类页
    });
  });

  /* ---------- case gallery ---------- */
  var caseDataEl = doc.getElementById('zxCaseData');
  var CASES = [];
  try { CASES = JSON.parse(caseDataEl ? caseDataEl.textContent : '[]'); } catch (e) { CASES = []; }
  var caseState = { filter: 'all', idx: 0 };
  function filtered() { return caseState.filter === 'all' ? CASES : CASES.filter(function (c) { return c.cat === caseState.filter; }); }
  var caseImgs = [].slice.call(doc.querySelectorAll('.zx-case-visual img'));
  var elMeta = doc.getElementById('zxCaseMeta'), elTitle = doc.getElementById('zxCaseTitle'), elSpecs = doc.getElementById('zxCaseSpecs'), elScope = doc.getElementById('zxCaseScope'), elCount = doc.getElementById('zxCaseCount'), elLink = doc.getElementById('zxCaseLink'), elTag = doc.getElementById('zxCaseTag');

  // 共享图片兜底：缩略 WebP 失败时回退原图 JPG（仅重试一次，绝不无限循环）
  var fallbackBound = typeof WeakSet !== 'undefined' ? new WeakSet() : null;
  function bindImgFallback(img) {
    if (!img || (fallbackBound && fallbackBound.has(img))) return;
    if (fallbackBound) fallbackBound.add(img);
    img.addEventListener('error', function () {
      var full = img.getAttribute('data-full');
      if (full && img.getAttribute('data-used-full') !== '1') {
        img.setAttribute('data-used-full', '1');
        img.setAttribute('src', full);
      }
    });
  }
  function ensureImgSrc(img) {
    if (img && !img.getAttribute('src') && img.getAttribute('data-src')) img.setAttribute('src', img.getAttribute('data-src'));
  }
  // 仅当目标图已就绪（或加载完成）才切换 is-active；慢网下保留上一张可见图，杜绝空白框
  function showWhenLoaded(img, imgs, token, getToken, onApply) {
    if (!img) { if (onApply) onApply(); return; }
    bindImgFallback(img);
    var apply = function () {
      if (token !== getToken()) return;
      imgs.forEach(function (it) { it.classList.toggle('is-active', it === img); });
      if (onApply) onApply();
    };
    if (img.complete && img.naturalWidth > 0) { apply(); return; }
    ensureImgSrc(img);
    if (img.complete && img.naturalWidth > 0) { apply(); return; }
    img.addEventListener('load', apply, { once: true });
  }
  function preloadThumbsIdle(imgs) {
    if (!imgs.length || conn.saveData || (conn.effectiveType && /(^|-)2g$/.test(conn.effectiveType))) return;
    var idx = 0;
    function step() {
      if (idx >= imgs.length) return;
      var url = imgs[idx++].getAttribute('data-src');
      if (url) { var pre = new Image(); pre.src = url; }
      window.setTimeout(step, 120);
    }
    window.setTimeout(step, 300);
  }

  function renderCase() {
    var list = filtered(); if (!list.length) return;
    caseState.idx = (caseState.idx + list.length) % list.length;
    var c = list[caseState.idx];
    var target = null;
    caseImgs.forEach(function (img) { if (img.getAttribute('data-slug') === c.slug) target = img; });
    var req = ++caseImgReq;
    var applyMeta = function () {
      if (elMeta) elMeta.textContent = c.meta;
      if (elTitle) elTitle.textContent = c.name;
      if (elTag) elTag.textContent = c.tag;
      if (elScope) elScope.textContent = c.scope;
      if (elCount) elCount.textContent = (caseState.idx + 1) + ' / ' + list.length;
      if (elLink) elLink.setAttribute('href', c.href);
      if (elSpecs) { elSpecs.innerHTML = ''; c.specs.forEach(function (s) { var d = doc.createElement('div'); d.className = 'zx-case-spec'; d.innerHTML = '<dt></dt><dd></dd>'; d.querySelector('dt').textContent = s.label; d.querySelector('dd').textContent = s.value; elSpecs.appendChild(d); }); }
    };
    if (target) showWhenLoaded(target, caseImgs, req, function () { return caseImgReq; }, applyMeta);
    else applyMeta();
  }
  var caseImgReq = 0;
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
  var mfgImgReq = 0;
  function setMfg(i) {
    mfgSteps.forEach(function (s, k) { s.classList.toggle('is-active', k === i); });
    var target = mfgImgs[i];
    if (target) { var req = ++mfgImgReq; showWhenLoaded(target, mfgImgs, req, function () { return mfgImgReq; }); }
    if (mfgFill) mfgFill.style.height = ((i + 1) / mfgSteps.length * 100) + '%';
    if (mfgNum) mfgNum.textContent = ('0' + (i + 1)).slice(-2);
  }
  // 展厅与制造区接近视口后再空闲预载小尺寸缩略图（保护首屏 LCP，兼顾慢网切换）
  (function idlePreloadGalleries() {
    if (!('IntersectionObserver' in window)) return;
    var jobs = [
      { sel: '.zx-case-visual', imgs: caseImgs },
      { sel: '.zx-mfg-visual', imgs: mfgImgs },
    ];
    jobs.forEach(function (job) {
      var host = doc.querySelector(job.sel);
      if (!host) return;
      var po = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting) return;
        po.disconnect();
        var run = function () { preloadThumbsIdle(job.imgs); };
        if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 1500 });
        else run();
      }, { rootMargin: '400px 0px' });
      po.observe(host);
    });
  })();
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
        lowPower: LOW,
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
  if (loadBtn) {
    loadBtn.addEventListener('click', loadViewer);
    loadBtn.addEventListener('pointerenter', function () { import('./building-viewer.js').catch(function () {}); }, { once: true });
  }
  // 进入视口附近后在空闲时段预热 3D JS 模块代码（不初始化 WebGL、不占首屏网络），WebGL 仍由用户点击触发
  if (stage && 'IntersectionObserver' in window) {
    var warmed = false;
    var so = new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) {
        stage.classList.add('is-near');
        if (!warmed && !LOW && !(conn.saveData)) {
          warmed = true;
          var warm = function () { import('./building-viewer.js').catch(function () {}); };
          if ('requestIdleCallback' in window) window.requestIdleCallback(warm, { timeout: 2000 }); else setTimeout(warm, 800);
        }
        so.disconnect();
      }
    }, { rootMargin: '200px' });
    so.observe(stage);
  }

  /* ---------- desktop rail WeChat independent QR popover ---------- */
  var wxGroup = doc.getElementById('zxRailWx'), wxBtn = doc.getElementById('zxWxBtn'), wxPanel = doc.getElementById('zxWxPanel'), wxCloseBtn = doc.getElementById('zxWxClose');
  if (wxGroup && wxBtn && wxPanel) {
    var wxTimer = null, wxLoaded = false, wxPinned = false, wxSkipFocus = false;
    var loadQrImgs = function () {
      if (wxLoaded) return;
      wxLoaded = true;
      wxPanel.querySelectorAll('img[data-src]').forEach(function (im) { im.setAttribute('src', im.getAttribute('data-src')); });
    };
    var openWx = function () {
      if (wxTimer) { clearTimeout(wxTimer); wxTimer = null; }
      loadQrImgs();
      wxPanel.hidden = false;
      wxBtn.setAttribute('aria-expanded', 'true');
    };
    var closeWx = function () {
      if (wxTimer) { clearTimeout(wxTimer); wxTimer = null; }
      wxPanel.hidden = true;
      wxBtn.setAttribute('aria-expanded', 'false');
    };
    wxGroup.addEventListener('mouseenter', function () { if (window.matchMedia('(hover: hover)').matches) openWx(); });
    wxGroup.addEventListener('mouseleave', function () {
      if (window.matchMedia('(hover: hover)').matches && !wxPinned) {
        if (wxTimer) clearTimeout(wxTimer);
        wxTimer = setTimeout(function () { if (!wxPinned) closeWx(); }, 200);
      }
    });
    wxGroup.addEventListener('focusin', function () { if (wxSkipFocus) return; openWx(); });
    wxGroup.addEventListener('focusout', function (e) { if (!wxGroup.contains(e.relatedTarget)) { wxPinned = false; closeWx(); } });
    wxBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (window.matchMedia('(hover: none)').matches) {
        // 触屏无 hover 设备（如 ≥1024 平板）打开全屏大图弹窗，支持长按识别二维码
        var mbOpener = doc.querySelector('.zx-mobilebar [data-wx-open]');
        if (mbOpener) { wxPinned = false; closeWx(); mbOpener.click(); return; }
      }
      // 桌面：Hover 只预览，Click 钉住保持打开；再次点击或 Esc/外部点击关闭
      if (wxPinned && !wxPanel.hidden) { wxPinned = false; closeWx(); } else { wxPinned = true; openWx(); }
    });
    var focusWxBtnNoOpen = function () { wxSkipFocus = true; wxBtn.focus(); wxSkipFocus = false; };
    if (wxCloseBtn) wxCloseBtn.addEventListener('click', function (e) { e.stopPropagation(); wxPinned = false; closeWx(); focusWxBtnNoOpen(); });
    doc.addEventListener('click', function (e) { if (!wxPanel.hidden && !wxGroup.contains(e.target)) { wxPinned = false; closeWx(); } });
    doc.addEventListener('keydown', function (e) { if ((e.key === 'Escape' || e.key === 'Esc') && !wxPanel.hidden) { wxPinned = false; closeWx(); focusWxBtnNoOpen(); } });
  }

  /* ---------- back to top ---------- */
  var top = doc.getElementById('zxBackTop');
  if (top) top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); });
})();