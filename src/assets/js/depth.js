/* Depth on the home page: photos and videos lean towards the mouse, and the leaders' photos turn as a 3D gallery. */
(function () {
  'use strict';
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- lean towards the mouse ---------- */
  var LEAN = '.fight-shot, .march-photos .shot, .crowd .shot, .march-reels .vthumb, .rail .vthumb, .issues a';
  var leaning = null;
  function rest() { if (leaning) { leaning.classList.remove('leaning'); leaning.style.transform = ''; leaning = null; } }
  if (!calm) {
    document.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      var el = e.target.closest ? e.target.closest(LEAN) : null;
      if (el !== leaning) { rest(); leaning = el; if (el) el.classList.add('leaning'); }
      if (!el) return;
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = 'perspective(900px) rotateX(' + (-y * 9).toFixed(2) + 'deg) rotateY(' + (x * 11).toFixed(2) + 'deg) translateZ(22px)';
    });
    document.documentElement.addEventListener('pointerleave', rest);
  }

  /* ---------- the gallery ---------- */
  var ring = document.querySelector('[data-ring]');
  if (!ring) return;
  var items = Array.prototype.slice.call(ring.querySelectorAll('li')), n = items.length;
  var at = 0, to = 0, frame = 0, dragged = false, hold = null, used = false, seen = false, over = false;
  var gap = 0;
  ring.classList.add('ready');
  ring.querySelector('.ring-nav').hidden = false;

  function side(i) { var d = ((i - at) % n + n) % n; return d > n / 2 ? d - n : d; }
  function place() {
    items.forEach(function (li, i) {
      var d = side(i), a = Math.abs(d), s = d < 0 ? -1 : 1, first = Math.min(a, 1), rest = Math.max(0, a - 1);
      li.style.transform = 'translate(-50%, -50%) translate3d(' + (s * (first * gap + rest * gap * 0.52)).toFixed(1) + 'px, 0, ' + (-first * 330 - rest * 190).toFixed(1) + 'px) rotateY(' + (-s * first * 46).toFixed(2) + 'deg)';
      var z = 100 - Math.round(a * 5), shade = Math.min(0.72, first * 0.42 + rest * 0.18).toFixed(1), front = a < 0.5; // written only when they change
      if (li.z !== z) { li.z = z; li.style.zIndex = z; }
      if (li.shade !== shade) { li.shade = shade; li.style.setProperty('--shade', shade); }
      if (li.front !== front) { li.front = front; li.classList.toggle('front', front); li.firstElementChild.tabIndex = front ? 0 : -1; }
    });
  }
  function run() {
    at += (to - at) * 0.11;
    if (Math.abs(to - at) < 0.002) { at = to; frame = 0; } else frame = requestAnimationFrame(run);
    place();
  }
  function turn(value) { to = value; if (calm) { at = to; place(); } else if (!frame) frame = requestAnimationFrame(run); }
  function fit() { gap = Math.min(ring.clientWidth * (ring.clientWidth < 768 ? 0.62 : 0.36), 560); place(); }

  ring.addEventListener('click', function (e) { // a side photo comes to the front; the front one opens
    var step = e.target.closest('[data-ring-step]'), li = e.target.closest('li');
    if (step) { used = true; turn(Math.round(to) + Number(step.dataset.ringStep)); return; }
    if (!li) return;
    used = true;
    if (dragged || !li.classList.contains('front')) { e.preventDefault(); e.stopPropagation(); if (!dragged) turn(Math.round(to) + Math.round(side(items.indexOf(li)))); }
  }, true);
  ring.addEventListener('keydown', function (e) {
    var step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault(); used = true; turn(Math.round(to) + step);
  });
  ring.addEventListener('pointerdown', function (e) { if (e.button) return; hold = { x: e.clientX, from: to }; dragged = false; });
  window.addEventListener('pointermove', function (e) {
    if (!hold) return;
    var dx = e.clientX - hold.x;
    if (Math.abs(dx) > 7) { dragged = true; used = true; }
    if (dragged) turn(hold.from - dx / gap);
  });
  var let_go = function () { if (!hold) return; hold = null; if (dragged) { turn(Math.round(to)); setTimeout(function () { dragged = false; }, 60); } };
  window.addEventListener('pointerup', let_go);
  window.addEventListener('pointercancel', let_go);
  ring.addEventListener('dragstart', function (e) { e.preventDefault(); });
  ring.addEventListener('pointerenter', function () { over = true; });
  ring.addEventListener('pointerleave', function () { over = false; });
  window.addEventListener('resize', fit);
  fit();

  if (calm || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }, { threshold: 0.5 }).observe(ring);
  setInterval(function () { if (seen && !used && !over && !hold && !document.hidden && !document.querySelector('dialog[open]')) turn(Math.round(to) + 1); }, 3800);
})();
