/*
 * Minhas Charitable Trust — the illustrated landscape inside the arches.
 * Everything is drawn as vector artwork, so it stays sharp at any size or zoom.
 */
(function (global) {
  'use strict';

  var uid = 0;
  function rng(seed) { return function () { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }; }
  function f(n) { return Math.round(n * 10) / 10; }
  function lerp(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
  function pt(p) { return f(p[0]) + ' ' + f(p[1]); }
  function poly(points, fill, extra) { return '<path d="M' + points.map(pt).join('L') + 'Z" fill="' + fill + '"' + (extra || '') + '/>'; }

  var PAL = {
    night: {
      sky: [[0, '#020c0a'], [.4, '#06201a'], [.75, '#0d3329'], [1, '#1a5443']], stars: 120, glow: '#ead7a2', haze: '#1f6650',
      far: { base: '#123b31', shade: '#0d2f27', snow: '#3f8069', snowShade: '#2b6352' },
      near: { base: '#0e342b', shade: '#0a2821', snow: '#357460', snowShade: '#255a49' },
      hills: [['#12463a', '#0d342b'], ['#0e392f', '#092a22'], ['#0a2c24', '#061e18'], ['#07221b', '#020e0b']], line: '#1f6650',
      stream: ['#b5dccb', '#5ea698', '#2a6f69'], ripple: '#effff7', wall: '#071a16', wallLit: '#0f2f28', roof: '#03100d', win: '#f8cf6a',
      metal: '#03120f', metalLit: '#14402f', leaf: ['#051b16', '#0b2c24', '#14463a'], fruit: '#cda653', grass: '#0f3a2e', stone: '#0f3a2e'
    },
    dawn: {
      sky: [[0, '#0b3b2e'], [.28, '#2a654e'], [.52, '#8ba678'], [.74, '#e6c583'], [1, '#fcecbc']], stars: 14, glow: '#fff0c4', haze: '#f6dea2', cloud: '#fff3cf',
      far: { base: '#84a98b', shade: '#6f977b', snow: '#fdf3d2', snowShade: '#e3d5a9' },
      near: { base: '#538a6c', shade: '#42775c', snow: '#f9ebc3', snowShade: '#d9c997' },
      hills: [['#4d8a6a', '#377257'], ['#357158', '#245a46'], ['#225745', '#15433a'], ['#12403300', '#0a2a22']], line: '#69a17f',
      stream: ['#fbeec2', '#a9d3c2', '#4c9a90'], ripple: '#ffffff', wall: '#123a30', wallLit: '#2c5e4c', roof: '#082820', win: '#ffd978',
      metal: '#0a2a22', metalLit: '#2f6a52', leaf: ['#0b2e25', '#1b5a46', '#3f7d5f'], fruit: '#ecc766', grass: '#0d3329', stone: '#2c5e4c'
    },
    day: {
      sky: [[0, '#569a7e'], [.5, '#b6d5b2'], [1, '#f7edca']], stars: 0, glow: '#fff8dc', haze: '#f1f1d4', cloud: '#ffffff',
      far: { base: '#a6c6aa', shade: '#92b69a', snow: '#fffcee', snowShade: '#e4e6d0' },
      near: { base: '#80b091', shade: '#6d9f80', snow: '#fef9e5', snowShade: '#dde0c8' },
      hills: [['#6ea680', '#548e6a'], ['#4d8a6a', '#39745a'], ['#2f6a52', '#215543'], ['#1b5a46', '#123d30']], line: '#86bb96',
      stream: ['#e6f5ec', '#8fcabe', '#58a79d'], ripple: '#ffffff', wall: '#e6d7ae', wallLit: '#f8eed0', roof: '#a9822f', win: '#17503f',
      metal: '#123d30', metalLit: '#3f7d5f', leaf: ['#174a39', '#2f6a52', '#5c9671'], fruit: '#cda653', grass: '#174a39', stone: '#39745a'
    }
  };
  PAL.dawn.hills[3][0] = '#124033';

  /* ---------- arch outline ---------- */
  function archPath(x, y, w, h, spring) {
    var x1 = x + w, cx = x + w / 2, ys = y + h * (spring || 0.34), b = y + h, cy = y + (ys - y) * 0.16;
    return 'M' + f(x) + ' ' + f(b) + 'V' + f(ys) + 'Q' + f(x) + ' ' + f(cy) + ' ' + f(cx) + ' ' + f(y) + 'Q' + f(x1) + ' ' + f(cy) + ' ' + f(x1) + ' ' + f(ys) + 'V' + f(b) + 'Z';
  }

  /* ---------- the landscape ---------- */
  function scene(W, H, o) {
    var P = PAL[o.time], u = H / 520, id = 's' + (++uid), defs = '', s = '', i, seed = o.seed || 3;
    var hz = H * (o.horizon || 0.6);
    function lin(name, stops, y1, y2) {
      defs += '<linearGradient id="' + id + name + '" gradientUnits="userSpaceOnUse" x1="0" y1="' + f(y1) + '" x2="0" y2="' + f(y2) + '">' +
        stops.map(function (st) { return '<stop offset="' + st[0] + '" stop-color="' + st[1] + '"' + (st[2] == null ? '' : ' stop-opacity="' + st[2] + '"') + '/>'; }).join('') + '</linearGradient>';
      return 'url(#' + id + name + ')';
    }
    defs += '<radialGradient id="' + id + 'glow"><stop offset="0" stop-color="' + P.glow + '" stop-opacity=".9"/><stop offset=".35" stop-color="' + P.glow + '" stop-opacity=".35"/><stop offset="1" stop-color="' + P.glow + '" stop-opacity="0"/></radialGradient>';

    /* sky */
    s += '<rect width="' + W + '" height="' + H + '" fill="' + lin('sky', P.sky, 0, hz * 1.06) + '"/>';

    /* stars */
    var sr = rng(77);
    for (i = 0; i < P.stars; i++) {
      var sx0 = sr() * W, sy0 = sr() * hz * 0.82, r0 = (0.45 + sr() * 1.1) * u, op = 0.35 + sr() * 0.6, dl = f(sr() * 6);
      if (i % 13 === 0) {
        var q = r0 * 3.4;
        s += '<path class="tw" style="animation-delay:-' + dl + 's" d="M' + f(sx0) + ' ' + f(sy0 - q) + 'Q' + f(sx0) + ' ' + f(sy0) + ' ' + f(sx0 + q) + ' ' + f(sy0) + 'Q' + f(sx0) + ' ' + f(sy0) + ' ' + f(sx0) + ' ' + f(sy0 + q) + 'Q' + f(sx0) + ' ' + f(sy0) + ' ' + f(sx0 - q) + ' ' + f(sy0) + 'Q' + f(sx0) + ' ' + f(sy0) + ' ' + f(sx0) + ' ' + f(sy0 - q) + 'Z" fill="#fff3cf" opacity="' + f(op) + '"/>';
      } else {
        s += '<circle class="tw" style="animation-delay:-' + dl + 's" cx="' + f(sx0) + '" cy="' + f(sy0) + '" r="' + f(r0) + '" fill="#f6e7b8" opacity="' + f(op) + '"/>';
      }
    }

    /* sun or moon */
    var sx = W * (o.sunX == null ? 0.5 : o.sunX), sy = H * (o.sunY == null ? 0.56 : o.sunY), rad = (o.sunR == null ? 44 : o.sunR) * u;
    if (rad > 0) {
      if (o.time === 'night') {
        s += '<circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="' + f(rad * 3.2) + '" fill="url(#' + id + 'glow)" opacity=".4"/>';
        s += '<path d="M' + f(sx + rad * 0.3) + ' ' + f(sy - rad) + 'a' + f(rad) + ' ' + f(rad) + ' 0 1 0 ' + f(rad * 0.5) + ' ' + f(rad * 1.5) + 'a' + f(rad * 0.82) + ' ' + f(rad * 0.82) + ' 0 1 1 ' + f(-rad * 0.5) + ' ' + f(-rad * 1.5) + 'Z" fill="#f6e8b9"/>';
      } else {
        s += '<circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="' + f(rad * 4) + '" fill="url(#' + id + 'glow)"/>';
        s += '<circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="' + f(rad * 1.18) + '" fill="' + P.glow + '" opacity=".35"/><circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="' + f(rad) + '" fill="' + P.glow + '"/>';
      }
    }

    /* clouds */
    if (P.cloud) {
      var cr = rng(31 + seed);
      for (i = 0; i < 5; i++) {
        var cw = (50 + cr() * 90) * u, ch = (4 + cr() * 4) * u, cx0 = cr() * (W + cw) - cw, cy0 = hz * (0.5 + cr() * 0.36), co = 0.25 + cr() * 0.3;
        s += '<rect x="' + f(cx0) + '" y="' + f(cy0) + '" width="' + f(cw) + '" height="' + f(ch) + '" rx="' + f(ch / 2) + '" fill="' + P.cloud + '" opacity="' + f(co) + '"/>' +
          '<rect x="' + f(cx0 + cw * 0.22) + '" y="' + f(cy0 - ch * 0.8) + '" width="' + f(cw * 0.5) + '" height="' + f(ch) + '" rx="' + f(ch / 2) + '" fill="' + P.cloud + '" opacity="' + f(co * 0.8) + '"/>';
      }
    }

    /* birds */
    if (o.birds) {
      var br = rng(55);
      for (i = 0; i < 6; i++) {
        var bx = W * (0.18 + br() * 0.64), by = hz * (0.3 + br() * 0.32), bs = (4.5 + br() * 4) * u;
        s += '<path d="M' + f(bx - bs) + ' ' + f(by) + 'q' + f(bs * 0.5) + ' ' + f(-bs * 0.8) + ' ' + f(bs) + ' 0q' + f(bs * 0.5) + ' ' + f(-bs * 0.8) + ' ' + f(bs) + ' 0" fill="none" stroke="' + P.roof + '" stroke-width="' + f(1.2 * u) + '" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>';
      }
    }

    /* mountain ranges with a lit face, a shaded face and snow */
    function range(r, baseY, aMin, aMax, step, T) {
      var pts = [], x = -step * r(), out = '', j;
      while (x < W + step) {
        pts.push([x, baseY - H * (aMin + r() * (aMax - aMin)), 1]); x += step * (0.5 + r() * 0.3);
        pts.push([x, baseY - H * aMin * 0.3 * r(), 0]); x += step * (0.5 + r() * 0.3);
      }
      out += '<path d="M' + f(pts[0][0]) + ' ' + H + 'L' + pts.map(pt).join('L') + 'L' + f(x) + ' ' + H + 'Z" fill="' + T.base + '"/>';
      for (j = 1; j < pts.length - 1; j++) if (pts[j][2]) {
        var p = pts[j], a = pts[j - 1], b = pts[j + 1], yb = Math.max(a[1], b[1]) + H * 0.07;
        var r1 = [p[0] + (b[0] - p[0]) * 0.2 - 3 * u, p[1] + (yb - p[1]) * 0.42], r2 = [p[0] + (b[0] - p[0]) * 0.08, p[1] + (yb - p[1]) * 0.74], r3 = [p[0] + (b[0] - p[0]) * 0.22, yb];
        out += poly([p, b, [b[0], yb], r3, r2, r1], T.shade);
        var k = 0.36, l = lerp(p, a, k), rr = lerp(p, b, k), dy = (l[1] + rr[1]) / 2 - p[1];
        var rs = lerp(p, r1, Math.min(1, dy * 1.2 / (r1[1] - p[1])));
        out += poly([p, l, [p[0] - (p[0] - l[0]) * 0.55, l[1] - dy * 0.3], [p[0] - (p[0] - l[0]) * 0.22, l[1] + dy * 0.06], rs], T.snow);
        out += poly([p, rs, [p[0] + (rr[0] - p[0]) * 0.5, rr[1] - dy * 0.34], rr], T.snowShade);
      }
      return out;
    }
    s += range(rng(seed * 13 + 1), hz + 2 * u, 0.13, 0.27, 96 * u, P.far);
    s += '<rect y="' + f(hz - H * 0.2) + '" width="' + W + '" height="' + f(H * 0.22) + '" fill="' + lin('hz1', [[0, P.haze, 0], [1, P.haze, 0.5]], hz - H * 0.2, hz + H * 0.02) + '"/>';
    s += range(rng(seed * 13 + 2), hz + 6 * u, 0.06, 0.15, 70 * u, P.near);
    s += '<rect y="' + f(hz - H * 0.1) + '" width="' + W + '" height="' + f(H * 0.14) + '" fill="' + lin('hz2', [[0, P.haze, 0], [1, P.haze, 0.42]], hz - H * 0.1, hz + H * 0.04) + '"/>';

    /* rolling hills; keep their height functions so things can stand on them */
    var hr = rng(seed * 13 + 3);
    var layers = [0, 1, 2, 3].map(function (k) {
      var base = hz + (H - hz) * (0.07 + k * 0.245), amp = H * (0.028 + 0.011 * k), fr = 0.9 + k * 0.35, ph = hr() * 6 + k;
      var fn = function (px) { return base + Math.sin(px / W * fr * 6.283 + ph) * amp + Math.sin(px / W * fr * 2.7 * 6.283 + ph * 1.9) * amp * 0.3; };
      fn.top = base - amp * 1.3;
      return fn;
    });
    function curve(k, dy) { var d = '', px; for (px = 0; px <= W + 1; px += W / 96) d += (px ? 'L' : 'M') + f(px) + ' ' + f(layers[k](px) + dy); return d; }
    function hill(k) {
      var out = '<path d="' + curve(k, 0) + 'L' + W + ' ' + H + 'L0 ' + H + 'Z" fill="' + lin('h' + k, [[0, P.hills[k][0]], [1, P.hills[k][1]]], layers[k].top, Math.min(H, layers[k].top + H * 0.3)) + '"/>';
      out += '<path d="' + curve(k, 0.8 * u) + '" fill="none" stroke="' + P.line + '" stroke-width="' + f(1.4 * u) + '" opacity=".45"/>';
      if (k === 1 || k === 2) for (var j = 1; j <= 4; j++) out += '<path d="' + curve(k, j * (8 + j * 1.6) * u) + '" fill="none" stroke="' + P.line + '" stroke-width="' + f(0.9 * u) + '" opacity="' + f(0.34 - j * 0.06) + '"/>';
      return out;
    }

    function house(r, px, k, sc, wide) {
      var t = sc * u, w = (wide ? 70 : 30 + r() * 12) * t, h = (22 + r() * 7) * t, gy = layers[k](px) + 3 * u, x0 = px - w / 2, y0 = gy - h, out = '', j, n = wide ? 4 : (w > 36 * t ? 2 : 1);
      out += '<ellipse cx="' + f(px) + '" cy="' + f(gy + 2 * t) + '" rx="' + f(w * 0.62) + '" ry="' + f(3 * t) + '" fill="' + P.roof + '" opacity=".28"/>';
      out += '<rect x="' + f(x0) + '" y="' + f(y0) + '" width="' + f(w) + '" height="' + f(h + 3 * t) + '" fill="' + P.wall + '"/>';
      out += '<rect x="' + f(x0) + '" y="' + f(y0) + '" width="' + f(w * 0.62) + '" height="' + f(h + 3 * t) + '" fill="' + P.wallLit + '"/>';
      out += '<rect x="' + f(x0 - 2.5 * t) + '" y="' + f(y0 - 3.4 * t) + '" width="' + f(w + 5 * t) + '" height="' + f(3.8 * t) + '" rx="' + f(0.8 * t) + '" fill="' + P.roof + '"/>';
      for (j = 0; j < Math.round(w / (6 * t)); j++) out += '<rect x="' + f(x0 + 2 * t + j * 6 * t) + '" y="' + f(y0 + 0.6 * t) + '" width="' + f(1.6 * t) + '" height="' + f(1.6 * t) + '" fill="' + P.roof + '" opacity=".7"/>';
      var dx = x0 + w * (wide ? 0.5 : 0.24), dw = 6.4 * t, dh = 12 * t;
      out += '<path d="M' + f(dx - dw / 2) + ' ' + f(gy + 3 * t) + 'v' + f(-dh + dw / 2) + 'a' + f(dw / 2) + ' ' + f(dw / 2) + ' 0 0 1 ' + f(dw) + ' 0v' + f(dh - dw / 2) + 'Z" fill="' + P.roof + '"/><circle cx="' + f(dx + dw * 0.22) + '" cy="' + f(gy - 2.5 * t) + '" r="' + f(0.7 * t) + '" fill="' + P.fruit + '"/>';
      for (j = 0; j < n; j++) {
        var wx = wide ? x0 + w * (j < 2 ? 0.12 + j * 0.16 : 0.44 + j * 0.16) : x0 + w * (0.56 + j * 0.24), wy = y0 + h * 0.3, ww = 5.4 * t, wh = 6.6 * t;
        if (o.time !== 'day') out += '<circle cx="' + f(wx + ww / 2) + '" cy="' + f(wy + wh / 2) + '" r="' + f(11 * t) + '" fill="url(#' + id + 'glow)" opacity=".5"/>';
        out += '<rect x="' + f(wx - 0.8 * t) + '" y="' + f(wy - 0.8 * t) + '" width="' + f(ww + 1.6 * t) + '" height="' + f(wh + 1.6 * t) + '" fill="' + P.roof + '"/><rect x="' + f(wx) + '" y="' + f(wy) + '" width="' + f(ww) + '" height="' + f(wh) + '" fill="' + P.win + '"/>' +
          '<path d="M' + f(wx + ww / 2) + ' ' + f(wy) + 'v' + f(wh) + 'M' + f(wx) + ' ' + f(wy + wh / 2) + 'h' + f(ww) + '" stroke="' + P.roof + '" stroke-width="' + f(0.7 * t) + '"/>';
      }
      if (wide) out += '<path d="M' + f(x0 + w - 7 * t) + ' ' + f(y0 - 3.4 * t) + 'v' + f(-24 * t) + '" stroke="' + P.roof + '" stroke-width="' + f(1.5 * t) + '" stroke-linecap="round"/><path d="M' + f(x0 + w - 7 * t) + ' ' + f(y0 - 27 * t) + 'q' + f(7 * t) + ' ' + f(-2 * t) + ' ' + f(14 * t) + ' ' + f(2 * t) + 'v' + f(8 * t) + 'q' + f(-7 * t) + ' ' + f(-4 * t) + ' ' + f(-14 * t) + ' ' + f(-2 * t) + 'Z" fill="#cda653"/>';
      else if (o.smoke && sc >= 1) out += '<path d="M' + f(x0 + w * 0.8) + ' ' + f(y0 - 4 * t) + 'c' + f(-5 * t) + ' ' + f(-8 * t) + ' ' + f(6 * t) + ' ' + f(-13 * t) + ' 0 ' + f(-22 * t) + 's' + f(5 * t) + ' ' + f(-12 * t) + ' ' + f(1 * t) + ' ' + f(-20 * t) + '" fill="none" stroke="' + P.haze + '" stroke-width="' + f(2.2 * t) + '" stroke-linecap="round" opacity=".5"/>';
      return out;
    }

    function tree(px, k, sc, sd) {
      var r = rng(sd || 9), gy = layers[k](px) + 4 * u, t = sc * u, L = P.leaf, out = '', blobs = [], j;
      out += '<ellipse cx="0" cy="2" rx="34" ry="4.500" fill="' + P.roof + '" opacity=".25"/>';
      out += '<path d="M-5.500 2C-4-20-3.500-36-3-58L3-58C3.500-36 4.500-20 6 2Z" fill="' + L[0] + '"/>';
      out += '<path d="M-1-40C-8-52-18-58-29-61M1-48C8-58 16-63 26-65M0-56C-2-66-8-72-14-76" fill="none" stroke="' + L[0] + '" stroke-width="3.200" stroke-linecap="round"/>';
      for (j = 0; j < 54; j++) {
        var a = r() * 6.283, d = Math.sqrt(r()), bx = Math.cos(a) * d * 40, by = -90 + Math.sin(a) * d * 31;
        if (j % 5 === 0) { bx = (j % 10 ? 1 : -1) * (24 + r() * 14); by = -66 + r() * 10; }
        blobs.push([bx, by, 9 + r() * 9]);
      }
      blobs.sort(function (p1, p2) { return p1[1] - p2[1]; });
      blobs.forEach(function (b) { out += '<circle cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" r="' + f(b[2]) + '" fill="' + L[0] + '"/>'; });
      blobs.forEach(function (b, n) { if (n % 2 === 0) out += '<circle cx="' + f(b[0] - 3) + '" cy="' + f(b[1] - 3.500) + '" r="' + f(b[2] * 0.72) + '" fill="' + L[1] + '"/>'; });
      blobs.forEach(function (b, n) { if (n % 3 === 0 && b[0] < 14) out += '<circle cx="' + f(b[0] - 5.500) + '" cy="' + f(b[1] - 6) + '" r="' + f(b[2] * 0.4) + '" fill="' + L[2] + '"/>'; });
      for (j = 0; j < 9; j++) { var fa = r() * 6.283, fd = Math.sqrt(r()) * 0.85; out += '<circle cx="' + f(Math.cos(fa) * fd * 38) + '" cy="' + f(-88 + Math.sin(fa) * fd * 28) + '" r="2.300" fill="' + P.fruit + '"/>'; }
      return '<g transform="translate(' + f(px) + ' ' + f(gy) + ') scale(' + f(t) + ')">' + out + '</g>';
    }

    function pump(px, k, sc) {
      var gy = layers[k](px) + 6 * u, t = sc * u, M = P.metal, ML = P.metalLit, S = P.stream[1];
      return '<g transform="translate(' + f(px) + ' ' + f(gy) + ') scale(' + f(t) + ')" stroke-linecap="round" stroke-linejoin="round">' +
        '<ellipse cx="-6" cy="4" rx="52" ry="5" fill="' + P.roof + '" opacity=".3"/>' +
        '<path d="M-44 3-38-5H26l6 8Z" fill="' + ML + '"/><rect x="-44" y="3" width="76" height="5" fill="' + M + '"/>' +
        '<rect x="-9" y="-9" width="18" height="5" rx="1" fill="' + M + '"/>' +
        '<rect x="-5.500" y="-70" width="11" height="62" fill="' + M + '"/><rect x="-5.500" y="-70" width="3.200" height="62" fill="' + ML + '"/>' +
        '<rect x="-8" y="-48" width="16" height="3.600" rx="1" fill="' + M + '"/><rect x="-8" y="-72" width="16" height="3.600" rx="1" fill="' + M + '"/>' +
        '<path d="M-10-72v-13a6 6 0 0 1 6-6h8a6 6 0 0 1 6 6v13Z" fill="' + M + '"/><path d="M-10-72v-13a6 6 0 0 1 6-6h1v19Z" fill="' + ML + '"/>' +
        '<path d="M3-85 58-57" fill="none" stroke="' + M + '" stroke-width="5.400"/><path d="M40-66 58-57" fill="none" stroke="' + ML + '" stroke-width="2"/>' +
        '<circle cx="3" cy="-85" r="3.200" fill="' + ML + '"/><circle cx="59" cy="-56.500" r="5" fill="' + M + '"/>' +
        '<path d="M-5-54h-13a7 7 0 0 0-7 7v4" fill="none" stroke="' + M + '" stroke-width="6.400" stroke-linecap="butt"/><path d="M-28.500-43h7" stroke="' + M + '" stroke-width="2.400"/>' +
        '<path class="drip" d="M-25-41V-13" fill="none" stroke="' + S + '" stroke-width="2.600" stroke-dasharray="7 4"/>' +
        '<path d="M-37-14h24l-3.500 15h-17Z" fill="' + P.fruit + '"/><path d="M-37-14h7l-2 15h-1.500Z" fill="#fff3cf" opacity=".45"/><ellipse cx="-25" cy="-14" rx="12" ry="2.600" fill="' + S + '"/><ellipse cx="-27" cy="-14.400" rx="6" ry="1.100" fill="' + P.ripple + '" opacity=".8"/><path d="M-37-14q12-13 24 0" fill="none" stroke="' + M + '" stroke-width="1.400"/>' +
        '<path d="M-41-2l-4-3M-9-2l4-3M-25 4v3" stroke="' + S + '" stroke-width="1.300" opacity=".8"/></g>';
    }

    /* a meandering stream: built from a centre line and a width, so ripples can be placed on the water */
    function stream() {
      var cx = W * (o.streamX == null ? 0.56 : o.streamX), y0 = layers[0](cx) + 2 * u, hh = H - y0, w = W > H ? H * 0.5 : W, N = 64, k, t;
      function mid(t) { return [cx + w * (-0.17 * t + 0.15 * Math.sin(t * 6.6 + 0.5) * (0.3 + 0.7 * t)), y0 + t * hh]; }
      function half(t) { return w * (0.012 + 0.125 * Math.pow(t, 1.25)); }
      function outline(scale) {
        var L = [], R = [];
        for (k = 0; k <= N; k++) { t = k / N; var m = mid(t), hw = half(t) * scale; L.push(f(m[0] - hw) + ' ' + f(m[1])); R.unshift(f(m[0] + hw) + ' ' + f(m[1])); }
        return 'M' + L.join('L') + 'L' + R.join('L') + 'Z';
      }
      var stops = P.stream.map(function (c, n) { return [n / (P.stream.length - 1), c]; });
      var out = '<path d="' + outline(1.12) + '" fill="' + P.hills[3][1] + '" opacity=".35"/>' +
        '<path d="' + outline(1) + '" fill="' + lin('st', stops, y0, H) + '"/>' +
        '<path d="' + outline(0.5) + '" fill="' + P.ripple + '" opacity=".16"/>';
      var rr = rng(seed * 13 + 6);
      for (k = 0; k < 34; k++) {
        t = 0.06 + Math.pow(rr(), 0.7) * 0.9;
        var m = mid(t), m2 = mid(Math.min(1, t + 0.02)), hw = half(t), len = hw * (0.3 + rr() * 0.45), x = m[0] + (rr() - 0.5) * 1.3 * hw - len / 2, y = m[1];
        var dl = Math.hypot(m2[0] - m[0], m2[1] - m[1]) || 1, travel = (6 + 20 * t) * u;
        out += '<path class="rip" style="--dx:' + f((m2[0] - m[0]) / dl * travel) + 'px;--dy:' + f((m2[1] - m[1]) / dl * travel) + 'px;animation-duration:' + f(2.6 + rr() * 2.4) + 's;animation-delay:-' + f(rr() * 5) + 's" d="M' + f(x) + ' ' + f(y) + 'q' + f(len / 2) + ' ' + f(len * 0.22) + ' ' + f(len) + ' 0" fill="none" stroke="' + P.ripple + '" stroke-width="' + f((0.7 + t * 0.9) * u) + '" stroke-linecap="round" opacity=".8"/>';
      }
      for (k = 0; k < 5; k++) {
        t = 0.3 + rr() * 0.65; var g = mid(t), gx = g[0] + (rr() - 0.5) * half(t), q = (2 + rr() * 2.2) * u;
        out += '<path class="tw" style="animation-delay:-' + f(rr() * 5) + 's;animation-duration:' + f(2 + rr() * 2) + 's" d="M' + f(gx) + ' ' + f(g[1] - q) + 'Q' + f(gx) + ' ' + f(g[1]) + ' ' + f(gx + q) + ' ' + f(g[1]) + 'Q' + f(gx) + ' ' + f(g[1]) + ' ' + f(gx) + ' ' + f(g[1] + q) + 'Q' + f(gx) + ' ' + f(g[1]) + ' ' + f(gx - q) + ' ' + f(g[1]) + 'Q' + f(gx) + ' ' + f(g[1]) + ' ' + f(gx) + ' ' + f(g[1] - q) + 'Z" fill="' + P.ripple + '"/>';
      }
      return out;
    }

    var hs = rng(seed * 13 + 4);
    s += hill(0);
    if (o.village) { var vx = W * o.village; s += house(hs, vx - 34 * u, 0, 0.8) + house(hs, vx, 0, 1) + house(hs, vx + 37 * u, 0, 0.85); }
    s += '<rect y="' + f(layers[1].top - H * 0.05) + '" width="' + W + '" height="' + f(H * 0.09) + '" fill="' + lin('mist', [[0, P.haze, 0], [.6, P.haze, 0.2], [1, P.haze, 0]], layers[1].top - H * 0.05, layers[1].top + H * 0.04) + '"/>';
    s += hill(1);
    if (o.school) s += house(hs, W * o.school, 1, 1.15, true);
    if (o.village2) { var v2 = W * o.village2; s += house(hs, v2, 1, 1.25) + house(hs, v2 + 44 * u, 1, 1.05); }
    s += hill(2);
    if (o.stream !== false) s += stream();
    if (o.tree) s += tree(W * o.tree, 2, o.treeS || 1.15, 9);
    s += hill(3);
    if (o.pump) s += pump(W * o.pump, 3, o.pumpS || 1.05);
    if (o.tree2) s += tree(W * o.tree2, 3, o.tree2S || 0.7, 17);

    /* foreground: grass, wheat, stones, flowers */
    var gr = rng(seed * 13 + 5), n = Math.round(W / (13 * u));
    for (i = 0; i < n; i++) {
      var gx = gr() * W, gy = layers[3](gx) + 2 * u, gh = (6 + gr() * 9) * u;
      s += '<path d="M' + f(gx) + ' ' + f(gy) + 'q' + f(-2 * u) + ' ' + f(-gh * 0.6) + ' ' + f(-4.5 * u) + ' ' + f(-gh) + 'M' + f(gx) + ' ' + f(gy) + 'q' + f(0.5 * u) + ' ' + f(-gh * 0.7) + ' ' + f(1 * u) + ' ' + f(-gh * 1.15) + 'M' + f(gx) + ' ' + f(gy) + 'q' + f(2 * u) + ' ' + f(-gh * 0.7) + ' ' + f(5 * u) + ' ' + f(-gh * 0.9) + '" stroke="' + P.hills[2][0] + '" stroke-width="' + f(1.2 * u) + '" fill="none" stroke-linecap="round"/>';
      if (i % 4 === 0) s += '<circle cx="' + f(gx + 6 * u) + '" cy="' + f(gy - gh * 0.4) + '" r="' + f(1.5 * u) + '" fill="' + P.fruit + '"/>';
      if (i % 7 === 0) s += '<ellipse cx="' + f(gx - 9 * u) + '" cy="' + f(gy + 5 * u) + '" rx="' + f(5 * u) + '" ry="' + f(2.6 * u) + '" fill="' + P.stone + '" opacity=".8"/>';
    }
    for (i = 0; i < 9; i++) {
      var wx2 = W * (i < 5 ? 0.02 + gr() * 0.1 : 0.88 + gr() * 0.1), wy2 = H + 2 * u, whh = (34 + gr() * 26) * u, lean = (gr() - 0.5) * 9 * u;
      s += '<path d="M' + f(wx2) + ' ' + f(wy2) + 'q' + f(lean * 0.3) + ' ' + f(-whh * 0.6) + ' ' + f(lean) + ' ' + f(-whh) + '" stroke="' + P.fruit + '" stroke-width="' + f(1.1 * u) + '" fill="none" opacity=".85"/>';
      for (var g2 = 0; g2 < 4; g2++) s += '<ellipse cx="' + f(wx2 + lean * (0.72 + g2 * 0.08) + (g2 % 2 ? 2 : -2) * u) + '" cy="' + f(wy2 - whh * (0.74 + g2 * 0.08)) + '" rx="' + f(1.5 * u) + '" ry="' + f(3.2 * u) + '" fill="' + P.fruit + '" opacity=".9"/>';
    }
    return '<defs>' + defs + '</defs>' + s;
  }

  /* ---------- the rosette ---------- */
  function rosette(cx, cy, R) {
    var rings = [[16, 7, 1, .9, 1], [16, 5, .82, .72, -1.5], [8, 3, .66, 1, 2.1], [16, 3, .5, .68, -2.8], [8, 2, .34, 1, 3.6], [8, 3, .18, .85, -5]], s = '', i;
    function gcd(a, b) { return b ? gcd(b, a % b) : a; }
    rings.forEach(function (r, n) {
      var g = gcd(r[0], r[1]), m = r[0] / g, c, j, p = '';
      for (c = 0; c < g; c++) for (j = 0; j <= m; j++) { var a = -Math.PI / 2 + (c + j * r[1]) * 2 * Math.PI / r[0]; p += (j ? 'L' : 'M') + f(cx + Math.cos(a) * R * r[2]) + ' ' + f(cy + Math.sin(a) * R * r[2]); }
      s += '<g class="ring" style="--dur:' + Math.round(520 / Math.abs(r[4])) + 's;--turn:' + (r[4] > 0 ? 360 : -360) + 'deg;--n:' + n + '"><path pathLength="1" d="' + p + '" fill="none" stroke="#cda653" stroke-width="1.100" stroke-linejoin="round" opacity="' + r[3] + '"/><circle cx="' + cx + '" cy="' + cy + '" r="' + f(R * r[2]) + '" fill="none" stroke="#ead7a2" stroke-width=".5" opacity=".3"/>';
      if (n === 0) for (j = 0; j < 16; j++) { var a2 = -Math.PI / 2 + j * Math.PI / 8; s += '<circle cx="' + f(cx + Math.cos(a2) * R) + '" cy="' + f(cy + Math.sin(a2) * R) + '" r="1.700" fill="#ead7a2"/>'; }
      s += '</g>';
    });
    var ticks = '';
    for (i = 0; i < 96; i++) { var ta = i * Math.PI / 48, long = i % 6 === 0, r1 = R * 1.06, r2 = R * (long ? 1.115 : 1.085); ticks += 'M' + f(cx + Math.cos(ta) * r1) + ' ' + f(cy + Math.sin(ta) * r1) + 'L' + f(cx + Math.cos(ta) * r2) + ' ' + f(cy + Math.sin(ta) * r2); }
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + f(R * 1.25) + '" fill="url(#rosglow)"/><g class="ring" style="--dur:900s;--turn:-360deg;--n:5"><path d="' + ticks + '" stroke="#ead7a2" stroke-width=".7" opacity=".5" fill="none"/></g>' + s;
  }

  /* ---------- the hero arch: night, dawn over it, rosette on top ---------- */
  function hero(target) {
    var W = 360, H = 650, d = archPath(6, 8, W - 12, H - 8), dOut = archPath(-7, -9, W + 14, H + 9), dIn = archPath(13, 17, W - 26, H - 17);
    var base = { seed: 21, horizon: .7, village: .4, tree: .8, pump: .19, pumpS: .86, streamX: .6, smoke: true };
    function mix(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }
    var cx = 180, cy = 226;
    target.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="An arch looking out over snow-capped mountains, a village, a water hand pump and a stream, as night turns to dawn">' +
      '<defs><clipPath id="heroclip"><path d="' + d + '"/></clipPath>' +
      '<radialGradient id="rosglow"><stop offset="0" stop-color="#ead7a2" stop-opacity=".5"/><stop offset=".6" stop-color="#ead7a2" stop-opacity=".1"/><stop offset="1" stop-color="#ead7a2" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="frame" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ecd592"/><stop offset=".5" stop-color="#c79d45"/><stop offset="1" stop-color="#9a7421"/></linearGradient>' +
      '<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 0"/></filter>' +
      '<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9"/></filter></defs>' +
      '<g clip-path="url(#heroclip)">' +
      '<g>' + scene(W, H, mix(base, { time: 'night', sunR: 0 })) + '</g>' +
      '<g class="dawn-layer">' + scene(W, H, mix(base, { time: 'dawn', sunX: .5, sunY: .6, sunR: 40, birds: true })) + '</g>' +
      '<g class="ros">' + rosette(cx, cy, 128) + '</g>' +
      '<rect width="' + W + '" height="' + H + '" filter="url(#grain)" opacity=".1" style="mix-blend-mode:soft-light"/>' +
      '<path d="' + d + '" fill="none" stroke="#020c0a" stroke-width="26" opacity=".45" filter="url(#soft)"/>' +
      '</g>' +
      '<path d="' + dOut + '" fill="none" stroke="#a9822f" stroke-width=".8" opacity=".6"/>' +
      '<path d="' + d + '" fill="none" stroke="url(#frame)" stroke-width="3.200"/>' +
      '<path d="' + dIn + '" fill="none" stroke="#ead7a2" stroke-width=".6" opacity=".45"/>' +
      '<g transform="translate(' + (W / 2) + ' -22)" fill="none" stroke="#a9822f" stroke-width="1"><rect x="-6" y="-6" width="12" height="12"/><rect x="-6" y="-6" width="12" height="12" transform="rotate(45)"/></g>' +
      '<path d="M-26 ' + (H - 0.5) + 'H' + (W + 26) + 'M-16 ' + (H + 5) + 'H' + (W + 16) + '" stroke="#a9822f" stroke-width="1"/></svg>';
  }

  /* ---------- the three small arches ---------- */
  function mini(target, k) {
    var opts = {
      1: { time: 'night', seed: 5, sunX: .66, sunY: .24, sunR: 26, pump: .44, pumpS: 1.5, village: .74, stream: false },
      2: { time: 'dawn', seed: 8, sunX: .5, sunY: .56, sunR: 40, school: .4, tree2: .82, tree2S: .9, streamX: .62 },
      3: { time: 'day', seed: 14, sunX: .3, sunY: .22, sunR: 30, village2: .28, tree: .7, treeS: 1.7, birds: true, streamX: .5 }
    }[k], w = 240, h = 330, p = archPath(4, 5, w - 8, h - 5, 0.36), id = 'mini' + k;
    target.innerHTML = '<svg viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true"><defs><clipPath id="' + id + '"><path d="' + p + '"/></clipPath></defs><g clip-path="url(#' + id + ')">' + scene(w, h, opts) + '</g><path d="' + p + '" fill="none" stroke="#a9822f" stroke-width="3.500"/></svg>';
  }

  global.MinhasScene = { hero: hero, mini: mini };
})(window);
