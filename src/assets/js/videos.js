/* Videos page: show one kind of video at a time. The choice is kept in the address, e.g. videos.html#assembly */
(function () {
  'use strict';
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.video-filter [data-cat]'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('[data-videos] > li'));
  var lists = Array.prototype.slice.call(document.querySelectorAll('[data-videos]'));

  function show(cat) {
    var shown = 0;
    cards.forEach(function (c) {
      c.hidden = !!cat && c.dataset.cat !== cat;
      if (!c.hidden) shown++;
    });
    lists.forEach(function (list) { list.closest('section').hidden = !list.querySelector('li:not([hidden])'); });
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.cat === cat)); });
    document.getElementById('video-count').textContent = shown;
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      show(b.dataset.cat);
      try { history.replaceState(null, '', b.dataset.cat ? '#' + b.dataset.cat : location.pathname + location.search); } catch (e) { /* opened from disk */ }
    });
  });

  var start = location.hash.slice(1);
  if (start && buttons.some(function (b) { return b.dataset.cat === start; })) show(start);
})();
