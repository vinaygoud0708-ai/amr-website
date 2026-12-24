/* The opening scene on the home page: a giant flag waving in 3D, the crowd, him, his name, petals and sparks.
   States on .stage: "pre" (dark, waiting for a choice), "go" (the entrance plays). With neither, everything is simply shown. */
(function () {
  'use strict';
  var stage = document.querySelector('[data-stage]');
  if (!stage) return;
  var $ = function (s) { return stage.querySelector(s); };
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var him = $('.stage-him'), crowd = $('.stage-crowd'), words = $('.stage-words'), name = $('.stage-name'), glow = $('.stage-glow');
  var enter = $('.stage-enter'), inner = $('.stage-in');
  var HITS = [1.4, 2.2, 3.0], CAPTION = 3.9; // seconds: the drum hits in audio/theme.m4a. cinema.css uses the same times.

  var W = 0, H = 0, small = false, phoneHim = null;
  var mouse = { x: 0, y: 0, tx: 0, ty: 0 }, scrolled = 0;
  var began = null, light = 1, seen = true, frame = 0, clock = 0, last = 0;

  /* Him: his fist is at 5% / 0.5% of the cut-out; the pole leans 30 degrees from it. */
  var LEAN = Math.PI / 6;
  function measure() {
    W = stage.clientWidth; H = stage.clientHeight; small = W < 768;
    phoneHim = { x: him.offsetLeft, y: him.offsetTop, w: him.offsetWidth, h: him.offsetHeight };
  }

  /* ---------- flags ---------- */
  var cloth = AMR.cloth && AMR.cloth($('.stage-flag')), scale = 1, slow = 0;
  function flags(shift) {
    var bigW = small ? W * 1.9 : Math.max(W * 1.16, H * 1.75), bigH = small ? H * 0.86 : bigW * 0.62;
    var lotus = small ? 0.62 : 0.715; // where the lotus sits across the screen
    var hoist = phoneHim.h * 0.2, reach = phoneHim.h * 0.235;
    var fist = { x: phoneHim.x + phoneHim.w * 0.05 + shift.x, y: phoneHim.y + phoneHim.h * 0.005 + shift.y };
    return [
      { x: W * lotus - bigW * 0.63 - mouse.x * 8, y: small ? -H * 0.16 : H * 0.36 - bigH * 0.54, w: bigW, h: bigH, amp: small ? 40 : W * 0.046, folds: small ? 8 : 13, speed: 0.55, sag: 0.05, light: light * 0.86, fade: 0.8, soft: 0.6 },
      { x: fist.x - reach * Math.sin(LEAN), y: fist.y - reach * Math.cos(LEAN), w: hoist * 1.55, h: hoist, lean: LEAN, amp: hoist * 0.2, folds: 7.5, speed: 1.15, sag: 0.1, light: 0.25 + light * 0.85 },
    ];
  }

  /* ---------- petals and sparks ---------- */
  var air = $('.stage-air'), pen = air.getContext('2d'), bits = [], airScale = 1;
  var PETAL = ['#FFB321', '#FF8A1F', '#FFD24A', '#FF6B00', '#F7E3B0'];
  var any = function (a, b) { return a + Math.random() * (b - a); };
  function petal(from) {
    var near = Math.random() < 0.14;
    return { kind: 0, x: from ? from.x : any(-0.1, 1) * W, y: from ? from.y : any(-0.3, 1) * H, vx: from ? any(-420, 520) : any(20, 70), vy: from ? any(-620, -60) : any(38, 95),
      size: near ? any(18, 30) : any(6, 13), spin: any(0, 6.3), turn: any(-2.4, 2.4), roll: any(0, 6.3), tumble: any(1.2, 4), color: PETAL[Math.floor(any(0, PETAL.length))], near: near, life: from ? any(3.5, 7) : Infinity };
  }
  function spark(from) {
    var angle = any(0, 6.3), v = any(80, 880);
    return { kind: 1, x: from ? from.x + any(-60, 60) : any(0, W), y: from ? from.y : H + 10, vx: from ? Math.cos(angle) * v : any(-14, 40), vy: from ? Math.sin(angle) * v * 0.7 - 160 : any(-110, -40), size: any(1, 2.8), life: from ? any(0.5, 1.7) : any(4, 9), age: 0 };
  }
  function burst(x, y, sparks, petals) {
    if (calm) return;
    var k = small ? 0.45 : 1;
    for (var i = 0; i < sparks * k; i++) bits.push(spark({ x: x, y: y }));
    for (i = 0; i < petals * k; i++) bits.push(petal({ x: x, y: y }));
  }
  function drawAir(dt) {
    pen.setTransform(airScale, 0, 0, airScale, 0, 0);
    pen.clearRect(0, 0, W, H);
    var calmPetals = 0, calmSparks = 0;
    bits = bits.filter(function (b) {
      if (b.life !== Infinity) { b.life -= dt; if (b.life <= 0) return false; }
      if (b.kind === 0) {
        if (b.life === Infinity) calmPetals++;
        var drag = Math.min(1, dt * 1.5);
        b.vx += ((b.near ? 90 : 45) + mouse.x * 40 - b.vx) * drag; b.vy += ((b.near ? 130 : 70) - b.vy) * drag;
        b.roll += b.tumble * dt; b.spin += b.turn * dt;
        b.x += (b.vx + Math.sin(b.roll) * 22) * dt; b.y += b.vy * dt;
        if (b.y > H + 40 || b.x > W + 60) { if (b.life !== Infinity) return false; b.x = any(-0.25, 0.85) * W; b.y = -40; }
        pen.save();
        pen.translate(b.x, b.y); pen.rotate(b.spin); pen.scale(1, Math.cos(b.roll) * 0.8 + 0.12);
        pen.globalAlpha = b.near ? 0.5 : 0.92; pen.fillStyle = b.color;
        pen.beginPath(); pen.moveTo(-b.size, 0); pen.quadraticCurveTo(-b.size * 0.2, -b.size * 0.85, b.size, -b.size * 0.12); pen.quadraticCurveTo(b.size * 0.1, b.size * 0.75, -b.size, 0); pen.fill();
        pen.restore();
        return true;
      }
      if (b.vy < 0 && b.y > 0 && b.life > 2) calmSparks++;
      b.age += dt; b.vy += (b.life > 2 ? -6 : 560) * dt; b.x += b.vx * dt; b.y += b.vy * dt;
      pen.globalCompositeOperation = 'lighter';
      pen.globalAlpha = Math.min(1, b.life * 1.6) * (0.65 + 0.35 * Math.sin(b.age * 9 + b.x));
      pen.fillStyle = b.life > 0.5 ? '#FFC23A' : '#FF6B00';
      pen.beginPath(); pen.arc(b.x, b.y, b.size, 0, 6.3); pen.fill();
      pen.globalCompositeOperation = 'source-over';
      return b.y > -30;
    });
    pen.globalAlpha = 1;
    var showPetals = !stage.classList.contains('pre');
    if (showPetals && calmPetals < (small ? 9 : 24) && Math.random() < 0.2) { var p = petal(); p.y = -30; bits.push(p); }
    if (calmSparks < (small ? 10 : 34) && Math.random() < 0.3) bits.push(spark());
  }

  /* ---------- one frame ---------- */
  function render(ms) {
    var dt = Math.min(0.05, (ms - last) / 1000 || 0.016);
    if (last && ms - last > 26) slow++; else if (slow) slow -= 0.5;
    last = ms; clock += dt;
    if (slow > 45 && scale > 0.6) { scale = Math.max(0.6, scale * 0.75); slow = 0; if (cloth) cloth.resize(scale); } // weaker device: fewer pixels
    mouse.x += (mouse.tx - mouse.x) * Math.min(1, dt * 4); mouse.y += (mouse.ty - mouse.y) * Math.min(1, dt * 4);
    var target = stage.classList.contains('pre') ? 0.13 : 1;
    if (began !== null) {
      var s = (ms - began) / 1000, flash = 0;
      [0].concat(HITS, CAPTION).forEach(function (h) { if (s >= h) flash = Math.max(flash, Math.exp(-(s - h) * 3.6)); });
      target = 1 + flash * 1.1;
      light += (target - light) * Math.min(1, dt * 14);
      glow.style.opacity = 0.5 + flash * 0.5;
      if (s > 9) { began = null; glow.style.opacity = ''; }
    } else light += (target - light) * Math.min(1, dt * 3);
    var shift = { x: -mouse.x * (small ? 0 : 20), y: scrolled * 0.1 - mouse.y * (small ? 0 : 6) };
    him.style.transform = 'translate3d(' + shift.x.toFixed(2) + 'px,' + shift.y.toFixed(2) + 'px,0)';
    crowd.style.transform = 'translate3d(' + (-mouse.x * 11).toFixed(2) + 'px,' + (scrolled * 0.18).toFixed(2) + 'px,0) scale(1.05)';
    words.style.transform = 'translate3d(' + (-mouse.x * 34).toFixed(2) + 'px,' + (-scrolled * 0.12).toFixed(2) + 'px,0)';
    name.style.transform = 'rotateX(' + (mouse.y * 7).toFixed(2) + 'deg) rotateY(' + (-mouse.x * 9).toFixed(2) + 'deg)';
    var side = (mouse.x * 1.1).toFixed(1);
    if (name.dataset.side !== side) { name.dataset.side = side; name.style.setProperty('--side', side); }
    if (cloth) cloth.draw(clock + 3, flags(shift), [W / 2 + mouse.x * W * 0.22, H * 0.42 + mouse.y * H * 0.15]);
    if (!calm) drawAir(dt);
  }
  function loop(ms) { frame = seen && !document.hidden && !calm ? requestAnimationFrame(loop) : 0; render(ms); }
  function wake() { last = 0; if (!frame) frame = requestAnimationFrame(loop); }

  function fit() {
    measure();
    if (cloth) { scale = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.25); cloth.resize(scale); }
    airScale = Math.min(window.devicePixelRatio || 1, 1.5);
    air.width = Math.round(W * airScale); air.height = Math.round(H * airScale);
    if (calm) requestAnimationFrame(render); else wake();
  }

  /* ---------- the entrance ---------- */
  var timers = [];
  function middle(el) { var a = el.getBoundingClientRect(), b = stage.getBoundingClientRect(); return [a.left - b.left + a.width / 2, a.top - b.top + a.height / 2]; }
  function play() {
    timers.forEach(clearTimeout); timers = [];
    stage.classList.remove('pre', 'go');
    try { sessionStorage.setItem('amr-seen', '1'); } catch (e) { /* private mode */ }
    if (calm) return;
    void stage.offsetWidth; // restart the CSS animations
    stage.classList.add('go');
    began = performance.now(); wake();
    var at = function (s, f) { timers.push(setTimeout(f, s * 1000)); };
    at(0.02, function () { burst(phoneHim.x + phoneHim.w / 2, H * 0.62, 90, 26); });
    var shown = Array.prototype.slice.call(stage.querySelectorAll('.stage-word'));
    HITS.forEach(function (h, i) { at(h, function () { var m = middle(shown[i]); burst(m[0], m[1] + 20, 70, 12); }); });
    at(CAPTION, function () { burst(W / 2, H * 0.2, 0, 60); });
    at(7.5, function () { stage.classList.remove('go'); });
  }
  AMR.stage = { play: play, atTop: function () { return window.scrollY < H * 0.6; } };

  if (stage.classList.contains('pre')) {
    var start = function (sound) {
      if (!stage.classList.contains('pre')) return;
      window.removeEventListener('scroll', leave);
      clearTimeout(waiting);
      if (sound && AMR.sound) AMR.sound.open(play); else play(); // with sound, wait for the music so both start together
    };
    var leave = function () { if (window.scrollY > 90) start(false); };
    var waiting = setTimeout(function () { start(false); }, 20000);
    enter.querySelector('[data-enter="sound"]').addEventListener('click', function (e) { e.stopPropagation(); start(true); });
    enter.querySelector('[data-enter="silent"]').addEventListener('click', function (e) { e.stopPropagation(); if (AMR.sound) AMR.sound.set(false); start(false); });
    window.addEventListener('scroll', leave, { passive: true });
  }

  inner.addEventListener('click', function () { // the poster itself starts the opening with sound
    if (stage.classList.contains('pre')) enter.querySelector('[data-enter="sound"]').click();
    else if (AMR.sound && !AMR.sound.playing()) AMR.sound.open(play);
  });

  stage.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse' || calm) return;
    var r = stage.getBoundingClientRect();
    mouse.tx = ((e.clientX - r.left) / W - 0.5) * 2; mouse.ty = ((e.clientY - r.top) / H - 0.5) * 2;
  });
  stage.addEventListener('pointerleave', function () { mouse.tx = mouse.ty = 0; });
  window.addEventListener('scroll', function () { scrolled = calm ? 0 : Math.min(window.scrollY, H); }, { passive: true });
  window.addEventListener('resize', fit);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) wake(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; if (seen) wake(); }).observe(stage);
  if (cloth) cloth.loaded.then(fit).catch(function () { /* the still picture stays */ });
  document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { setTimeout(fit, 0); }); });
  fit();
})();
