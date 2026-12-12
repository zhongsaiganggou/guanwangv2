/* HomeV3 · 首页交互（移植自样板 v2.8 app.js）
   变更：语言切换（双语为独立静态页）、视图切换、设计说明渲染、审阅降级开关、
   样板弹层全部移除；报价 CTA 改为跳转报价页并保留 generate_lead 意向事件。
   GTM-KTPL3HPN：page_view 由容器内 GA4 配置标签负责，本文件不直连 gtag('config')。 */
(function () {
  "use strict";

  var prefersReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  function isReduced() {
    return prefersReduce.matches;
  }

  /* ---------------- GTM dataLayer 站内事件 ----------------
     事件名与容器侧规划一致：generate_lead / contact_whatsapp_click /
     contact_email_click / phone_click。委托在捕获阶段，避免各链接分别绑；
     tel: 链接绑定先就绪，页脚加 tel: 链接即可上报。 */
  var dlPush = function (payload) {
    try {
      (window.dataLayer = window.dataLayer || []).push(payload);
    } catch (e) { /* 埋点失败不影响页面 */ }
  };

  var trackZone = function (el) {
    if (el.closest(".contact-rail")) return "contact_rail";
    if (el.closest(".mobile-bar")) return "mobile_bar";
    var sec = el.closest("[data-screen-label]");
    return sec ? (sec.getAttribute("data-screen-label") || "") : "page";
  };

  document.addEventListener("click", function (e) {
    var el = e.target instanceof Element ? e.target : e.target.parentElement;
    if (!el || !el.closest) return;
    if (el.closest('a[href*="wa.me"]')) {
      dlPush({ event: "contact_whatsapp_click", link_zone: trackZone(el) });
    } else if (el.closest('a[href^="mailto:"]')) {
      dlPush({ event: "contact_email_click", link_zone: trackZone(el), method: "mailto" });
    } else if (el.closest("[data-copy-mail]")) {
      dlPush({ event: "contact_email_click", link_zone: trackZone(el), method: "copy" });
    } else if (el.closest('a[href^="tel:"]')) {
      dlPush({ event: "phone_click", link_zone: trackZone(el) });
    }
  }, true);

  /* 报价 CTA → 报价页；跳转前计一次意向（容器侧 GA4 事件标签负责上报） */
  Array.prototype.forEach.call(document.querySelectorAll("[data-quote-link]"), function (a) {
    a.addEventListener("click", function () {
      dlPush({ event: "generate_lead", lead_source: "quote_cta" });
    });
  });

  /* ---------------- S0 解决方案下拉（7 项与 S7 卡一一对应） ---------------- */
  var navItem = document.getElementById("navSolutionsItem");
  if (navItem) {
    var navTrigger = navItem.querySelector(".nav-trigger");
    var navMenu = document.getElementById("navSolutionsMenu");
    var navCloseTimer = null;

    function setMenu(open) {
      navItem.dataset.open = String(open);
      navTrigger.setAttribute("aria-expanded", String(open));
    }

    navItem.addEventListener("mouseenter", function () {
      window.clearTimeout(navCloseTimer);
      setMenu(true);
    });
    navItem.addEventListener("mouseleave", function () {
      window.clearTimeout(navCloseTimer);
      navCloseTimer = window.setTimeout(function () { setMenu(false); }, 140);
    });
    navTrigger.addEventListener("click", function (e) {
      if (navItem.dataset.open !== "true") {
        e.preventDefault();
        setMenu(true);
      } else {
        setMenu(false);
      }
    });
    navTrigger.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setMenu(true);
        var first = navMenu.querySelector(".nav-menu-item");
        if (first) first.focus();
      } else if (e.key === "Escape") {
        setMenu(false);
      }
    });
    navMenu.addEventListener("keydown", function (e) {
      var items = Array.prototype.slice.call(navMenu.querySelectorAll(".nav-menu-item"));
      var i = items.indexOf(document.activeElement);
      if (e.key === "Escape") {
        setMenu(false);
        navTrigger.focus();
      } else if (e.key === "ArrowDown" && i > -1) {
        e.preventDefault();
        items[(i + 1) % items.length].focus();
      } else if (e.key === "ArrowUp" && i > -1) {
        e.preventDefault();
        items[(i - 1 + items.length) % items.length].focus();
      }
    });
    navItem.addEventListener("focusout", function (e) {
      if (!navItem.contains(e.relatedTarget)) setMenu(false);
    });
    navMenu.querySelectorAll(".nav-menu-item").forEach(function (item) {
      item.addEventListener("click", function () { setMenu(false); });
    });
  }

  /* ---------------- S0 滚动态（玻璃两态） ---------------- */
  var header = document.getElementById("siteHeader");
  var ticking = false;

  function syncHeader() {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(syncHeader);
  }, { passive: true });
  syncHeader();

  /* ---------------- 移动抽屉 ---------------- */
  var drawer = document.getElementById("drawer");
  var navToggle = document.getElementById("navToggle");
  var lastFocus = null;

  function openDrawer() {
    lastFocus = document.activeElement;
    drawer.dataset.open = "true";
    drawer.setAttribute("aria-hidden", "false");
    navToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    var close = drawer.querySelector(".drawer-close");
    if (close) close.focus();
  }
  function closeDrawer() {
    drawer.dataset.open = "false";
    drawer.setAttribute("aria-hidden", "true");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  if (navToggle) {
    navToggle.addEventListener("click", function () {
      if (drawer.dataset.open === "true") closeDrawer(); else openDrawer();
    });
  }
  drawer.querySelectorAll("[data-drawer-close]").forEach(function (el) {
    el.addEventListener("click", closeDrawer);
  });
  drawer.querySelectorAll(".drawer-link").forEach(function (link) {
    link.addEventListener("click", closeDrawer);
  });
  document.addEventListener("keydown", function (e) {
    if (drawer.dataset.open !== "true") return;
    if (e.key === "Escape") { closeDrawer(); return; }
    if (e.key !== "Tab") return;
    var focusables = drawer.querySelectorAll("a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])");
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  });

  /* ---------------- 回到顶部 ---------------- */
  var backTop = document.getElementById("backToTop");
  if (backTop) {
    backTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: isReduced() ? "auto" : "smooth" });
    });
  }

  /* ---------------- M2 滚动淡入 ---------------- */
  var revealItems = document.querySelectorAll("[data-reveal]");

  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    revealItems.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------------- M3 数字滚动（数据轨，无 JS 时 DOM 里就是终值） ---------------- */
  function formatCount(value) {
    return Math.round(value).toLocaleString("en-US");
  }

  function setCountersFinal() {
    document.querySelectorAll("[data-count]").forEach(function (el) {
      el.textContent = formatCount(Number(el.dataset.count));
    });
  }

  var counters = Array.prototype.slice.call(document.querySelectorAll("[data-count]"));
  var rail = document.querySelector(".data-rail");
  var countersDone = false;

  function runCounters() {
    if (countersDone) return;
    countersDone = true;
    if (isReduced()) { setCountersFinal(); return; }
    counters.forEach(function (el) { el.textContent = "0"; });
    var duration = 900;
    var start = null;
    function frame(now) {
      if (start === null) start = now;
      var t = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - t, 3);
      counters.forEach(function (el) {
        el.textContent = formatCount(Number(el.dataset.count) * eased);
      });
      if (t < 1) window.requestAnimationFrame(frame);
      else setCountersFinal();
    }
    window.requestAnimationFrame(frame);
  }

  if (rail && counters.length && !isReduced()) {
    counters.forEach(function (el) { el.textContent = "0"; });
    if ("IntersectionObserver" in window) {
      var railObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          runCounters();
          railObserver.disconnect();
        });
      }, { threshold: 0.35 });
      railObserver.observe(rail);
    } else {
      runCounters();
    }
  }

  /* ---------------- S0b 复制邮箱（悬浮栏 + 移动端底部条） ---------------- */
  var copyMailBtns = document.querySelectorAll("[data-copy-mail]");
  var copyTimers = new WeakMap();

  var flashCopied = function (btn) {
    btn.setAttribute("data-copied", "1");
    var prev = copyTimers.get(btn);
    if (prev) window.clearTimeout(prev);
    copyTimers.set(btn, window.setTimeout(function () {
      btn.removeAttribute("data-copied");
    }, 2000));
  };

  var legacyCopy = function (text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(area);
    return ok;
  };

  var copyText = function (text, btn) {
    if (!text) return;
    flashCopied(btn);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(null, function () { legacyCopy(text); });
      return;
    }
    legacyCopy(text);
  };

  Array.prototype.forEach.call(copyMailBtns, function (btn) {
    btn.addEventListener("click", function () {
      copyText(btn.getAttribute("data-copy-mail") || "", btn);
    });
  });

  /* ---------------- 导航当前态 ---------------- */
  var sectionIds = ["control", "manufacturing", "projects", "solutions"];
  var navLinks = document.querySelectorAll(".site-nav .nav-link");

  if ("IntersectionObserver" in window && navLinks.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          if (link.getAttribute("href") === "#" + entry.target.id) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    }, { rootMargin: "-45% 0px -45% 0px" });
    sectionIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) navObserver.observe(el);
    });
  }
})();
