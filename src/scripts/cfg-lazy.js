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
  });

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
