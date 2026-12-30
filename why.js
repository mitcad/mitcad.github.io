// SPDX-License-Identifier: MIT
// The Why section: one bracket drawn as a model, a drawing, a study, a print
// and a machining job, all from the same length; and a drawer that a
// Gridfinity baseplate fills.
(function () {
  "use strict";
  var range = document.getElementById("why-length");
  var drawer = document.getElementById("why-drawer");
  if (!range || !drawer) return;

  var W = 56, H = 74, T = 11, R = 6.5;
  var C = Math.cos(Math.PI / 6);
  var uid = 0;

  function el(id) { return document.getElementById(id); }
  function view(ox, oy, s) {
    return function (x, y, z) {
      return [ox + (x - y) * C * s, oy + ((x + y) / 2 - z) * s];
    };
  }
  function pts(a) { return a.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" "); }
  function poly(a, attrs) { return '<polygon points="' + pts(a) + '" ' + attrs + "/>"; }
  function path(a, attrs) { return '<polyline fill="none" points="' + pts(a) + '" ' + attrs + "/>"; }
  function text(p, s, attrs) { return '<text x="' + p[0].toFixed(1) + '" y="' + p[1].toFixed(1) + '" ' + (attrs || "") + ">" + s + "</text>"; }
  function ring(f) {
    var a = [];
    for (var i = 0; i < 36; i++) a.push(f(Math.cos(i * Math.PI / 18), Math.sin(i * Math.PI / 18)));
    return a;
  }

  // The rule of the part: a longer bracket gets more holes.
  function holes(L) {
    var n = Math.max(1, Math.round((L - T) / 34)), a = [];
    for (var i = 0; i < n; i++) a.push(T + (L - T) * (i + 0.5) / n);
    return a;
  }

  function shadow(P, L) {
    return poly([P(-8, W + 8, 0), P(L + 10, W + 8, 0), P(L + 10, -2, 0), P(-8, -2, 0)], 'fill="#000" opacity=".28"');
  }

  // The bracket in one material: c = [top, left, right, edge, hole wall, seen through]
  function bracket(P, L, c, o) {
    o = o || {};
    var e = 'stroke="' + c[3] + '" stroke-width="' + (o.w || 1.2) + '" stroke-linejoin="round"';
    var s = "";
    s += poly([P(T, 0, T), P(T, W, T), P(T, W, H), P(T, 0, H)], 'fill="' + c[2] + '" ' + e);
    s += poly([P(0, 0, H), P(T, 0, H), P(T, W, H), P(0, W, H)], 'fill="' + c[0] + '" ' + e);
    s += poly([P(T, 0, T), P(L, 0, T), P(L, W, T), P(T, W, T)], 'fill="' + c[0] + '" ' + e);
    s += poly([P(L, 0, 0), P(L, W, 0), P(L, W, T), P(L, 0, T)], 'fill="' + c[2] + '" ' + e);
    s += poly([P(0, W, 0), P(L, W, 0), P(L, W, T), P(T, W, T), P(T, W, H), P(0, W, H)], 'fill="' + c[1] + '" ' + e);
    holes(L).forEach(function (x) {
      s += bore(ring(function (a, b) { return P(x + a * R, W / 2 + b * R, T); }),
        ring(function (a, b) { return P(x + a * R, W / 2 + b * R, 0); }), c, e);
    });
    s += bore(ring(function (a, b) { return P(T, W / 2 + a * R * 1.3, T + (H - T) * 0.58 + b * R * 1.3); }),
      ring(function (a, b) { return P(0, W / 2 + a * R * 1.3, T + (H - T) * 0.58 + b * R * 1.3); }), c, e);
    return s;
  }
  function bore(near, far, c, e) {
    var id = "why-clip" + (uid++);
    return '<clipPath id="' + id + '">' + poly(near, "") + "</clipPath>" +
      poly(near, 'fill="' + c[4] + '"') +
      poly(far, 'fill="' + c[5] + '" clip-path="url(#' + id + ')"') +
      poly(near, 'fill="none" ' + e);
  }

  var BLUE = ["#b9dcff", "#4a9af0", "#1f5fc4", "#eaf4ff", "#17488f", "#0a1a33"];
  var STEEL = ["#dfe6ee", "#9aa9ba", "#6b7b8f", "#f6f9fc", "#4b596b", "#1d2733"];

  function model(L) {
    var P = view(275, 215, 2.35), s = shadow(P, L) + bracket(P, L, BLUE, { w: 1.6 });
    var a = P(0, W + 14, 0), b = P(L, W + 14, 0), m = P(L / 2, W + 27, 0);
    var d = 'stroke="#8cc6fa" stroke-width="1.6"';
    s += path([P(0, W + 3, 0), P(0, W + 18, 0)], d) + path([P(L, W + 3, 0), P(L, W + 18, 0)], d) + path([a, b], d);
    s += '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="3.5" fill="#8cc6fa"/><circle cx="' + b[0] + '" cy="' + b[1] + '" r="3.5" fill="#8cc6fa"/>';
    s += text(m, L + " mm", 'text-anchor="end" fill="#fff" font-size="22" font-weight="700"');
    return s;
  }

  function sheet(L) {
    var k = 2.1, x0 = 82, top = 48, y1 = top + H * k, y2 = y1 + 62, ink = "#16324f", dim = "#2a6fd0";
    var X = function (x) { return x0 + x * k; };
    var st = 'fill="none" stroke="' + ink + '" stroke-width="2" stroke-linejoin="round"';
    var th = 'stroke="' + dim + '" stroke-width="1"';
    var ce = 'stroke="' + dim + '" stroke-width=".9" stroke-dasharray="9 3 2 3"';
    var s = '<rect x="12" y="12" width="396" height="456" fill="none" stroke="' + ink + '" stroke-width="1"/>';
    s += '<path d="M' + X(0) + " " + y1 + "H" + X(L) + "v" + (-T * k) + "H" + X(T) + "V" + top + "H" + X(0) + 'Z" ' + st + "/>";
    s += '<rect x="' + X(0) + '" y="' + y2 + '" width="' + L * k + '" height="' + W * k + '" ' + st + "/>";
    s += '<path d="M' + X(T) + " " + y2 + "v" + W * k + '" ' + st + "/>";
    var cy = y2 + W * k / 2;
    s += '<path d="M' + (X(0) - 8) + " " + cy + "H" + (X(L) + 8) + '" ' + ce + "/>";
    holes(L).forEach(function (x) {
      s += '<circle cx="' + X(x) + '" cy="' + cy + '" r="' + R * k + '" ' + st + "/>";
      s += '<path d="M' + X(x) + " " + (cy - 18) + "v36M" + X(x) + " " + (y1 - T * k - 5) + "v" + (T * k + 10) + '" ' + ce + "/>";
    });
    var yd = y1 + 28;
    s += '<path d="M' + X(0) + " " + (y1 + 4) + "v30M" + X(L) + " " + (y1 + 4) + "v30M" + X(0) + " " + yd + "H" + X(L) + '" ' + th + ' fill="none"/>';
    s += '<path d="M' + X(0) + " " + yd + "l9-3v6zM" + X(L) + " " + yd + 'l-9-3v6z" fill="' + dim + '"/>';
    s += '<rect x="' + (X(L / 2) - 19) + '" y="' + (yd - 9) + '" width="38" height="18" fill="#f4f8fc"/>' + text([X(L / 2), yd + 5.5], L, 'text-anchor="middle" fill="' + ink + '" font-size="16" font-weight="650"');
    s += '<path d="M' + (X(0) - 4) + " " + top + "h-26M" + (X(0) - 4) + " " + y1 + "h-26M" + (X(0) - 24) + " " + top + "V" + y1 + '" ' + th + ' fill="none"/>';
    s += '<g transform="rotate(-90 ' + (X(0) - 30) + " " + (top + y1) / 2 + ')">' + text([X(0) - 30, (top + y1) / 2], H, 'text-anchor="middle" fill="' + ink + '" font-size="16" font-weight="650"') + "</g>";
    s += '<path d="M308 468v-40h100" fill="none" stroke="' + ink + '"/>' + text([322, 453], "Bracket " + L, 'fill="' + ink + '" font-size="14" font-weight="650"');
    return s;
  }

  function heat(t) {
    var stops = [[36, 82, 214], [38, 176, 222], [74, 206, 128], [250, 214, 72], [240, 78, 58]];
    t = Math.max(0, Math.min(0.999, t)) * 4;
    var i = Math.floor(t), f = t - i;
    return "rgb(" + stops[i].map(function (v, k) { return Math.round(v + (stops[i + 1][k] - v) * f); }).join(",") + ")";
  }
  function study(L) {
    var Q = view(168, 150, 1.55), N = 44, s = "", i;
    var bend = function (x) { return x <= T ? 0 : -Math.pow((x - T) / 120, 2) * 12; };
    var P = function (x, y, z) { return Q(x, y, z + bend(x)); };
    var hot = function (x) { return (L - x) / 128; };
    var q = function (a, t, dark) {
      var c = heat(t);
      return poly(a, 'fill="' + c + '" stroke="' + c + '" stroke-width=".7"') + (dark ? poly(a, 'fill="#04102a" opacity="' + dark + '"') : "");
    };
    s += path([Q(0, W, 0), Q(L, W, 0), Q(L, W, T), Q(L, 0, T)], 'stroke="#8cc6fa" stroke-opacity=".55" stroke-dasharray="4 4"');
    for (i = 0; i < 20; i++) {
      var z0 = T + (H - T) * i / 20, z1 = T + (H - T) * (i + 1) / 20, t = hot(T) * (1 - i / 21);
      s += q([P(T, 0, z0), P(T, W, z0), P(T, W, z1), P(T, 0, z1)], t, 0.3);
      s += q([P(0, W, z0), P(T, W, z0), P(T, W, z1), P(0, W, z1)], t, 0.14);
    }
    s += q([P(0, 0, H), P(T, 0, H), P(T, W, H), P(0, W, H)], 0.03, 0);
    s += q([P(0, W, 0), P(T, W, 0), P(T, W, T), P(0, W, T)], hot(T) * 0.9, 0.14);
    for (i = 0; i < N; i++) {
      var a = T + (L - T) * i / N, b = T + (L - T) * (i + 1) / N;
      s += q([P(a, 0, T), P(b, 0, T), P(b, W, T), P(a, W, T)], hot(a), 0);
      s += q([P(a, W, 0), P(b, W, 0), P(b, W, T), P(a, W, T)], hot(a), 0.14);
    }
    s += q([P(L, 0, 0), P(L, W, 0), P(L, W, T), P(L, 0, T)], 0, 0.3);
    var c = [0, 0, 0, 0, "#0b2148", "#0a1424"], e = 'stroke="#fff" stroke-opacity=".5" stroke-width="1"';
    holes(L).forEach(function (x) {
      s += bore(ring(function (u, v) { return P(x + u * R, W / 2 + v * R, T); }), ring(function (u, v) { return P(x + u * R, W / 2 + v * R, 0); }), c, e);
    });
    s += bore(ring(function (u, v) { return P(T, W / 2 + u * R * 1.3, T + (H - T) * 0.58 + v * R * 1.3); }), ring(function (u, v) { return P(0, W / 2 + u * R * 1.3, T + (H - T) * 0.58 + v * R * 1.3); }), c, e);
    [6, W / 2, W - 6].forEach(function (y) {
      var p = P(L - 3, y, T);
      s += '<path d="M' + p[0] + " " + (p[1] - 46) + "V" + (p[1] - 10) + '" stroke="#fff" stroke-width="3"/><path d="M' + p[0] + " " + p[1] + 'l-6-13h12z" fill="#fff"/>';
    });
    return s;
  }

  function print(L) {
    var P = view(168, 150, 1.55), s = "", i, top = H * 0.66;
    var m = 9;
    s += poly([P(-m, -m, 0), P(138, -m, 0), P(138, W + m, 0), P(-m, W + m, 0)], 'fill="#2b2523" stroke="#5a4a42"');
    for (i = 1; i < 7; i++) s += path([P(-m + i * 21, -m, 0), P(-m + i * 21, W + m, 0)], 'stroke="#5a4a42" stroke-width=".8"');
    for (i = 1; i < 4; i++) s += path([P(-m, -m + i * 18.5, 0), P(138, -m + i * 18.5, 0)], 'stroke="#5a4a42" stroke-width=".8"');
    var keep = H; H = top;
    s += bracket(P, L, ["#ffc08a", "#f58a3c", "#c9611c", "#ffd9b8", "#8a3d0c", "#2b2523"], { w: 0.8 });
    H = keep;
    var l = 'stroke="#7a3408" stroke-opacity=".5" stroke-width=".8"';
    for (i = 2.6; i < top; i += 2.6) {
      s += path(i < T ? [P(0, W, i), P(L, W, i), P(L, 0, i)] : [P(0, W, i), P(T, W, i)], l);
    }
    var g = 'stroke="#ffd9b8" stroke-opacity=".55" stroke-dasharray="4 4"';
    s += path([P(0, W, top), P(0, W, H), P(T, W, H), P(T, W, top)], g) + path([P(0, W, H), P(0, 0, H), P(T, 0, H), P(T, W, H)], g) + path([P(T, 0, H), P(T, 0, top)], g);
    var n = P(T / 2, W * 0.45, top);
    s += '<path d="M' + n[0] + " " + n[1] + 'l-5-10h-9v-12h28v12h-9z" fill="#e8c27a" stroke="#7c5a1e"/><rect x="' + (n[0] - 18) + '" y="' + (n[1] - 52) + '" width="36" height="30" rx="3" fill="#a9b4c2"/><path d="M' + (n[0] - 18) + " " + (n[1] - 44) + "h36m-36 8h36m-36 8h36" + '" stroke="#5f6c7c" stroke-width="2"/>';
    return s;
  }

  function mill(L) {
    var P = view(168, 150, 1.55), s = "", i, z = T + 1.5;
    var g = 'stroke="#c6d3e2" stroke-opacity=".38" stroke-width="1"';
    s += poly([P(-4, W + 4, 0), P(L + 4, W + 4, 0), P(L + 4, -4, 0), P(-4, -4, 0)], 'fill="#fff" opacity=".07"');
    s += bracket(P, L, STEEL, { w: 1 });
    var B = [P(-4, W + 4, H + 3), P(L + 4, W + 4, H + 3), P(L + 4, -4, H + 3), P(-4, -4, H + 3)];
    s += poly(B, 'fill="#fff" fill-opacity=".04" ' + g) + path([P(-4, W + 4, 0), P(L + 4, W + 4, 0), P(L + 4, -4, 0)], g);
    s += path([P(-4, W + 4, 0), B[0]], g) + path([P(L + 4, W + 4, 0), B[1]], g) + path([P(L + 4, -4, 0), B[2]], g);
    var c = 'stroke="#19c37d" stroke-width="2" stroke-linejoin="round"', zig = [];
    for (i = 0; i <= 6; i++) {
      var y = 4 + (W - 8) * i / 6;
      zig.push(P(i % 2 ? L - 4 : T + 5, y, z), P(i % 2 ? T + 5 : L - 4, y, z));
    }
    s += path(zig, c);
    var e = zig[zig.length - 1];
    s += path([[e[0], e[1] - 8], [e[0], 28]], 'stroke="#ffcf4a" stroke-width="1.5" stroke-dasharray="5 4"');
    s += '<rect x="' + (e[0] - 7) + '" y="' + (e[1] - 42) + '" width="14" height="42" fill="#d7dee7"/><path d="M' + (e[0] - 7) + " " + (e[1] - 4) + "l14-10m-14-2l14-10m-14-2l14-10" + '" stroke="#5f6c7c" stroke-width="2"/><rect x="' + (e[0] - 13) + '" y="' + (e[1] - 76) + '" width="26" height="36" rx="2" fill="#8592a3"/>';
    return s;
  }

  // A drawer of w mm: the baseplate has as many 42 mm cells as fit.
  var BINS = [[0, 0, 2, 1, 3, 2], [0, 1, 1, 2, 4, 1], [1, 1, 1, 1, 2, 1], [1, 2, 2, 1, 2, 3], [2, 0, 1, 2, 4, 1], [3, 0, 2, 1, 2, 2], [3, 1, 1, 2, 3, 1], [4, 1, 1, 1, 4, 1], [5, 0, 1, 1, 3, 1], [5, 1, 2, 1, 2, 2], [6, 0, 1, 1, 4, 1], [4, 2, 2, 1, 3, 2]];
  var TINT = [["#b9dcff", "#4a9af0", "#1f5fc4"], ["#ffd2ab", "#f58a3c", "#c9611c"], ["#eef3f8", "#a9b7c7", "#74849a"]];
  function drawerView(w) {
    var U = 42, n = Math.floor(w / U), D = 3 * U + 6, pad = (w - n * U) / 2, P = view(204, 70, 1.5), s = "", i, j;
    var wall = 34, e = 'stroke="#d6a873" stroke-width="1"';
    s += poly([P(0, 0, 0), P(w, 0, 0), P(w, D, 0), P(0, D, 0)], 'fill="#5d3f25"');
    s += poly([P(0, 0, 0), P(w, 0, 0), P(w, 0, wall), P(0, 0, wall)], 'fill="#a87443" ' + e);
    s += poly([P(0, 0, 0), P(0, D, 0), P(0, D, wall), P(0, 0, wall)], 'fill="#8a5c33" ' + e);
    s += poly([P(1, 2, 3), P(w - 1, 2, 3), P(w - 1, D - 2, 3), P(1, D - 2, 3)], 'fill="#33445a"');
    for (i = 0; i < n; i++) for (j = 0; j < 3; j++) {
      var x = pad + i * U, y = 3 + j * U;
      s += poly([P(x + 3, y + 3, 3), P(x + U - 3, y + 3, 3), P(x + U - 3, y + U - 3, 3), P(x + 3, y + U - 3, 3)], 'fill="#1b2738" stroke="#7f93ab"');
    }
    BINS.map(function (b, k) { return [b, k]; }).filter(function (b) { return b[0][0] + b[0][2] <= n; })
      .sort(function (a, b) { return (a[0][0] + a[0][1]) - (b[0][0] + b[0][1]) || a[0][1] - b[0][1]; })
      .forEach(function (bk) {
        var b = bk[0], c = TINT[bk[1] % 3], x0 = pad + b[0] * U + 1, y0 = 3 + b[1] * U + 1, x1 = x0 + b[2] * U - 2, y1 = y0 + b[3] * U - 2, h = 4 + b[4] * 9, t = 2.6;
        var ed = 'stroke="#fff" stroke-opacity=".45" stroke-width=".8" stroke-linejoin="round"', id = "why-clip" + (uid++);
        var inn = [P(x0 + t, y0 + t, h), P(x1 - t, y0 + t, h), P(x1 - t, y1 - t, h), P(x0 + t, y1 - t, h)];
        s += poly([P(x0, y1, 3), P(x1, y1, 3), P(x1, y1, h), P(x0, y1, h)], 'fill="' + c[1] + '" ' + ed);
        s += poly([P(x1, y0, 3), P(x1, y1, 3), P(x1, y1, h), P(x1, y0, h)], 'fill="' + c[2] + '" ' + ed);
        s += poly([P(x0, y0, h), P(x1, y0, h), P(x1, y1, h), P(x0, y1, h)], 'fill="' + c[0] + '" ' + ed);
        s += '<clipPath id="' + id + '">' + poly(inn, "") + '</clipPath><g clip-path="url(#' + id + ')">';
        s += poly(inn, 'fill="' + c[2] + '"') + poly(inn, 'fill="#04102a" opacity=".45"');
        s += poly([P(x0 + t, y0 + t, 0), P(x0 + t, y1 - t, 0), P(x0 + t, y1 - t, h), P(x0 + t, y0 + t, h)], 'fill="' + c[2] + '"');
        s += poly([P(x0 + t, y0 + t, 0), P(x1 - t, y0 + t, 0), P(x1 - t, y0 + t, h), P(x0 + t, y0 + t, h)], 'fill="' + c[1] + '"');
        s += "</g>";
        for (var d = 1; d < b[5]; d++) {
          var xd = x0 + (x1 - x0) * d / b[5];
          s += poly([P(xd - 1, y0 + t, h), P(xd + 1, y0 + t, h), P(xd + 1, y1 - t, h), P(xd - 1, y1 - t, h)], 'fill="' + c[0] + '"');
        }
      });
    s += poly([P(0, D, 0), P(w, D, 0), P(w, D, 9), P(0, D, 9)], 'fill="#c08a55" ' + e);
    s += poly([P(w, 0, 0), P(w, D, 0), P(w, D, 9), P(w, 0, 9)], 'fill="#7a4f2b" ' + e);
    return s;
  }

  function draw(L) {
    range.value = L;
    el("why-length-out").textContent = L + " mm";
    el("why-model").innerHTML = model(L);
    el("why-sheet").innerHTML = sheet(L);
    el("why-study").innerHTML = study(L);
    el("why-print").innerHTML = print(L);
    el("why-mill").innerHTML = mill(L);
  }
  function drawDrawer() {
    var w = +drawer.value;
    el("why-drawer-out").textContent = w + " mm, " + Math.floor(w / 42) + " cells across";
    el("why-grid").innerHTML = drawerView(w);
  }

  var touched = false;
  range.addEventListener("input", function () { touched = true; draw(+range.value); });
  drawer.addEventListener("input", drawDrawer);
  draw(+range.value);
  drawDrawer();

  // Once, when the pictures come into view: grow the bracket by 20 mm.
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var seen = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      seen.disconnect();
      var from = +range.value, t0 = 0;
      setTimeout(function () {
        requestAnimationFrame(function step(t) {
          if (touched) return;
          t0 = t0 || t;
          var f = Math.min(1, (t - t0) / 1400);
          draw(Math.round(from + 20 * f * f * (3 - 2 * f)));
          if (f < 1) requestAnimationFrame(step);
        });
      }, 900);
    }, { threshold: 0.5 });
    seen.observe(el("why-model"));
  }
})();
