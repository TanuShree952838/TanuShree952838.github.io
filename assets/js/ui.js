/* UI effects: reveals, counters, spotlight, sliding indicators, scroll-spy. No dependencies. */
(function () {
  'use strict';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;
  root.classList.remove('no-js'); root.classList.add('js');

  // ---- scroll reveal (200–400 ms, staggered) ----
  var io = ('IntersectionObserver' in window && !reduce) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }) : null;
  function reveal(nodes, stagger) {
    Array.prototype.forEach.call(nodes, function (n, i) {
      n.classList.add('rv'); n.style.setProperty('--d', Math.min(i, 8) * (stagger || 55) + 'ms');
      if (io) io.observe(n); else n.classList.add('in');
    });
  }

  // ---- spotlight: cursor-follow glow on cards ----
  function spot(nodes) {
    Array.prototype.forEach.call(nodes, function (n) {
      n.classList.add('spot');
      n.addEventListener('pointermove', function (e) {
        var r = n.getBoundingClientRect();
        n.style.setProperty('--mx', (e.clientX - r.left) + 'px'); n.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  // ---- count-up stats ----
  function counters() {
    var els = document.querySelectorAll('[data-count]');
    function show(el, v) { el.textContent = v + (el.getAttribute('data-suffix') || ''); }
    els.forEach(function (el) {
      var target = Number(el.getAttribute('data-count')) || 0;
      if (reduce || !('IntersectionObserver' in window)) { show(el, target); return; }
      show(el, 0);
      var o = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting) return; o.disconnect();
        var t0 = performance.now(), dur = 900;
        (function tick(now) { var k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); show(el, Math.round(target * e)); if (k < 1) requestAnimationFrame(tick); })(t0);
      }, { threshold: 0.6 });
      o.observe(el);
    });
  }

  // ---- sliding active indicator for tab-like groups ----
  var ACTIVE = '[aria-selected="true"],[aria-pressed="true"],.on';
  function slider(box) {
    if (!box) return;
    var ind = box.querySelector(':scope > .ind');
    if (!ind) { ind = document.createElement('span'); ind.className = 'ind'; ind.setAttribute('aria-hidden', 'true'); box.insertBefore(ind, box.firstChild); }
    function place() {
      var a = box.querySelector(':scope > ' + ACTIVE.split(',').join(',:scope > '));
      if (!a || a === ind) { ind.style.opacity = '0'; return; }
      ind.style.opacity = '1'; ind.style.width = a.offsetWidth + 'px'; ind.style.height = a.offsetHeight + 'px';
      ind.style.transform = 'translate(' + a.offsetLeft + 'px,' + a.offsetTop + 'px)';
    }
    new MutationObserver(place).observe(box, { attributes: true, subtree: true, attributeFilter: ['aria-selected', 'aria-pressed', 'class'] });
    window.addEventListener('resize', place);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
    place(); requestAnimationFrame(place);
    ind.style.transition = reduce ? 'none' : '';
  }

  // ---- scroll-spy for the navbar ----
  function spy() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav nav a[href^="#"]'));
    if (!links.length || !('IntersectionObserver' in window)) return;
    var map = {}; links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var o = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { links.forEach(function (a) { a.classList.toggle('on', a === map[e.target.id]); }); } });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) o.observe(s); });
  }

  window.UI = { reveal: reveal, spot: spot, slider: slider, reduce: reduce, init: function () {
    window.hydrateIcons && window.hydrateIcons();
    reveal(document.querySelectorAll('.sec-h, .prose, .flip, .stats li, .sim, .lab-intro, .tabs, .panel, .how, .contact-cta'));
    spot(document.querySelectorAll('.panel, .stats li, .how, .sim'));
    counters(); spy();
    document.querySelectorAll('.slider').forEach(slider);
  } };
})();
