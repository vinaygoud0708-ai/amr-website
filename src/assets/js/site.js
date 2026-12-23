/* Language switch, menu, ticket tracking, home mandal tabs and the Facebook feed. */
(function () {
  'use strict';
  var html = document.documentElement;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  var storage = { getItem: function (k) { return localStorage.getItem(k); }, setItem: function (k, v) { localStorage.setItem(k, v); } };
  AMR.store = AMR.createStore(storage);
  AMR.lang = function () { return html.lang === 'te' ? 'te' : 'en'; };

  /* Language: both texts are in the page; CSS shows one. Attributes and options are swapped here. */
  var ATTRS = ['alt', 'aria-label', 'title', 'placeholder'];
  function setLanguage(lang) {
    html.lang = lang;
    $$('[data-en-text]').forEach(function (el) { el.textContent = el.getAttribute('data-' + lang + '-text'); });
    ATTRS.forEach(function (a) {
      $$('[data-en-' + a + ']').forEach(function (el) { el.setAttribute(a, el.getAttribute('data-' + lang + '-' + a)); });
    });
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
  }
  function remember(lang) {
    try { localStorage.setItem('amr-lang', lang); } catch (e) { /* private mode: applies to this page only */ }
  }
  $$('.lang button').forEach(function (b) {
    b.addEventListener('click', function () {
      setLanguage(b.dataset.lang);
      remember(b.dataset.lang);
    });
  });
  setLanguage(AMR.lang());
  if (new URLSearchParams(location.search).has('lang')) remember(AMR.lang()); // shared link such as ?lang=te

  /* Menu */
  var menu = $('.menu-button'), nav = $('#nav');
  function toggleMenu(open) { menu.setAttribute('aria-expanded', String(open)); nav.classList.toggle('open', open); }
  menu.addEventListener('click', function () { toggleMenu(menu.getAttribute('aria-expanded') !== 'true'); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { toggleMenu(false); menu.focus(); }
  });

  /* Ticket tracking */
  $$('[data-track]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var id = AMR.normaliseTicket(form.elements.ticket.value);
      var ticket = id && AMR.store.find(id);
      var state = !id ? 'invalid' : ticket ? 'found' : 'missing';
      $$('[data-state]', form).forEach(function (el) { el.hidden = el.dataset.state !== state; });
      if (id) form.elements.ticket.value = id;
      if (!ticket) return;
      $('[data-found-id]', form).textContent = ticket.id;
      $('[data-found-detail]', form).textContent = ticket.detail[AMR.lang()] + ', ' + new Date(ticket.date).toLocaleDateString(AMR.lang() === 'te' ? 'te-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
      $('[data-step-sent]', form).classList.toggle('done', !!ticket.sent);
      $('[data-unsent]', form).hidden = !!ticket.sent;
      $('[data-sent]', form).hidden = !ticket.sent;
    });
  });

  /* Mandal tabs on the home page */
  var tabs = $$('.mandal-tabs [role="tab"]');
  function selectTab(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { selectTab(tab); });
    tab.addEventListener('keydown', function (e) {
      var step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      var next = tabs[(i + step + tabs.length) % tabs.length];
      selectTab(next);
      next.focus();
    });
  });

  /* Facebook posts load only when asked for, to save data */
  $$('[data-feed]').forEach(function (box) {
    var button = $('button', box);
    button.addEventListener('click', function () {
      var frame = document.createElement('iframe');
      frame.src = box.dataset.feed;
      frame.title = 'Facebook';
      frame.allow = 'encrypted-media';
      button.replaceWith(frame);
    });
  });
})();
