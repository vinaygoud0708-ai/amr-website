/* Eligibility checklists: every line ticked shows the positive result. */
(function () {
  'use strict';
  Array.prototype.forEach.call(document.querySelectorAll('[data-check]'), function (box) {
    var ticks = Array.prototype.slice.call(box.querySelectorAll('input'));
    function update() {
      var ok = ticks.every(function (t) { return t.checked; });
      box.classList.toggle('ok', ok);
      box.querySelector('[data-ok]').hidden = !ok;
      box.querySelector('[data-todo]').hidden = ok;
    }
    box.addEventListener('change', update);
    update();
  });
})();
