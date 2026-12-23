/* Full-screen photo viewer. Arrow keys, buttons and swipes move between the photos on the page. */
(function () {
  'use strict';
  var viewer = document.getElementById('viewer');
  var shots = Array.prototype.slice.call(document.querySelectorAll('[data-photo]'));
  if (!viewer || !shots.length) return;
  var img = viewer.querySelector('[data-viewer-img]'), text = viewer.querySelector('[data-viewer-text]');
  var source = viewer.querySelector('[data-viewer-source]'), at = 0;

  function show(i) {
    at = (i + shots.length) % shots.length;
    var s = shots[at], title = s.getAttribute('data-' + AMR.lang() + '-title');
    img.width = s.dataset.w; img.height = s.dataset.h;
    img.src = s.dataset.photo; img.alt = title;
    text.textContent = title;
    source.href = s.dataset.source;
  }

  shots.forEach(function (s, i) { s.addEventListener('click', function () { show(i); viewer.showModal(); }); });
  Array.prototype.forEach.call(viewer.querySelectorAll('[data-viewer-step]'), function (b) {
    b.addEventListener('click', function () { show(at + Number(b.dataset.viewerStep)); });
  });
  viewer.querySelector('[data-viewer-close]').addEventListener('click', function () { viewer.close(); });
  viewer.addEventListener('click', function (e) { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener('close', function () { shots[at].focus(); });
  viewer.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') show(at + 1);
    if (e.key === 'ArrowLeft') show(at - 1);
  });
  var startX = null;
  img.addEventListener('pointerdown', function (e) { startX = e.clientX; });
  img.addEventListener('pointerup', function (e) {
    if (startX !== null && Math.abs(e.clientX - startX) > 50) show(at + (e.clientX < startX ? 1 : -1));
    startX = null;
  });
  img.addEventListener('dragstart', function (e) { e.preventDefault(); });
})();
