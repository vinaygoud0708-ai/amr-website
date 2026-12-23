/* News page: show reports about one cause at a time. */
(function () {
  'use strict';
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-news-filter] [data-topic]'));
  var items = Array.prototype.slice.call(document.querySelectorAll('.news-year li[data-topic]'));
  var years = Array.prototype.slice.call(document.querySelectorAll('.news-year'));

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var topic = b.dataset.topic;
      items.forEach(function (li) { li.hidden = !!topic && li.dataset.topic !== topic; });
      years.forEach(function (sec) { sec.hidden = !sec.querySelector('li:not([hidden])'); });
      buttons.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    });
  });
})();
