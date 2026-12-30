/* ==========================================================================
   PHASE 23-C9 — motion-c9.js
   Native JS only. No dependencies. All effects are additive:
   if this script fails, or prefers-reduced-motion is on, content stays visible.
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = false;
  try {
    reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (err) {
    reduceMotion = false;
  }

  var isZH = (document.documentElement.lang || '').toLowerCase().indexOf('zh') === 0;

  function onReady(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn, { once: true });
    } else {
      fn();
    }
  }

  function addClass(el, name) {
    if (el && el.classList) el.classList.add(name);
  }

  /* Shared accordion helper for the custom FAQ blocks that still use the
     legacy `hidden` attribute. Keeps max-height animation while preserving
     the no-JS visible state. */
  window.c9ToggleFaqAnswer = function (answer, open) {
    if (!answer) return;
    var item = answer.closest('.faq-item');
    answer.style.overflow = 'hidden';
    if (open) {
      window.clearTimeout(answer.__c9CloseTimer);
      answer.hidden = false;
      answer.style.maxHeight = '0px';
      void answer.offsetHeight;
      answer.style.maxHeight = answer.scrollHeight + 'px';
    } else {
      answer.style.maxHeight = answer.scrollHeight + 'px';
      void answer.offsetHeight;
      answer.style.maxHeight = '0px';
      window.clearTimeout(answer.__c9CloseTimer);
      answer.__c9CloseTimer = window.setTimeout(function () {
        if (!item || !item.classList.contains('open')) {
          answer.hidden = true;
          answer.style.maxHeight = '';
        }
      }, 380);
    }
  };

  /* ----------------------------------------------------------------------
     01 — Hero entrance
     ---------------------------------------------------------------------- */
  function setupHero() {
    if (reduceMotion) return;
    var roots = document.querySelectorAll(
      'main section[class*="hero"], main .d-hero, main .article-header, main .legacy-article-header'
    );
    if (!roots.length) return;

    var root = roots[0];
    if (!root) return;

    var seq = 0;
    var seen = new Set();

    function mark(el, index, media) {
      if (!el || !el.nodeType || seen.has(el)) return;
      seen.add(el);
      el.style.setProperty('--c9-hero-i', String(index));
      el.classList.add(media ? 'c9-hero--media' : 'c9-hero');
    }

    var eyebrow = root.querySelector('.eyebrow, .d-eyebrow, .hub-breadcrumb, .article-breadcrumb, .article-category');
    mark(eyebrow, 0);

    var h1 = root.querySelector('h1');
    if (h1) {
      var titleParts = h1.querySelectorAll(':scope > span');
      if (titleParts.length > 1) {
        for (var i = 0; i < titleParts.length; i++) {
          mark(titleParts[i], 1 + i);
        }
        seq = 1 + titleParts.length;
      } else {
        mark(h1, 1);
        seq = 2;
      }
    }

    var lead = root.querySelector('.lead, .hero-lead, .d-hero-lead, .projects-subtitle, .article-excerpt, .article-intro, .hero-capabilities');
    mark(lead, seq);
    seq += 1;

    var actions = root.querySelector('.detail-hero-actions, .d-hero-actions, .hero-capabilities, .contact-hero-ctas');
    if (actions) { mark(actions, seq); seq += 1; }

    var mediaRoot = root.classList.contains('d-hero')
      ? root.querySelector('.d-hero-pic')
      : root.querySelector('.detail-hero-bg, .project-hero-image, .hub-hero-bg, .contact-hero-visual, .article-cover picture, picture, img');
    if (mediaRoot) mark(mediaRoot, 1, true);

    var tail = root.querySelector('.d-hero-stats, .hero-strip, .hero-capabilities, .article-meta');
    if (tail) mark(tail, seq + 1);
  }

  /* ----------------------------------------------------------------------
     02 — Scroll reveal
     ---------------------------------------------------------------------- */
  function setupReveal() {
    if (reduceMotion || !('IntersectionObserver' in window)) return;

    var revealSelectors = [
      '.reveal',
      '.section-heading',
      '.d-trust-head',
      '.d-sec-head',
      '.d-mfg-copy > *',
      '.d-process-head',
      '.hub-section-head',
      '.contact-hero-text',
      '.about-intro',
      '.d-trust-item',
      '.d-sol-feature',
      '.d-sol-row',
      '.d-project-feature',
      '.d-project-row',
      '.d-project-aside',
      '.d-mfg-pic',
      '.d-process-list li',
      '.d-certline',
      '.d-faq-card',
      '.project-card-wrapper',
      '.mfg-card',
      '.cert-card',
      '.evidence-item',
      '.highlight-card',
      '.gallery-item',
      '.related-link-card',
      '.related-project-card',
      '.feature-card',
      '.capability-item',
      '.industry-card',
      '.requirement-card',
      '.component-category-card',
      '.product-card',
      '.dual-path-card',
      '.contact-card',
      '.trust-item',
      '.support-item',
      '.process-step',
      '.cap-card',
      '.about-fact-card',
      '.factory-tile',
      '.company-fact-item',
      '.ap-bento-card',
      '.ap-metric-card',
      '.ap-cidb-card',
      '.quote-info-card',
      '.mf-point',
      '.std-tag',
      '.article-related-card',
      '.legacy-related .related-card',
      '.article-cover',
      '.article-body > h2',
      '.legacy-article-body > h2',
      '.footer-grid > *'
    ];

    var candidates = [];
    revealSelectors.forEach(function (selector) {
      document.querySelectorAll(selector).forEach(function (el) {
        if (el.closest('.site-contact-d, .site-header, .mobile-nav, .no-projects')) return;
        if (el.hasAttribute('data-no-motion')) return;
        if (el.classList.contains('c9-reveal')) return;
        candidates.push(el);
      });
    });

    if (!candidates.length) {
      document.body.classList.add('c9-motion-ready');
      return;
    }

    var seen = new Set();
    var unique = [];
    candidates.forEach(function (el) {
      if (seen.has(el)) return;
      seen.add(el);
      if (el.offsetWidth === 0 && el.offsetHeight === 0) return;
      unique.push(el);
    });

    if (!unique.length) {
      document.body.classList.add('c9-motion-ready');
      return;
    }

    // 走查 M2 — 错峰以「区块」为组（section / band / footer），与首页 zs-rise 同一手感；
    // 延迟由 CSS 折算（--i × --c9-stagger），JS 只给序号。
    var groupCount = new Map();
    unique.forEach(function (el) {
      var group = el.closest('section, .band, footer') || el.parentElement || document.body;
      var count = groupCount.get(group) || 0;
      groupCount.set(group, count + 1);
      el.style.setProperty('--i', String(Math.min(count, 6)));
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-inview');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });

    // 首屏元素（视口 92% 以内）按设计不进 c9-reveal——但它们同样需要"逐条起势"，
    // 否则一屏内容会整体"啪"地出现（走查 M2）。这里给它们第二条通道 c9-enter：
    // 不设 opacity:0，内容自第一帧就可见，只做一次位移错峰（--i × --c9-stagger），
    // 因此没有 FOUC，也不会把 LCP 元素藏起来。
    var firstScreen = [];
    unique.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add('c9-enter');
        firstScreen.push(el);
        return;
      }
      el.classList.add('c9-reveal');
      observer.observe(el);
    });

    document.body.classList.add('c9-motion-ready');

    if (firstScreen.length) {
      // 走查 M2 复测口径：先把 c9-enter 的起点（translateY 12px）真正结算进样式，
      // 否则同一帧内翻到 is-inview 时浏览器拿不到起值，过渡会被并成一次瞬跳，
      // 实测 transition-delay 有阶梯、画面却"一次性全亮"。
      void firstScreen[0].offsetHeight;
      var cs = window.getComputedStyle(document.body);
      var stagger = parseFloat(cs.getPropertyValue('--c9-stagger')) || 70;
      var dur = parseFloat(cs.getPropertyValue('--c9-dur-base')) || 480;
      var maxI = 0;
      firstScreen.forEach(function (el) {
        var i = parseInt(el.style.getPropertyValue('--i'), 10);
        if (!isNaN(i) && i > maxI) maxI = i;
      });
      // 两段式：c9-enter 已在上面结算过 12px 起点（无 transition），
      // 下一帧再补 c9-run 才上过渡并给终态 0——起值落在上一帧，位移才真实可测。
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          firstScreen.forEach(function (el) { el.classList.add('c9-run', 'is-inview'); });
          // 入场结束后撤掉 c9-enter / c9-run，避免常驻的 transform/transition 覆盖 hover 位移
          window.setTimeout(function () {
            firstScreen.forEach(function (el) { el.classList.remove('c9-enter', 'c9-run'); });
          }, maxI * stagger + dur + 120);
        });
      });
    }

    // Safety net: never leave content hidden if the observer is throttled
    // (background tab, print, unusual browser) or an element never intersects.
    window.setTimeout(function () {
      document.querySelectorAll('.c9-reveal:not(.is-inview)').forEach(function (el) {
        el.classList.add('is-inview');
      });
    }, 6000);
  }

  /* ----------------------------------------------------------------------
     03 — Manufacturing process timeline
     ---------------------------------------------------------------------- */
  function setupManufacturingTimeline() {
    var timeline = document.querySelector('[data-c9-timeline]');
    if (!timeline) return;

    var buttons = Array.prototype.slice.call(timeline.querySelectorAll('[data-c9-step]'));
    if (!buttons.length) return;

    var progress = timeline.querySelector('.mfg-timeline-progress');
    var targets = buttons.map(function (btn) {
      var id = btn.getAttribute('data-target');
      return id ? document.getElementById(id) : null;
    });
    var activeIndex = 0;
    var currentTimer = null;
    var ticking = false;
    var lockUntil = 0;

    function setActive(index, shouldScroll) {
      if (index < 0 || index >= buttons.length) return;
      activeIndex = index;
      buttons.forEach(function (btn, i) {
        var active = i === index;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      if (progress) {
        progress.style.setProperty('--c9-progress', String((index + 1) / buttons.length));
      }

      document.querySelectorAll('.c9-step-current').forEach(function (el) {
        el.classList.remove('c9-step-current');
      });
      var target = targets[index];
      if (target) {
        target.classList.add('c9-step-current');
        window.clearTimeout(currentTimer);
        currentTimer = window.setTimeout(function () {
          target.classList.remove('c9-step-current');
        }, 2400);
        if (shouldScroll) {
          target.scrollIntoView({
            behavior: reduceMotion ? 'auto' : 'smooth',
            block: target.classList.contains('mfg-card') ? 'center' : 'start'
          });
        }
      }
    }

    buttons.forEach(function (btn, index) {
      btn.addEventListener('click', function () {
        lockUntil = Date.now() + 1000;
        setActive(index, true);
      });
      btn.addEventListener('keydown', function (event) {
        var key = event.key;
        var next = null;
        if (key === 'ArrowRight' || key === 'ArrowDown') next = Math.min(buttons.length - 1, index + 1);
        if (key === 'ArrowLeft' || key === 'ArrowUp') next = Math.max(0, index - 1);
        if (key === 'Home') next = 0;
        if (key === 'End') next = buttons.length - 1;
        if (next === null) return;
        event.preventDefault();
        buttons[next].focus();
        setActive(next, false);
      });
    });

    function updateFromScroll() {
      ticking = false;
      if (!targets.length) return;
      if (Date.now() < lockUntil) return;
      var line = window.innerHeight * 0.46;
      var next = 0;
      targets.forEach(function (target, index) {
        if (!target) return;
        if (target.getBoundingClientRect().top <= line) next = index;
      });
      if (next !== activeIndex) setActive(next, false);
    }

    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateFromScroll);
    }, { passive: true });

    setActive(0, false);
  }

  /* ----------------------------------------------------------------------
     04 — Gallery / article image lightbox
     ---------------------------------------------------------------------- */
  function setupLightbox() {
    var images = Array.prototype.slice.call(document.querySelectorAll(
      'main .gallery-item img, main .evidence-item img, main .factory-tile img, main .article-body img, main .legacy-article-body img'
    )).filter(function (img) {
      if (!img || !img.getAttribute('src')) return false;
      if (img.closest('a')) return false;
      if (img.closest('.c9-lightbox')) return false;
      return true;
    });

    if (!images.length) return;

    var overlay = null;
    var current = 0;
    var opener = null;

    function captionFor(img) {
      var figure = img.closest('figure');
      var caption = figure ? figure.querySelector('figcaption') : null;
      return (caption && caption.textContent ? caption.textContent.trim() : '') || img.getAttribute('alt') || '';
    }

    function build() {
      overlay = document.createElement('div');
      overlay.className = 'c9-lightbox';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-label', isZH ? '图片查看器' : 'Image viewer');
      overlay.innerHTML =
        '<figure class="c9-lightbox-figure">' +
          '<img class="c9-lightbox-img" alt="">' +
          '<p class="c9-lightbox-caption"></p>' +
        '</figure>' +
        '<button type="button" class="c9-lightbox-close" aria-label="' + (isZH ? '关闭图片查看器' : 'Close image viewer') + '">×</button>' +
        '<button type="button" class="c9-lightbox-prev" aria-label="' + (isZH ? '上一张' : 'Previous image') + '">‹</button>' +
        '<button type="button" class="c9-lightbox-next" aria-label="' + (isZH ? '下一张' : 'Next image') + '">›</button>';
      document.body.appendChild(overlay);

      overlay.querySelector('.c9-lightbox-close').addEventListener('click', close);
      overlay.querySelector('.c9-lightbox-prev').addEventListener('click', function () { show(current - 1); });
      overlay.querySelector('.c9-lightbox-next').addEventListener('click', function () { show(current + 1); });
      overlay.addEventListener('click', function (event) {
        if (event.target === overlay) close();
      });
      document.addEventListener('keydown', keyHandler);
    }

    function show(index) {
      if (!overlay) return;
      if (index < 0) index = images.length - 1;
      if (index >= images.length) index = 0;
      current = index;
      var img = images[index];
      var large = overlay.querySelector('.c9-lightbox-img');
      var caption = overlay.querySelector('.c9-lightbox-caption');
      large.src = img.getAttribute('data-full') || img.currentSrc || img.src;
      large.onerror = function () {
        // data-full 指向更大的原图；万一该请求失败，回退到页面上已经加载完成的
        // 响应式变体，避免光箱里出现破图。
        large.onerror = null;
        var fallback = img.currentSrc || img.src;
        if (fallback && large.src !== fallback) large.src = fallback;
      };
      large.alt = img.getAttribute('alt') || '';
      caption.textContent = captionFor(img);
      overlay.setAttribute('data-single', images.length <= 1 ? 'true' : 'false');
    }

    function open(index, trigger) {
      if (!overlay) build();
      opener = trigger || null;
      show(index);
      document.body.classList.add('c9-lightbox-open');
      overlay.classList.add('is-open');
      window.setTimeout(function () {
        var closeBtn = overlay.querySelector('.c9-lightbox-close');
        if (closeBtn) closeBtn.focus();
      }, 30);
    }

    function close() {
      if (!overlay) return;
      overlay.classList.remove('is-open');
      document.body.classList.remove('c9-lightbox-open');
      if (opener && typeof opener.focus === 'function') {
        window.setTimeout(function () { opener.focus(); }, 30);
      }
    }

    function keyHandler(event) {
      if (!overlay || !overlay.classList.contains('is-open')) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        show(current - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        show(current + 1);
      } else if (event.key === 'Tab') {
        var focusables = Array.prototype.slice.call(overlay.querySelectorAll('button'));
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    images.forEach(function (img, index) {
      img.setAttribute('tabindex', '0');
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', (isZH ? '查看大图：' : 'Open image: ') + (img.getAttribute('alt') || ''));
      img.addEventListener('click', function () { open(index, img); });
      img.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          open(index, img);
        }
      });
    });
  }

  /* ----------------------------------------------------------------------
     05 — Back to top
     ---------------------------------------------------------------------- */
  function setupBackToTop() {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'c9-back-top';
    button.setAttribute('aria-label', isZH ? '返回顶部' : 'Back to top');
    button.innerHTML = '↑';
    document.body.appendChild(button);

    var ticking = false;
    function update() {
      ticking = false;
      button.classList.toggle('is-visible', window.scrollY > 480);
    }
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }, { passive: true });
    update();

    button.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ----------------------------------------------------------------------
     06 — Article reading progress
     ---------------------------------------------------------------------- */
  function setupReadingProgress() {
    var hasArticle = document.querySelector('.article-body, .legacy-article-body, .article-content');
    if (!hasArticle) return;

    var bar = document.createElement('div');
    bar.className = 'c9-read-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    var ticking = false;
    function update() {
      ticking = false;
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.setProperty('--c9-read', ratio.toFixed(4));
    }
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  /* ----------------------------------------------------------------------
     07 — Data counters
     Only for elements explicitly marked with [data-count]; the final value
     is already in the DOM, so no-JS and reduced-motion users see it直接.
     The home hero rail has its own counter in home-v3.js — skipped here.
     ---------------------------------------------------------------------- */
  function setupCounters() {
    var items = Array.prototype.slice.call(document.querySelectorAll('main [data-count]')).filter(function (el) {
      if (!el || el.hasAttribute('data-no-motion')) return false;
      if (el.closest('.rail-num')) return false;
      if (el.closest('.site-contact-d, .site-header, .mobile-nav')) return false;
      var value = Number(el.getAttribute('data-count'));
      return isFinite(value) && value > 0;
    });

    if (!items.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) return;

    function format(value) {
      return String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

    function run(el) {
      var target = Number(el.getAttribute('data-count'));
      var duration = 900;
      var start = null;
      el.textContent = '0';
      function step(ts) {
        if (start === null) start = ts;
        var progress = Math.min(1, (ts - start) / duration);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = format(target * eased);
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.textContent = format(target);
        }
      }
      window.requestAnimationFrame(step);
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        run(entry.target);
      });
    }, { threshold: 0.5 });

    items.forEach(function (el) { observer.observe(el); });
  }

  /* ----------------------------------------------------------------------
     08 — Apple-Industrial Interactions (Parallax, Segmented Tabs, Spotlight)
     ---------------------------------------------------------------------- */
  function setupAppleParallax() {
    if (reduceMotion) return;
    if (window.innerWidth < 900) return;
    var heroImg = document.querySelector('.detail-hero .detail-hero-bg img');
    if (!heroImg) return;

    var ticking = false;
    function update() {
      ticking = false;
      var y = Math.min(window.scrollY, 520);
      heroImg.style.transform = 'translate3d(0, ' + (y * 0.16).toFixed(1) + 'px, 0) scale(1.06)';
    }
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }, { passive: true });
    update();
  }

  function setupAppleTabs() {
    document.querySelectorAll('[data-ap-tabs]').forEach(function (root) {
      var btns = Array.prototype.slice.call(root.querySelectorAll('[data-ap-tab]'));
      var panels = Array.prototype.slice.call(root.querySelectorAll('[data-ap-panel]'));
      if (!btns.length || !panels.length) return;

      function activate(key) {
        btns.forEach(function (b) {
          var on = b.getAttribute('data-ap-tab') === key;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
          b.setAttribute('tabindex', on ? '0' : '-1');
        });
        panels.forEach(function (p) {
          var on = p.getAttribute('data-ap-panel') === key;
          p.classList.toggle('is-active', on);
          if (on) {
            p.querySelectorAll('.c9-reveal').forEach(function (el) {
              el.classList.add('is-inview');
            });
          }
        });
      }

      btns.forEach(function (btn, idx) {
        btn.addEventListener('click', function () {
          activate(btn.getAttribute('data-ap-tab'));
        });
        btn.addEventListener('keydown', function (ev) {
          var next = null;
          if (ev.key === 'ArrowRight') next = (idx + 1) % btns.length;
          else if (ev.key === 'ArrowLeft') next = (idx - 1 + btns.length) % btns.length;
          if (next === null) return;
          ev.preventDefault();
          btns[next].focus();
          activate(btns[next].getAttribute('data-ap-tab'));
        });
      });
    });
  }

  function setupBentoSpotlight() {
    if (reduceMotion) return;
    var fine = false;
    try { fine = window.matchMedia('(pointer: fine)').matches; } catch (e) { fine = false; }
    if (!fine) return;

    var spotSel = '.ap-bento-card, .cap-card, .project-card, .ap-news-card, .ap-metric-card, .article-related-card, .bsc-card, .ap-cidb-card';
    document.querySelectorAll(spotSel).forEach(function (card) {
      card.addEventListener('pointermove', function (ev) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (ev.clientX - r.left).toFixed(0) + 'px');
        card.style.setProperty('--my', (ev.clientY - r.top).toFixed(0) + 'px');
      }, { passive: true });
    });
  }

  /* ----------------------------------------------------------------------
     09 — Init
     ---------------------------------------------------------------------- */
  onReady(function () {
    setupHero();
    setupReveal();
    setupManufacturingTimeline();
    setupLightbox();
    setupBackToTop();
    setupReadingProgress();
    setupCounters();
    setupAppleParallax();
    setupAppleTabs();
    setupBentoSpotlight();
  });
})();
