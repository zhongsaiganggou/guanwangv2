// cfg-lazy.js — 首页 S8T 在线配置器板块的懒加载器（2026-12-18）
//
// 首页性能是硬指标：配置器的 bundle 约 640KB，绝不能进首屏加载路径。
// 这里只做三件事：
//   1. 进视口（rootMargin 300px）才把 data-src 写进 iframe.src；
//   2. iframe load 后把 facade 淡出（对话状态用 data-cfg-state 表达，样式在 home-v3.css）；
//   3. 15 秒仍未 ready 时给出"在新页面打开"的备用链接，避免用户对着空白屏等待。
//
// 失败自愈：没有 IntersectionObserver 的环境（极旧浏览器）直接加载，不把板块留成空白。

(function () {
  var frame = document.querySelector('[data-cfg-frame]');
  if (!frame) return;

  var iframe = frame.querySelector('iframe[data-src]');
  var facade = frame.querySelector('[data-cfg-facade]');
  var loadBtn = frame.querySelector('[data-cfg-load]');
  if (!iframe) return;

  var started = false;
  var ready = false;

  /* ------------------------------------------------------------------ v12.2 父页实占注入
   * 壳内的提示胶囊必须抬过父页底栏，而"被盖住多少"只有父页算得出来：
   *   帧底屏幕Y = frame.getBoundingClientRect().bottom
   *   底栏顶屏幕Y = .mobile-bar 的 rect.top（底栏不可见时视为无遮挡）
   *   occl = max(0, 帧底 - 底栏顶)
   * 为什么不能写常量：320×720 上帧高 clamp 撞 700 下限、加顶栏 80 已超过视口，
   * 帧底整条落在屏幕外，任何"相对帧底"的常量都会跟着落到死区里（2026-12-19 实测：
   * 68px 在 390×844 够用，在 320×720 完全失效）。实测值有两个用处：
   *   --zs-hint-lift  = occl + 12   提示胶囊抬高量（12 = 胶囊与底栏的间隙）
   *   --zs-embed-occl = occl        可滚动根 / #panel 的 padding-bottom，让页尾与抽屉最后一段能翻到底栏之上
   *   data-zs-occl    = occl > 0 时打 "1"，壳内据此隐藏 HUD（断点跟着父页底栏走，不在帧内再维护一个常量）
   * occl 有两道边界：上界取帧高（遮挡不可能超过帧自身高度）、帧整体离屏时归零不量，
   * 否则父页滚到顶部会把 13,308.8px 写进 padding / scroll-padding，帧内 scrollHeight 涨到 17,182。
   * 同源读取，跨域/未加载时静默跳过，绝不把异常抛到首页。 */
  function syncOcclusion() {
    if (!iframe.getAttribute('src')) return;
    var doc;
    try {
      doc = iframe.contentDocument;
    } catch (e) {
      return;
    }
    if (!doc || !doc.documentElement) return;

    var bar = document.querySelector('.mobile-bar');
    var barTop = null;
    if (bar) {
      var barRect = bar.getBoundingClientRect();
      if (barRect.height > 0 && window.getComputedStyle(bar).display !== 'none') barTop = barRect.top;
    }

    var root = doc.documentElement;
    var frameRect = frame.getBoundingClientRect();
    // 帧整体在视口外（父页滚到文档顶部时帧顶在 13,000+，或已滚过帧底）时，差值没有物理意义：
    // 不钳制会写出 13,308.8px，把 body padding-bottom / scroll-padding-bottom 撑开，帧内 scrollHeight 从 3,989 涨到 17,182，
    // 任何读 scrollHeight 的溢出判定都会被带偏（2026-12-19 UI 设计师实测）。离屏时写 0 并摘标记，而不是留着上一轮残值。
    var viewportH = window.innerHeight || doc.documentElement.clientHeight || 0;
    var offscreen = frameRect.bottom <= 0 || frameRect.top >= viewportH;

    var occl = 0;
    if (barTop !== null && !offscreen) {
      occl = Math.max(0, frameRect.bottom - barTop);
      // 遮挡不可能超过帧自身高度（帧被滚到只剩一条时差值会虚高），取上界兜住
      occl = Math.min(occl, frameRect.height);
      // 0.1px 精度：844 上实测 51.84，四舍五入成 52 会吃掉余量里最后一点
      occl = Math.round(occl * 10) / 10;
    }

    try {
      root.style.setProperty('--zs-embed-occl', occl + 'px');
      root.style.setProperty('--zs-hint-lift', (occl + 12) + 'px');
      // 遮挡存在才打标记：壳内据此隐藏 HUD。断点不在这里写死——父页底栏的显示断点在 1023，
      // 而帧内 CSS 看不到父页，维护第二个常量必然漂移（900×900 上就漏了 861–1023 这一档）。
      // 挂 data-zs-occl 让壳内规则跟着父页实际遮挡走。occl 归零即摘掉，HUD 恢复。
      if (occl > 0) root.setAttribute('data-zs-occl', '1');
      else root.removeAttribute('data-zs-occl');
    } catch (e) {
      /* 只读样式表的环境忽略 */
    }
  }

  var syncPending = false;
  function scheduleSync() {
    if (syncPending) return;
    syncPending = true;
    window.requestAnimationFrame(function () {
      syncPending = false;
      syncOcclusion();
    });
  }

  function start() {
    if (started) return;
    started = true;
    var src = iframe.getAttribute('data-src');
    if (!src) return;
    frame.setAttribute('data-cfg-state', 'loading');
    iframe.setAttribute('src', src);
  }

  iframe.addEventListener('load', function () {
    if (!iframe.getAttribute('src')) return;
    ready = true;
    frame.setAttribute('data-cfg-state', 'ready');
    // 壳内首屏还要跑一轮 banner/单位按钮的填充，布局会小幅落定；0/300/1200ms 各量一次
    syncOcclusion();
    window.setTimeout(syncOcclusion, 300);
    window.setTimeout(syncOcclusion, 1200);
  });

  // 父页滚动会改变帧底与底栏的相对位置（矮屏下帧底甚至整条在屏幕外），必须跟着重算
  window.addEventListener('scroll', scheduleSync, { passive: true });
  window.addEventListener('resize', scheduleSync);
  window.addEventListener('orientationchange', scheduleSync);

  if (loadBtn) {
    loadBtn.addEventListener('click', function () {
      // 点击时用户明确要看，立刻触发（隐藏 facade 上的按钮在 ready 后自然失效）
      if (!ready) frame.setAttribute('data-cfg-state', 'loading');
      start();
    });
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            start();
            io.disconnect();
            return;
          }
        }
      },
      { rootMargin: '300px 0px' }
    );
    io.observe(frame);
  } else {
    start();
  }

  window.setTimeout(function () {
    if (!ready) frame.setAttribute('data-cfg-state', 'slow');
  }, 15000);
})();
