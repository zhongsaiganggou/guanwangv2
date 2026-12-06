(function () {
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
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
