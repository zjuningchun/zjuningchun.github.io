/* ==========================================================================
   UI Enhancements — Ningchun Liu Academic Homepage
   Progressive enhancement only. All content stays unchanged.
   ========================================================================== */
(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState !== 'loading') {
      fn();
    } else {
      document.addEventListener('DOMContentLoaded', fn);
    }
  }

  ready(function () {
    /* 1. Sidebar name fallback (author.name is empty in _config.yml) */
    var nameEl = document.querySelector('.author__name');
    if (nameEl && !nameEl.textContent.trim()) {
      var isCN = /\/CV_cn/i.test(window.location.pathname);
      nameEl.textContent = isCN ? '刘宁春' : 'Ningchun Liu';
    }

    /* 1b. Sidebar link list: the theme renders an empty <li> for an empty
           site.description (Liquid treats "" as truthy). Remove it, and mark
           the non-empty li without a link (location / employer) for styling. */
    var urlLis = document.querySelectorAll('.author__urls > li');
    Array.prototype.forEach.call(urlLis, function (li) {
      var hasLink = li.querySelector('a');
      var text = (li.textContent || '').replace(/\s+/g, '');
      if (!hasLink && text === '') {
        if (li.parentNode) li.parentNode.removeChild(li);
      } else if (!hasLink) {
        li.classList.add('ui-location');
      }
    });

    /* 2. Language switcher active state (English / 中文) */
    function normPath(p) {
      var n = (p || '').toLowerCase().replace(/\/+$/, '').replace(/\.html$/, '');
      if (n === '/index') n = '/';
      return n || '/';
    }
    var path = normPath(window.location.pathname);
    var langLinks = document.querySelectorAll('.page__content > div:first-child a');
    Array.prototype.forEach.call(langLinks, function (a) {
      var target = normPath(a.getAttribute('href') || '');
      if (target === path) {
        a.classList.add('active');
      }
    });

    /* 3. Highlight the author's own name inside publication entries */
    var selfNameRe = /(Ningchun\s*Liu|LIU\s*Ning[\s-]?chun|刘宁春)/i;
    var strongs = document.querySelectorAll('.page__content strong');
    Array.prototype.forEach.call(strongs, function (el) {
      if (selfNameRe.test(el.textContent || '')) {
        el.classList.add('self-name');
      }
    });

    /* 4. Scrollspy for the masthead section navigation */
    var navLinks = Array.prototype.slice.call(
      document.querySelectorAll('.masthead__menu-item:not(.masthead__menu-item--lg) a')
    );
    var sections = navLinks
      .map(function (a) {
        var hash = a.hash;
        if (!hash || hash.length < 2) return null;
        var el = document.getElementById(hash.slice(1));
        return el ? { link: a, el: el } : null;
      })
      .filter(Boolean);

    if (!sections.length) return;

    var ticking = false;

    function update() {
      var probe = window.scrollY + 110;
      var current = sections[0];

      sections.forEach(function (s) {
        var top = s.el.getBoundingClientRect().top + window.scrollY;
        if (top <= probe) current = s;
      });

      /* Near the bottom of the page, force the last section active */
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 6) {
        current = sections[sections.length - 1];
      }

      navLinks.forEach(function (a) {
        a.classList.remove('is-active');
      });
      if (current) current.link.classList.add('is-active');

      /* On narrow screens the active section may live inside the collapsed
         menu; surface it with a gold dot on the hamburger button. */
      var menuBtn = document.querySelector('.greedy-nav button');
      if (menuBtn) {
        var inCollapsed = !!(current && current.link.closest('.hidden-links'));
        menuBtn.classList.toggle('has-active', inCollapsed);
      }

      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });

    update();
  });
})();
