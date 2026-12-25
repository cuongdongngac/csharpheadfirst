(function () {
  var lastKey = '';
  var listEl = null;
  var hostEl = null;

  function mode() {
    return document.documentElement.dataset.bilingualMode || 'vi';
  }

  function activeText(h, m) {
    var span = h.querySelector(m === 'en' ? '.hh-en' : '.hh-vi');
    return ((span || h).textContent || '').trim();
  }

  function isUseful(text) {
    if (text.length < 4 || text.length > 105) return false;
    if (/^\d+[\s.:]*$/.test(text)) return false;
    if (/^https?:\/\//i.test(text)) return false;
    if (/[.!?…]$/.test(text) && text.length > 65) return false;
    return true;
  }

  function norm(p) {
    try {
      p = decodeURIComponent(p.split('#')[0].split('?')[0]);
    } catch (e) {}
    return p.replace(/\/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, '') || '/';
  }

  function findHost() {
    var path = norm(location.pathname);
    var items = document.querySelectorAll('.VPSidebar .VPSidebarItem.level-1');
    for (var i = 0; i < items.length; i++) {
      var link = items[i].querySelector(':scope > .item > a.link');
      if (link && norm(link.getAttribute('href') || '') === path) {
        return items[i];
      }
    }
    return null;
  }

  function buildLabel(h) {
    var vi = activeText(h, 'vi');
    var en = activeText(h, 'en');
    var span = document.createElement('span');
    span.className = 'nav-bi';
    var viSpan = document.createElement('span');
    viSpan.className = 'nav-vi';
    viSpan.textContent = vi;
    var enSpan = document.createElement('span');
    enSpan.className = 'nav-en';
    enSpan.textContent = en;
    span.appendChild(viSpan);
    span.appendChild(enSpan);
    return span;
  }

  function build() {
    var host = findHost();
    var doc = document.querySelector('.VPDoc');
    if (!host || !doc) {
      if (listEl) listEl.remove();
      listEl = null;
      if (hostEl) hostEl.classList.remove('book-subtoc-host');
      hostEl = null;
      lastKey = '';
      return;
    }

    var heads = Array.prototype.filter.call(doc.querySelectorAll('h2, h3'), function (h) {
      return isUseful(activeText(h, 'vi')) || isUseful(activeText(h, 'en'));
    });
    var m = mode();
    var key = location.pathname + '|' + m + '|' + heads.length;

    if (listEl && listEl.parentElement !== host) {
      listEl.remove();
      listEl = null;
      if (hostEl) hostEl.classList.remove('book-subtoc-host');
      hostEl = null;
      lastKey = '';
    }
    if (!listEl) {
      listEl = document.createElement('div');
      listEl.className = 'book-subtoc';
      var ul = document.createElement('ul');
      ul.className = 'book-subtoc-list';
      listEl.appendChild(ul);
      host.appendChild(listEl);
      host.classList.add('book-subtoc-host');
      hostEl = host;
    }
    if (key === lastKey) return;
    lastKey = key;

    var ul = listEl.querySelector('.book-subtoc-list');
    ul.innerHTML = '';
    heads.forEach(function (h, i) {
      if (!h.id) h.id = 'book-sec-' + i;
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.appendChild(buildLabel(h));
      a.dataset.target = h.id;
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var el = document.getElementById(h.id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          history.replaceState(null, '', '#' + h.id);
        }
      });
      li.appendChild(a);
      ul.appendChild(li);
    });
    onScroll();
  }

  function onScroll() {
    if (!listEl) return;
    var links = listEl.querySelectorAll('a');
    var active = links[0] || null;
    for (var i = 0; i < links.length; i++) {
      var el = document.getElementById(links[i].dataset.target);
      if (el && el.getBoundingClientRect().top <= 170) active = links[i];
    }
    for (var j = 0; j < links.length; j++) {
      links[j].classList.toggle('active', links[j] === active);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { lastKey = ''; build(); });
  new MutationObserver(build).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-bilingual-mode'],
  });
  setInterval(build, 500);
})();
