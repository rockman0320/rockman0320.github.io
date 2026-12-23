// Voxel sparrow standing on arrow blocks, drawn on a canvas.
// Tap a block and it slides out the way its arrow points, as in Piece Out.
(function () {
  'use strict';
  var W = 360, H = 424, S = 9.5;              // logical canvas size, voxel edge in px
  var CX = Math.cos(Math.PI / 6), CY = 0.5;
  var OX = 180, OY = 308;                     // where voxel (0,0,0) of the ground lands
  var N = 11, TALL = 4;                       // slab footprint and height, in voxels
  var SLABS = [
    { c: '#3f74e0', dir: 'x' }, { c: '#ffc93c', dir: 'y' },
    { c: '#e2504a', dir: 'x' }, { c: '#46b45a', dir: 'y' }
  ];

  function shade(hex, k) {
    var n = parseInt(hex.slice(1), 16), o = [n >> 16, (n >> 8) & 255, n & 255];
    return 'rgb(' + o.map(function (v) { return Math.max(0, Math.min(255, Math.round(v * k))); }).join(',') + ')';
  }
  function px(x, y) { return (x - y) * S * CX; }
  function py(x, y, z) { return (x + y) * S * CY - z * S; }

  function poly(g, color, pts) {
    g.beginPath();
    pts.forEach(function (p, i) { g[i ? 'lineTo' : 'moveTo'](px(p[0], p[1]), py(p[0], p[1], p[2])); });
    g.closePath();
    g.fillStyle = g.strokeStyle = color;
    g.lineWidth = 0.6;
    g.fill();
    g.stroke();
  }
  // Box from (x,y,z) with size (w,d,h): top, left (+y) and right (+x) faces.
  function top(g, c, x, y, z, w, d) { poly(g, shade(c, 1.1), [[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]]); }
  function left(g, c, x, y, z, w, h) { poly(g, shade(c, 0.95), [[x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]]); }
  function right(g, c, x, y, z, d, h) { poly(g, shade(c, 0.76), [[x, y, z], [x, y + d, z], [x, y + d, z + h], [x, y, z + h]]); }

  // ---- Sparrow model: 9 wide, 9 deep, 11 tall, facing the left (+y) side. ----
  var CAP = '#96532c', BACK = '#a9683a', WING = '#7a4325', BAR = '#fff3dc', CREAM = '#f7e4c4',
      WHITE = '#fffaf0', DARK = '#33283a', BEAK = '#f0a02e', BLUSH = '#ff9f94';
  function sparrow(blink) {
    var v = {};
    function put(x, y, z, c) { v[x + ',' + y + ',' + z] = c; }
    for (var x = 0; x < 9; x++) for (var y = 0; y < 9; y++) for (var z = 0; z < 11; z++) {
      if ((x % 8 === 0) + (y % 8 === 0) + (z % 10 === 0) > 1) continue; // rounded edges
      var c = z >= 8 ? CAP : BACK;
      if (z <= 1 || (z <= 3 && y >= 5)) c = CREAM;
      if (y >= 5 && z >= 4 && z <= 7) c = WHITE;                       // cheeks
      if (y === 8) {
        if (z === 7 && x === 4) c = CAP;
        if ((x === 2 || x === 6) && (z === 6 || z === 7)) c = blink && z === 7 ? WHITE : DARK;
        if (z === 5 && (x === 1 || x === 7)) c = BLUSH;
        if (z === 4 && x >= 3 && x <= 5) c = DARK;                     // bib
        if (z === 3 && x === 4) c = DARK;
      }
      if (x === 8 && y === 6 && z === 5) c = DARK;                     // cheek spot
      put(x, y, z, c);
    }
    [3, 4, 5].forEach(function (b) { put(b, 9, 5, BEAK); });
    put(4, 9, 6, BEAK); put(4, 10, 5, BEAK);
    for (var a = 0; a <= 4; a++) for (var w = 2; w <= 5; w++) {
      if (a === 4 && w === 2) continue;
      put(9, a, w, w === 5 ? CAP : WING);
    }
    put(9, 3, 4, BAR); put(9, 2, 3, BAR); put(9, 1, 4, BAR);
    for (var t = 1; t <= 3; t++) for (var u = 3; u <= 5; u++) put(u, -t, t > 1 ? 5 : 4, WING);
    [2, 6].forEach(function (f) { put(f, 7, -1, BEAK); put(f, 8, -1, BEAK); put(f, 9, -1, BEAK); });
    return v;
  }
  function drawVoxels(g, v) {
    var list = Object.keys(v).map(function (k) { var p = k.split(',').map(Number); p.push(v[k]); return p; });
    list.sort(function (a, b) { return (a[0] + a[1] + a[2]) - (b[0] + b[1] + b[2]); });
    list.forEach(function (p) {
      var x = p[0], y = p[1], z = p[2], c = p[3];
      if (!v[x + ',' + (y + 1) + ',' + z]) left(g, c, x, y + 1, z, 1, 1);
      if (!v[(x + 1) + ',' + y + ',' + z]) right(g, c, x + 1, y, z, 1, 1);
      if (!v[x + ',' + y + ',' + (z + 1)]) top(g, c, x, y, z + 1, 1, 1);
    });
  }

  // Arrow pixels on an 11 x 4 face, pointing toward the face's far end.
  var ARROW = [[3, 1], [4, 1], [5, 1], [6, 1], [3, 2], [4, 2], [5, 2], [6, 2], [6, 0], [6, 3], [7, 1], [7, 2]];
  function drawSlab(g, b) {
    var z = b.z, x = b.dir === 'x' ? b.out : 0, y = b.dir === 'y' ? b.out : 0;
    g.globalAlpha = b.alpha;
    left(g, b.c, x, y + N, z, N, TALL);
    right(g, b.c, x + N, y, z, N, TALL);
    top(g, b.c, x, y, z + TALL, N, N);
    left(g, shade2(b.c), x, y + N, z + TALL - 0.5, N, 0.5);
    right(g, shade2(b.c), x + N, y, z + TALL - 0.5, N, 0.5);
    ARROW.forEach(function (p) {
      if (b.dir === 'x') left(g, '#ffffff', x + p[0], y + N, z + p[1], 1, 1);
      else right(g, '#ffffff', x + N, y + p[0], z + p[1], 1, 1);
    });
    g.globalAlpha = 1;
  }
  function shade2(hex) {
    var n = parseInt(hex.slice(1), 16);
    return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(function (v) {
      return Math.round(v + (255 - v) * 0.35).toString(16).padStart(2, '0');
    }).join('');
  }

  function mount(button, canvas) {
    var g = canvas.getContext('2d');
    var ratio = Math.min(3, Math.max(2, window.devicePixelRatio || 1));
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    canvas.width = W * ratio; canvas.height = H * ratio;

    function sprite(blink) {
      var c = document.createElement('canvas');
      c.width = 260 * ratio; c.height = 260 * ratio;
      var s = c.getContext('2d');
      s.scale(ratio, ratio); s.translate(130, 130);
      drawVoxels(s, sparrow(blink));
      return c;
    }
    var open = sprite(false), shut = sprite(true);
    var blocks, bird, blinkUntil = 0, raf = 0, last = 0, timers = [];

    function reset(rise) {
      blocks = SLABS.map(function (s, i) {
        return { c: s.c, dir: s.dir, z: i * TALL, v: 0, out: rise ? 13 : 0, alpha: rise ? 0 : 1, state: rise ? 'in' : 'rest' };
      });
      if (rise) { bird.z = Math.max(bird.z, SLABS.length * TALL + 5); bird.v = 0; }
      else bird = { z: SLABS.length * TALL, v: 0 };
    }
    function stacked() { return blocks.filter(function (b) { return b.state !== 'out'; }); }

    function fall(o, floor, dt) {
      if (o.z <= floor && o.v <= 0) { o.z = floor; o.v = 0; return false; }
      o.v -= 130 * dt; o.z += o.v * dt;
      if (o.z <= floor) { o.z = floor; o.v = o.v < -14 ? -o.v * 0.25 : 0; }
      return o.z > floor || o.v !== 0;
    }
    function step(dt) {
      var busy = false, floor = 0;
      blocks.forEach(function (b) {
        if (b.state === 'out') {
          b.out += 42 * dt; b.alpha = Math.max(0, 1 - Math.max(0, b.out - 4) / 9);
          busy = true; return;
        }
        if (b.state === 'in') {
          b.out = Math.max(0, b.out - 30 * dt); b.alpha = 1 - b.out / 13;
          if (!b.out) b.state = 'rest';
          busy = true;
        }
        if (fall(b, floor, dt)) busy = true;
        floor = b.z + TALL;
      });
      blocks = blocks.filter(function (b) { return b.alpha > 0 || b.state !== 'out'; });
      if (fall(bird, floor, dt)) busy = true;
      return busy;
    }
    function draw() {
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      g.clearRect(0, 0, W, H);
      g.translate(OX, OY);
      g.globalAlpha = 0.18;
      poly(g, DARK, [[-1, -1, 0], [N + 1, -1, 0], [N + 1, N + 1, 0], [-1, N + 1, 0]]);
      g.globalAlpha = 1;
      blocks.forEach(function (b) { drawSlab(g, b); });
      var at = 1;                             // centre the 9-wide bird on the 11-wide slab
      g.drawImage(performance.now() < blinkUntil ? shut : open, px(at, at) - 130, py(at, at, bird.z + 1) - 130, 260, 260);
    }
    function tick(now) {
      var dt = Math.min(0.033, (now - last) / 1000 || 0.016);
      last = now;
      var busy = step(dt);
      draw();
      raf = busy || now < blinkUntil + 50 ? requestAnimationFrame(tick) : 0;
    }
    function wake() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }

    // Point-in-silhouette test, top block first.
    function hit(mx, my) {
      var rest = stacked();
      for (var i = rest.length - 1; i >= 0; i--) {
        var z = rest[i].z, x = mx - OX, y = my - OY, half = N * S * CX;
        if (Math.abs(x) > half) return null;
        var slope = Math.abs(x) / half * N * S * CY;
        var upper = py(0, 0, z + TALL) + slope, lower = py(N, N, z) - slope;
        if (y >= upper && y <= lower) return rest[i];
      }
      return null;
    }
    function pull(b) {
      if (!b || b.state !== 'rest') return;
      b.state = 'out';
      if (!stacked().length) timers.push(setTimeout(function () { reset(true); wake(); }, 1500));
      wake();
    }
    function onClick(e) {
      if (e.detail === 0) { pull(stacked().pop()); return; }        // keyboard
      var r = canvas.getBoundingClientRect(), k = W / r.width;
      var b = hit((e.clientX - r.left) * k, (e.clientY - r.top) * k);
      if (b) pull(b);
      else if (bird.v === 0) { bird.v = 32; bird.z += 0.01; wake(); }
    }

    reset(false);
    draw();
    button.addEventListener('click', onClick);
    var blinker = calm ? 0 : setInterval(function () { blinkUntil = performance.now() + 140; wake(); }, 3600);
    return function () {
      button.removeEventListener('click', onClick);
      clearInterval(blinker); timers.forEach(clearTimeout); cancelAnimationFrame(raf);
    };
  }

  window.mountSparrowTower = mount;
})();
