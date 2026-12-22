/* =====================================================================
   VOLO AB2026 · paper.js
   Mini-gioco dello schermo di bordo: un aereo di carta fra le nuvole.
   ===================================================================== */
(function () {
  'use strict';
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function create(o) {
    var cv = o.canvas, T = window.T || String, st = 'idle', y = 0.5, v = 0, up = false, t = 0, score = 0, gates = [], puffs = [], best = o.best || 0;
    for (var i = 0; i < 14; i++) puffs.push({ x: Math.random(), y: Math.random(), r: 0.03 + Math.random() * 0.06, k: 0.2 + Math.random() * 0.5 });
    function start() { st = 'play'; y = 0.5; v = 0; t = 0; score = 0; gates = []; up = false; }
    function press(on) { if (on && st !== 'play') { start(); up = true; return; } up = on; }
    function over() { st = 'over'; up = false; if (score > best) { best = score; o.onBest(best); } o.sfx.bump(0.6); }
    function frame(dt) {
      var c = o.fit(cv), x = c.x, W = c.W, H = c.H, d = c.dpr, asp = W / H, px = Math.min(0.3, asp * 0.26), sp = 0.42 + Math.min(0.3, score * 0.012);
      if (st === 'play') {
        t += dt; v += (up ? -1.9 : 1.5) * dt; v = clamp(v, -0.75, 0.85); y += v * dt;
        if (!gates.length || gates[gates.length - 1].x < asp - 0.72) gates.push({ x: asp + 0.15, y: 0.26 + Math.random() * 0.48, g: Math.max(0.17, 0.25 - score * 0.004), ok: false });
        gates.forEach(function (g) { g.x -= sp * dt; if (!g.ok && g.x < px) { if (Math.abs(y - g.y) > g.g - 0.025) over(); else { g.ok = true; score++; o.sfx.ui(); } } });
        gates = gates.filter(function (g) { return g.x > -0.2; });
        if (y < 0.01 || y > 0.99) over();
      }
      var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#123a66'); g.addColorStop(1, '#5fa3d8'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      x.fillStyle = 'rgba(255,255,255,.14)';
      puffs.forEach(function (p) { if (st === 'play') p.x -= sp * dt * p.k / asp; if (p.x < -0.1) { p.x = 1.1; p.y = Math.random(); } x.beginPath(); x.ellipse(p.x * W, p.y * H, p.r * H * 1.9, p.r * H * 0.7, 0, 0, 7); x.fill(); });
      gates.forEach(function (q) {
        [[0, q.y - q.g], [q.y + q.g, 1]].forEach(function (b, n) {
          var X = q.x * H, w = 0.075 * H, Y1 = b[0] * H, Y2 = b[1] * H, e = n ? Y1 : Y2;
          x.fillStyle = q.ok ? 'rgba(255,255,255,.55)' : 'rgba(255,255,255,.92)'; x.beginPath(); x.rect(X - w * 0.7, Y1, w * 1.4, Y2 - Y1); x.fill();
          for (var k = -1; k <= 1; k++) { x.beginPath(); x.arc(X + k * w * 0.62, e, w * (k ? 0.5 : 0.68), 0, 7); x.fill(); }
        });
      });
      x.save(); x.translate(px * H, y * H); x.rotate(clamp(v * 0.7, -0.5, 0.6)); var s = 0.055 * H;
      x.fillStyle = '#fff'; x.beginPath(); x.moveTo(s * 1.2, 0); x.lineTo(-s, -s * 0.62); x.lineTo(-s * 0.55, 0); x.closePath(); x.fill();
      x.fillStyle = '#FF8A33'; x.beginPath(); x.moveTo(s * 1.2, 0); x.lineTo(-s * 0.55, 0); x.lineTo(-s * 0.8, s * 0.5); x.closePath(); x.fill(); x.restore();
      x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '700 ' + 30 * d + 'px "DM Sans",system-ui,sans-serif';
      if (st === 'play') x.fillText(String(score), W / 2, 44 * d);
      else {
        x.fillStyle = 'rgba(6,16,30,.5)'; x.fillRect(0, 0, W, H); x.fillStyle = '#fff';
        x.fillText(st === 'over' ? T('Punti: {n}').replace('{n}', score) : T('Aereo di carta'), W / 2, H / 2 - 14 * d);
        x.font = '500 ' + 15 * d + 'px "DM Sans",system-ui,sans-serif'; x.fillText(T(st === 'over' ? 'Tocca per riprovare' : 'Tieni premuto per salire, lascia per scendere'), W / 2, H / 2 + 14 * d);
        if (best) x.fillText(T('Record: {n}').replace('{n}', best), W / 2, H / 2 + 40 * d);
      }
      x.textAlign = 'left';
    }
    cv.addEventListener('pointerdown', function (e) { e.preventDefault(); press(true); });
    window.addEventListener('pointerup', function () { up = false; });
    return { frame: frame, press: press, get state() { return st; }, get score() { return score; }, stop: function () { if (st === 'play') st = 'idle'; } };
  }
  window.PaperPlane = { create: create };
})();
