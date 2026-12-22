/* =====================================================================
   VOLO AB2026 · pilot.js
   Modalità pilotaggio: modello di volo semplificato, turbolenza,
   temporali da aggirare, sentiero di discesa e atterraggio a TUO.

   Coordinate: D = km alla soglia pista, x = km a destra dell'asse,
   alt in piedi. Il paesaggio scorre a tempo accelerato (TS).
   Uso: var P = Pilot.create({ ... }); P.start(); P.update(dt)
   ===================================================================== */
(function () {
  'use strict';
  var T = function (s) { return (window.T || String)(s); };
  var DEG = Math.PI / 180, TAU = Math.PI * 2, TS = 3, FT = 0.0003048;
  var GP = Math.tan(3 * DEG);
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function toward(v, t, r) { return v < t ? Math.min(t, v + r) : Math.max(t, v - r); }
  function glideAlt(D) { return Math.max(0, (D + 0.3) * GP / FT); }

  /* nube temporalesca disegnata una volta sola */
  var CELL = null;
  function cellSprite() {
    if (CELL) return CELL;
    var c = CELL = document.createElement('canvas'); c.width = c.height = 320;
    var x = c.getContext('2d'), sd = 7;
    function r() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }
    for (var i = 0; i < 70; i++) {
      var t = r(), px = 160 + (r() - 0.5) * (120 + t * 120), py = 280 - t * 230, rad = 26 + r() * 34, v = 38 + t * 70 | 0;
      var g = x.createRadialGradient(px, py - rad * 0.3, 0, px, py, rad);
      g.addColorStop(0, 'rgba(' + (v + 24) + ',' + (v + 28) + ',' + (v + 40) + ',.55)'); g.addColorStop(1, 'rgba(' + v + ',' + (v + 3) + ',' + (v + 14) + ',0)');
      x.fillStyle = g; x.beginPath(); x.arc(px, py, rad, 0, TAU); x.fill();
    }
    return c;
  }

  function create(o) {
    var SKY = o.sky, sfx = o.sfx, reduce = o.reduce;
    var S = { pilot: true, alt: 9000, gs: 250, pitch: 1, bank: 0, yaw: 0, latX: 0, hdg: 312, distX: 0, rwyX: null, onGround: false,
      gear: 0, flap: 0, spoiler: 0, turb: 0, shakeY: 0, phase: 'cruise', sub: 'cruise', progress: 0.9, wingFlex: 0, fma: null, n1: 0.6, reverse: false };
    var F = { on: false };
    var keys = {}, stick = { x: 0, y: 0, on: false }, kx = 0, ky = 0;

    function reset(final) {
      var side = Math.random() < 0.5 ? -1 : 1;
      F = {
        on: true, final: !!final, D: final ? 13 : 52, x: final ? 0.35 * side : 0, h: 0, gam: final ? -1 : 0, spd: final ? 165 : 250, thr: final ? 0.35 : 0.5,
        flapT: final ? 0.5 : 0, gearT: 0, ap: false, apUsed: F.apUsed && final, comfort: final && F.comfort != null ? Math.max(40, F.comfort) : 100, got: final ? F.got || 0 : 0,
        ground: false, end: 0, t: 0, warn: 0, bumpT: 0, cell: false, flash: 0, told: {}, fpm: 0, tdx: 0,
        wps: [{ D: 43, x: 1.1 * side, alt: 8000 }, { D: 33, x: -1.2 * side, alt: 6200 }, { D: 21, x: 0, alt: 3600 }],
        gates: [12, 9.5, 7, 5, 3.4, 2.1, 1.1],
        storms: [{ D: 38, x: -0.6 * side, r: 1.1 }, { D: 28, x: 0.6 * side, r: 1.3 }],
        turb: [48, 44.5]
      };
      if (final) { F.wps.forEach(function (w) { w.done = true; }); }
      S.alt = final ? glideAlt(13) + 120 : 9000; S.gs = F.spd; S.pitch = 1; S.bank = 0; S.onGround = false; S.gear = 0; S.flap = F.flapT; S.spoiler = 0; S.reverse = false; S.sub = 'cruise';
      S.distX = o.distX ? o.distX() : S.distX; S.rwyX = S.distX + F.D;
      stick.x = stick.y = kx = ky = 0; keys = {};
      ui();
    }

    /* ---------- pilota automatico ---------- */
    function autopilot() {
      var tx = 0, look = 2.6, ta, wp = F.wps.filter(function (w) { return !w.done && w.D < F.D; })[0];
      if (wp) { tx = wp.x; look = Math.max(2, F.D - wp.D); ta = wp.alt; }
      else { look = F.D > 12 ? 5 : clamp(F.D * 0.35, 0.7, 2.6); ta = null; }
      F.storms.forEach(function (c) {
        var ahead = F.D - c.D;
        if (ahead > -c.r && ahead < 8 && Math.abs(lerp(F.x, tx, clamp(ahead / look, 0, 1)) - c.x) < c.r + 0.35) {
          tx = c.x + (F.x >= c.x ? 1 : -1) * (c.r + 0.6); look = Math.max(1.4, ahead);
        }
      });
      var want = clamp(Math.atan2(tx - F.x, look) / DEG, -28, 28);
      var gt = ta != null ? Math.atan2((ta - S.alt) * FT, Math.max(1.5, F.D - wp.D)) / DEG
        : F.D < 13 ? -3 + clamp((glideAlt(F.D) - S.alt) * 0.012, -2.5, 3) : Math.atan2((glideAlt(12) - S.alt) * FT, Math.max(1, F.D - 12)) / DEG;
      if (S.alt < 55 && F.D < 1) gt = -0.7;
      F.thr = clamp(0.36 + (target() - F.spd) * 0.03, 0, 1);
      if (F.D < 15 && F.flapT < 0.5) flaps(); if (F.D < 9 && F.flapT < 1) flaps(); if (F.D < 10 && !F.gearT) gear();
      return { x: clamp((want - F.h) * 2.4, -28, 28) / 30, y: clamp((gt - F.gam) * 0.55, -1, 1) };
    }
    function target() { return F.D > 20 ? (inTurb() ? 220 : 250) : F.D > 12 ? 190 : 145; }
    function inTurb() { return F.D < F.turb[0] && F.D > F.turb[1]; }

    /* ---------- fisica ---------- */
    function step(dt) {
      F.t += dt;
      var kbx = (keys.right ? 1 : 0) - (keys.left ? 1 : 0), kby = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
      kx = toward(kx, kbx, dt * (kbx ? 2.6 : 5)); ky = toward(ky, kby, dt * (kby ? 3 : 6));
      if (keys.more) F.thr = clamp(F.thr + dt * 0.45, 0, 1); if (keys.less) F.thr = clamp(F.thr - dt * 0.45, 0, 1);
      var hand = Math.abs(kbx) + Math.abs(kby) > 0 || (stick.on && Math.hypot(stick.x, stick.y) > 0.25);
      if (F.ap && hand && !F.ground) { F.ap = false; o.toast('🕹️', T('Autopilota staccato: i comandi sono tuoi')); ui(); }
      var c = F.ap ? autopilot() : { x: clamp(kx + stick.x, -1, 1), y: clamp(ky + stick.y, -1, 1) };
      F.cx = c.x; F.cy = c.y;
      if (F.ground) return roll(dt, c);

      /* turbolenza e temporali */
      var tb = inTurb() ? clamp((F.spd - 170) / 90, 0.18, 0.95) : 0, was = F.cell; F.cell = false;
      F.storms.forEach(function (s) { if (Math.hypot(F.D - s.D, F.x - s.x) < s.r) { F.cell = true; tb = 1; } });
      if (F.cell !== was) o.weather(F.cell);
      S.turb = lerp(S.turb, tb, dt * 2);
      F.bumpT -= dt;
      if (S.turb > 0.08 && F.bumpT <= 0) {
        F.bumpT = 0.18 + Math.random() * (0.8 - S.turb * 0.5);
        F.jx = (Math.random() - 0.5) * 30 * S.turb; F.jy = (Math.random() - 0.5) * 7 * S.turb;
        if (S.turb > 0.3) sfx.bump(S.turb * 0.7);
      }
      F.jx = lerp(F.jx || 0, 0, dt * 3); F.jy = lerp(F.jy || 0, 0, dt * 3);
      S.shakeY = reduce ? 0 : Math.sin(F.t * 31) * S.turb * 5;

      /* assetto, rateo di virata, traiettoria */
      S.bank = lerp(S.bank, c.x * 30, Math.min(1, dt * 2.2)) + F.jx * dt;
      S.pitch = clamp(S.pitch + (c.y * 6 + F.jy) * dt, -11, 14);
      var ms = F.spd * 0.5144;
      F.h = clamp(F.h + 9.81 * Math.tan(S.bank * DEG) / ms / DEG * 1.7 * dt, -50, 50);
      var stall = F.spd < 126 - S.flap * 18, alpha = 2.5 * Math.pow(190 / F.spd, 2) - S.flap;
      var gt = S.pitch - alpha - (stall ? 5 : 0);
      if (S.alt < 70) gt *= lerp(0.4, 1, S.alt / 70);                       /* effetto suolo: perdona la richiamata */
      F.gam = lerp(F.gam, gt, Math.min(1, dt * 1.7));
      if (stall) S.pitch = toward(S.pitch, -2, dt * 5);
      var drag = 3 * Math.pow(F.spd / 250, 2) * (1 + S.flap * 1.4 + S.gear * 0.5);
      F.spd = clamp(F.spd + (F.thr * 6 - drag - 11.4 * Math.sin(F.gam * DEG)) * 1.2 * dt, 90, 330);
      S.flap = toward(S.flap, F.flapT, dt * 0.3); S.gear = toward(S.gear, F.gearT, dt * 0.45);
      var km = F.spd * 0.000514 * TS * dt;
      F.D -= km * Math.cos(F.h * DEG); F.x += km * Math.sin(F.h * DEG); S.distX += km * Math.cos(F.h * DEG);
      S.alt = S.alt + F.spd * 1.688 * Math.sin(F.gam * DEG) * TS * dt;
      if (S.alt > 12000) { S.alt = 12000; F.gam = Math.min(F.gam, 0); S.pitch = Math.min(S.pitch, alpha); }
      F.x = clamp(F.x, -9, 9);

      /* benessere dei passeggeri */
      F.comfort -= dt * ((F.cell ? 8 : 0) + (inTurb() && F.spd > 235 ? 2.5 : 0) + (Math.abs(F.gam) > 8 ? 4 : 0) + (stall ? 4 : 0));
      F.comfort = clamp(F.comfort, 0, 100);

      F.wps.forEach(function (w) {
        if (w.done || F.D > w.D) return;
        w.done = true;
        if (Math.hypot(F.x - w.x, (S.alt - w.alt) * FT) < 0.85) { w.ok = true; F.got++; sfx.found(); o.toast('◎', T('Punto di passaggio centrato')); }
        else o.toast('○', T('Punto di passaggio mancato: continua sulla rotta'));
      });
      if (S.alt <= 0) touchdown();
      else if (F.D < -3.2) fail(T('Hai superato la pista senza toccare terra.'));
    }
    function touchdown() {
      S.alt = 0; F.fpm = Math.abs(F.spd * 101.3 * Math.sin(F.gam * DEG)); F.tdx = F.x;
      if (F.D > 0.02) return fail(T('Hai toccato terra prima della pista.'));
      if (Math.abs(F.x) > 0.045) return fail(T('Hai toccato terra di fianco alla pista.'));
      if (S.gear < 0.95) return fail(T('Il carrello non era abbassato.'));
      F.ground = true; S.onGround = true; S.spoiler = 1; S.reverse = true; F.gam = 0; S.sub = 'rollout';
      F.comfort = clamp(F.comfort - Math.max(0, F.fpm - 380) / 14, 0, 100);
      sfx.touchdown(); F.kick = clamp(F.fpm / 900, 0.2, 1);
    }
    function roll(dt, c) {
      F.kick = lerp(F.kick || 0, 0, dt * 2);
      S.turb = 0; S.shakeY = reduce ? 0 : Math.sin(F.t * 40) * (F.kick * 12 + F.spd / 90);
      S.bank = lerp(S.bank, 0, dt * 5); S.pitch = lerp(S.pitch, 0, dt * 2); F.thr = 0;
      F.h = lerp(F.h, clamp(-F.x * 40, -4, 4), dt * 2);
      F.spd = Math.max(0, F.spd - 15 * dt); if (F.spd < 70) S.reverse = false;
      var km = F.spd * 0.000514 * TS * dt; F.D -= km; S.distX += km; F.x += km * Math.sin(F.h * DEG);
      if (F.spd < 20 && !F.end) { F.end = 1; finish(); }
    }
    function fail(why) { F.on = false; sfx.deny(); if (F.cell) o.weather(false); o.end({ ok: false, why: why }); }
    function finish() {
      F.on = false;
      var m = Math.round(Math.abs(F.tdx) * 1000), stars = 1 + (F.comfort >= 75 ? 1 : 0) + (m <= 14 && F.fpm < 420 ? 1 : 0);
      o.end({ ok: true, stars: stars, fpm: Math.round(F.fpm), off: m, comfort: Math.round(F.comfort), got: F.got, wps: F.wps.length, ap: F.apUsed });
    }

    /* ---------- comandi ---------- */
    function gear() { if (F.ground || !F.on) return; F.gearT = F.gearT ? 0 : 1; sfx.gear(!!F.gearT); ui(); }
    function flaps() { if (F.ground || !F.on) return; F.flapT = F.flapT >= 1 ? 0 : F.flapT + 0.5; sfx.flaps(); ui(); }
    function ap() { if (F.ground || !F.on) return; F.ap = !F.ap; if (F.ap) F.apUsed = true; sfx.click(); ui(); }
    function ui() { o.ui({ gear: F.gearT, flap: F.flapT, ap: F.ap }); }
    var KEY = { ArrowLeft: 'left', a: 'left', ArrowRight: 'right', d: 'right', ArrowUp: 'up', w: 'up', ArrowDown: 'down', s: 'down', e: 'more', q: 'less', PageUp: 'more', PageDown: 'less' };
    function key(e, down) {
      if (!F.on || e.ctrlKey || e.metaKey || e.altKey) return false;
      var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (KEY[k]) { keys[KEY[k]] = down; return true; }
      if (down && !e.repeat) {
        if (k === 'g') { gear(); return true; } if (k === 'f') { flaps(); return true; } if (k === 'p') { ap(); return true; }
      }
      return false;
    }

    /* ---------- istruzioni a schermo ---------- */
    function cue() {
      if (F.ground) return [T('A terra! Frenata in corso'), 'ok'];
      if (F.spd < 126 - S.flap * 18) return [T('Velocità bassa: più manetta e muso giù'), 'bad'];
      if (F.cell) return [T('Sei dentro il temporale: vira e uscine'), 'bad'];
      if (F.D < 5 && !F.gearT) return [T('Carrello! Premi G o il pulsante'), 'bad'];
      var c = F.storms.filter(function (s) { var a = F.D - s.D; return a > 0 && a < 8 && Math.abs(F.x + Math.tan(F.h * DEG) * a - s.x) < s.r + 0.2; })[0];
      if (c) return [T(F.x >= c.x ? 'Temporale davanti: aggiralo a destra' : 'Temporale davanti: aggiralo a sinistra'), 'warn'];
      if (inTurb()) return [T(F.spd > 235 ? 'Turbolenza: riduci la manetta sotto 235 kt' : 'Turbolenza: tieni le ali livellate'), 'warn'];
      if (F.D > 49.5) return [T('Segui il cerchio arancione: portaci sopra il mirino verde'), ''];
      if (F.D < 14 && F.flapT < 0.5) return [T('Fuori i flap: premi F o il pulsante'), 'warn'];
      if (F.D < 9 && !F.gearT) return [T('Abbassa il carrello: premi G o il pulsante'), 'warn'];
      if (F.D < 8 && F.flapT < 1) return [T('Flap al massimo: premi F'), 'warn'];
      if (F.D < 13) {
        if (S.alt < 90 && F.D < 0.9) return [T('Richiama: alza dolcemente il muso'), 'ok'];
        var dz = S.alt - glideAlt(F.D), lim = 60 + F.D * 28;
        if (Math.abs(F.x) > 0.05 + F.D * 0.05) return [T(F.x > 0 ? 'Sei a destra della pista: correggi a sinistra' : 'Sei a sinistra della pista: correggi a destra'), 'warn'];
        if (dz > lim) return [T('Sei alto: muso giù'), 'warn']; if (dz < -lim) return [T('Sei basso: muso su'), 'warn'];
        if (F.spd > target() + 25) return [T('Sei veloce: riduci la manetta'), 'warn'];
        return [T('Allineato: passa nei riquadri fino alla pista'), 'ok'];
      }
      if (F.spd > target() + 40) return [T('Sei veloce: riduci la manetta'), 'warn'];
      return [T('Vai verso il prossimo cerchio'), ''];
    }

    /* ---------- disegno nel parabrezza ---------- */
    function overlay(x, cam, _S, project) {
      if (!F.on && !F.end) return;
      var d = cam.dpr, altKm = S.alt * FT;
      F.storms.slice().sort(function (a, b) { return a.D - b.D; }).forEach(function (s) {
        var rel = F.D - s.D; if (rel < 0.25 || rel > 26) return;
        var p = project(cam, rel, Math.abs(s.x), s.x < 0 ? -1 : 1, 2.4 - altKm); if (!p) return;
        var hw = s.r * 1.9 / rel * cam.F, hh = 2.3 / rel * cam.F;
        x.globalAlpha = clamp((26 - rel) / 5, 0, 1) * clamp(rel / 1.2, 0.2, 1);
        x.drawImage(cellSprite(), p.x - hw, p.y - hh, hw * 2, hh * 2);
        if (F.flash > 0.1) { x.globalAlpha = F.flash * 0.5; x.globalCompositeOperation = 'lighter'; x.drawImage(cellSprite(), p.x - hw, p.y - hh, hw * 2, hh * 2); x.globalCompositeOperation = 'source-over'; }
        x.globalAlpha = 1;
      });
      if (F.ground) return;
      var next = F.wps.filter(function (w) { return !w.done; })[0];
      F.wps.forEach(function (w) {
        if (w.done) return;
        var rel = F.D - w.D, p = project(cam, rel, Math.abs(w.x), w.x < 0 ? -1 : 1, w.alt * FT - altKm); if (!p) return;
        var r = clamp(0.5 / rel * cam.F, 7 * d, cam.h * 1.5);
        x.strokeStyle = w === next ? '#FF8A33' : 'rgba(255,154,85,.4)'; x.lineWidth = clamp(r * 0.07, 2 * d, 12 * d);
        x.beginPath(); x.arc(p.x, p.y, r, 0, TAU); x.stroke();
        if (w === next && r < cam.h * 0.4) { x.fillStyle = '#fff'; x.font = '600 ' + 12 * d + 'px "DM Sans",system-ui,sans-serif'; x.textAlign = 'center'; x.fillText(rel.toFixed(0) + ' km', p.x, p.y - r - 8 * d); x.textAlign = 'left'; }
      });
      if (F.D < 20) F.gates.forEach(function (g) {
        var rel = F.D - g; if (rel < 0.06) return;
        var p = project(cam, rel, 0, 1, glideAlt(g) * FT - altKm); if (!p) return;
        var k = (0.05 + g * 0.022) / rel * cam.F; if (k < 2 * d) return;
        x.strokeStyle = 'rgba(62,224,122,' + clamp(1.1 - rel / 14, 0.15, 0.85).toFixed(2) + ')'; x.lineWidth = clamp(k * 0.05, 1.2 * d, 5 * d);
        x.strokeRect(p.x - k, p.y - k * 0.6, k * 2, k * 1.2);
      });
      /* mirino di traiettoria: dove sta andando davvero l'aereo */
      var fy = cam.hy - Math.tan(F.gam * DEG) * cam.F, fx = cam.w / 2, q = 8 * d;
      x.strokeStyle = 'rgba(0,0,0,.45)'; x.lineWidth = 5 * d;
      for (var pass = 0; pass < 2; pass++) {
        x.beginPath(); x.arc(fx, fy, q, 0, TAU); x.moveTo(fx - q, fy); x.lineTo(fx - q * 2.6, fy); x.moveTo(fx + q, fy); x.lineTo(fx + q * 2.6, fy); x.moveTo(fx, fy - q); x.lineTo(fx, fy - q * 1.9); x.stroke();
        x.strokeStyle = '#5dffa0'; x.lineWidth = 2.2 * d;
      }
    }

    /* ---------- radar ---------- */
    function radar(cv) {
      var c = SKY.fit(cv), x = c.x, W = c.W, H = c.H, d = c.dpr, cx = W / 2, cy = H * 0.86, R = Math.min(W * 0.47, H * 0.74), rng = F.D < 14 ? 14 : 20, k = R / rng;
      x.fillStyle = '#02060a'; x.fillRect(0, 0, W, H);
      var a = F.h * DEG, ca = Math.cos(a), sa = Math.sin(a);
      function pt(D, X) { var dx = X - F.x, dz = F.D - D; return [cx + (dx * ca * 1.6 - dz * sa) * k, cy - (dx * sa + dz * ca) * k]; }
      x.save(); x.beginPath(); x.arc(cx, cy, R, Math.PI, TAU); x.lineTo(W, H); x.lineTo(0, H); x.closePath(); x.clip();
      F.storms.forEach(function (s) {
        var p = pt(s.D, s.x);
        [['#1f9d4c', 1.35], ['#e8c21a', 1], ['#e5372c', 0.55]].forEach(function (q) { x.fillStyle = q[0]; x.globalAlpha = 0.8; x.beginPath(); x.ellipse(p[0], p[1], s.r * q[1] * k * 1.6, s.r * q[1] * k, 0, 0, TAU); x.fill(); });
      });
      x.globalAlpha = 1;
      if (F.D > F.turb[1] && F.D < 60) { var t1 = pt(F.turb[0], -4), t2 = pt(F.turb[0], 4), t3 = pt(F.turb[1], 4), t4 = pt(F.turb[1], -4); x.fillStyle = 'rgba(200,120,255,.22)'; x.beginPath(); x.moveTo(t1[0], t1[1]); x.lineTo(t2[0], t2[1]); x.lineTo(t3[0], t3[1]); x.lineTo(t4[0], t4[1]); x.closePath(); x.fill(); }
      var g = ((F.t * 0.5) % 1) * Math.PI + Math.PI;
      x.fillStyle = 'rgba(93,255,160,.1)'; x.beginPath(); x.moveTo(cx, cy); x.arc(cx, cy, R, g - 0.35, g); x.closePath(); x.fill();
      x.strokeStyle = '#ff4fd8'; x.lineWidth = 2 * d; x.beginPath(); x.moveTo(cx, cy);
      var way = F.wps.filter(function (w) { return !w.done; }).concat([{ D: 12, x: 0 }, { D: 0, x: 0 }]).filter(function (w) { return w.D < F.D; });
      way.forEach(function (w) { var p = pt(w.D, w.x); x.lineTo(p[0], p[1]); }); x.stroke();
      way.forEach(function (w) { if (w.alt) { var p = pt(w.D, w.x); x.fillStyle = '#FF8A33'; x.beginPath(); x.arc(p[0], p[1], 4 * d, 0, TAU); x.fill(); } });
      var r1 = pt(0, 0), r2 = pt(-3, 0); x.strokeStyle = '#fff'; x.lineWidth = 5 * d; x.beginPath(); x.moveTo(r1[0], r1[1]); x.lineTo(r2[0], r2[1]); x.stroke();
      x.restore();
      x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 1.2 * d; x.beginPath(); x.arc(cx, cy, R, Math.PI, TAU); x.stroke();
      x.strokeStyle = 'rgba(255,255,255,.2)'; x.beginPath(); x.arc(cx, cy, R / 2, Math.PI, TAU); x.stroke();
      x.fillStyle = '#fff'; x.beginPath(); x.moveTo(cx, cy - 9 * d); x.lineTo(cx + 6 * d, cy + 6 * d); x.lineTo(cx - 6 * d, cy + 6 * d); x.closePath(); x.fill();
      x.font = '600 ' + 11 * d + 'px "DM Sans",system-ui,sans-serif'; x.fillStyle = '#5dffa0'; x.fillText(T('TUO') + ' ' + Math.max(0, F.D).toFixed(1) + ' km', 9 * d, 17 * d);
      x.fillStyle = 'rgba(255,255,255,.6)'; x.textAlign = 'right'; x.fillText(rng + ' km', W - 9 * d, 17 * d); x.textAlign = 'left';
    }

    function update(dt) {
      if (F.on) for (var n = Math.max(1, Math.ceil(dt / 0.025)), i = 0; i < n && F.on; i++) step(dt / n);
      F.flash = Math.max(0, (F.flash || 0) - dt * 3); if (F.on && Math.random() < dt * 0.35) F.flash = 1;
      S.gs = F.spd || 0; S.yaw = F.h || 0; S.latX = F.x || 0; S.hdg = (312 + (F.h || 0) + 360) % 360; S.n1 = 0.2 + (F.thr || 0) * 0.8;
      if (S.rwyX != null && F.D != null) S.rwyX = S.distX + F.D;
      S.fma = F.ground ? ['ROLLOUT', 'BRAKES', 'REV'] : F.ap ? ['SPD', F.D < 13 ? 'G/S' : 'VNAV', F.D < 13 ? 'LOC' : 'LNAV'] : ['MAN', F.D < 13 ? 'G/S' : 'ALT', F.D < 13 ? 'LOC' : 'HDG'];
    }
    function instruments(pfd, nd) {
      SKY.drawPFD(pfd, S);
      var ils = F.D < 13 && !F.ground;
      SKY.drawILS(pfd, { spd: F.ground ? 0 : target(), loc: ils ? -F.x / (0.06 + Math.max(0, F.D) * 0.05) : null, gs: ils ? (S.alt - glideAlt(F.D)) / (40 + Math.max(0, F.D) * 45) : 0 });
      radar(nd);
    }

    return {
      S: S, get F() { return F; }, start: function () { reset(false); }, retry: function () { reset(true); }, stop: function () { if (F.cell) o.weather(false); F.on = false; F.cell = false; },
      update: update, instruments: instruments, overlay: overlay, cue: cue, key: key, gear: gear, flaps: flaps, ap: ap,
      stick: function (x, y, on) { stick.x = x; stick.y = y; stick.on = on; }, throttle: function (v) { if (F.ap) { F.ap = false; ui(); } F.thr = clamp(v, 0, 1); }
    };
  }
  window.Pilot = { create: create };
})();
