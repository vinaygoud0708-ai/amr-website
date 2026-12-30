/* Sound for the whole site. One rule: a sound is heard only while its picture is on screen.
   The song belongs to the opening film and fades out as the film is scrolled away; videos play in place, with their
   own sound, while the mouse is on them; a click or tap opens the large player.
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

  /* ---------- the song of the opening film ----------
     Full while the film fills the screen, fading as it is scrolled away, stopped before the next section,
     and back in step with the picture when the film returns. */
  var file = document.body.dataset.music, LOOP = [5.025, 65.326]; // his campaign song: the 24 bars from where the drums come in repeat
  var context = null, gain = null, buffer = null, loading = null, source = null;
  var chosen = false;  // the visitor has asked for sound on this page
  var opening = false; // the opening is about to start the song from the top
  var joining = false, busy = 0; // busy: videos with sound now playing
  var near = 1;        // loudness for the share of the film on screen
  var since = 0, last = 0, resting = 0;
  function load() {
    if (!file) return Promise.resolve(null);
    loading = loading || fetch(file).then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).catch(function () { loading = null; return null; });
    return loading;
  }
  function ready() {
    var Context = window.AudioContext || window.webkitAudioContext;
    if (!Context || !file) return Promise.resolve(false);
    if (!context) { context = new Context(); gain = context.createGain(); gain.gain.value = 0; gain.connect(context.destination); }
    if (context.state !== 'running') context.resume();
    if (buffer) return Promise.resolve(true);
    return load().then(function (data) {
      if (!data) return false;
      return new Promise(function (ok) { context.decodeAudioData(data.slice(0), function (b) { buffer = b; ok(true); }, function () { ok(false); }); });
    });
  }
  function target() { return chosen && live() && !busy && !document.hidden ? volume * near : 0; }
  function level(seconds) { // seconds: how gently it moves; three times this and it is there
    var to = target();
    clearTimeout(resting);
    if (!source) { if (to) rejoin(); return; }
    var now = context.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setTargetAtTime(to, now, seconds || 0.13);
    if (!to) resting = setTimeout(rest, 1200);
  }
  function music(from) {
    if (source) source.stop();
    source = context.createBufferSource();
    source.buffer = buffer; source.loop = true; source.loopStart = LOOP[0]; source.loopEnd = LOOP[1];
    source.connect(gain);
    source.start(0, from);
    since = context.currentTime - from;
  }
  function rest() { // faded out: nothing keeps running unheard
    last = context.currentTime - since;
    if (last > LOOP[1]) last = LOOP[0] + (last - LOOP[0]) % (LOOP[1] - LOOP[0]);
    source.stop(); source = null;
  }
  function rejoin() {
    if (!file || opening || joining) return;
    joining = true;
    ready().then(function (ok) {
      joining = false;
      if (!ok) { chosen = false; show(); return; }
      if (source || opening || !target()) return;
      music(AMR.songAt(AMR.stage.time(), last, LOOP));
      level();
    });
  }
  if (file) {
    if (!(navigator.connection && navigator.connection.saveData)) {
      var early = function () { setTimeout(load, 300); };
      if (document.readyState === 'complete') early(); else window.addEventListener('load', early);
    }
    var film = $('[data-stage]'), tall = 1;
    var look = function () {
      var to = AMR.soundAt(1 - window.scrollY / tall);
      if (to === near) return;
      near = to; level(); show();
    };
    var measure = function () { tall = film.clientHeight || 1; look(); };
    window.addEventListener('scroll', look, { passive: true });
    window.addEventListener('resize', measure);
    measure();
  }
  document.addEventListener('visibilitychange', function () { level(); });

  /* ---------- the button ---------- */
  var dock = $('[data-dock]'), button = $('.dock-button', dock), slider = $('input', dock);
  function show() { // at the film, "on" means the song was asked for; elsewhere, that videos play with their sound
    var state = !wanted ? 'off' : allowed() && (!file || !near || chosen) ? 'on' : 'ask';
    if (dock.dataset.state === state) return;
    dock.dataset.state = state;
    button.setAttribute('aria-pressed', String(state === 'on'));
  }
  function set(on) {
    wanted = on; if (on) chosen = true;
    store.set('amr-sound', on ? 'on' : 'off');
    level(); show(); refresh();
  }
  dock.hidden = false;
  slider.value = Math.round(volume * 100);
  slider.addEventListener('input', function () {
    volume = slider.value / 100; store.set('amr-volume', volume);
    if (!wanted && volume > 0) set(true);
    level(0.03); refresh();
  });
  button.addEventListener('click', function () {
    if (dock.dataset.state === 'on') set(false);
    else if (AMR.stage && near && !chosen) AMR.sound.open(AMR.stage.play);
    else set(true);
  });
  document.addEventListener('pointerdown', function () { touched = true; setTimeout(function () { show(); refresh(); }, 0); }, true);
  document.addEventListener('keydown', function () { touched = true; setTimeout(show, 0); }, true);
  document.addEventListener('click', function (e) {
    touched = true;
    if (asked && !e.target.closest('a, [data-dock]') && !$('.stage.pre')) { asked = false; set(true); } // sound was on last time: the first click brings it back
    show();
  }, true);
  show();

  AMR.sound = {
    set: set,
    playing: function () { return !!source; },
    volume: function () { return volume; },
    /** Start the opening: song and picture together. Do not keep the visitor waiting on a slow line. */
    open: function (play) {
      if (opening) return;
      asked = false; opening = true;
      set(true);
      var rolling = false;
      ready().then(function (ok) {
        if (rolling) return;
        rolling = true;
        play().then(function () { // the song starts with the first moving picture
          opening = false;
          if (!ok) { chosen = false; show(); } else if (target()) { music(0); level(0.02); }
        });
      });
      setTimeout(function () { if (!rolling) { rolling = true; play(); opening = false; level(); } }, 2500); // the song joins when it arrives
    },
    /** A video with sound tells the song to step back. */
    claim: function (on) { busy = Math.max(0, busy + (on ? 1 : -1)); level(); },
    follow: follow,
  };

  /* ---------- the big screen (YouTube) ----------
     The chosen video fades as it is scrolled away, then pauses; its play button starts it again. */
  var big = null;
  function follow(frame) {
    big = { el: frame, peak: 0, base: 100, now: 1, to: 1, timer: 0, paused: false };
    frame.addEventListener('load', function () { if (frame.contentWindow) frame.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1 }), '*'); });
    drift();
  }
  function drift() {
    if (!big) return;
    if (!big.el.isConnected) { clearInterval(big.timer); big = null; return; }
    var box = big.el.getBoundingClientRect(), high = window.innerHeight;
    var share = (Math.min(box.bottom, high) - Math.max(box.top, 0)) / Math.min(box.height, high);
    big.peak = Math.max(big.peak, share);
    if (big.peak < 0.5) return; // the page is still moving to it
    big.to = AMR.soundAt(share / big.peak);
    if (big.to) big.paused = false;
    if (!big.timer && !big.paused && big.to !== big.now) big.timer = setInterval(turn, 40);
  }
  function turn() {
    var b = big;
    if (!b || !b.el.isConnected) { drift(); return; }
    b.now += Math.max(-0.1, Math.min(0.1, b.to - b.now));
    if (Math.abs(b.to - b.now) < 0.001) b.now = b.to;
    tell(b.el, 'setVolume', [Math.round(b.base * b.now)]);
    if (b.now !== b.to) return;
    clearInterval(b.timer); b.timer = 0;
    if (b.now) return;
    tell(b.el, 'pauseVideo');
    b.paused = true; b.now = 1;
    tell(b.el, 'setVolume', [b.base]); // paused: its volume is as the visitor left it
  }
  window.addEventListener('scroll', drift, { passive: true });
  window.addEventListener('message', function (e) { // the volume the visitor chose in the YouTube player
    if (!big || e.source !== big.el.contentWindow || big.now !== 1 || big.timer) return;
    try { var info = JSON.parse(e.data).info; if (info && typeof info.volume === 'number') big.base = info.volume; } catch (err) { /* not for us */ }
  });

  /* ---------- videos under the mouse ---------- */
  var TILE = '[data-play], [data-tv-first], [data-tv], [data-reel], [data-full]';
  var tile = null, timer = 0, preview = null, moved = false;
  function tell(frame, name, args) {
    if (frame.contentWindow) frame.contentWindow.postMessage(JSON.stringify({ event: 'command', func: name, args: args || [] }), '*');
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
    if (tv && screen.querySelector('iframe:not(.preview)')) return; // it is already playing something the visitor chose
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
  function stop(now) { // the sound fades with the picture; at once when the large player opens or the tab is left
    clearTimeout(timer); timer = 0; tile = null; moved = false;
    if (!preview) return;
    var p = preview;
    claim(false);
    preview = null;
    if (p.video) p.tile.dataset.at = p.el.currentTime;
    p.tile.classList.remove('previewing', 'silent');
    var left = now === true ? 0 : 8, from = p.video ? p.el.volume : volume * 100;
    p.el.classList.remove('on');
    var fade = setInterval(quieter, 45);
    function quieter() {
      left--;
      if (left > 0) { if (p.video) p.el.volume = from * left / 8; else tell(p.el, 'setVolume', [Math.round(from * left / 8)]); return; }
      clearInterval(fade);
      if (p.video) p.el.pause(); else { tell(p.el, 'pauseVideo'); tell(p.el, 'setVolume', [Math.round(from)]); } // YouTube remembers the volume for the next video
      p.el.remove();
    }
    if (!left) quieter();
  }
  AMR.preview = { stop: function () { stop(true); } };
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
  document.documentElement.addEventListener('pointerleave', function () { stop(); });
  window.addEventListener('blur', function () { if (!document.activeElement || document.activeElement.tagName !== 'IFRAME') stop(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(true); });
})();
