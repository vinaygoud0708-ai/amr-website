/* The opening of the home page: a short film cut from his Maha Padayatra footage, his name landing on the beat of the song.
   States on .stage: "pre" (darkened, waiting for a choice), "cue" (pressed, the film is about to roll), "go" (the entrance plays).
   With none of them the film simply runs behind his name. */
(function () {
  'use strict';
  var stage = document.querySelector('[data-stage]');
  if (!stage) return;
  var film = stage.querySelector('.stage-film'), enter = stage.querySelector('.stage-enter'), inner = stage.querySelector('.stage-in');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches || !!(navigator.connection && navigator.connection.saveData);
  var upright = window.matchMedia('(max-width: 1023px) and (max-aspect-ratio: 5/6)');
  var seen = true, ending = 0;

  function load() {
    var file = upright.matches ? film.dataset.upright : film.dataset.wide;
    if (film.getAttribute('src') === file) return;
    film.classList.remove('on');
    film.preload = 'auto';
    film.src = file;
  }
  function run() {
    if (calm || !seen || document.hidden || stage.classList.contains('pre')) { film.pause(); return; }
    load();
    var going = film.play();
    if (going) going.catch(function () { /* not allowed: the photo stays */ });
  }
  film.addEventListener('playing', function () { film.classList.add('on'); });

  /** The entrance from its first frame. Resolves when the picture moves, so the song can start with it. */
  function play() {
    clearTimeout(ending);
    try { sessionStorage.setItem('amr-seen', '1'); } catch (e) { /* private mode */ }
    stage.classList.remove('pre', 'go');
    if (calm) return Promise.resolve();
    stage.classList.add('cue');
    load();
    film.pause();
    try { film.currentTime = 0; } catch (e) { /* nothing loaded yet: it starts at 0 anyway */ }
    var rolling = new Promise(function (ok) {
      film.addEventListener('playing', ok, { once: true });
      setTimeout(ok, 1500); // a slow line: the words do not wait for the film
    });
    run();
    return rolling.then(function () {
      stage.classList.remove('cue');
      stage.classList.add('go');
      ending = setTimeout(function () { stage.classList.remove('go'); }, 9000);
    });
  }
  AMR.stage = { play: play, time: function () { return film.currentTime || 0; } };

  if (stage.classList.contains('pre')) {
    var start = function (sound) {
      if (!stage.classList.contains('pre')) return;
      window.removeEventListener('scroll', leave);
      clearTimeout(waiting);
      if (sound && AMR.sound) AMR.sound.open(play); else play();
    };
    var leave = function () { if (window.scrollY > 90) start(false); };
    var waiting = setTimeout(function () { start(false); }, 20000);
    var choose = function (sound) { if (!sound && AMR.sound) AMR.sound.set(false); start(sound); };
    enter.querySelector('[data-enter="sound"]').addEventListener('click', function () { choose(true); });
    enter.querySelector('[data-enter="silent"]').addEventListener('click', function () { choose(false); });
    window.addEventListener('scroll', leave, { passive: true });
    if (!calm) { if (document.readyState === 'complete') load(); else window.addEventListener('load', load); } // ready before the button is pressed
    if (stage.dataset.pressed) choose(stage.dataset.pressed === 'sound'); // pressed before this script arrived (the page keeps note)
  }
  inner.addEventListener('click', function () { // the picture itself starts the opening with sound
    if (stage.classList.contains('pre')) enter.querySelector('[data-enter="sound"]').click();
    else if (AMR.sound && !AMR.sound.playing()) AMR.sound.open(play);
  });

  if (!stage.classList.contains('pre')) film.addEventListener('loadedmetadata', function () { film.currentTime = 5.03; }, { once: true }); // no entrance this time: begin with him

  upright.addEventListener('change', run);
  document.addEventListener('visibilitychange', run);
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; run(); }).observe(stage);
  else run();
})();
