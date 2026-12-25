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

  // ---- starfield backdrop (fixed canvas, parallax on scroll, static when reduced motion) ----
  function stars() {
    var cv = document.getElementById('stars'); if (!cv || !cv.getContext) return;
    var cx = cv.getContext('2d'), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), S = [], seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    function resize() {
      W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(160, W * H / 9000)); S = [];
      for (var i = 0; i < n; i++) S.push({ x: rnd() * W, y: rnd() * H, r: rnd() * 1.3 + 0.3, z: rnd() * 0.5 + 0.1, p: rnd() * 6.28, s: rnd() * 1.4 + 0.4, c: rnd() });
    }
    function draw(t) {
      cx.clearRect(0, 0, W, H); var sy = window.scrollY || 0, light = root.getAttribute('data-theme') === 'light';
      if (light) return;
      for (var i = 0; i < S.length; i++) {
        var o = S[i], y = ((o.y - sy * o.z) % H + H) % H, a = reduce ? 0.55 : 0.35 + 0.45 * Math.sin(t / 1000 * o.s + o.p) * 0.5 + 0.2;
        cx.globalAlpha = Math.max(0.05, Math.min(0.9, a)) * 0.7; cx.fillStyle = o.c > 0.8 ? '#7ef0d4' : (o.c > 0.55 ? '#9db4ff' : '#ffffff');
        cx.beginPath(); cx.arc(o.x, y, o.r, 0, 6.283); cx.fill();
      }
      cx.globalAlpha = 1;
    }
    var run = true; document.addEventListener('visibilitychange', function () { run = !document.hidden; if (run && !reduce) requestAnimationFrame(loop); });
    function loop(t) { if (!run) return; draw(t); requestAnimationFrame(loop); }
    resize(); window.addEventListener('resize', function () { resize(); if (reduce) draw(0); });
    new MutationObserver(function () { draw(0); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    if (reduce) { draw(0); window.addEventListener('scroll', function () { draw(0); }, { passive: true }); } else requestAnimationFrame(loop);
  }

  // ---- progress bar + side dot navigation with scroll percentage ----
  function dotsNav() {
    var bar = document.getElementById('progress'), nav = document.getElementById('dots'), pct = document.getElementById('pct');
    var ids = ['top', 'about', 'experience', 'education', 'work', 'stack', 'recs', 'contact'], names = ['Home', 'About', 'Experience', 'Education', 'Work', 'Stack', 'Reviews', 'Contact'], els = [];
    ids.forEach(function (id, i) {
      var a = document.createElement('a'); a.href = id === 'top' ? '#main' : '#' + id; a.setAttribute('aria-label', names[i]); a.title = names[i];
      nav.insertBefore(a, pct); els.push(a);
    });
    var secs = ids.map(function (id) { return id === 'top' ? document.querySelector('.hero') : document.getElementById(id); });
    function upd() {
      var max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? Math.min(1, scrollY / max) : 0;
      bar.style.transform = 'scaleX(' + p.toFixed(4) + ')'; pct.textContent = String(Math.round(p * 100)).padStart(2, '0') + '%';
      var cur = 0; secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < innerHeight * 0.4) cur = i; });
      els.forEach(function (a, i) { a.classList.toggle('on', i === cur); });
    }
    addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  }

  window.UI = { reveal: reveal, spot: spot, slider: slider, reduce: reduce, init: function () {
    window.hydrateIcons && window.hydrateIcons();
    reveal(document.querySelectorAll('.sec-h, .prose, .flip, .stats li, .sim, .lab-intro, .tabs, .panel, .how, .contact-cta'));
    spot(document.querySelectorAll('.panel, .how, .sim'));
    counters(); spy(); stars(); dotsNav();
    document.querySelectorAll('.slider').forEach(slider);
  } };
})();
