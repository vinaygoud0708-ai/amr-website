/* Sound for the whole site: the button in the corner, the opening music on the home page, and videos that
   play in place, with their own sound, while the mouse is on them. A click or tap opens the large player.
   Browsers allow sound only after the visitor has clicked or tapped once; until then previews play silently. */
(function () {
  'use strict';
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* this page only */ } } };
  var wanted = store.get('amr-sound') !== 'off', asked = store.get('amr-sound') === 'on'; // asked: chosen on an earlier page or visit
  var volume = Math.min(1, Math.max(0, parseFloat(store.get('amr-volume') || '0.8')));
  var touched = false;
  function allowed() { return navigator.userActivation ? navigator.userActivation.hasBeenActive : touched; }
  function live() { return wanted && allowed(); }

  /* ---------- music ---------- */
  var file = document.body.dataset.music, LOOP = [4.4, 42.8]; // the part after the opening repeats
  var context = null, gain = null, buffer = null, loading = null, source = null;
  var busy = 0;      // videos with sound now playing
  var place = 1;     // music level for the part of the page on screen
  function load() {
    if (!file) return Promise.resolve(null);
    loading = loading || fetch(file).then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).catch(function () { loading = null; return null; });
    return loading;
  }
  function ready() {
    var Context = window.AudioContext || window.webkitAudioContext;
    if (!Context || !file) return Promise.resolve(false);
    if (!context) { context = new Context(); gain = context.createGain(); gain.gain.value = 0; gain.connect(context.destination); }
    if (context.state === 'suspended') context.resume();
    if (buffer) return Promise.resolve(true);
    return load().then(function (data) {
      if (!data) return false;
      return new Promise(function (ok) { context.decodeAudioData(data.slice(0), function (b) { buffer = b; ok(true); }, function () { ok(false); }); });
    });
  }
  function level(seconds) {
    if (!gain) return;
    var to = live() && !busy && !document.hidden ? volume * place : 0;
    var now = context.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(gain.gain.value, now);
    gain.gain.linearRampToValueAtTime(to, now + (seconds || 0.5));
  }
  function music(from) {
    if (!buffer) return;
    if (source) { source.onended = null; source.stop(); }
    source = context.createBufferSource();
    source.buffer = buffer; source.loop = true; source.loopStart = LOOP[0]; source.loopEnd = LOOP[1];
    source.connect(gain);
    source.start(0, from);
    level(0.05); show();
  }
  if (file && !(navigator.connection && navigator.connection.saveData)) {
    var early = function () { setTimeout(load, 300); };
    if (document.readyState === 'complete') early(); else window.addEventListener('load', early);
  }
  document.querySelectorAll('[data-music-level]').forEach(function (el) {
    if (!('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (e) { if (e[0].isIntersecting) { place = parseFloat(el.dataset.musicLevel); level(1.2); } }, { rootMargin: '-50% 0px -50% 0px' }).observe(el);
  });
  document.addEventListener('visibilitychange', function () { level(0.4); });

  /* ---------- the button ---------- */
  var dock = $('[data-dock]'), button = $('.dock-button', dock), slider = $('input', dock);
  function show() {
    dock.dataset.state = !wanted ? 'off' : allowed() && (!file || source) ? 'on' : 'ask'; // "on" only when there is something to hear
    button.setAttribute('aria-pressed', String(dock.dataset.state === 'on'));
  }
  function set(on) {
    wanted = on; store.set('amr-sound', on ? 'on' : 'off');
    level(0.3); show(); refresh();
  }
  dock.hidden = false;
  window.addEventListener('scroll', function () { dock.classList.toggle('dock-small', window.scrollY > 320); }, { passive: true }); // phones: only the icon
  slider.value = Math.round(volume * 100);
  slider.addEventListener('input', function () {
    volume = slider.value / 100; store.set('amr-volume', volume);
    if (!wanted && volume > 0) set(true);
    level(0.05); refresh();
  });
  button.addEventListener('click', function () {
    var on = dock.dataset.state !== 'on';
    set(on);
    if (on && !source) begin();
  });
  function begin() {
    if (!file || source) return;
    if (AMR.stage && AMR.stage.atTop()) AMR.sound.open(AMR.stage.play);
    else ready().then(function (ok) { if (ok && wanted && !source) music(LOOP[0]); });
  }
  document.addEventListener('pointerdown', function (e) {
    touched = true;
    setTimeout(function () { show(); refresh(); }, 0);
    if (asked && !e.target.closest('a, [data-enter], [data-dock]')) { asked = false; setTimeout(begin, 0); } // sound was on last time: the first click brings it back
  }, true);
  document.addEventListener('keydown', function () { touched = true; setTimeout(show, 0); }, true);
  show();

  AMR.sound = {
    set: set,
    live: live,
    playing: function () { return !!source; },
    volume: function () { return volume; },
    /** Start the opening: music and picture together. Do not keep the visitor waiting on a slow line. */
    open: function (play) {
      asked = false;
      set(true);
      var started = false;
      var go = function (ok) { if (started) return; started = true; play(); if (ok) music(0); };
      ready().then(go);
      setTimeout(function () { if (!started) { started = true; play(); ready().then(function (ok) { if (ok) music(LOOP[0]); }); } }, 2500);
    },
    /** The large player and the TV tell the music to step back. */
    claim: function (on) { busy = Math.max(0, busy + (on ? 1 : -1)); level(0.35); },
  };

  /* ---------- videos under the mouse ---------- */
  var TILE = '[data-play], [data-tv-first], [data-tv], [data-reel], [data-full]';
  var tile = null, timer = 0, preview = null, moved = false;
  function tell(frame, name, args) {
    frame.contentWindow.postMessage(JSON.stringify({ event: 'command', func: name, args: args || [] }), '*');
  }
  function refresh() { // sound switched on or off, or volume moved, while a preview plays
    if (!preview) return;
    var on = live();
    if (preview.video) { preview.el.muted = !on; preview.el.volume = volume; } else { tell(preview.el, on ? 'unMute' : 'mute'); tell(preview.el, 'setVolume', [Math.round(volume * 100)]); }
    claim(on);
    preview.tile.classList.toggle('silent', !on);
  }
  function claim(on) { if (!preview || preview.claimed === on) return; preview.claimed = on; AMR.sound.claim(on); }
  function start(el) {
    if (preview) return;
    var tv = el.closest('.tv'), screen = tv ? tv.querySelector('.tv-screen') : el; // the TV's list previews on its big screen
    if (tv && screen.querySelector('iframe')) return; // it is already playing something the visitor chose
    var local = el.dataset.full || el.dataset.reel, media;
    if (live()) document.querySelectorAll('.tv-screen > iframe').forEach(function (f) { tell(f, 'pauseVideo'); });
    if (local) {
      media = document.createElement('video');
      media.src = local; media.loop = media.playsInline = true; media.volume = volume; media.muted = !live();
      media.currentTime = parseFloat(el.dataset.at || 0);
      if (el.dataset.focus) media.style.objectPosition = el.dataset.focus;
      media.addEventListener('playing', function () { media.classList.add('on'); });
    } else {
      var id = el.dataset.play || el.dataset.tvFirst || el.dataset.tv;
      media = document.createElement('iframe');
      media.allow = 'autoplay; encrypted-media'; media.tabIndex = -1;
      media.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&controls=0&rel=0&playsinline=1&enablejsapi=1&loop=1&playlist=' + id + '&mute=' + (live() ? 0 : 1);
      media.addEventListener('load', function () { setTimeout(function () { media.classList.add('on'); refresh(); }, 900); });
    }
    media.classList.add('preview');
    media.setAttribute('aria-hidden', 'true');
    preview = { tile: el, el: media, video: !!local, claimed: false };
    el.classList.add('previewing');
    el.classList.toggle('silent', !live());
    screen.append(media);
    if (local) {
      var going = media.play();
      if (going) going.catch(function () { media.muted = true; media.play().catch(function () {}); });
    }
    claim(live());
  }
  function stop() {
    clearTimeout(timer); timer = 0; tile = null; moved = false;
    if (!preview) return;
    var p = preview;
    claim(false);
    preview = null;
    if (p.video) { p.tile.dataset.at = p.el.currentTime; p.el.pause(); }
    p.tile.classList.remove('previewing', 'silent');
    p.el.remove();
  }
  AMR.preview = { stop: stop };
  document.addEventListener('pointerover', function (e) {
    if (e.pointerType !== 'mouse') return;
    var el = e.target.closest(TILE);
    if (el === tile) return;
    stop();
    tile = el;
  });
  document.addEventListener('pointermove', function (e) { // a page scrolling under a resting mouse does not start anything
    if (!tile || moved || e.pointerType !== 'mouse' || !(e.movementX || e.movementY)) return;
    moved = true;
    var el = tile;
    timer = setTimeout(function () { if (tile === el && !$('dialog[open]')) start(el); }, el.dataset.full || el.dataset.reel ? 180 : 420);
  });
  document.documentElement.addEventListener('pointerleave', stop);
  window.addEventListener('blur', function () { if (!document.activeElement || document.activeElement.tagName !== 'IFRAME') stop(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); });
})();
