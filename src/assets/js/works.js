/* Development page filters. The choice is kept in the address so it can be shared. */
(function () {
  'use strict';
  var mandal = document.getElementById('f-mandal'), type = document.getElementById('f-type');
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.segmented button'));
  var works = Array.prototype.slice.call(document.querySelectorAll('.work'));
  var status = '';

  function apply() {
    var shown = 0;
    works.forEach(function (w) {
      var places = w.dataset.mandals.split(' ');
      var ok = (!mandal.value || places.indexOf(mandal.value) > -1 || places[0] === 'all') &&
        (!type.value || w.dataset.type === type.value) && (!status || w.dataset.status === status);
      w.hidden = !ok;
      if (ok) shown++;
    });
    document.getElementById('shown').textContent = shown;
    document.getElementById('works').hidden = !shown;
    document.getElementById('empty').hidden = shown > 0;
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.status === status)); });
    var q = new URLSearchParams();
    if (mandal.value) q.set('mandal', mandal.value);
    if (type.value) q.set('type', type.value);
    if (status) q.set('status', status);
    try { history.replaceState(null, '', q.toString() ? '?' + q : location.pathname); } catch (e) { /* opened from disk */ }
  }

  var start = new URLSearchParams(location.search);
  mandal.value = start.get('mandal') || '';
  type.value = start.get('type') || '';
  if (mandal.selectedIndex < 0) mandal.value = '';
  if (type.selectedIndex < 0) type.value = '';
  if (buttons.some(function (b) { return b.dataset.status === start.get('status'); })) status = start.get('status');

  mandal.addEventListener('change', apply);
  type.addEventListener('change', apply);
  buttons.forEach(function (b) { b.addEventListener('click', function () { status = b.dataset.status; apply(); }); });
  document.getElementById('clear').addEventListener('click', function () { mandal.value = ''; type.value = ''; status = ''; apply(); mandal.focus(); });
  document.getElementById('filters').addEventListener('submit', function (e) { e.preventDefault(); });
  apply();
})();
