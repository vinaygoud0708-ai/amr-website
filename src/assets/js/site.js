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
      var other = $('.lang [aria-pressed="false"]');
      if (!b.getClientRects().length) other.focus(); // on phones the pressed button hides; keep focus on the switch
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
    var openPlayer = function () { // previews under the mouse stop, and the music steps back
      if (AMR.preview) AMR.preview.stop();
      if (!player.open && AMR.sound) AMR.sound.claim(true);
      if (!player.open) player.showModal();
    };
    var closePlayer = function () { if (player.open) player.close(); };
    player.addEventListener('close', function () {
      playerFrame.textContent = '';
      if (AMR.sound) AMR.sound.claim(false);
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
      var link = $('.player-yt', player);
      link.href = 'https://www.youtube.com/' + (isShort ? 'shorts/' : 'watch?v=') + id;
      link.hidden = false;
      openPlayer();
    });
  }

  /* His reels: local copies with their own sound, in the same player. */
  $$('[data-reel]').forEach(function (button) {
    button.addEventListener('click', function () {
      var video = document.createElement('video');
      video.src = button.dataset.reel;
      video.controls = video.autoplay = video.playsInline = true;
      if (AMR.sound) video.volume = AMR.sound.volume() || 0.8;
      var title = button.getAttribute('data-' + AMR.lang() + '-title');
      video.setAttribute('aria-label', title);
      lastButton = button;
      playerFrame.replaceChildren(video);
      player.classList.add('player-short');
      $('.player-title', player).textContent = title;
      $('.player-yt', player).hidden = true;
      openPlayer();
    });
  });

  /* Silent loops (padayatra banner, people wall): they load and play only while on screen, one pause button per group,
     and never when the visitor saves data or avoids motion; then the photo underneath stays. */
  $$('.march-screen, .wall').forEach(function (group) {
    var videos = $$('video[data-loop]', group), pause = $('.march-pause', group);
    var saving = navigator.connection && navigator.connection.saveData;
    if (reduceMotion || saving || !('IntersectionObserver' in window)) return;
    if (videos.length > 1 && window.innerWidth < 768) return; // four videos at once make a phone stutter: the photos stay, a tap plays the reel
    var stopped = false;
    var start = function (v) {
      if (!v.src) v.src = (window.innerWidth < 768 && v.dataset.loopPhone) || v.dataset.loop;
      if (!stopped) v.play().catch(function () { /* autoplay refused: the photo stays */ });
    };
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        e.target.onScreen = e.isIntersecting;
        if (e.isIntersecting) start(e.target); else e.target.pause();
      });
    }, { threshold: 0.2 });
    videos.forEach(function (v) {
      v.addEventListener('playing', function () { v.classList.add('on'); pause.hidden = false; });
      seen.observe(v);
    });
    pause.addEventListener('click', function () {
      stopped = !stopped;
      pause.setAttribute('aria-pressed', String(stopped));
      videos.forEach(function (v) { if (stopped) v.pause(); else if (v.onScreen) start(v); });
    });
  });

  /* TV: a playlist item, or the screen itself, plays on the big screen. */
  $$('.tv').forEach(function (tv) {
    var screen = $('.tv-screen', tv), title = $('[data-tv-title]', tv), date = $('[data-tv-date]', tv);
    var items = $$('[data-tv]', tv), tvTabs = $$('[role="tab"]', tv), claimed = false;
    function play(id, label) {
      if (AMR.preview) AMR.preview.stop();
      if (AMR.sound && !claimed) { claimed = true; AMR.sound.claim(true); }
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1&enablejsapi=1';
      iframe.title = label;
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      screen.replaceChildren(iframe);
    }
    $('[data-tv-first]', tv).addEventListener('click', function (e) {
      play(e.currentTarget.dataset.tvFirst, e.currentTarget.getAttribute('data-' + AMR.lang() + '-title'));
    });
    items.forEach(function (item) {
      item.addEventListener('click', function () {
        items.forEach(function (i) { i.removeAttribute('aria-current'); });
        item.setAttribute('aria-current', 'true');
        title.replaceChildren.apply(title, $$('b > span', item).map(function (n) { return n.cloneNode(true); }));
        date.replaceChildren($('time', item).cloneNode(true));
        play(item.dataset.tv, item.getAttribute('data-' + AMR.lang() + '-title'));
        if (screen.getBoundingClientRect().top < 60) screen.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    });
    function selectTab(tab, focus) {
      tvTabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tab.focus();
    }
    tvTabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { selectTab(tab); });
      tab.addEventListener('keydown', function (e) {
        var step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (step) selectTab(tvTabs[(i + step + tvTabs.length) % tvTabs.length], true);
      });
    });
  });

  /* Latest posts: Instagram loads by itself on larger screens, unless the visitor is saving data. */
  $$('[data-live]').forEach(function (box) {
    var buttons = $$('[data-src]', box), holder = $('.live-frame', box);
    function load(b) {
      var frame = document.createElement('iframe');
      frame.src = b.dataset.src;
      frame.title = b.textContent;
      frame.style.height = b.dataset.h + 'px';
      frame.allow = 'encrypted-media';
      holder.replaceChildren(frame);
      buttons.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    }
    buttons.forEach(function (b) { b.addEventListener('click', function () { load(b); }); });
    var saving = navigator.connection && navigator.connection.saveData;
    if (saving || window.innerWidth < 1024 || !('IntersectionObserver' in window)) return;
    var seen = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      seen.disconnect();
      if (!$('iframe', holder)) load(buttons[0]);
    }, { rootMargin: '300px' });
    seen.observe(box);
  });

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
