/* ==========================================================================
   PHASE 23-C9 — article table of contents
   Builds the TOC from rendered HTML and adds a scroll-active state.
   Reading progress is handled by /scripts/motion-c9.js.
   ========================================================================== */
(function () {
  'use strict';

  function slugify(text) {
    return (text || '')
      .toLowerCase()
      .trim()
      .replace(/['"’]/g, '')
      .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  function init() {
    var bodies = document.querySelectorAll('.article-body');
    if (!bodies.length) return;

    var allItems = [];

    bodies.forEach(function (body) {
      var headings = Array.prototype.slice.call(body.querySelectorAll('h2, h3'));
      if (!headings.length) return;

      var used = {};
      var items = headings.map(function (heading, index) {
        var base = slugify(heading.textContent) || 'section-' + (index + 1);
        var id = base;
        if (used[id]) {
          used[id] += 1;
          id = base + '-' + used[id];
        } else {
          used[id] = 1;
        }
        if (!heading.id) heading.id = id;
        return {
          id: heading.id,
          text: (heading.textContent || '').trim(),
          level: heading.tagName.toLowerCase()
        };
      });

      allItems = items;

      var lists = document.querySelectorAll('[data-article-toc]');
      lists.forEach(function (list) {
        if (list.getAttribute('data-filled') === 'true') return;
        list.innerHTML = '';
        items.forEach(function (item) {
          var li = document.createElement('li');
          if (item.level === 'h3') li.className = 'toc-h3';
          var link = document.createElement('a');
          link.href = '#' + item.id;
          link.textContent = item.text;
          li.appendChild(link);
          list.appendChild(li);
        });
        list.setAttribute('data-filled', 'true');
      });
    });

    if (!allItems.length) return;
    setupScrollSpy(allItems);
  }

  function setupScrollSpy(items) {
    var links = Array.prototype.slice.call(document.querySelectorAll('.article-toc-list a'));
    if (!links.length) return;

    var headings = items.map(function (item) {
      return document.getElementById(item.id);
    }).filter(Boolean);
    if (!headings.length) return;

    var activeId = '';
    var ticking = false;

    function setActive(id) {
      if (id === activeId) return;
      activeId = id;
      links.forEach(function (link) {
        var match = link.getAttribute('href') === '#' + id;
        link.classList.toggle('is-active', match);
        if (match) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    function update() {
      ticking = false;
      var line = window.innerHeight * 0.34;
      var current = headings[0] ? headings[0].id : '';
      headings.forEach(function (heading) {
        if (heading.getBoundingClientRect().top <= line) current = heading.id;
      });
      setActive(current);
      var bar = document.getElementById('apReadProgress');
      if (bar) {
        var docH = document.documentElement.scrollHeight - window.innerHeight;
        var pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
        bar.style.setProperty('--ap-read-pct', pct.toFixed(1) + '%');
      }
    }

    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
