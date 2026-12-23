/* Grievance and appointment forms: checks, ticket number, confirmation dialog. */
(function () {
  'use strict';
  var office = JSON.parse(document.getElementById('office-data').textContent);
  var byId = function (id) { return document.getElementById(id); };

  function showError(input, bad) {
    input.setAttribute('aria-invalid', String(bad));
    byId(input.id + '-error').hidden = !bad;
    return !bad;
  }

  var rules = {
    phone: function (v) { return !!AMR.cleanPhone(v); },
    details: function (v) { return v.trim().length >= 10; },
    people: function (v) { return /^\d+$/.test(v) && +v >= 1 && +v <= 50; },
    date: function (v, el) { return v >= el.min && v <= el.max; }
  };
  function isValid(input) {
    var v = input.value;
    return v.trim() !== '' && (!rules[input.id] || rules[input.id](v, input));
  }

  /* Checks every required field, shows messages, moves to the first problem. */
  function validate(form) {
    var first = null;
    Array.prototype.forEach.call(form.querySelectorAll('[required]'), function (input) {
      if (!showError(input, !isValid(input)) && !first) first = input;
    });
    if (first) first.focus();
    return !first;
  }

  function optionText(select, lang) { return select.selectedOptions[0].getAttribute('data-' + lang + '-text'); }
  function pair(select) { return { en: optionText(select, 'en'), te: optionText(select, 'te') }; }

  /* rows: label and value, shown in the dialog and sent in the message.
     The form is cleared only once the ticket is sent, so closing the dialog by mistake loses nothing. */
  function openTicket(dialog, ticket, rows, clearForm) {
    var lang = AMR.lang();
    var text = function (x) { return typeof x === 'string' ? x : x[lang]; };
    AMR.store.save(ticket);
    dialog.querySelector('[data-ticket]').textContent = ticket.id;
    dialog.querySelector('[data-copy]').removeAttribute('data-copied');
    var list = dialog.querySelector('[data-summary]');
    list.textContent = '';
    rows.filter(function (r) { return r.show !== false; }).forEach(function (r) {
      var div = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = text(r.label); dd.textContent = text(r.value);
      div.append(dt, dd); list.append(div);
    });
    var wa = dialog.querySelector('[data-whatsapp]');
    if (wa) {
      wa.href = AMR.whatsappLink(office.whatsapp, [ticket.id].concat(rows.map(function (r) { return text(r.label) + ': ' + text(r.value); })));
      wa.onclick = function () { AMR.store.markSent(ticket.id); clearForm(); };
    }
    dialog.showModal();
  }

  Array.prototype.forEach.call(document.querySelectorAll('dialog.ticket'), function (dialog) {
    dialog.querySelector('[data-close]').addEventListener('click', function () { dialog.close(); });
    var copy = dialog.querySelector('[data-copy]');
    copy.addEventListener('click', function () {
      var output = dialog.querySelector('[data-ticket]');
      var done = function () { copy.setAttribute('data-copied', ''); };
      var select = function () { getSelection().selectAllChildren(output); };
      if (navigator.clipboard) navigator.clipboard.writeText(output.textContent).then(done, select);
      else select();
    });
  });

  function setup(form, onValid) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (validate(form)) onValid(form.elements);
    });
    form.addEventListener('change', function (e) {
      if (e.target.getAttribute('aria-invalid') === 'true') showError(e.target, !isValid(e.target));
    });
  }

  var L = {
    dept: { en: 'Department', te: 'శాఖ' }, place: { en: 'Place', te: 'ప్రాంతం' }, problem: { en: 'Problem', te: 'సమస్య' },
    name: { en: 'Name', te: 'పేరు' }, phone: { en: 'Mobile', te: 'మొబైల్' }, files: { en: 'Files', te: 'ఫైళ్లు' },
    office: { en: 'Office', te: 'కార్యాలయం' }, date: { en: 'Date', te: 'తేదీ' }, people: { en: 'People', te: 'వ్యక్తులు' }, purpose: { en: 'Purpose', te: 'విషయం' }
  };
  function place(f) { var m = pair(f.mandal), v = f.village.value.trim(); return { en: v + ', ' + m.en, te: v + ', ' + m.te }; }
  function radioText(form, name) {
    var label = form.querySelector('[name="' + name + '"]:checked').closest('label');
    return { en: label.querySelector('.en').textContent, te: label.querySelector('.te').textContent };
  }

  /* Grievance */
  var grievance = byId('grievance-form');
  if (grievance) {
    var query = new URLSearchParams(location.search);
    ['dept', 'mandal'].forEach(function (k) {
      var wanted = query.get(k), select = grievance.elements[k];
      if (Array.prototype.some.call(select.options, function (o) { return o.value === wanted; })) select.value = wanted;
    });

    var fileInput = byId('files'), fileList = byId('file-list');
    var showFileError = function (reason) {
      ['count', 'size', 'type'].forEach(function (r) { byId('files-' + r).hidden = r !== reason; });
    };
    fileInput.addEventListener('change', function () {
      fileList.textContent = '';
      var result = AMR.checkFiles(fileInput.files);
      showFileError(result.reason);
      if (!result.ok) { fileInput.value = ''; return; }
      Array.prototype.forEach.call(fileInput.files, function (file) {
        var li = document.createElement('li'), name = document.createElement('span');
        if (/^image\//.test(file.type)) {
          var img = document.createElement('img');
          img.src = URL.createObjectURL(file); img.alt = '';
          img.onload = function () { URL.revokeObjectURL(img.src); };
          li.append(img);
        }
        name.textContent = file.name;
        li.append(name); fileList.append(li);
      });
    });

    setup(grievance, function (f) {
      var now = new Date(), dept = pair(f.dept), count = fileInput.files.length;
      var rows = [
        { label: L.dept, value: dept }, { label: L.place, value: place(f) },
        { label: L.problem, value: f.details.value.trim(), show: false },
        { label: L.name, value: f.name.value.trim() }, { label: L.phone, value: AMR.cleanPhone(f.phone.value) }
      ];
      if (count) rows.push({ label: L.files, value: { en: count + ' to attach', te: count + ' జోడించాలి' } });
      openTicket(byId('grievance-dialog'), { id: AMR.ticketId('PD', now), detail: dept, date: now.toISOString(), sent: false }, rows, function () {
        fileList.textContent = '';
        grievance.reset();
      });
    });
  }

  /* Appointment */
  var appointment = byId('appointment-form');
  if (appointment) {
    var limits = AMR.dateLimits(new Date());
    appointment.elements.date.min = limits.min;
    appointment.elements.date.max = limits.max;

    setup(appointment, function (f) {
      var now = new Date(), time = pair(f.time), where = radioText(appointment, 'office'), who = radioText(appointment, 'who');
      var day = f.date.value.split('-').reverse().join('-');
      openTicket(byId('appointment-dialog'),
        { id: AMR.ticketId('AP', now), detail: { en: 'Appointment', te: 'అపాయింట్‌మెంట్' }, date: now.toISOString(), sent: false },
        [
          { label: L.office, value: where }, { label: L.date, value: { en: day + ', ' + time.en, te: day + ', ' + time.te } },
          { label: L.people, value: { en: f.people.value + ', ' + who.en, te: f.people.value + ', ' + who.te } },
          { label: L.purpose, value: f.purpose.value.trim(), show: false },
          { label: L.name, value: f.name.value.trim() }, { label: L.phone, value: AMR.cleanPhone(f.phone.value) },
          { label: L.place, value: place(f), show: false }
        ], function () { appointment.reset(); });
    });
  }
})();
