/* Language switch, menu, ticket tracking, video player, scrolling rows, ticker and the Facebook feed. */
(function () {
  'use strict';
  var html = document.documentElement;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  var storage = { getItem: function (k) { return localStorage.getItem(k); }, setItem: function (k, v) { localStorage.setItem(k, v); } };
  AMR.store = AMR.createStore(storage);
  AMR.lang = function () { return html.lang === 'en' ? 'en' : 'te'; };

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
  if (new URLSearchParams(location.search).has('lang')) remember(AMR.lang()); // shared link such as ?lang=en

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

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Video player: one dialog per page. The YouTube player loads only when a video is chosen. */
  var player = $('#player');
  if (player) {
    var playerFrame = $('.player-frame', player);
    var lastButton = null;
    var closePlayer = function () { if (player.open) player.close(); };
    player.addEventListener('close', function () {
      playerFrame.textContent = '';
      if (lastButton) lastButton.focus();
    });
    player.addEventListener('click', function (e) { if (e.target === player) closePlayer(); });
    $('[data-close-player]', player).addEventListener('click', closePlayer);
    document.addEventListener('click', function (e) {
      var button = e.target.closest('[data-play]');
      if (!button) return;
      lastButton = button;
      var id = button.dataset.play;
      var isShort = button.hasAttribute('data-short');
      var title = button.getAttribute('data-' + AMR.lang() + '-title');
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1';
      iframe.title = title;
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      playerFrame.textContent = '';
      playerFrame.append(iframe);
      player.classList.toggle('player-short', isShort);
      $('.player-title', player).textContent = title;
      $('.player-yt', player).href = 'https://www.youtube.com/' + (isShort ? 'shorts/' : 'watch?v=') + id;
      player.showModal();
    });
  }

  /* Rows of videos: arrow buttons, and a slow automatic scroll that stops for good once the visitor takes over. */
  $$('.rail').forEach(function (rail) {
    var stopped = false, visible = false, hovered = false;
    var step = function (dir) {
      var card = rail.firstElementChild;
      var width = card ? card.getBoundingClientRect().width + 16 : 300;
      var atEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
      var behavior = reduceMotion ? 'auto' : 'smooth';
      if (dir > 0 && atEnd) rail.scrollTo({ left: 0, behavior: behavior });
      else rail.scrollBy({ left: dir * width, behavior: behavior });
    };
    var prev = $('[data-rail-prev="' + rail.id + '"]'), next = $('[data-rail-next="' + rail.id + '"]');
    if (prev) prev.addEventListener('click', function () { stopped = true; step(-1); });
    if (next) next.addEventListener('click', function () { stopped = true; step(1); });

    if (!rail.hasAttribute('data-auto') || reduceMotion || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; }, { threshold: 0.6 }).observe(rail);
    rail.addEventListener('pointerenter', function () { hovered = true; });
    rail.addEventListener('pointerleave', function () { hovered = false; });
    ['touchstart', 'wheel', 'focusin', 'keydown'].forEach(function (type) {
      rail.addEventListener(type, function () { stopped = true; }, { passive: true });
    });
    setInterval(function () {
      if (visible && !hovered && !stopped && !document.hidden && !(player && player.open)) step(1);
    }, 3500);
  });

  /* Ticker: CSS pauses it on hover; keyboard focus pauses it too. */
  var ticker = $('.ticker');
  if (ticker) {
    ticker.addEventListener('focusin', function () { ticker.classList.add('paused'); });
    ticker.addEventListener('focusout', function () { ticker.classList.remove('paused'); });
  }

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
