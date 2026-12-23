/* Pure logic, no page access. Also loaded by tests/core.test.mjs. */
(function (root) {
  'use strict';

  // No 0, 1, I, L or O: they are easily misread over the phone.
  var ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
  var MAX_FILES = 3;
  var MAX_BYTES = 5 * 1024 * 1024;
  var STORE_KEY = 'amr-tickets';

  function pad(n) { return String(n).padStart(2, '0'); }

  function ticketId(prefix, date, random) {
    random = random || Math.random;
    var code = '';
    for (var i = 0; i < 5; i++) code += ALPHABET[Math.floor(random() * ALPHABET.length)];
    return prefix + '-' + pad(date.getFullYear() % 100) + pad(date.getMonth() + 1) + '-' + code;
  }

  function normaliseTicket(text) {
    var m = String(text).toUpperCase().replace(/[^A-Z0-9]/g, '').match(/^(PD|AP)(\d{4})([A-Z0-9]{5})$/);
    return m ? m[1] + '-' + m[2] + '-' + m[3] : null;
  }

  function cleanPhone(text) {
    var digits = String(text)
      .replace(/[\u0C66-\u0C6F]/g, function (c) { return c.charCodeAt(0) - 0x0C66; })
      .replace(/[\s\-().+]/g, '');
    var m = digits.match(/^(?:0|91)?([6-9]\d{9})$/);
    return m ? m[1] : null;
  }

  function checkFiles(files) {
    files = Array.prototype.slice.call(files);
    if (files.length > MAX_FILES) return { ok: false, reason: 'count' };
    for (var i = 0; i < files.length; i++) {
      var f = files[i];
      if (!/^image\//.test(f.type) && !/\.(jpe?g|png|webp|heic|pdf)$/i.test(f.name)) return { ok: false, reason: 'type', name: f.name };
      if (f.size > MAX_BYTES) return { ok: false, reason: 'size', name: f.name };
    }
    return { ok: true };
  }

  function whatsappLink(number, lines) {
    return 'https://wa.me/' + number + '?text=' + encodeURIComponent(lines.join('\n'));
  }

  function isoDay(date) { return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()); }

  function dateLimits(today) {
    var y = today.getFullYear(), m = today.getMonth(), d = today.getDate();
    return { min: isoDay(new Date(y, m, d + 1)), max: isoDay(new Date(y, m, d + 60)) };
  }

  /* Tickets are kept on the visitor's own device. Only the number, department,
     mandal and date are stored: never the name, phone or complaint text,
     because phones and service-centre computers are often shared. */
  function createStore(storage) {
    var memory = [];
    function read() {
      try { return JSON.parse(storage.getItem(STORE_KEY)) || memory; } catch (e) { return memory; }
    }
    function write(list) {
      memory = list;
      try { storage.setItem(STORE_KEY, JSON.stringify(list)); return true; } catch (e) { return false; }
    }
    function find(id) {
      return read().filter(function (t) { return t.id === id; })[0] || null;
    }
    return {
      find: find,
      save: function (ticket) { return write([ticket].concat(read()).slice(0, 30)); },
      markSent: function (id) {
        return write(read().map(function (t) { return t.id === id ? Object.assign({}, t, { sent: true }) : t; }));
      }
    };
  }

  root.AMR = {
    ticketId: ticketId,
    normaliseTicket: normaliseTicket,
    cleanPhone: cleanPhone,
    checkFiles: checkFiles,
    whatsappLink: whatsappLink,
    dateLimits: dateLimits,
    createStore: createStore
  };
})(globalThis);
