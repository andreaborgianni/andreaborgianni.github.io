/* =====================================================================
   VOLO AB2026 · aisle.js
   Il corridoio in prima persona (2.5D su canvas): file di sedili,
   tendina, galley e porta del cockpit. Unità in metri, z verso prua.
   ===================================================================== */
(function () {
  'use strict';
  var TAU = Math.PI * 2;
  var ROWS = 7, STEP = 0.98, ZC = 7.4, ZD = 10.6, ZMAX = ZD - 1.05;
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }

  function create(o) {
    var cv = o.canvas, x = cv.getContext('2d'), W = 0, H = 0, d = 1, F = 1, hy = 0, vx = 0;
    var A = { z: 0.05, v: 0, dir: 0, goal: null, open: 0, openT: 0, yaw: 0, yawT: 0, bob: 0, door: 0 };
    var M = [1, 1, 1];
    function resize() {
      var r = cv.getBoundingClientRect(); d = Math.min(1.75, window.devicePixelRatio || 1);
      W = Math.max(2, Math.round(r.width * d)); H = Math.max(2, Math.round(r.height * d));
      if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
      F = Math.min(H * 0.82, W * 0.95);
    }
    function P(X, Y, Z) { var q = Math.max(0.14, Z - A.z); return [vx + X / q * F, hy - (Y - 1.5) / q * F]; }
    function col(c, Z, a) {
      var f = clamp((Z - A.z) / 13, 0, 1) * 0.35;
      return 'rgba(' + [0, 1, 2].map(function (i) { return Math.round(clamp(lerp(c[i], 22, f) * M[i], 0, 255)); }).join(',') + ',' + (a == null ? 1 : a) + ')';
    }
    function poly(pts, fill) { x.fillStyle = fill; x.beginPath(); pts.forEach(function (p, i) { if (i) x.lineTo(p[0], p[1]); else x.moveTo(p[0], p[1]); }); x.closePath(); x.fill(); }
    function rect(X1, X2, Y1, Y2, Z, fill, r) {
      var a = P(X1, Y2, Z), b = P(X2, Y1, Z); x.fillStyle = fill; x.beginPath();
      if (r && x.roundRect) x.roundRect(a[0], a[1], b[0] - a[0], b[1] - a[1], Math.max(0, r / Math.max(0.14, Z - A.z) * F)); else x.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
      x.fill();
    }
    /* superficie lunga lungo z, sfumata in profondità */
    function strip(X1, Y1, X2, Y2, z1, z2, c) {
      z1 = Math.max(z1, A.z + 0.14); if (z2 <= z1) return;
      var a = P(X1, Y1, z1), b = P(X2, Y2, z1), e = P(X2, Y2, z2), f = P(X1, Y1, z2);
      var g = x.createLinearGradient((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (e[0] + f[0]) / 2, (e[1] + f[1]) / 2);
      g.addColorStop(0, col(c, z1)); g.addColorStop(0.75, col(c, lerp(z1, z2, 0.35))); g.addColorStop(1, col(c, z2));
      poly([a, b, e, f], g);
    }
    function txt(s, X, Y, Z, size, fill, weight) {
      var p = P(X, Y, Z), k = size / Math.max(0.14, Z - A.z) * F; if (k < 5 || k > H * 0.4) return;
      x.fillStyle = fill; x.font = (weight || 600) + ' ' + k.toFixed(1) + 'px "DM Sans",system-ui,sans-serif'; x.textAlign = 'center'; x.fillText(s, p[0], p[1]); x.textAlign = 'left';
    }

    function seats(i, pal) {
      var zr = 0.62 + i * STEP; if (zr < A.z + 0.2) return;
      [-1, 1].forEach(function (s) {
        [1.42, 0.98, 0.54].forEach(function (cx, j) {
          var X = cx * s, L = X - 0.205, R = X + 0.205, busy = ((i * 7 + j * 3 + (s > 0 ? 5 : 0)) % 5) < 2 && i > 0;
          if (busy) {                                                    /* passeggeri che spuntano dagli schienali */
            var hp = P(X, 1.24, zr + 0.2), hr = 0.1 / Math.max(0.14, zr + 0.2 - A.z) * F;
            x.fillStyle = col([[70, 48, 36], [38, 32, 32], [150, 112, 70], [96, 92, 92]][(i + j) % 4], zr); x.beginPath(); x.ellipse(hp[0], hp[1], hr, hr * 1.15, 0, 0, TAU); x.fill();
          }
          var side = s > 0 ? L : R;                                       /* spessore del sedile verso il corridoio */
          if (j === 2) { strip(side, 0.4, side, 1.14, zr, zr + 0.14, [38, 48, 66]); strip(side - s * 0.05, 0.58, side + s * 0.02, 0.6, zr, zr + 0.42, [118, 126, 140]); }
          rect(L, R, 0.36, 1.2, zr, col([54, 66, 90], zr), 0.07);
          rect(L + 0.03, R - 0.03, 1.0, 1.185, zr, col([236, 233, 227], zr), 0.04);
          rect(X - 0.035, X + 0.035, 1.07, 1.11, zr, col([232, 104, 22], zr), 0.01);
          var sc = P(X, 0.88, zr), sw = 0.125 / (zr - A.z) * F;
          x.fillStyle = 'rgb(9,14,22)'; x.beginPath(); x.rect(sc[0] - sw, sc[1] - sw * 0.62, sw * 2, sw * 1.24); x.fill();
          x.fillStyle = (i + j) % 3 ? 'rgba(74,150,220,.75)' : 'rgba(240,140,60,.7)'; x.fillRect(sc[0] - sw * 0.88, sc[1] - sw * 0.5, sw * 1.76, sw * 1.0);
          x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = Math.max(1, sw * 0.05); x.beginPath(); x.moveTo(sc[0] - sw * 0.6, sc[1] + sw * 0.25); x.quadraticCurveTo(sc[0], sc[1] - sw * 0.55, sc[0] + sw * 0.6, sc[1] - sw * 0.05); x.stroke();
          rect(L + 0.05, R - 0.05, 0.42, 0.66, zr, col([40, 50, 70], zr), 0.02);
        });
      });
    }
    function draw(sky) {
      var p = sky.pal, amb = clamp(p.amb, 0, 1), k = 0.44 + amb * 0.62;
      M = [k * lerp(0.86, 1, amb), k * lerp(0.92, 1, amb), k * lerp(1.18, 1, amb)];
      vx = W / 2 - A.yaw * F; hy = H * 0.46 + Math.sin(A.bob) * 0.012 * F + o.shake() * d;
      x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = col([60, 66, 78], 12 + A.z); x.fillRect(0, 0, W, H);

      /* in fondo: porta del cockpit e galley */
      var open = o.doorOpen();
      strip(-0.95, 0, 0.95, 0, ZC, ZD, [92, 98, 110]); strip(-0.95, 2.05, 0.95, 2.05, ZC, ZD, [226, 229, 234]);
      strip(-0.95, 0, -0.95, 2.05, ZC, ZD, [196, 202, 211]); strip(0.95, 0, 0.95, 2.05, ZC, ZD, [196, 202, 211]);
      rect(-0.95, 0.95, 0, 2.05, ZD, col([214, 218, 224], ZD));
      rect(-0.4, 0.4, 0, 1.92, ZD - 0.01, col([176, 183, 194], ZD), 0.03); rect(-0.35, 0.35, 0.05, 1.87, ZD - 0.02, col([204, 209, 217], ZD), 0.03);
      rect(-0.03, 0.03, 1.5, 1.56, ZD - 0.03, 'rgb(24,28,36)', 0.03);
      rect(0.46, 0.66, 1.08, 1.4, ZD - 0.03, 'rgb(30,35,44)', 0.02);
      rect(0.485, 0.635, 1.3, 1.375, ZD - 0.04, open ? '#0a3a20' : '#3a0f0c', 0.01);
      txt(open ? 'OPEN' : o.know() + '%', 0.56, 1.322, ZD - 0.05, 0.05, open ? '#7cffb0' : '#ff9a90');
      for (var q = 0; q < 9; q++) rect(0.49 + (q % 3) * 0.052, 0.527 + (q % 3) * 0.052, 1.1 + (q / 3 | 0) * 0.06, 1.14 + (q / 3 | 0) * 0.06, ZD - 0.04, 'rgb(120,128,142)', 0.008);
      txt('COCKPIT', 0, 1.66, ZD - 0.03, 0.07, col([70, 78, 92], ZD), 700);
      if (A.z < ZD - 0.4) {
        /* galley: carrelli, piano d'acciaio, forno e foglietto */
        [[-0.95, -0.62], [0.95, 0.66]].forEach(function (g, gi) {
          var z1 = 8.35, z2 = 9.9; strip(g[1], 0, g[1], 0.98, z1, z2, [128, 138, 152]); strip(g[0], 0.98, g[1], 0.98, z1, z2, [206, 212, 220]);
          if (z1 > A.z + 0.2) { rect(Math.min(g[0], g[1]), Math.max(g[0], g[1]), 0, 0.98, z1, col([150, 160, 174], z1)); rect(Math.min(g[0], g[1]), Math.max(g[0], g[1]), 1.42, 2.05, z1, col([172, 180, 192], z1)); if (!gi) rect(-0.9, -0.68, 1.52, 1.84, z1 - 0.01, 'rgba(255,170,90,.8)', 0.02); }
          strip(g[1], 1.42, g[1], 2.05, z1, z2, [160, 169, 182]);
        });
        if (A.z < 8.1) { rect(0.7, 0.9, 1.52, 1.78, 8.33, '#fff3b0', 0.01); txt((window.T || String)('GATE + FILA'), 0.8, 1.66, 8.32, 0.03, '#5a4a10', 700); }
        if (A.z < 8.75) { x.globalAlpha = clamp((9.15 - A.z - 0.4) / 0.5, 0, 1); crew(-0.5, 9.15); x.globalAlpha = 1; }
      }

      /* parete divisoria con la tendina blu */
      if (A.z < ZC - 0.16) {
        rect(-1.8, -0.5, 0, 2.2, ZC, col([206, 211, 219], ZC)); rect(0.5, 1.8, 0, 2.2, ZC, col([206, 211, 219], ZC)); rect(-0.52, 0.52, 1.98, 2.2, ZC, col([206, 211, 219], ZC));
        for (var s = -1; s <= 1; s += 2) {
          var wd = lerp(0.52, 0.09, A.open), n = 7;
          for (var f = 0; f < n; f++) { var e1 = 0.5 - wd * (1 - f / n), e2 = 0.5 - wd * (1 - (f + 1) / n) + 0.004; rect(Math.min(s * e1, s * e2), Math.max(s * e1, s * e2), 0.03, 1.98, ZC - 0.02, col(f % 2 ? [38, 72, 128] : [54, 94, 158], ZC)); }
        }
        rect(-0.55, 0.55, 1.96, 2.0, ZC - 0.03, col([160, 168, 180], ZC));
        rect(-0.13, 0.13, 2.02, 2.12, ZC - 0.04, '#0d3a20', 0.01); txt('EXIT', 0, 2.045, ZC - 0.05, 0.075, '#7cffb0', 700);
      }

      /* cabina: pavimento, soffitto, pareti, cappelliere */
      var z0 = A.z - 1, z1c = ZC;
      strip(-1.8, 0, 1.8, 0, z0, z1c, [58, 66, 84]); strip(-0.3, 0.002, 0.3, 0.002, z0, z1c, [74, 84, 104]);
      strip(-0.8, 2.2, 0.8, 2.2, z0, z1c, [240, 242, 246]);
      strip(-1.8, 0.0, -1.8, 1.66, z0, z1c, [222, 226, 232]); strip(1.8, 0.0, 1.8, 1.66, z0, z1c, [222, 226, 232]);
      var glow = amb > 0.5 ? [255, 246, 228] : [96, 120, 230];
      [-1, 1].forEach(function (sd) {
        strip(sd * 1.8, 1.66, sd * 0.78, 1.6, z0, z1c, [204, 209, 217]); strip(sd * 0.78, 1.6, sd * 0.74, 1.98, z0, z1c, [236, 238, 242]); strip(sd * 0.74, 1.98, sd * 0.8, 2.2, z0, z1c, [214, 219, 227]);
        var a = P(sd * 0.76, 2.03, A.z + 0.2), b = P(sd * 0.76, 2.03, z1c); x.strokeStyle = 'rgba(' + glow + ',.85)'; x.lineWidth = 3 * d; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke();
      });
      for (var i = ROWS - 1; i >= 0; i--) {
        var zw = 0.35 + i * STEP;
        [-1, 1].forEach(function (sd) {
          var zs = i * STEP + 0.02; if (zs > A.z + 0.2) { var c1 = P(sd * 0.78, 1.6, zs), c2 = P(sd * 0.74, 1.98, zs); x.strokeStyle = 'rgba(40,48,62,.28)'; x.lineWidth = Math.max(1, 1.2 * d); x.beginPath(); x.moveTo(c1[0], c1[1]); x.lineTo(c2[0], c2[1]); x.stroke(); }
          if (zw - 0.2 > A.z + 0.16) {                                    /* finestrini con il colore del cielo di quel momento */
            [[0.24, [246, 247, 249]], [0.18, null]].forEach(function (r) {
              x.beginPath();
              for (var t = 0; t < 18; t++) { var an = t / 18 * TAU, u = Math.cos(an), w = Math.sin(an); u = Math.sign(u) * Math.pow(Math.abs(u), 0.7); w = Math.sign(w) * Math.pow(Math.abs(w), 0.7); var pt = P(sd * 1.79, 1.16 + w * r[0] * 1.35, zw + u * r[0]); if (t) x.lineTo(pt[0], pt[1]); else x.moveTo(pt[0], pt[1]); }
              x.closePath();
              if (r[1]) x.fillStyle = col(r[1], zw);
              else { var top = P(1.79, 1.4, zw), bot = P(1.79, 0.92, zw), g = x.createLinearGradient(0, top[1], 0, bot[1]); g.addColorStop(0, 'rgb(' + p.mid.map(Math.round) + ')'); g.addColorStop(0.8, 'rgb(' + p.hor.map(Math.round) + ')'); g.addColorStop(1, 'rgb(' + p.haze.map(Math.round) + ')'); x.fillStyle = g; }
              x.fill();
            });
          }
        });
        var zl = i * STEP + 0.3;
        [-1, 1].forEach(function (sd) { txt(String(23 - i), sd * 0.86, 1.63, zl, 0.055, col([70, 78, 92], zl), 700); });
        seats(i, p);
      }
      /* luci di percorso sul pavimento */
      for (var zq = Math.ceil((A.z + 0.5) / 0.4) * 0.4; zq < ZC; zq += 0.4) [-0.29, 0.29].forEach(function (X) { var pp = P(X, 0.01, zq), r = clamp(0.012 / (zq - A.z) * F, 1, 7 * d); x.fillStyle = 'rgba(255,214,140,' + (0.35 + (1 - amb) * 0.6).toFixed(2) + ')'; x.beginPath(); x.ellipse(pp[0], pp[1], r * 1.6, r * 0.7, 0, 0, TAU); x.fill(); });
      var vg = x.createRadialGradient(W / 2, H * 0.45, Math.min(W, H) * 0.35, W / 2, H * 0.5, Math.max(W, H) * 0.75); vg.addColorStop(0, 'rgba(5,8,16,0)'); vg.addColorStop(1, 'rgba(5,8,16,.5)'); x.fillStyle = vg; x.fillRect(0, 0, W, H);
    }
    function crew(X, Z) {
      if (Z < A.z + 0.3) return;
      rect(X - 0.09, X + 0.09, 0.05, 0.75, Z, col([34, 42, 62], Z), 0.03);
      rect(X - 0.17, X + 0.17, 0.62, 1.38, Z - 0.01, col([40, 58, 98], Z), 0.09);
      rect(X - 0.035, X + 0.035, 1.3, 1.4, Z - 0.02, col([232, 104, 22], Z), 0.02);
      var h = P(X, 1.52, Z - 0.01), r = 0.105 / (Z - A.z) * F;
      x.fillStyle = col([62, 42, 30], Z); x.beginPath(); x.ellipse(h[0], h[1] - r * 0.18, r * 1.1, r * 1.2, 0, 0, TAU); x.fill();
      x.fillStyle = col([228, 182, 148], Z); x.beginPath(); x.ellipse(h[0], h[1] + r * 0.12, r * 0.86, r * 1.02, 0, 0, TAU); x.fill();
      x.fillStyle = 'rgb(40,30,28)'; [-0.32, 0.32].forEach(function (e) { x.beginPath(); x.arc(h[0] + e * r, h[1] + r * 0.08, r * 0.09, 0, TAU); x.fill(); });
      x.strokeStyle = 'rgb(150,70,60)'; x.lineWidth = Math.max(1, r * 0.08); x.beginPath(); x.arc(h[0], h[1] + r * 0.38, r * 0.3, 0.25, Math.PI - 0.25); x.stroke();
    }

    function limit() { return A.openT ? ZMAX : ZC - 1.5; }
    function update(dt) {
      var dir = A.dir;
      if (!dir && A.goal != null) { dir = Math.abs(A.goal - A.z) < 0.05 ? 0 : A.goal > A.z ? 1 : -1; if (!dir) { A.goal = null; if (o.arrive) o.arrive(A.z); } }
      if (A.dir) A.goal = null;
      A.v = lerp(A.v, dir * 1.7, Math.min(1, dt * 7));
      if (!dir && Math.abs(A.v) < 0.02) A.v = 0;
      var nz = clamp(A.z + A.v * dt, 0.05, limit());
      if (A.goal != null && nz === limit() && A.goal > nz) { A.goal = null; if (o.arrive) o.arrive(nz); }
      if (!o.reduce) A.bob += Math.abs(nz - A.z) * 7.2;
      A.z = nz; A.open = lerp(A.open, A.openT, Math.min(1, dt * 4)); A.yaw = lerp(A.yaw, A.yawT, Math.min(1, dt * 5));
    }
    /* luogo in cui si trova il giocatore: decide i pulsanti disponibili */
    function place() { return A.z < 0.75 ? 'seat' : A.z > ZMAX - 0.35 ? 'door' : A.z > ZC - 0.1 ? 'galley' : A.z > ZC - 1.9 ? 'curtain' : 'aisle'; }
    function next() { return A.z < ZC - 1.6 ? ZC - 1.5 : A.z < 7.5 ? 7.55 : ZMAX; }
    return { A: A, resize: resize, update: update, draw: draw, place: place, next: next, ZMAX: ZMAX, GALLEY: 7.55, CURTAIN: ZC - 1.5 };
  }
  window.Aisle = { create: create };
})();
