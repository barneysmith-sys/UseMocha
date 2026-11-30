/* Mocha · lunar frontier footer.
   1) Reveals the landscape in depth order the first time the artwork scrolls into view.
   2) Walks the astronauts on staggered routes while the footer is on screen.
   Without JavaScript, or with reduced motion, the HTML already shows the finished still. */
(function () {
  'use strict';

  /* ================= CONTROLS ================= */
  // All coordinates are in the approved mockup's 1902 x 827 space (art band y 322..732).
  var REVEAL = {                       // seconds after the art enters view
    far:    { start: 0.00, dur: 1.50, travel: 10 },   // crescent + distant mesas: first, least movement
    valley: { start: 0.40, dur: 1.70, travel: 26 },
    trail:  { start: 0.85, dur: 1.90 },                // trail lights up from the foreground to the horizon
    fore:   { start: 0.95, dur: 1.65, travel: 58 }     // foreground rocks: last, most travel
  };
  var WALK_START = 2.3;                // astronauts start walking after the reveal settles
  var CYCLES_PER_SEC = 0.62;           // full stride cycles per second at normal pace
  var STRIDE_CELLS = 20.47;            // foot travel per cycle in sprite cells (sprite is 38 cells tall)
  var WALK_FRAMES = 6;

  // Ledge walker (foreground left): slow steps along the ledge, then pauses.
  var LEDGE = { ground: [[236, 636], [282, 638], [320, 639], [340, 642]], h: 78, pace: 0.48,
    route: [['pause', 0.4], ['walk', 334], ['pause', 2.6], ['walk', 258], ['pause', 2.2], ['walk', 282], ['pause', 1.8]] };
  // Ridge walker (right): a short walk along the ridge top, then pauses.
  var RIDGE = { ground: [[1546, 491], [1578, 490], [1610, 488], [1634, 487]], h: 44, pace: 0.6,
    route: [['pause', 1.2], ['walk', 1552], ['pause', 2.4], ['walk', 1630], ['pause', 2.6], ['walk', 1578], ['pause', 1.4]] };
  // Trail walkers: follow the trail toward the mesas, shrink with depth, drop behind the ridge,
  // then restart from behind the foreground rocks (both ends are hidden, so there is no jump).
  var TRAIL = [[758, 728], [772, 700], [812, 683], [850, 672], [910, 655], [940, 635], [935, 620], [900, 607], [850, 597],
    [815, 587], [830, 577], [890, 570], [950, 567], [1010, 562], [1060, 555], [1085, 550], [1070, 542], [1030, 535],
    [1005, 532], [1020, 529], [1058, 527], [1085, 532], [1112, 542], [1140, 554]];
  var TRAIL_WALKERS = { 'trail-near': { at: [905, 570], pace: 0.75 }, 'trail-far': { at: [1037, 529], pace: 0.75 } };
  function trailHeight(y) { return Math.max(17, Math.min(46, 24 + (y - 529) * 0.372)); }  // depth scale

  /* ================= helpers ================= */
  var clamp = function (x, a, b) { return x < a ? a : x > b ? b : x; };
  var P = function (t, a, b) { return clamp((t - a) / (b - a), 0, 1); };
  var easeOut = function (x) { return 1 - Math.pow(1 - x, 3); };
  var easeInOut = function (x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  function groundY(pts, x) {
    if (x <= pts[0][0]) return pts[0][1];
    for (var i = 0; i < pts.length - 1; i++) if (x <= pts[i + 1][0]) {
      var k = (x - pts[i][0]) / (pts[i + 1][0] - pts[i][0]); return pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k;
    }
    return pts[pts.length - 1][1];
  }
  function cellPx(h) { return h / 38; }
  function frameFor(cells) { return 1 + Math.floor(((cells % STRIDE_CELLS) + STRIDE_CELLS) % STRIDE_CELLS / (STRIDE_CELLS / WALK_FRAMES)) % WALK_FRAMES; }

  // Ledge / ridge: precompute a timed route (walk speed tied to stride so feet stay planted).
  function buildRoute(cfg, x0, dir0) {
    var segs = [], t = 0, x = x0, cells = 0, dir = dir0, speed = CYCLES_PER_SEC * cfg.pace * STRIDE_CELLS * cellPx(cfg.h);
    cfg.route.forEach(function (r) {
      if (r[0] === 'pause') { segs.push({ t0: t, t1: t + r[1], x0: x, x1: x, c0: cells, c1: cells, dir: dir }); t += r[1]; }
      else {
        var d = r[1] - x, dur = Math.abs(d) / speed, dc = Math.abs(d) / cellPx(cfg.h);
        dir = d >= 0 ? 1 : -1;
        segs.push({ t0: t, t1: t + dur, x0: x, x1: r[1], c0: cells, c1: cells + dc, dir: dir, walk: true });
        t += dur; x = r[1]; cells += dc;
      }
    });
    return { segs: segs, T: t, start: { x: x0, dir: dir0 } };
  }
  function routeAt(R, cfg, t) {
    t = ((t % R.T) + R.T) % R.T;
    for (var i = 0; i < R.segs.length; i++) {
      var s = R.segs[i];
      if (t <= s.t1) {
        var k = s.t1 > s.t0 ? (t - s.t0) / (s.t1 - s.t0) : 1, x = s.x0 + (s.x1 - s.x0) * k;
        return { x: x, y: groundY(cfg.ground, x), h: cfg.h, dir: s.dir, f: s.walk ? frameFor(s.c0 + (s.c1 - s.c0) * k) : 0 };
      }
    }
    var l = R.segs[R.segs.length - 1]; return { x: l.x1, y: groundY(cfg.ground, l.x1), h: cfg.h, dir: l.dir, f: 0 };
  }

  // Trail: sample the path, integrate time and stride cells so speed follows the depth scale.
  function buildTrail() {
    var pts = [];
    for (var i = 0; i < TRAIL.length - 1; i++) {
      var a = TRAIL[i], b = TRAIL[i + 1], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
      for (var j = 0; j < n; j++) pts.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n]);
    }
    pts.push(TRAIL[TRAIL.length - 1]);
    var t = [0], c = [0];
    for (var k = 1; k < pts.length; k++) {
      var ds = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
      var h = trailHeight((pts[k][1] + pts[k - 1][1]) / 2), cp = cellPx(h);
      var speed = CYCLES_PER_SEC * 0.75 * STRIDE_CELLS * cp;
      t.push(t[k - 1] + ds / speed); c.push(c[k - 1] + ds / cp);
    }
    return { pts: pts, t: t, c: c, T: t[t.length - 1] };
  }
  function trailIndexNear(TR, at) {
    var best = 0, bd = 1e9;
    TR.pts.forEach(function (p, i) { var d = Math.hypot(p[0] - at[0], p[1] - at[1]); if (d < bd) { bd = d; best = i; } });
    return best;
  }
  function trailAt(TR, tt) {
    tt = ((tt % TR.T) + TR.T) % TR.T;
    var lo = 0, hi = TR.t.length - 1;
    while (hi - lo > 1) { var m = (lo + hi) >> 1; if (TR.t[m] <= tt) lo = m; else hi = m; }
    var k = (tt - TR.t[lo]) / Math.max(1e-6, TR.t[hi] - TR.t[lo]);
    var p0 = TR.pts[lo], p1 = TR.pts[hi], x = p0[0] + (p1[0] - p0[0]) * k, y = p0[1] + (p1[1] - p0[1]) * k;
    return { x: x, y: y, h: trailHeight(y), dir: p1[0] >= p0[0] ? 1 : -1, f: frameFor(TR.c[lo] + (TR.c[hi] - TR.c[lo]) * k) };
  }

  /* ================= wiring ================= */
  function init(root) {
    var art = root.querySelector('.mf-art');
    if (!art) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return;      // keep the finished still

    var layers = {};
    Array.prototype.forEach.call(root.querySelectorAll('.mf-layer'), function (el) { layers[el.getAttribute('data-layer')] = el; });
    var trailPath = root.querySelector('.mf-trail-path');
    var trailLen = trailPath && trailPath.getTotalLength ? trailPath.getTotalLength() : 0;
    var walkers = {};
    Array.prototype.forEach.call(root.querySelectorAll('.mf-walker'), function (el) { walkers[el.getAttribute('data-walker')] = el; });

    var ledgeR = buildRoute(LEDGE, 282, 1), ridgeR = buildRoute(RIDGE, 1578, -1), TR = buildTrail();
    var trailOffsets = {};
    Object.keys(TRAIL_WALKERS).forEach(function (k) { trailOffsets[k] = TR.t[trailIndexNear(TR, TRAIL_WALKERS[k].at)]; });

    // Vertical span of each layer's artwork, in % of the stage, for the "rise out of haze" mask.
    var SPAN = { far: [0, 37], valley: [34, 92], fore: [37, 100] };

    function setWalker(name, s) {
      var el = walkers[name]; if (!el) return;
      el.style.setProperty('--x', s.x.toFixed(2)); el.style.setProperty('--y', s.y.toFixed(2));
      el.style.setProperty('--h', s.h.toFixed(2)); el.style.setProperty('--f', s.f); el.style.setProperty('--dir', s.dir);
    }
    function revealLayer(name, t) {
      var cfg = REVEAL[name], el = layers[name]; if (!el) return;
      var k = P(t, cfg.start, cfg.start + cfg.dur), e = easeOut(k), stageH = art.clientHeight || 1;
      var sp = SPAN[name], edge = sp[0] + (sp[1] - sp[0] + 14) * easeInOut(k) - 8;
      el.style.transform = k >= 1 ? '' : 'translate3d(0,' + ((1 - e) * cfg.travel / 410 * stageH).toFixed(2) + 'px,0)';
      var m = k >= 1 ? '' : 'linear-gradient(to bottom, #000 ' + edge.toFixed(2) + '%, transparent ' + (edge + 9).toFixed(2) + '%)';
      el.style.webkitMaskImage = m; el.style.maskImage = m;
      el.style.opacity = k >= 1 ? '' : Math.min(1, k * 2.2).toFixed(3);
    }

    function render(t) {                       // t: seconds since the art first entered view
      revealLayer('far', t); revealLayer('valley', t); revealLayer('fore', t);
      if (trailPath && trailLen) {
        var kt = easeInOut(P(t, REVEAL.trail.start, REVEAL.trail.start + REVEAL.trail.dur));
        trailPath.style.strokeDasharray = trailLen + ' ' + trailLen;
        trailPath.style.strokeDashoffset = (trailLen * (1 - kt)).toFixed(1);
      }
      var w = t - WALK_START;
      if (w > 0) {
        setWalker('ledge', routeAt(ledgeR, LEDGE, w + 0));
        setWalker('ridge', routeAt(ridgeR, RIDGE, Math.max(0, w - 0.9)));
        Object.keys(TRAIL_WALKERS).forEach(function (k, i) { setWalker(k, trailAt(TR, trailOffsets[k] + Math.max(0, w - i * 0.5))); });
      }
    }

    // clock that only advances while the footer is visible
    var clock = 0, last = 0, running = false, revealed = false, raf = 0;
    function frame(now) {
      if (!running) return;
      clock += Math.min(0.1, (now - last) / 1000); last = now;
      render(clock);
      raf = requestAnimationFrame(frame);
    }
    function start() { if (running) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); }
    function stop() { running = false; cancelAnimationFrame(raf); }

    render(0);                                 // hidden state until the art enters view
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { revealed = true; start(); } else if (revealed) stop();
      });
    }, { threshold: 0.2 }).observe(art);

    root.mfSeek = function (t) { stop(); clock = t; render(t); };   // for screenshots and tests
  }

  function boot() { Array.prototype.forEach.call(document.querySelectorAll('.mf'), init); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
