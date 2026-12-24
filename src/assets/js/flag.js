/* Waving BJP flags, drawn in 3D with WebGL. No library.
   AMR.cloth(canvas) returns { draw(time, flags, eye), resize(scale) }, or null when the browser cannot draw it.
   A flag: { x, y: top of the hoist in CSS px, w, h, lean: pole angle, amp: fold depth px, folds, speed, sag, light, fade, soft, alpha }. */
(function () {
  'use strict';
  window.AMR = window.AMR || {};

  var VERTEX = [
    'attribute vec2 a;',
    'uniform vec2 origin, size, middle, eye;',
    'uniform vec4 wave;', // fold depth, folds, speed, sag
    'uniform float time, lean;',
    'varying vec2 uv; varying vec3 face; varying vec2 at;',
    'vec3 cloth(vec2 p) {',
    '  float u = p.x, v = p.y, k = wave.y, t = time * wave.z;',
    '  float loose = u * (1.75 - .75 * u);', // held at the pole, free at the far end
    '  float z = sin(u * k - t * 2.6 + v * 1.5) * .5 + sin(u * k * 1.87 - t * 3.6 - v * 2.4) * .2 + sin(u * k * .46 - t * 1.25 + v * 3.2) * .38;',
    '  float flap = sin(u * k * .8 - t * 2.2 + .8);',
    '  float x = u * size.x * (1. - .05 * loose) + v * size.y * sin(lean) + z * wave.x * .15 * loose;',
    '  float y = v * size.y * cos(lean) + wave.w * size.y * u * u + flap * wave.x * .24 * loose;',
    '  return vec3(origin + vec2(x, y), z * wave.x * loose);',
    '}',
    'void main() {',
    '  vec3 p = cloth(a), du = cloth(a + vec2(.008, 0.)) - p, dv = cloth(a + vec2(0., .008)) - p;',
    '  du.z *= 2.1; dv.z *= 2.1;',
    '  face = cross(du, dv); uv = a;',
    '  float w = 1. - p.z / 1700.;',
    '  vec2 s = (eye * w + p.xy - eye) / middle - w;',
    '  at = s / w;',
    '  gl_Position = vec4(s.x, -s.y, -p.z / 2500. * w, w);',
    '}'].join('\n');

  var FRAGMENT = [
    'precision mediump float;',
    'uniform sampler2D tex; uniform vec4 mood;', // light, fading out towards the foot, softness, transparency
    'varying vec2 uv; varying vec3 face; varying vec2 at;',
    'void main() {',
    '  vec3 n = normalize(face); if (n.z < 0.) n = -n;',
    '  float d = dot(n, normalize(vec3(-.55, -.45, .7)));',
    '  float light = .42 + .8 * smoothstep(.0, .97, d);',
    '  float sheen = pow(max(dot(n, normalize(vec3(-.38, -.3, .9))), 0.), 26.) * .2;',
    '  vec3 c = texture2D(tex, uv, mood.z).rgb;',
    '  c = c * light + sheen * vec3(1., .88, .66);',
    '  float a = mood.w * (1. - mood.y * smoothstep(-.5, .35, at.y));',
    '  gl_FragColor = vec4(min(c * mood.x, 1.) * a, a);',
    '}'].join('\n');

  function program(gl) {
    var p = gl.createProgram();
    [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]].forEach(function (s) {
      var shader = gl.createShader(s[0]);
      gl.shaderSource(shader, s[1]);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
      gl.attachShader(p, shader);
    });
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    return p;
  }

  /* The flag artwork, with the party's name along the green band as on the flags he carries. */
  function artwork(width) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () {
        var font = '800 100px "Anek Telugu"', name = 'బీజేపీ';
        var ready = document.fonts && document.fonts.load ? document.fonts.load(font, name).catch(function () {}) : Promise.resolve();
        Promise.race([ready, new Promise(function (r) { setTimeout(r, 1500); })]).then(function () {
          var c = document.createElement('canvas'), g = c.getContext('2d');
          c.width = width; c.height = width / 2;
          g.drawImage(img, 0, 0, c.width, c.height);
          g.translate(width * 0.135, c.height / 2);
          g.scale(width / 1536, (width / 2) / 1024); // the canvas is 2:1, the flag 3:2
          g.rotate(Math.PI / 2);
          g.font = '800 250px "Anek Telugu", sans-serif';
          g.textAlign = 'center'; g.textBaseline = 'middle';
          g.fillStyle = '#fff';
          g.fillText(name, 0, 20);
          resolve(c);
        });
      };
      img.onerror = reject;
      img.src = 'img/bjp-flag.svg';
    });
  }

  AMR.cloth = function (canvas) {
    var gl = canvas.getContext('webgl', { alpha: true, antialias: window.innerWidth >= 768, premultipliedAlpha: true, powerPreference: 'high-performance' });
    if (!gl) return null;
    var p;
    try { p = program(gl); } catch (e) { return null; }
    var at = {};
    ['origin', 'size', 'middle', 'eye', 'wave', 'time', 'lean', 'mood'].forEach(function (n) { at[n] = gl.getUniformLocation(p, n); });

    var NX = window.innerWidth < 768 ? 48 : 90, NY = window.innerWidth < 768 ? 18 : 34, verts = [], index = [];
    for (var j = 0; j <= NY; j++) for (var i = 0; i <= NX; i++) verts.push(i / NX, j / NY);
    for (j = 0; j < NY; j++) for (i = 0; i < NX; i++) {
      var q = j * (NX + 1) + i;
      index.push(q, q + 1, q + NX + 1, q + 1, q + NX + 2, q + NX + 1);
    }
    gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(index), gl.STATIC_DRAW);
    var a = gl.getAttribLocation(p, 'a');
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.DEPTH_TEST);
    gl.clearColor(0, 0, 0, 0);

    var me = { ready: false, width: 0, height: 0, lost: false };
    canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); me.lost = true; canvas.classList.remove('on'); });

    me.resize = function (scale) {
      me.width = canvas.clientWidth; me.height = canvas.clientHeight;
      canvas.width = Math.round(me.width * scale); canvas.height = Math.round(me.height * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    me.draw = function (time, flags, eye) {
      if (!me.ready || me.lost) return;
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(at.middle, me.width / 2, me.height / 2);
      gl.uniform2f(at.eye, eye[0], eye[1]);
      gl.uniform1f(at.time, time);
      flags.forEach(function (f, n) {
        if (n) gl.clear(gl.DEPTH_BUFFER_BIT);
        gl.uniform2f(at.origin, f.x, f.y);
        gl.uniform2f(at.size, f.w, f.h);
        gl.uniform4f(at.wave, f.amp, f.folds, f.speed, f.sag);
        gl.uniform1f(at.lean, f.lean || 0);
        gl.uniform4f(at.mood, f.light, f.fade || 0, f.soft || 0, f.alpha === undefined ? 1 : f.alpha);
        gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_SHORT, 0);
      });
    };
    me.loaded = artwork(window.innerWidth < 768 ? 1024 : 2048).then(function (image) {
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      var sharp = gl.getExtension('EXT_texture_filter_anisotropic');
      if (sharp) gl.texParameterf(gl.TEXTURE_2D, sharp.TEXTURE_MAX_ANISOTROPY_EXT, 4);
      me.ready = true;
      canvas.classList.add('on');
    });
    return me;
  };

  /* A flag on its own pole in the title block of the other pages. */
  var head = document.querySelector('canvas[data-flag="head"]');
  if (!head) return;
  var cloth = AMR.cloth(head);
  if (!cloth) return;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches, seen = true, frame = 0;
  function flag(now) {
    var h = cloth.height * 0.7, w = h * 1.5;
    cloth.draw(now, [{ x: cloth.width * 0.16, y: cloth.height * 0.1, w: w, h: h, amp: h * 0.16, folds: 8, speed: 1, sag: 0.08, light: 1 }], [cloth.width / 2, cloth.height / 2]);
  }
  function loop(ms) { frame = seen && !document.hidden && !still ? requestAnimationFrame(loop) : 0; flag(ms / 1000); }
  function fit() { cloth.resize(Math.min(window.devicePixelRatio || 1, 1.5)); flag(1); }
  cloth.loaded.then(function () {
    fit();
    window.addEventListener('resize', fit);
    var wake = function () { if (!frame) frame = requestAnimationFrame(loop); };
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; if (seen) wake(); }).observe(head);
    document.addEventListener('visibilitychange', wake);
    wake();
  }).catch(function () { /* the page works without it */ });
})();
