/* =====================================================================
   VOLO AB2026 · sky-engine.js
   Motore grafico su Canvas 2D per tutto ciò che sta fuori dall'aereo.

   Viste disponibili (SkyEngine.view(canvas, tipo)):
     'window'   finestrino laterale sinistro: cielo, sole, stelle, Via Lattea,
                nuvole a strati in parallasse, terreno con città, pista,
                scia di condensazione, pioggia sul vetro, fulmini
     'tail'     telecamera in cima alla deriva: guarda avanti sopra la fusoliera
     'belly'    telecamera sotto la pancia: terreno visto dall'alto, carrello
     'nose'     telecamera sul muso / parabrezza del cockpit
     'gate'     vista dal terminal sul piazzale con l'aereo parcheggiato
   Strumenti: SkyEngine.drawMap, SkyEngine.drawPFD, SkyEngine.drawND

   Lo stato del volo (S) arriva da main.js:
     alt (ft), gs (kt), pitch, bank (gradi), onGround, phase, sub,
     progress (0-1), distX (km percorsi), flap, gear, spoiler, turb,
     wingFlex (gradi), rwyX (km, soglia pista in atterraggio), shakeY (px)
   ===================================================================== */
(function () {
  'use strict';

  var TAU = Math.PI * 2;
  var DEG = Math.PI / 180;
  var SPAN = 160;               // km di mondo che si ripetono in loop
  var FT_KM = 0.0003048;

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function mix(c1, c2, t) { return [lerp(c1[0], c2[0], t), lerp(c1[1], c2[1], t), lerp(c1[2], c2[2], t)]; }
  function rgb(c, a) { return 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + (a == null ? 1 : +a.toFixed(3)) + ')'; }
  function wrap(v) { v = ((v % SPAN) + SPAN) % SPAN; return v > SPAN * 0.5 ? v - SPAN : v; }
  function smooth(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  function rng(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  /* ------------------------------------------------------------------
     TAVOLOZZE ATMOSFERICHE
     sunElev: elevazione del sole in gradi (negativa = sotto l'orizzonte)
     amb: luce ambiente 0-1, stars: visibilità del cielo stellato
     ------------------------------------------------------------------ */
  var PAL = {
    dawn: { zen: [32, 44, 96], mid: [128, 112, 172], hor: [255, 176, 142], sun: [255, 196, 150], sunElev: 3, amb: 0.55,
      cloudLit: [255, 206, 190], cloudSh: [98, 92, 134], ground: [62, 64, 84], haze: [214, 164, 166], stars: 0.18, glow: 0.9 },
    day: { zen: [26, 88, 188], mid: [88, 152, 224], hor: [204, 226, 243], sun: [255, 250, 236], sunElev: 52, amb: 1,
      cloudLit: [255, 255, 255], cloudSh: [150, 166, 192], ground: [92, 116, 92], haze: [192, 212, 230], stars: 0, glow: 0.35 },
    golden: { zen: [38, 88, 170], mid: [138, 164, 206], hor: [255, 206, 142], sun: [255, 204, 124], sunElev: 9, amb: 0.85,
      cloudLit: [255, 222, 172], cloudSh: [128, 118, 142], ground: [104, 100, 76], haze: [242, 202, 152], stars: 0, glow: 1 },
    dusk: { zen: [24, 28, 78], mid: [150, 78, 120], hor: [255, 122, 72], sun: [255, 126, 64], sunElev: -1.5, amb: 0.45,
      cloudLit: [255, 142, 112], cloudSh: [70, 54, 92], ground: [40, 36, 52], haze: [204, 102, 92], stars: 0.28, glow: 1 },
    night: { zen: [3, 5, 14], mid: [8, 14, 38], hor: [22, 32, 68], sun: [190, 206, 255], sunElev: -32, amb: 0.12,
      cloudLit: [74, 90, 132], cloudSh: [12, 16, 30], ground: [7, 9, 17], haze: [20, 28, 54], stars: 1, glow: 0 }
  };
  var PAL_KEYS = ['zen', 'mid', 'hor', 'sun', 'sunElev', 'amb', 'cloudLit', 'cloudSh', 'ground', 'haze', 'stars', 'glow'];
  function lerpPal(a, b, t) {
    var o = {};
    PAL_KEYS.forEach(function (k) { o[k] = Array.isArray(a[k]) ? mix(a[k], b[k], t) : lerp(a[k], b[k], t); });
    return o;
  }

  /* copertura nuvolosa per strato e per meteo */
  var COVER = {
    clear: { low: 0.16, mid: 0.1, cir: 0.55, cb: 0 },
    cloudy: { low: 0.72, mid: 0.6, cir: 0.75, cb: 0.12 },
    storm: { low: 0.95, mid: 0.88, cir: 0.25, cb: 1 }
  };
  var LAYERS = {
    low: { alt: 4800, dmin: 2.5, dmax: 46, n: 64, base: [0.5, 1.4], puffs: [5, 9] },
    mid: { alt: 15500, dmin: 4, dmax: 60, n: 40, base: [0.9, 2.2], puffs: [5, 8] },
    cb: { alt: 9000, dmin: 14, dmax: 70, n: 10, base: [1.8, 3], puffs: [14, 18] },
    cir: { alt: 33500, dmin: 8, dmax: 90, n: 26, base: [3, 7], puffs: [1, 1] }
  };

  /* ------------------------------------------------------------------
     STATO DEL MOTORE
     ------------------------------------------------------------------ */
  var E = {
    pal: lerpPal(PAL.day, PAL.day, 0),
    palFrom: PAL.day, palTo: PAL.day, palT: 1,
    timeName: 'day', weather: 'clear',
    cover: { low: 0.16, mid: 0.1, cir: 0.55, cb: 0 },
    flash: 0, bolt: null, nextBolt: 6, onLightning: null,
    inCloud: 0, rain: 0, t: 0,
    spriteKey: '', sprites: {}
  };

  /* ------------------------------------------------------------------
     GENERAZIONE DEL MONDO (deterministica)
     ------------------------------------------------------------------ */
  var R = rng(2026);
  var CLUSTERS = [];
  Object.keys(LAYERS).forEach(function (name) {
    var L = LAYERS[name];
    for (var i = 0; i < L.n; i++) {
      var base = lerp(L.base[0], L.base[1], R());
      var c = { layer: name, x: R() * SPAN, d: lerp(L.dmin, L.dmax, Math.pow(R(), 1.4)), rank: R(), base: base, side: R() < 0.5 ? -1 : 1, puffs: [] };
      var np = Math.round(lerp(L.puffs[0], L.puffs[1], R()));
      for (var k = 0; k < np; k++) {
        if (name === 'cb') {
          var hgt = k / np;
          var wide = hgt > 0.78 ? 2.4 : 1 - hgt * 0.3;
          c.puffs.push({ ox: (R() - 0.5) * base * 1.6 * wide, oy: -hgt * base * 4.2 + (R() - 0.5) * 0.4 * base, r: base * lerp(0.55, 0.95, R()) * (hgt > 0.78 ? 0.8 : 1) });
        } else if (name === 'cir') {
          c.puffs.push({ ox: 0, oy: 0, r: base, len: lerp(3, 7, R()), tilt: (R() - 0.5) * 0.3 });
        } else {
          var ox = (R() - 0.5) * base * 2.6;
          c.puffs.push({ ox: ox, oy: -Math.abs(R()) * base * 0.55 * (1 - Math.abs(ox) / (base * 1.6)), r: base * lerp(0.45, 0.95, R()) });
        }
      }
      CLUSTERS.push(c);
    }
  });
  CLUSTERS.sort(function (a, b) { return b.d - a.d; });

  var GROUND = [];
  var FIELD_COLS = [[86, 112, 74], [118, 126, 82], [140, 128, 92], [70, 96, 70], [104, 120, 96], [150, 140, 110]];
  for (var g = 0; g < 360; g++) {
    var type = R() < 0.12 ? 'town' : R() < 0.08 ? 'lake' : R() < 0.3 ? 'forest' : 'field';
    var f = { x: R() * SPAN, d: lerp(1.2, 90, Math.pow(R(), 1.7)), side: R() < 0.5 ? -1 : 1, type: type, size: lerp(0.4, 2.6, R()), depth: lerp(0.3, 1.6, R()), col: FIELD_COLS[(R() * FIELD_COLS.length) | 0], lights: null, tw: R() * TAU };
    if (type === 'town') {
      f.size = lerp(0.6, 2.4, R());
      f.lights = [];
      var nl = 10 + ((R() * 34) | 0);
      for (var l = 0; l < nl; l++) {
        var a = R() * TAU, rr = Math.pow(R(), 0.7) * f.size * 0.6;
        f.lights.push({ ox: Math.cos(a) * rr, od: Math.sin(a) * rr * 0.7, w: R() < 0.7 ? 1 : 0, ph: R() * TAU, s: lerp(0.6, 1.4, R()) });
      }
    }
    GROUND.push(f);
  }
  GROUND.sort(function (a, b) { return b.d - a.d; });

  /* costellazione segreta di luci cittadine: le lettere AB e un'ala a delta */
  var GLYPHS = {
    A: [' ### ', '#   #', '#   #', '#####', '#   #', '#   #', '#   #'],
    B: ['#### ', '#   #', '#   #', '#### ', '#   #', '#   #', '#### '],
    D: ['  #  ', '  #  ', ' ### ', ' ### ', '#####', '#####', '## ##']
  };
  var SECRET = [];
  ['A', 'B', 'D'].forEach(function (ch, gi) {
    GLYPHS[ch].forEach(function (row, ri) {
      for (var ci = 0; ci < row.length; ci++) if (row[ci] === '#') SECRET.push({ ox: (gi * 6 + ci) * 0.26, od: (6 - ri) * 0.26, ph: R() * TAU });
    });
  });
  var SECRET_AT = [34, 114];   // km lungo la rotta in cui compare (si ripete)
  var SECRET_D = 9;

  var STARS = [];
  for (var s = 0; s < 420; s++) STARS.push({ x: R(), y: Math.pow(R(), 1.25), r: Math.pow(R(), 3) * 1.6 + 0.35, ph: R() * TAU, sp: lerp(0.6, 2.6, R()), c: R() < 0.15 ? [255, 214, 180] : R() < 0.2 ? [190, 210, 255] : [255, 255, 255] });

  /* Via Lattea: generata una volta su un canvas fuori schermo */
  var MILKY = (function () {
    var c = document.createElement('canvas'); c.width = 512; c.height = 512;
    var x = c.getContext('2d'), r = rng(77);
    x.translate(256, 256); x.rotate(-0.55);
    for (var i = 0; i < 26; i++) {
      var gx = (r() - 0.5) * 620, gy = (r() - 0.5) * 60, gr = 30 + r() * 70;
      var gg = x.createRadialGradient(gx, gy, 0, gx, gy, gr);
      var tint = r() < 0.3 ? '255,210,190' : r() < 0.5 ? '190,200,255' : '230,230,255';
      gg.addColorStop(0, 'rgba(' + tint + ',.10)'); gg.addColorStop(1, 'rgba(' + tint + ',0)');
      x.fillStyle = gg; x.beginPath(); x.arc(gx, gy, gr, 0, TAU); x.fill();
    }
    for (var j = 0; j < 2600; j++) {
      var u = r() + r() + r() - 1.5;
      var px = (r() - 0.5) * 680, py = u * 46;
      x.fillStyle = 'rgba(255,255,255,' + (0.2 + r() * 0.6).toFixed(2) + ')';
      x.fillRect(px, py, r() < 0.92 ? 0.8 : 1.5, r() < 0.92 ? 0.8 : 1.5);
    }
    x.globalCompositeOperation = 'destination-out';
    for (var k = 0; k < 9; k++) {
      var dx = (r() - 0.5) * 520, dy = (r() - 0.5) * 16, dr = 14 + r() * 26;
      var dg = x.createRadialGradient(dx, dy, 0, dx, dy, dr);
      dg.addColorStop(0, 'rgba(0,0,0,.55)'); dg.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = dg; x.beginPath(); x.ellipse(dx, dy, dr * 2.2, dr * 0.5, 0, 0, TAU); x.fill();
    }
    return c;
  })();

  /* ------------------------------------------------------------------
     SPRITE DELLE NUVOLE (ricolorati quando cambia la luce)
     ------------------------------------------------------------------ */
  function makePuff(lit, sh, lx, ly) {
    /* sbuffo morbido: luce dall'alto, ombra in basso, bordo sfumato */
    var c = document.createElement('canvas'); c.width = c.height = 128;
    var x = c.getContext('2d');
    var v = x.createLinearGradient(lx - 64, ly - 40, 64 + (64 - lx) * 0.3, 128);
    v.addColorStop(0, rgb(mix(lit, [255, 255, 255], 0.12)));
    v.addColorStop(0.42, rgb(lit));
    v.addColorStop(0.78, rgb(mix(lit, sh, 0.62)));
    v.addColorStop(1, rgb(sh));
    x.fillStyle = v; x.fillRect(0, 0, 128, 128);
    x.globalCompositeOperation = 'destination-in';
    var m = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    m.addColorStop(0, 'rgba(0,0,0,.95)'); m.addColorStop(0.5, 'rgba(0,0,0,.82)');
    m.addColorStop(0.8, 'rgba(0,0,0,.35)'); m.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = m; x.fillRect(0, 0, 128, 128);
    return c;
  }
  function makeSoft(col) {
    var c = document.createElement('canvas'); c.width = c.height = 64;
    var x = c.getContext('2d');
    var g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, rgb(col, 0.9)); g.addColorStop(0.5, rgb(col, 0.35)); g.addColorStop(1, rgb(col, 0));
    x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    return c;
  }
  function sprites() {
    var p = E.pal;
    var lit = mix(p.cloudLit, [255, 255, 255], E.flash * 0.9);
    var sh = mix(p.cloudSh, [190, 200, 255], E.flash * 0.75);
    var key = lit.map(function (v) { return (v / 6) | 0; }).join() + sh.map(function (v) { return (v / 6) | 0; }).join();
    if (key !== E.spriteKey) {
      E.spriteKey = key;
      E.sprites.side = makePuff(lit, sh, 40, 34);
      E.sprites.top = makePuff(lit, sh, 64, 40);
      E.sprites.below = makePuff(lit, sh, 52, 52);
      E.sprites.soft = makeSoft(mix(lit, sh, 0.25));
    }
    return E.sprites;
  }

  /* ------------------------------------------------------------------
     AGGIORNAMENTO GLOBALE (una volta per frame da main.js)
     ------------------------------------------------------------------ */
  function update(dt, S) {
    E.t += dt;
    if (E.palT < 1) {
      E.palT = Math.min(1, E.palT + dt / 2.6);
      E.pal = lerpPal(E.palFrom, E.palTo, smooth(E.palT));
    }
    var target = COVER[E.weather];
    Object.keys(E.cover).forEach(function (k) { E.cover[k] = lerp(E.cover[k], target[k], Math.min(1, dt * 0.6)); });

    /* nube attraversata: nebbia quando la quota è dentro uno strato coperto */
    var inC = 0;
    ['low', 'mid'].forEach(function (k) {
      var dAlt = Math.abs(S.alt - LAYERS[k].alt);
      if (dAlt < 1600) inC = Math.max(inC, (1 - dAlt / 1600) * clamp((E.cover[k] - 0.35) * 2.2, 0, 1));
    });
    E.inCloud = lerp(E.inCloud, inC, Math.min(1, dt * 3));

    /* pioggia: temporale sotto i 20000 ft o dentro le nubi */
    var rainT = 0;
    if (E.weather === 'storm') rainT = S.alt < 20000 ? 1 : 0.25;
    rainT = Math.max(rainT, E.inCloud * 0.7);
    if (E.weather === 'cloudy' && S.alt < 6000 && !S.onGround) rainT = Math.max(rainT, 0.25);
    E.rain = lerp(E.rain, rainT, Math.min(1, dt * 0.8));

    /* fulmini */
    E.flash = Math.max(0, E.flash - dt * 2.4);
    if (E.weather === 'storm') {
      E.nextBolt -= dt;
      if (E.nextBolt <= 0) { lightning(); E.nextBolt = 4 + Math.random() * 9; }
    }
  }

  function lightning() {
    E.flash = 1;
    var pts = [], x = 0.15 + Math.random() * 0.7, y = 0.05;
    pts.push([x, y]);
    while (y < 0.8) { y += 0.04 + Math.random() * 0.06; x += (Math.random() - 0.5) * 0.09; pts.push([x, y]); }
    var branch = [], bi = 2 + ((Math.random() * (pts.length - 3)) | 0), bx = pts[bi][0], by = pts[bi][1];
    branch.push([bx, by]);
    for (var i = 0; i < 4; i++) { bx += (Math.random() - 0.3) * 0.08; by += 0.05; branch.push([bx, by]); }
    E.bolt = { pts: pts, branch: branch, born: E.t, dist: Math.random() };
    if (E.onLightning) E.onLightning(E.bolt.dist);
  }

  function setTime(name, instant) {
    if (!PAL[name]) return;
    E.timeName = name;
    E.palFrom = lerpPal(E.pal, E.pal, 0);
    E.palTo = PAL[name];
    E.palT = instant ? 1 : 0;
    if (instant) E.pal = lerpPal(PAL[name], PAL[name], 0);
  }
  function setWeather(name, instant) {
    if (!COVER[name]) return;
    E.weather = name;
    if (instant) Object.keys(E.cover).forEach(function (k) { E.cover[k] = COVER[name][k]; });
    E.nextBolt = 2 + Math.random() * 3;
  }

  /* ------------------------------------------------------------------
     CIELO (comune a tutte le viste prospettiche)
     cam: { w, h, F (px per radiante), hy (y orizzonte), roll, sunX, kind }
     ------------------------------------------------------------------ */
  function drawSky(x, cam, S) {
    var p = E.pal, w = cam.w, h = cam.h, hy = cam.hy;
    var big = Math.hypot(w, h);
    var top = hy - big * 1.2;
    var g = x.createLinearGradient(0, top, 0, hy + 2);
    g.addColorStop(0, rgb(p.zen));
    g.addColorStop(0.62, rgb(p.mid));
    g.addColorStop(0.93, rgb(mix(p.mid, p.hor, 0.8)));
    g.addColorStop(1, rgb(p.hor));
    x.fillStyle = g;
    x.fillRect(-big, top, w + big * 2, hy - top + 2);

    /* stelle e Via Lattea */
    if (p.stars > 0.02) {
      var sa = p.stars * (1 - E.inCloud) * (1 - E.cover.low * 0.3);
      x.save();
      x.globalAlpha = sa * 0.75;
      var mw = Math.max(w, h) * 1.9;
      x.translate(w * 0.5, hy - h * 0.55);
      x.rotate(0.25 + E.t * 0.0015);
      x.drawImage(MILKY, -mw / 2, -mw / 2, mw, mw);
      x.restore();
      for (var i = 0; i < STARS.length; i++) {
        var st = STARS[i];
        var sy = hy - st.y * (hy + h * 0.4) - 4;
        if (sy < -4 || sy > hy - 2) continue;
        var sx = ((st.x * w * 1.4 - E.t * 0.6 * (cam.kind === 'window' ? 1 : 0.3)) % (w * 1.4) + w * 1.4) % (w * 1.4) - w * 0.2;
        var tw = 0.55 + 0.45 * Math.sin(E.t * st.sp + st.ph);
        var nearHor = clamp((hy - sy) / (h * 0.15), 0.15, 1);
        x.fillStyle = rgb(st.c, sa * tw * nearHor);
        var r = st.r * cam.dpr * (cam.kind === 'side' ? 1 : 0.6);
        if (cam.kind !== 'side' && st.r < 0.9) continue;
        x.fillRect(sx - r / 2, sy - r / 2, r, r);
        if (st.r > 1.4 && tw > 0.85) {
          x.fillStyle = rgb(st.c, sa * 0.25);
          x.fillRect(sx - r * 2, sy - 0.4, r * 4, 0.8); x.fillRect(sx - 0.4, sy - r * 2, 0.8, r * 4);
        }
      }
      /* luna */
      var mx = w * (cam.moonX || 0.7), my = hy - 26 * DEG * cam.F;
      if (my > -40 && p.sunElev < -6) {
        var mr = Math.max(7, cam.F * 0.0095);
        var mg = x.createRadialGradient(mx, my, mr, mx, my, mr * 9);
        mg.addColorStop(0, 'rgba(200,215,255,' + (0.28 * p.stars).toFixed(3) + ')'); mg.addColorStop(1, 'rgba(200,215,255,0)');
        x.fillStyle = mg; x.beginPath(); x.arc(mx, my, mr * 9, 0, TAU); x.fill();
        x.fillStyle = 'rgba(236,240,255,' + (0.95 * p.stars).toFixed(3) + ')';
        x.beginPath(); x.arc(mx, my, mr, 0, TAU); x.fill();
        x.fillStyle = 'rgba(160,170,200,' + (0.35 * p.stars).toFixed(3) + ')';
        x.beginPath(); x.arc(mx - mr * 0.3, my - mr * 0.15, mr * 0.28, 0, TAU); x.arc(mx + mr * 0.25, my + mr * 0.3, mr * 0.18, 0, TAU); x.fill();
      }
    }

    /* sole: alone, raggi crepuscolari */
    var sunX = w * (cam.sunX || 0.3), sunY = hy - p.sunElev * DEG * cam.F;
    cam.sun = { x: sunX, y: sunY };
    if (p.sunElev > -8) {
      var glowR = h * (0.5 + p.glow * 0.7);
      var sg = x.createRadialGradient(sunX, sunY, 0, sunX, sunY, glowR);
      var ga = (0.35 + p.glow * 0.4) * (1 - E.cover.low * 0.4);
      sg.addColorStop(0, rgb(p.sun, ga)); sg.addColorStop(0.25, rgb(p.sun, ga * 0.4)); sg.addColorStop(1, rgb(p.sun, 0));
      x.fillStyle = sg; x.fillRect(sunX - glowR, sunY - glowR, glowR * 2, glowR * 2);

      var rays = clamp(1 - Math.abs(p.sunElev - 2) / 12, 0, 1) * p.glow;
      if (rays > 0.03) {
        x.save();
        x.globalCompositeOperation = 'lighter';
        var len = Math.hypot(w, h) * 1.3;
        for (var k = 0; k < 16; k++) {
          var ang = -Math.PI / 2 + (k / 15 - 0.5) * 2.6 + Math.sin(E.t * 0.05 + k * 1.7) * 0.03;
          var wid = 0.018 + ((k * 37) % 11) / 11 * 0.035;
          var ra = rays * (0.05 + ((k * 53) % 7) / 7 * 0.06) * (0.6 + E.cover.low * 0.8);
          var rg = x.createRadialGradient(sunX, sunY, 0, sunX, sunY, len);
          rg.addColorStop(0, rgb(p.sun, ra)); rg.addColorStop(0.6, rgb(p.sun, ra * 0.3)); rg.addColorStop(1, rgb(p.sun, 0));
          x.fillStyle = rg;
          x.beginPath(); x.moveTo(sunX, sunY);
          x.lineTo(sunX + Math.cos(ang - wid) * len, sunY + Math.sin(ang - wid) * len);
          x.lineTo(sunX + Math.cos(ang + wid) * len, sunY + Math.sin(ang + wid) * len);
          x.closePath(); x.fill();
        }
        x.restore();
      }
      if (p.sunElev > -1.5) {
        var sr = Math.max(6, cam.F * 0.0105);
        var core = x.createRadialGradient(sunX, sunY, 0, sunX, sunY, sr * 2.2);
        core.addColorStop(0, 'rgba(255,255,250,1)'); core.addColorStop(0.42, rgb(mix(p.sun, [255, 255, 255], 0.6), 1)); core.addColorStop(1, rgb(p.sun, 0));
        x.fillStyle = core; x.beginPath(); x.arc(sunX, sunY, sr * 2.2, 0, TAU); x.fill();
      }
    }

    /* foschia all'orizzonte */
    var hz = x.createLinearGradient(0, hy - h * 0.16, 0, hy + h * 0.02);
    hz.addColorStop(0, rgb(p.hor, 0)); hz.addColorStop(1, rgb(mix(p.hor, p.haze, 0.5), 0.85));
    x.fillStyle = hz; x.fillRect(-big, hy - h * 0.16, w + big * 2, h * 0.18);
  }

  /* bagliore del sole sopra tutto (lens flare morbido) */
  function drawFlare(x, cam) {
    var p = E.pal, s = cam.sun;
    if (!s || p.sunElev < -1.2 || p.sunElev > 30) return;
    if (s.x < -cam.w * 0.2 || s.x > cam.w * 1.2 || s.y < -cam.h * 0.2 || s.y > cam.h * 1.1) return;
    var vis = (1 - E.inCloud) * (1 - E.cover.low * 0.55) * clamp((30 - p.sunElev) / 20, 0, 1);
    if (vis < 0.05) return;
    var cx = cam.w / 2, cy = cam.h / 2, dx = cx - s.x, dy = cy - s.y;
    x.save();
    x.globalCompositeOperation = 'lighter';
    var ghosts = [[0.35, 0.05, [255, 200, 140]], [0.6, 0.025, [140, 220, 255]], [0.9, 0.07, [255, 150, 120]], [1.25, 0.035, [180, 255, 200]], [1.6, 0.11, [120, 160, 255]]];
    ghosts.forEach(function (gh) {
      var gx = s.x + dx * gh[0] * 2, gy = s.y + dy * gh[0] * 2, gr = cam.h * gh[1];
      var g = x.createRadialGradient(gx, gy, 0, gx, gy, gr);
      g.addColorStop(0, rgb(gh[2], 0.1 * vis)); g.addColorStop(0.7, rgb(gh[2], 0.05 * vis)); g.addColorStop(1, rgb(gh[2], 0));
      x.fillStyle = g; x.beginPath(); x.arc(gx, gy, gr, 0, TAU); x.fill();
    });
    var st = x.createLinearGradient(s.x - cam.w * 0.5, 0, s.x + cam.w * 0.5, 0);
    st.addColorStop(0, rgb(p.sun, 0)); st.addColorStop(0.5, rgb(p.sun, 0.22 * vis)); st.addColorStop(1, rgb(p.sun, 0));
    x.fillStyle = st; x.fillRect(s.x - cam.w * 0.5, s.y - 1.2 * cam.dpr, cam.w, 2.4 * cam.dpr);
    x.restore();
  }

  /* ------------------------------------------------------------------
     PROIEZIONE
     'side': guarda a sinistra; profondità = distanza laterale
     'fwd' : guarda avanti; profondità = distanza lungo la rotta
     ------------------------------------------------------------------ */
  function project(cam, rel, d, side, h) {
    /* h: quota del punto rispetto all'osservatore in km (negativa = sotto) */
    if (cam.kind === 'side') {
      if (d <= 0.001) return null;
      return { x: cam.w * 0.5 + rel / d * cam.F, y: cam.hy - h / d * cam.F, z: d };
    }
    if (rel <= 0.03) return null;
    return { x: cam.w * 0.5 + ((side * d - (cam.lat || 0)) / rel - (cam.yawT || 0)) * cam.F, y: cam.hy - h / rel * cam.F, z: rel };
  }

  /* ------------------------------------------------------------------
     TERRENO: campi, laghi, boschi, città e luci notturne
     ------------------------------------------------------------------ */
  function drawGround(x, cam, S) {
    var p = E.pal, w = cam.w, h = cam.h, hy = cam.hy, big = Math.hypot(w, h);
    var altKm = Math.max(S.alt * FT_KM, 0.006);
    var gg = x.createLinearGradient(0, hy, 0, hy + h * 1.2);
    gg.addColorStop(0, rgb(mix(p.haze, p.hor, 0.35)));
    gg.addColorStop(0.05, rgb(mix(p.haze, p.ground, 0.45)));
    gg.addColorStop(0.35, rgb(p.ground));
    gg.addColorStop(1, rgb(mix(p.ground, [0, 0, 0], 0.25)));
    x.fillStyle = gg; x.fillRect(-big, hy, w + big * 2, big * 2);

    var night = clamp((-p.sunElev - 2) / 10, 0, 1);
    var dayA = 1 - night * 0.9;
    var hazeK = 22 + altKm * 4;
    var t = E.t;
    var lights = [];

    var list = GROUND;
    if (cam.kind !== 'side') {
      list = GROUND.map(function (f) { return { f: f, z: ((f.x - S.distX) % SPAN + SPAN) % SPAN }; }).sort(function (a, b) { return b.z - a.z; });
    }
    for (var i = 0; i < list.length; i++) {
      var f = cam.kind === 'side' ? list[i] : list[i].f;
      var pr = cam.kind === 'side' ? project(cam, wrap(f.x - S.distX), f.d, f.side, -altKm) : project(cam, list[i].z, f.d * 0.45, f.side, -altKm);
      if (!pr) continue;
      var z = pr.z;
      var sw = f.size / z * cam.F;
      if (pr.x < -sw * 2 || pr.x > w + sw * 2 || pr.y > h + 20) continue;
      var sh = Math.max(0.6, f.depth * altKm / (z * z) * cam.F);
      var fade = Math.exp(-z / hazeK);
      if (sh < 0.4 && f.type !== 'town') continue;
      if (f.type === 'town') {
        if (dayA > 0.15) {
          x.fillStyle = rgb(mix([128, 124, 120], p.haze, 1 - fade), 0.55 * fade * dayA);
          x.beginPath(); x.ellipse(pr.x, pr.y, sw * 0.6, Math.max(0.6, sh * 0.6), 0, 0, TAU); x.fill();
        }
        if (night > 0.05) lights.push({ f: f, pr: pr, z: z, fade: fade });
      } else if (dayA > 0.05) {
        var col = f.type === 'lake' ? mix(p.hor, p.zen, 0.35) : f.type === 'forest' ? mix(f.col, [30, 50, 34], 0.55) : f.col;
        col = mix(col, p.ground, 0.35 + (1 - p.amb) * 0.5);
        col = mix(col, p.haze, 1 - fade);
        x.fillStyle = rgb(col, (f.type === 'lake' ? 0.85 : 0.55) * dayA);
        x.beginPath(); x.ellipse(pr.x, pr.y, sw * 0.5, sh * 0.5, 0, 0, TAU); x.fill();
        if (f.type === 'lake' && p.sunElev > -2 && p.sunElev < 20) {
          x.fillStyle = rgb(p.sun, 0.35 * fade);
          x.beginPath(); x.ellipse(pr.x, pr.y, sw * 0.18, Math.max(0.4, sh * 0.15), 0, 0, TAU); x.fill();
        }
      }
    }

    /* luci notturne delle città */
    if (lights.length) {
      x.save();
      x.globalCompositeOperation = 'lighter';
      var soft = E.sprites.lightGlow || (E.sprites.lightGlow = makeSoft([255, 190, 110]));
      lights.forEach(function (L) {
        var f = L.f, z = L.z, a = night * clamp(L.fade * 1.6, 0, 1) * (1 - E.inCloud);
        var gr = f.size / z * cam.F * 1.2;
        x.globalAlpha = a * 0.35;
        x.drawImage(soft, L.pr.x - gr, L.pr.y - gr * 0.5, gr * 2, gr);
        x.globalAlpha = 1;
        for (var k = 0; k < f.lights.length; k++) {
          var li = f.lights[k];
          var lx = L.pr.x + li.ox / z * cam.F * (cam.kind === 'side' ? 1 : f.side);
          var ly = L.pr.y + li.od * altKm / (z * z) * cam.F;
          var tw = 0.65 + 0.35 * Math.sin(t * 3 * li.s + li.ph);
          x.fillStyle = li.w ? 'rgba(255,214,150,' + (a * tw).toFixed(3) + ')' : 'rgba(220,236,255,' + (a * tw).toFixed(3) + ')';
          var r = Math.max(0.9, 1.6 * cam.dpr * clamp(6 / z, 0.4, 1.4));
          x.fillRect(lx - r / 2, ly - r / 2, r, r);
        }
      });
      /* AB e ala a delta disegnate con le luci */
      if (cam.kind === 'side' && altKm > 1.5) {
        SECRET_AT.forEach(function (at) {
          var rel0 = wrap(at - S.distX);
          var pr0 = project(cam, rel0, SECRET_D, 1, -altKm);
          if (!pr0 || pr0.x < -w || pr0.x > w * 2) return;
          for (var j = 0; j < SECRET.length; j++) {
            var sp = SECRET[j];
            var d = SECRET_D + sp.od;
            var pp = project(cam, rel0 + sp.ox, d, 1, -altKm);
            if (!pp) continue;
            var tw2 = 0.75 + 0.25 * Math.sin(t * 4 + sp.ph);
            var a2 = night * tw2 * (1 - E.inCloud) * (1 - E.cover.low * 0.6);
            var rr = 2.2 * cam.dpr;
            var gl = x.createRadialGradient(pp.x, pp.y, 0, pp.x, pp.y, rr * 3);
            gl.addColorStop(0, 'rgba(255,236,190,' + a2.toFixed(3) + ')'); gl.addColorStop(1, 'rgba(255,170,80,0)');
            x.fillStyle = gl; x.fillRect(pp.x - rr * 3, pp.y - rr * 3, rr * 6, rr * 6);
          }
        });
      }
      x.restore();
    }
  }

  /* pista, luci di bordo pista e terminal vicino a terra */
  function drawNearField(x, cam, S) {
    var p = E.pal, w = cam.w, h = cam.h, hy = cam.hy;
    var altKm = S.alt * FT_KM;
    var camH = Math.max(altKm, 0.0055);
    var night = clamp((-p.sunElev + 4) / 10, 0, 1);
    var near = clamp(1 - altKm / (S.pilot ? 1.3 : 0.75), 0, 1);
    if (near <= 0) return;
    var onRwy = S.rwyX != null && Math.abs(S.distX - S.rwyX) < 6;

    if (cam.kind === 'side') {
      /* asfalto ed erba che corrono via */
      var yG = hy + camH / 0.06 * cam.F;
      if (S.onGround || altKm < 0.08) {
        var tg = x.createLinearGradient(0, hy, 0, h);
        tg.addColorStop(0, rgb(mix(p.haze, p.ground, 0.5), 0));
        tg.addColorStop(0.15, rgb(mix([84, 100, 72], p.ground, 0.5 + (1 - p.amb) * 0.4), near));
        tg.addColorStop(1, rgb(mix([70, 72, 76], p.ground, 0.4 + (1 - p.amb) * 0.5), near));
        x.fillStyle = tg; x.fillRect(-w, hy, w * 3, h);
        x.fillStyle = rgb(mix([96, 98, 104], p.ground, 0.4 + (1 - p.amb) * 0.5), near);
        x.fillRect(-w, Math.min(h, yG), w * 3, h);
      }
      /* terminal al gate */
      if (S.onGround && (S.phase === 'gate' || S.sub === 'taxi' || S.sub === 'taxiIn' || S.sub === 'done')) {
        var dT = 0.22, top = hy - (0.024 - camH) / dT * cam.F, base = hy + camH / dT * cam.F;
        var off = wrap(-S.distX * 1) / dT * cam.F;
        x.fillStyle = rgb(mix([150, 158, 170], p.ground, 0.3 + (1 - p.amb) * 0.6));
        x.fillRect(-w + off % (w * 2), top, w * 4, base - top);
        var glass = x.createLinearGradient(0, top, 0, base);
        glass.addColorStop(0, rgb(mix(p.mid, [20, 30, 40], 0.3), 0.9)); glass.addColorStop(1, rgb(mix(p.hor, [20, 30, 40], 0.5), 0.9));
        x.fillStyle = glass; x.fillRect(-w, top + (base - top) * 0.18, w * 3, (base - top) * 0.5);
        if (night > 0.2) {
          for (var wi = 0; wi < 40; wi++) {
            var wx = ((wi * 37.3 + off) % (w * 1.4) + w * 1.4) % (w * 1.4) - w * 0.2;
            x.fillStyle = 'rgba(255,220,160,' + (0.5 * night).toFixed(2) + ')';
            x.fillRect(wx, top + (base - top) * 0.25, w * 0.02, (base - top) * 0.3);
          }
        }
      }
      /* file di luci: bordo pista (bianche), raccordo (blu) */
      var rows = [{ d: 0.0235, sp: 0.06, col: [255, 244, 220], on: onRwy || S.onGround }, { d: 0.085, sp: 0.045, col: [80, 140, 255], on: true }, { d: 0.18, sp: 0.06, col: [255, 214, 120], on: true }];
      x.save(); x.globalCompositeOperation = 'lighter';
      rows.forEach(function (rw) {
        if (!rw.on) return;
        var yy = hy + camH / rw.d * cam.F;
        if (yy > h + 30) return;
        var span = (w * 0.6) * rw.d / cam.F;
        var k0 = Math.floor((S.distX - span) / rw.sp), k1 = Math.ceil((S.distX + span) / rw.sp);
        var a = near * (0.35 + night * 0.65);
        for (var k = k0; k <= k1 && k - k0 < 400; k++) {
          var pr = project(cam, k * rw.sp - S.distX, rw.d, 1, -camH);
          if (!pr) continue;
          var r = clamp(0.004 / rw.d * cam.F * 0.06, 1.2 * cam.dpr, 14 * cam.dpr);
          var stretch = clamp(S.gs / 40, 1, 6);
          var g = x.createRadialGradient(pr.x, pr.y, 0, pr.x, pr.y, r * 3);
          g.addColorStop(0, rgb(rw.col, a)); g.addColorStop(0.3, rgb(rw.col, a * 0.4)); g.addColorStop(1, rgb(rw.col, 0));
          x.fillStyle = g;
          x.save(); x.translate(pr.x, pr.y); x.scale(stretch, 1); x.beginPath(); x.arc(0, 0, r * 3, 0, TAU); x.restore(); x.fill();
        }
      });
      x.restore();
      return;
    }

    /* vista in avanti: pista in prospettiva 3D durante l'avvicinamento */
    if (S.rwyX == null) return;
    var r0 = S.rwyX - S.distX, r1 = r0 + 3;
    if (r1 < 0.02 || r0 > 14) return;
    var hw = S.pilot ? 0.04 : 0.0225;
    var nearD = Math.max(r0, 0.04);
    var a1 = project(cam, nearD, hw, -1, -camH), a2 = project(cam, nearD, hw, 1, -camH), b1 = project(cam, r1, hw, -1, -camH), b2 = project(cam, r1, hw, 1, -camH);
    if (a1 && a2 && b1 && b2) {
      x.fillStyle = rgb(mix([58, 60, 66], p.ground, 0.35 + (1 - p.amb) * 0.4), 0.95);
      x.beginPath(); x.moveTo(a1.x, a1.y); x.lineTo(a2.x, a2.y); x.lineTo(b2.x, b2.y); x.lineTo(b1.x, b1.y); x.closePath(); x.fill();
      x.strokeStyle = 'rgba(240,240,240,' + (0.5 * p.amb + 0.1).toFixed(2) + ')';
      x.lineWidth = Math.max(1, cam.dpr);
      x.setLineDash([10 * cam.dpr, 12 * cam.dpr]);
      var c1 = project(cam, nearD, 0, 1, -camH), c2 = project(cam, r1, 0, 1, -camH);
      x.beginPath(); x.moveTo(c1.x, c1.y); x.lineTo(c2.x, c2.y); x.stroke();
      x.setLineDash([]);
    }
    x.save(); x.globalCompositeOperation = 'lighter';
    var la = 0.4 + night * 0.6;
    function dot(d, lat, col, sz) {
      var pr = project(cam, d, Math.abs(lat), lat < 0 ? -1 : 1, -camH);
      if (!pr || pr.y > h || pr.x < -20 || pr.x > w + 20) return;
      var r = clamp(sz / d * cam.F * 0.01, 0.8 * cam.dpr, 10 * cam.dpr);
      var g = x.createRadialGradient(pr.x, pr.y, 0, pr.x, pr.y, r * 3);
      g.addColorStop(0, rgb(col, la)); g.addColorStop(1, rgb(col, 0));
      x.fillStyle = g; x.beginPath(); x.arc(pr.x, pr.y, r * 3, 0, TAU); x.fill();
    }
    for (var e = 0; e <= 3; e += 0.06) { var de = r0 + e; if (de > 0.04) { dot(de, -hw, [255, 244, 220], 0.12); dot(de, hw, [255, 244, 220], 0.12); } }
    for (var c = 0; c <= 3; c += 0.03) { var dc = r0 + c; if (dc > 0.04) dot(dc, 0, [255, 255, 255], 0.06); }
    for (var th = -hw; th <= hw; th += 0.005) dot(Math.max(r0, 0.04), th, [80, 255, 120], 0.1);
    for (var ap = 0.03; ap < 0.9; ap += 0.03) {
      var da = r0 - ap;
      if (da < 0.04) continue;
      for (var bl = -0.012; bl <= 0.012; bl += 0.004) dot(da, bl, [255, 250, 230], 0.1);
      if (Math.abs(ap - 0.3) < 0.016) for (var bb = -0.04; bb <= 0.04; bb += 0.005) dot(da, bb, [255, 250, 230], 0.1);
    }
    /* PAPI: 4 luci, 2 bianche e 2 rosse sul sentiero corretto */
    var ang = Math.atan2(camH, Math.max(0.05, r0 + 0.3)) / DEG, reds = !S.pilot ? 2 : ang > 3.5 ? 0 : ang > 3.2 ? 1 : ang > 2.8 ? 2 : ang > 2.5 ? 3 : 4;
    for (var pi = 0; pi < 4; pi++) dot(r0 + 0.3, -hw - 0.015 - pi * 0.009, pi < reds ? [255, 40, 30] : [255, 255, 255], 0.2);
    x.restore();
  }

  /* ------------------------------------------------------------------
     NUVOLE A STRATI IN PARALLASSE
     ------------------------------------------------------------------ */
  function drawClouds(x, cam, S, which) {
    var sp = sprites();
    var altKm = S.alt * FT_KM;
    var spr = cam.kind === 'side' ? sp.side : sp.top;
    var list = CLUSTERS;
    if (cam.kind !== 'side') {
      list = CLUSTERS.map(function (c) { return { c: c, z: ((c.x - S.distX) % SPAN + SPAN) % SPAN }; }).sort(function (a, b) { return b.z - a.z; });
    }
    for (var i = 0; i < list.length; i++) {
      var c = cam.kind === 'side' ? list[i] : list[i].c;
      if (which && which.indexOf(c.layer) < 0) continue;
      var cov = E.cover[c.layer];
      var vis = clamp((cov - c.rank) * 5, 0, 1);
      if (vis <= 0) continue;
      var L = LAYERS[c.layer];
      var dh = L.alt * FT_KM - altKm;
      var rel = cam.kind === 'side' ? wrap(c.x - S.distX) : list[i].z;
      var depth = cam.kind === 'side' ? c.d : c.d * 0.5;
      var pr = project(cam, rel, depth, c.side, dh);
      if (!pr) continue;
      var sc = cam.F / pr.z;
      var reach = c.base * 4 * sc;
      if (pr.x < -reach || pr.x > cam.w + reach || pr.y < -reach * 1.5 || pr.y > cam.h + reach) continue;
      var view = Math.abs(dh) / pr.z;
      var squash = c.layer === 'cir' ? 1 : clamp(0.62 + view * 2.2, 0.62, 1);
      var hazeA = Math.exp(-pr.z / (70 + altKm * 3));
      x.globalAlpha = vis * (0.35 + 0.65 * hazeA);
      if (c.layer === 'cir') {
        var cp = c.puffs[0];
        var lw = cp.len * c.base * sc * 0.5, lh = Math.max(2, c.base * 0.12 * sc);
        x.save(); x.translate(pr.x, pr.y); x.rotate(cp.tilt);
        x.globalAlpha = vis * 0.4 * hazeA;
        x.drawImage(sp.soft, -lw, -lh, lw * 2, lh * 2);
        x.drawImage(sp.soft, -lw * 0.6, -lh * 1.4, lw * 1.2, lh * 1.6);
        x.restore();
        continue;
      }
      for (var k = 0; k < c.puffs.length; k++) {
        var pf = c.puffs[k];
        var r = pf.r * sc;
        if (r < 0.5) continue;
        var px = pr.x + pf.ox * sc * (cam.kind === 'side' ? 1 : c.side), py = pr.y + pf.oy * sc * squash;
        x.drawImage(spr, px - r, py - r * squash, r * 2, r * 2 * squash);
      }
    }
    x.globalAlpha = 1;
  }

  /* contrail: scia che esce dal motore verso poppa */
  function drawContrail(x, cam, S) {
    if (S.alt < 26000 || E.weather === 'storm' || E.inCloud > 0.4) return;
    var a = clamp((S.alt - 26000) / 5000, 0, 1) * (0.55 + E.pal.amb * 0.35);
    var w = cam.w, h = cam.h;
    var ex = w * 0.86, ey = h * 0.985 + (S.wingFlex || 0) * 0.6;
    x.save();
    for (var i = 0; i < 3; i++) {
      var g = x.createLinearGradient(ex, ey, -w * 0.1, ey - h * 0.07);
      var c = mix([255, 255, 255], E.pal.cloudLit, 0.5);
      g.addColorStop(0, rgb(c, 0)); g.addColorStop(0.08, rgb(c, a * 0.5)); g.addColorStop(1, rgb(c, a * 0.08));
      x.strokeStyle = g;
      x.lineWidth = (3 + i * 6) * cam.dpr;
      x.globalAlpha = 0.6 / (i + 1);
      x.beginPath(); x.moveTo(ex, ey);
      for (var t = 0; t <= 1.0001; t += 0.1) {
        var px = lerp(ex, -w * 0.1, t), py = lerp(ey, ey - h * 0.07, t) + Math.sin(t * 9 + E.t * 1.4) * t * 4 * cam.dpr;
        x.lineTo(px, py);
      }
      x.stroke();
    }
    x.restore();
  }

  /* fulmine con bagliore volumetrico */
  function drawLightning(x, cam) {
    if (E.flash <= 0.02) return;
    var w = cam.w, h = cam.h;
    x.save();
    x.globalCompositeOperation = 'lighter';
    var bx = E.bolt ? E.bolt.pts[0][0] * w : w * 0.5;
    var g = x.createRadialGradient(bx, h * 0.3, 0, bx, h * 0.3, h * 1.1);
    g.addColorStop(0, 'rgba(210,220,255,' + (0.55 * E.flash).toFixed(3) + ')');
    g.addColorStop(0.5, 'rgba(160,170,255,' + (0.18 * E.flash).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(160,170,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    if (E.bolt && E.flash > 0.35 && E.bolt.dist < 0.6) {
      [E.bolt.pts, E.bolt.branch].forEach(function (pts, bi) {
        [[10, 0.12], [4, 0.35], [1.6, 1]].forEach(function (pass) {
          x.strokeStyle = 'rgba(' + (pass[1] < 1 ? '170,190,255,' : '240,244,255,') + (E.flash * pass[1]).toFixed(3) + ')';
          x.lineWidth = pass[0] * (bi ? 0.5 : 1) * cam.dpr;
          x.lineJoin = 'round';
          x.beginPath();
          pts.forEach(function (pt, i) { var px = pt[0] * w, py = pt[1] * cam.hy; if (i) x.lineTo(px, py); else x.moveTo(px, py); });
          x.stroke();
        });
      });
    }
    x.restore();
  }

  /* ------------------------------------------------------------------
     AEREO VISTO DALLE TELECAMERE
     ------------------------------------------------------------------ */
  function hullColors() {
    var p = E.pal;
    var lit = mix([236, 240, 245], p.sun, 0.12);
    return {
      top: mix(mix(lit, [30, 34, 44], 1 - p.amb), p.cloudLit, 0.05),
      side: mix(mix([180, 188, 198], [18, 20, 28], 1 - p.amb), p.hor, 0.05),
      dark: mix([70, 76, 88], [8, 9, 12], 1 - p.amb)
    };
  }
  function navLights(x, pts, cam) {
    var strobe = (E.t % 1.6) < 0.07 || ((E.t % 1.6) > 0.16 && (E.t % 1.6) < 0.22);
    var beacon = (E.t % 1.1) < 0.12;
    x.save(); x.globalCompositeOperation = 'lighter';
    pts.forEach(function (pt) {
      var on = pt.k === 'strobe' ? strobe : pt.k === 'beacon' ? beacon : true;
      if (!on) return;
      var col = pt.k === 'red' || pt.k === 'beacon' ? [255, 50, 40] : pt.k === 'green' ? [60, 255, 120] : [255, 255, 255];
      var r = (pt.k === 'strobe' ? 26 : 10) * cam.dpr * (0.5 + (1 - E.pal.amb) * 0.8);
      var g = x.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, r);
      g.addColorStop(0, rgb(col, 1)); g.addColorStop(0.2, rgb(col, 0.5)); g.addColorStop(1, rgb(col, 0));
      x.fillStyle = g; x.beginPath(); x.arc(pt.x, pt.y, r, 0, TAU); x.fill();
    });
    x.restore();
  }
  function drawTailAircraft(x, cam, S) {
    var w = cam.w, h = cam.h, cx = w / 2, C = hullColors();
    var flex = (S.wingFlex || 0) * h * 0.012;
    var wy = h * 0.74;
    function wing(sgn) {
      var rootF = [cx + sgn * w * 0.07, wy - h * 0.02], rootA = [cx + sgn * w * 0.07, wy + h * 0.07];
      var tipF = [cx + sgn * w * 0.64, wy + h * 0.1 - flex], tipA = [cx + sgn * w * 0.66, wy + h * 0.13 - flex];
      var g = x.createLinearGradient(0, wy - h * 0.03, 0, wy + h * 0.14);
      g.addColorStop(0, rgb(C.top)); g.addColorStop(1, rgb(C.side));
      x.fillStyle = g;
      x.beginPath(); x.moveTo(rootF[0], rootF[1]); x.lineTo(tipF[0], tipF[1]); x.lineTo(tipA[0], tipA[1]); x.lineTo(rootA[0], rootA[1]); x.closePath(); x.fill();
      /* flap */
      var fl = (S.flap || 0);
      x.fillStyle = rgb(C.dark, 0.6 + fl * 0.3);
      x.beginPath(); x.moveTo(rootA[0], rootA[1]); x.lineTo(lerp(rootA[0], tipA[0], 0.55), lerp(rootA[1], tipA[1], 0.55));
      x.lineTo(lerp(rootA[0], tipA[0], 0.55), lerp(rootA[1], tipA[1], 0.55) + h * 0.012 * (1 + fl * 2)); x.lineTo(rootA[0], rootA[1] + h * 0.012 * (1 + fl * 2)); x.closePath(); x.fill();
      /* winglet */
      x.fillStyle = rgb(mix([30, 60, 110], [6, 10, 20], 1 - E.pal.amb));
      x.beginPath(); x.moveTo(tipF[0], tipF[1]); x.lineTo(tipF[0] + sgn * w * 0.01, tipF[1] - h * 0.07); x.lineTo(tipA[0] + sgn * w * 0.012, tipA[1] - h * 0.06); x.lineTo(tipA[0], tipA[1]); x.closePath(); x.fill();
      /* motore */
      var ex = cx + sgn * w * 0.21, ey = wy + h * 0.1;
      x.fillStyle = rgb(C.side); x.beginPath(); x.ellipse(ex, ey, w * 0.045, h * 0.05, 0, 0, TAU); x.fill();
      x.fillStyle = rgb(C.dark); x.beginPath(); x.ellipse(ex, ey + h * 0.005, w * 0.026, h * 0.03, 0, 0, TAU); x.fill();
      return { tip: [tipF[0] + sgn * w * 0.005, tipF[1] - h * 0.01] };
    }
    var L = wing(-1), Rr = wing(1);
    /* fusoliera vista da dietro verso il muso */
    var g = x.createLinearGradient(cx - w * 0.12, 0, cx + w * 0.12, 0);
    g.addColorStop(0, rgb(C.side)); g.addColorStop(0.45, rgb(C.top)); g.addColorStop(1, rgb(C.side));
    x.fillStyle = g;
    x.beginPath(); x.moveTo(cx - w * 0.16, h); x.quadraticCurveTo(cx - w * 0.1, h * 0.7, cx - w * 0.012, cam.hy + h * 0.06);
    x.quadraticCurveTo(cx, cam.hy + h * 0.045, cx + w * 0.012, cam.hy + h * 0.06); x.quadraticCurveTo(cx + w * 0.1, h * 0.7, cx + w * 0.16, h); x.closePath(); x.fill();
    x.fillStyle = 'rgba(245,122,31,.9)';
    x.fillRect(cx - w * 0.004, h * 0.6, w * 0.008, h * 0.4);
    navLights(x, [{ x: L.tip[0], y: L.tip[1], k: 'red' }, { x: Rr.tip[0], y: Rr.tip[1], k: 'green' }, { x: L.tip[0], y: L.tip[1] + 4, k: 'strobe' }, { x: Rr.tip[0], y: Rr.tip[1] + 4, k: 'strobe' }, { x: cx, y: h * 0.78, k: 'beacon' }], cam);
  }

  /* ------------------------------------------------------------------
     PIOGGIA SUL VETRO DEL FINESTRINO
     ------------------------------------------------------------------ */
  function RainLayer() { this.drops = []; this.acc = 0; }
  RainLayer.prototype.draw = function (x, w, h, dpr, S, dt) {
    x.clearRect(0, 0, w, h);
    var I = E.rain;
    if (I < 0.02 && !this.drops.length) return;
    var speed = clamp(S.gs / 220, 0, 1);
    this.acc += dt * I * 60;
    while (this.acc > 1 && this.drops.length < 160) {
      this.acc -= 1;
      this.drops.push({ x: Math.random() * w, y: Math.random() * h, r: (0.8 + Math.random() * 2.6) * dpr, life: 1, run: Math.random() < 0.35 });
    }
    var vx = -speed * 260 * dpr, vy = (1 - speed) * 90 * dpr + 30 * dpr;
    var p = E.pal;
    var hi = mix(p.hor, [255, 255, 255], 0.45), lo = mix(p.zen, [0, 0, 0], 0.4);
    for (var i = this.drops.length - 1; i >= 0; i--) {
      var d = this.drops[i];
      if (d.run || speed > 0.4) {
        var k = d.run ? 1 : 0.6;
        d.px = d.x; d.py = d.y;
        d.x += vx * dt * k * (0.6 + d.r / (4 * dpr)); d.y += vy * dt * k;
        x.strokeStyle = rgb(hi, 0.18);
        x.lineWidth = d.r * 0.7;
        x.beginPath(); x.moveTo(d.px, d.py); x.lineTo(d.x - vx * 0.03, d.y - vy * 0.03); x.stroke();
      }
      d.life -= dt * (I < 0.05 ? 0.6 : 0.08);
      if (d.life <= 0 || d.x < -10 || d.y > h + 10) { this.drops.splice(i, 1); continue; }
      var a = clamp(d.life * 1.5, 0, 1);
      var g = x.createRadialGradient(d.x - d.r * 0.3, d.y - d.r * 0.35, d.r * 0.1, d.x, d.y, d.r);
      g.addColorStop(0, rgb(hi, 0.75 * a)); g.addColorStop(0.6, rgb(mix(hi, lo, 0.5), 0.35 * a)); g.addColorStop(1, rgb(lo, 0.55 * a));
      x.fillStyle = g; x.beginPath(); x.arc(d.x, d.y, d.r, 0, TAU); x.fill();
    }
  };

  /* ------------------------------------------------------------------
     VISTA DALL'ALTO (telecamera ventrale)
     ------------------------------------------------------------------ */
  function drawBelly(x, cam, S) {
    var p = E.pal, w = cam.w, h = cam.h;
    var altKm = Math.max(S.alt * FT_KM, 0.01);
    var scale = h / (altKm * 1.25 + 0.05);
    x.fillStyle = rgb(p.ground); x.fillRect(0, 0, w, h);
    var night = clamp((-p.sunElev - 2) / 10, 0, 1);
    GROUND.forEach(function (f) {
      var rel = wrap(f.x - S.distX);
      var lat = f.side * (f.d % 12) - 6 * f.side;
      var sx = w / 2 + lat * scale, sy = h / 2 - rel * scale;
      var rr = f.size * scale * 0.5;
      if (sx < -rr || sx > w + rr || sy < -rr || sy > h + rr) return;
      if (night < 0.8) {
        var col = f.type === 'lake' ? mix(p.hor, p.zen, 0.4) : f.type === 'forest' ? mix(f.col, [30, 50, 34], 0.55) : f.type === 'town' ? [130, 126, 122] : f.col;
        x.fillStyle = rgb(mix(col, p.ground, 0.3 + (1 - p.amb) * 0.6), 0.85);
        x.save(); x.translate(sx, sy); x.rotate((f.tw % 1) * 0.6);
        x.fillRect(-rr, -rr * f.depth * 0.6, rr * 2, rr * 2 * f.depth * 0.6); x.restore();
      }
      if (f.lights && night > 0.05) {
        f.lights.forEach(function (li) {
          x.fillStyle = 'rgba(255,214,150,' + (night * 0.9).toFixed(2) + ')';
          x.fillRect(sx + li.ox * scale, sy + li.od * scale, 1.5 * cam.dpr, 1.5 * cam.dpr);
        });
      }
    });
    if (S.rwyX != null && S.alt < 3000) {
      var r0 = S.rwyX - S.distX;
      x.fillStyle = rgb(mix([60, 62, 68], p.ground, 0.3));
      x.fillRect(w / 2 - 0.0225 * scale, h / 2 - (r0 + 3) * scale, 0.045 * scale, 3 * scale);
    }
    /* nuvole sotto la pancia */
    var sp = sprites();
    CLUSTERS.forEach(function (c) {
      var L = LAYERS[c.layer];
      if (L.alt > S.alt - 500 || c.layer === 'cir') return;
      var vis = clamp((E.cover[c.layer] - c.rank) * 5, 0, 1);
      if (vis <= 0) return;
      var dz = Math.max((S.alt - L.alt) * FT_KM, 0.3);
      var sc = h / (dz * 1.25);
      var rel = wrap(c.x - S.distX), lat = c.side * (c.d % 10) - 5 * c.side;
      var cx = w / 2 + lat * sc, cy = h / 2 - rel * sc;
      x.globalAlpha = vis * 0.92;
      c.puffs.forEach(function (pf) {
        var r = pf.r * sc;
        if (cx + pf.ox * sc + r < 0 || cx + pf.ox * sc - r > w) return;
        x.drawImage(sp.below, cx + pf.ox * sc - r, cy + pf.oy * sc * 0.6 - r, r * 2, r * 2);
      });
    });
    x.globalAlpha = 1;
    if (E.inCloud > 0.02) { x.fillStyle = rgb(mix(p.cloudLit, p.cloudSh, 0.35), E.inCloud * 0.9); x.fillRect(0, 0, w, h); }
    /* carrello */
    if (S.gear > 0.05) {
      var gy = h * (1.02 - 0.22 * S.gear), C = hullColors();
      [-1, 1].forEach(function (sg) {
        x.fillStyle = rgb(C.dark);
        x.fillRect(w / 2 + sg * w * 0.22 - w * 0.008, gy - h * 0.1, w * 0.016, h * 0.14);
        x.fillStyle = 'rgb(18,18,20)';
        x.beginPath(); x.ellipse(w / 2 + sg * w * 0.22, gy + h * 0.04, w * 0.05, h * 0.06, 0, 0, TAU); x.fill();
      });
    }
    var vg = x.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, h * 0.85);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.6)');
    x.fillStyle = vg; x.fillRect(0, 0, w, h);
  }

  /* ------------------------------------------------------------------
     VISTA DAL TERMINAL (schermata d'imbarco)
     ------------------------------------------------------------------ */
  function drawGateScene(x, cam) {
    var w = cam.w, h = cam.h, p = E.pal;
    cam.hy = h * 0.6;
    drawSky(x, cam, { alt: 0 });
    var gy = cam.hy;
    var tg = x.createLinearGradient(0, gy, 0, h);
    tg.addColorStop(0, rgb(mix(p.haze, [90, 94, 102], 0.6)));
    tg.addColorStop(1, rgb(mix([62, 64, 70], [10, 11, 14], 1 - p.amb)));
    x.fillStyle = tg; x.fillRect(0, gy, w, h - gy);
    x.strokeStyle = 'rgba(255,210,80,' + (0.5 + (1 - p.amb) * 0.2).toFixed(2) + ')';
    x.lineWidth = 2 * cam.dpr;
    x.beginPath(); x.moveTo(w * 0.05, h * 0.92); x.quadraticCurveTo(w * 0.45, h * 0.74, w * 1.05, h * 0.78); x.stroke();
    /* 787 parcheggiato con la coda AB */
    var C = hullColors(), s = w / 520, bx = w * 0.12, by = h * 0.66 + Math.sin(E.t * 0.6) * 0.3;
    x.save(); x.translate(bx, by); x.scale(s, s);
    x.fillStyle = rgb(C.dark);
    x.beginPath(); x.ellipse(150, 40, 20, 9, 0, 0, TAU); x.ellipse(250, 40, 20, 9, 0, 0, TAU); x.fill();
    var fg = x.createLinearGradient(0, -14, 0, 26);
    fg.addColorStop(0, rgb(C.top)); fg.addColorStop(1, rgb(C.side));
    x.fillStyle = fg;
    x.beginPath(); x.moveTo(-4, 8); x.quadraticCurveTo(-2, -12, 30, -14); x.lineTo(360, -14); x.quadraticCurveTo(392, -12, 404, -34); x.lineTo(420, -92); x.lineTo(440, -92); x.lineTo(432, -10); x.quadraticCurveTo(420, 18, 380, 22); x.lineTo(30, 24); x.quadraticCurveTo(-2, 22, -4, 8); x.closePath(); x.fill();
    x.fillStyle = '#F57A1F';
    x.beginPath(); x.moveTo(410, -36); x.lineTo(422, -88); x.lineTo(438, -88); x.lineTo(432, -36); x.closePath(); x.fill();
    x.save(); x.translate(416.5, -68); x.scale(0.185, 0.185); x.fillStyle = 'rgba(255,255,255,.95)'; x.fill(new Path2D('M2 90 L38.5 10 V38.6 L30.7 57 H38.5 V68 H26.03 L16.7 90 Z')); x.fill(new Path2D('M44 10 H67 A22.75 22.75 0 0 1 84 48.4 A23.75 23.75 0 0 1 72 90 H44 Z M57 23 V42.5 H67 A9.75 9.75 0 0 0 67 23 Z M57 55.5 V77 H72 A10.75 10.75 0 0 0 72 55.5 Z'), 'evenodd'); x.restore();
    x.fillStyle = rgb(mix([20, 28, 40], [255, 214, 150], (1 - p.amb) * 0.8), 0.85);
    for (var i = 0; i < 26; i++) x.fillRect(48 + i * 11.5, -5, 5, 5);
    x.fillStyle = 'rgba(20,30,46,.9)'; x.beginPath(); x.moveTo(6, -2); x.quadraticCurveTo(12, -10, 24, -10); x.lineTo(24, -2); x.closePath(); x.fill();
    var wg = x.createLinearGradient(0, 10, 0, 40);
    wg.addColorStop(0, rgb(C.side)); wg.addColorStop(1, rgb(C.dark));
    x.fillStyle = wg; x.beginPath(); x.moveTo(140, 16); x.lineTo(270, 16); x.lineTo(330, 34); x.lineTo(300, 36); x.closePath(); x.fill();
    x.fillStyle = 'rgb(24,24,26)'; x.fillRect(70, 24, 8, 18); x.fillRect(200, 24, 10, 18); x.fillRect(220, 24, 10, 18);
    x.restore();
    navLights(x, [{ x: bx + 210 * s, y: by - 16 * s, k: 'beacon' }], cam);
  }

  /* ------------------------------------------------------------------
     VISTA (oggetto restituito a main.js)
     ------------------------------------------------------------------ */
  function View(canvas, kind, opts) {
    this.c = canvas; this.x = canvas.getContext('2d'); this.kind = kind; this.opts = opts || {};
    this.dpr = 1; this.w = 0; this.h = 0;
    this.rain = this.opts.rainCanvas ? { c: this.opts.rainCanvas, x: this.opts.rainCanvas.getContext('2d'), layer: new RainLayer() } : null;
    this.resize();
  }
  View.prototype.resize = function () {
    var r = this.c.getBoundingClientRect();
    var maxDpr = this.opts.maxDpr || 1.75;
    this.dpr = Math.min(maxDpr, window.devicePixelRatio || 1);
    var W = Math.max(2, Math.round(r.width * this.dpr)), H = Math.max(2, Math.round(r.height * this.dpr));
    if (W !== this.c.width || H !== this.c.height) { this.c.width = W; this.c.height = H; }
    this.w = W; this.h = H;
    if (this.rain && (this.rain.c.width !== W || this.rain.c.height !== H)) { this.rain.c.width = W; this.rain.c.height = H; }
  };
  View.prototype.render = function (S, dt) {
    if (!this.w || !this.h) return;
    var x = this.x, w = this.w, h = this.h, kind = this.kind;
    var cam = { w: w, h: h, dpr: this.dpr, kind: 'side', F: h / 0.95, sunX: 0.3, moonX: 0.68 };
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';

    if (kind === 'gate') { drawGateScene(x, cam); return; }
    if (kind === 'belly') { drawBelly(x, cam, S); drawLightning(x, cam); return; }

    var altKm = S.alt * FT_KM;
    var dip = Math.sqrt(2 * Math.max(altKm, 0) / 6371);
    var roll, hy;
    if (kind === 'window') {
      cam.kind = 'side';
      hy = h * 0.5 + (S.bank || 0) * DEG * cam.F + dip * cam.F + (S.shakeY || 0) * this.dpr * 0.6;
      roll = (S.pitch || 0) * DEG * 0.9;
    } else {
      cam.kind = 'fwd';
      cam.F = h / (kind === 'tail' ? 1.0 : 0.85);
      cam.sunX = 0.72; cam.moonX = 0.3;
      hy = h * (kind === 'tail' ? 0.44 : 0.5) + (S.pitch || 0) * DEG * cam.F + dip * cam.F;
      roll = -(S.bank || 0) * DEG;
      if (kind === 'nose' && S.pilot) {          /* modalità pilotaggio: prua e spostamento laterale */
        cam.lat = S.latX || 0; cam.yawT = Math.tan((S.yaw || 0) * DEG);
        cam.sunX -= cam.yawT * cam.F / w; cam.moonX -= cam.yawT * cam.F / w;
      }
    }
    cam.hy = hy;
    x.save();
    x.translate(w / 2, h / 2); x.rotate(roll); x.translate(-w / 2, -h / 2);
    drawSky(x, cam, S);
    drawGround(x, cam, S);
    drawNearField(x, cam, S);
    drawClouds(x, cam, S);
    if (this.opts.overlay) this.opts.overlay(x, cam, S, project);
    if (E.inCloud > 0.02) {
      x.fillStyle = rgb(mix(E.pal.cloudLit, E.pal.cloudSh, 0.4), E.inCloud * 0.93);
      x.fillRect(-w, -h, w * 3, h * 3);
    }
    x.restore();
    if (kind === 'window') drawContrail(x, cam, S);
    drawLightning(x, cam);
    if (kind === 'tail') drawTailAircraft(x, cam, S);
    drawFlare(x, cam);
    if (this.rain) {
      this.rain.x.setTransform(1, 0, 0, 1, 0, 0);
      this.rain.layer.draw(this.rain.x, w, h, this.dpr, S, dt);
    }
  };

  /* ------------------------------------------------------------------
     MAPPA DELL'IFE (proiezione equirettangolare corretta per la latitudine)
     ------------------------------------------------------------------ */
  var SEA_W = [[43.3, 5.4], [43.1, 6.0], [43.5, 7.0], [43.7, 7.3], [43.8, 7.8], [44.1, 8.3], [44.4, 8.9], [44.3, 9.4], [44.1, 9.8], [43.9, 10.2], [43.5, 10.3], [43.1, 10.5], [42.9, 10.5], [42.6, 11.1], [42.4, 11.2], [42.1, 11.8], [41.7, 12.3], [41.4, 12.9], [41.2, 13.6], [40.9, 14.0], [40.8, 14.2], [40.6, 14.5], [40.6, 14.8], [40.3, 15.0], [40.0, 15.6], [39.5, 15.9], [39.0, 16.1], [38.6, 15.9], [38.2, 15.7], [38.1, 15.6], [36, 15.6], [36, 3], [43.3, 3]];
  var SEA_E = [[45.75, 13.6], [45.6, 13.1], [45.45, 12.35], [45.1, 12.3], [44.6, 12.3], [44.1, 12.6], [43.6, 13.5], [43.0, 13.9], [42.5, 14.2], [42.1, 14.7], [41.9, 15.4], [41.9, 16.2], [41.6, 15.9], [41.3, 16.4], [41.1, 16.9], [40.6, 18.0], [40.1, 18.5], [39.8, 18.4], [40.3, 17.6], [40.45, 17.2], [40.1, 16.7], [39.6, 16.6], [39.0, 17.1], [38.5, 16.5], [38.0, 16.1], [38.1, 15.6], [36, 15.6], [36, 22], [40.0, 22], [40.0, 19.8], [40.8, 19.4], [41.8, 19.5], [42.6, 18.1], [43.0, 17.4], [43.5, 16.4], [44.0, 15.3], [44.6, 14.9], [45.2, 14.4], [45.3, 13.9], [44.8, 13.9], [45.1, 13.6], [45.5, 13.5]];
  var ISLANDS = [
    [[43.0, 9.4], [42.6, 9.5], [42.0, 9.55], [41.4, 9.2], [41.6, 8.8], [42.0, 8.6], [42.4, 8.6], [42.8, 9.3]],
    [[41.25, 9.2], [41.0, 9.6], [40.5, 9.8], [39.9, 9.7], [39.2, 9.6], [38.9, 8.6], [39.3, 8.4], [40.0, 8.4], [40.6, 8.2], [40.9, 8.3]],
    [[38.2, 12.4], [38.1, 13.4], [38.0, 14.5], [38.3, 15.6], [37.6, 15.2], [37.0, 15.3], [36.7, 15.1], [37.1, 14.3], [37.1, 13.0], [37.6, 12.5]],
    [[42.8, 10.1], [42.75, 10.45], [42.7, 10.1]]
  ];
  var CITIES = [['Milano', 45.46, 9.19], ['Venezia', 45.44, 12.33], ['Roma', 41.9, 12.5], ['Monaco', 48.14, 11.58], ['Vienna', 48.2, 16.37], ['Zurigo', 47.37, 8.54], ['Firenze', 43.77, 11.25], ['Bologna', 44.49, 11.34]];
  function drawMap(canvas, S, o) {
    o = o || {};
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var r = canvas.getBoundingClientRect();
    var W = Math.max(2, Math.round(r.width * dpr)), H = Math.max(2, Math.round(r.height * dpr));
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    var x = canvas.getContext('2d');
    var route = o.route, from = route.from, to = route.to;
    var latC = (from.lat + to.lat) / 2, lonC = (from.lon + to.lon) / 2, k = Math.cos(latC * DEG);
    var spanLat = o.mini ? 9 : 12;
    var scale = H / spanLat;
    if ((to.lon - from.lon) * k * scale > W * 0.8) scale = W * 0.8 / ((to.lon - from.lon) * k + 0.01);
    scale *= o.zoom || 1;
    function P(lat, lon) { return [W / 2 + (lon - lonC) * k * scale + (o.panX || 0) * dpr, H / 2 - (lat - latC) * scale + (o.panY || 0) * dpr]; }
    x.setTransform(1, 0, 0, 1, 0, 0);
    var night = E.pal.stars;
    x.fillStyle = night > 0.5 ? '#0e1a2a' : '#17293f'; x.fillRect(0, 0, W, H);
    function poly(pts, fill) {
      x.beginPath(); pts.forEach(function (pt, i) { var q = P(pt[0], pt[1]); if (i) x.lineTo(q[0], q[1]); else x.moveTo(q[0], q[1]); }); x.closePath();
      x.fillStyle = fill; x.fill();
    }
    poly(SEA_W, '#08131f'); poly(SEA_E, '#08131f');
    ISLANDS.forEach(function (is) { poly(is, night > 0.5 ? '#0e1a2a' : '#17293f'); });
    x.strokeStyle = 'rgba(120,170,230,.28)'; x.lineWidth = dpr;
    [SEA_W, SEA_E].concat(ISLANDS).forEach(function (pts) {
      x.beginPath(); pts.forEach(function (pt, i) { var q = P(pt[0], pt[1]); if (i) x.lineTo(q[0], q[1]); else x.moveTo(q[0], q[1]); }); x.stroke();
    });
    x.strokeStyle = 'rgba(88,180,255,.07)';
    for (var la = 30; la < 60; la += 2) { var a = P(la, 0), b = P(la, 30); x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); }
    for (var lo = 0; lo < 30; lo += 2) { var c = P(30, lo), d = P(60, lo); x.beginPath(); x.moveTo(c[0], c[1]); x.lineTo(d[0], d[1]); x.stroke(); }
    var fs = (o.mini ? 9 : 11) * dpr;
    x.font = '500 ' + fs + 'px "DM Sans",system-ui,sans-serif';
    if (!o.mini) {
      CITIES.forEach(function (ct) {
        var q = P(ct[1], ct[2]);
        x.fillStyle = 'rgba(160,190,220,.55)'; x.beginPath(); x.arc(q[0], q[1], 1.8 * dpr, 0, TAU); x.fill();
        x.fillText((window.T || String)(ct[0]), q[0] + 5 * dpr, q[1] + 3 * dpr);
      });
    }
    var A = P(from.lat, from.lon), B = P(to.lat, to.lon);
    var ctrl = [(A[0] + B[0]) / 2 - (B[1] - A[1]) * 0.12, (A[1] + B[1]) / 2 + (B[0] - A[0]) * 0.12];
    function along(t) { var u = 1 - t; return [u * u * A[0] + 2 * u * t * ctrl[0] + t * t * B[0], u * u * A[1] + 2 * u * t * ctrl[1] + t * t * B[1]]; }
    x.lineWidth = 2 * dpr; x.setLineDash([5 * dpr, 6 * dpr]); x.strokeStyle = 'rgba(200,220,255,.45)';
    x.beginPath(); x.moveTo(A[0], A[1]); x.quadraticCurveTo(ctrl[0], ctrl[1], B[0], B[1]); x.stroke();
    x.setLineDash([]);
    var prog = clamp(S.progress || 0, 0, 1);
    x.strokeStyle = '#F57A1F'; x.lineWidth = 3 * dpr; x.shadowColor = 'rgba(245,122,31,.6)'; x.shadowBlur = 8 * dpr;
    x.beginPath(); x.moveTo(A[0], A[1]);
    for (var t = 0; t <= prog + 0.0001; t += 0.02) { var q2 = along(Math.min(t, prog)); x.lineTo(q2[0], q2[1]); }
    x.stroke(); x.shadowBlur = 0;
    (o.legs || []).forEach(function (L) {
      var q = along(L.at), vis = o.visited && o.visited[L.id], sel = o.selected === L.id;
      x.fillStyle = vis ? '#F57A1F' : '#2b4664';
      x.strokeStyle = vis ? 'rgba(255,200,150,.9)' : 'rgba(120,150,190,.7)'; x.lineWidth = 1.5 * dpr;
      var rr = (sel ? 6 : 4) * dpr;
      x.beginPath(); x.moveTo(q[0], q[1] - rr); x.lineTo(q[0] + rr, q[1]); x.lineTo(q[0], q[1] + rr); x.lineTo(q[0] - rr, q[1]); x.closePath(); x.fill(); x.stroke();
      if (!o.mini) { x.fillStyle = vis ? '#ffd2ae' : 'rgba(140,170,200,.7)'; x.fillText(L.wp, q[0] + 9 * dpr, q[1] - 6 * dpr); }
    });
    [[A, from.code], [B, to.code]].forEach(function (e) {
      x.fillStyle = '#fff'; x.beginPath(); x.arc(e[0][0], e[0][1], 4 * dpr, 0, TAU); x.fill();
      x.font = '600 ' + (fs * 1.1) + 'px "DM Sans",system-ui,sans-serif'; x.fillText(e[1], e[0][0] + 7 * dpr, e[0][1] + 14 * dpr);
    });
    var pq = along(prog), pn = along(Math.min(1, prog + 0.01)), ang = Math.atan2(pn[1] - pq[1], pn[0] - pq[0]);
    x.save(); x.translate(pq[0], pq[1]); x.rotate(ang + Math.PI / 2);
    var ps = (o.mini ? 7 : 10) * dpr;
    x.fillStyle = '#fff'; x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = 6 * dpr;
    x.beginPath(); x.moveTo(0, -ps * 1.4); x.lineTo(ps * 0.2, -ps * 0.4); x.lineTo(ps * 1.3, ps * 0.3); x.lineTo(ps * 1.3, ps * 0.55); x.lineTo(ps * 0.2, ps * 0.25);
    x.lineTo(ps * 0.15, ps * 1.0); x.lineTo(ps * 0.5, ps * 1.3); x.lineTo(-ps * 0.5, ps * 1.3); x.lineTo(-ps * 0.15, ps * 1.0); x.lineTo(-ps * 0.2, ps * 0.25);
    x.lineTo(-ps * 1.3, ps * 0.55); x.lineTo(-ps * 1.3, ps * 0.3); x.lineTo(-ps * 0.2, -ps * 0.4); x.closePath(); x.fill();
    x.restore();
    if (o.mini) return;
    var tz = E.pal.sunElev;
    x.fillStyle = 'rgba(160,190,220,.6)';
    x.fillText((window.T || String)(tz < -6 ? 'Notte sulla rotta' : tz < 12 ? 'Sole basso sull’orizzonte' : 'Giorno sulla rotta'), 12 * dpr, H - 12 * dpr);
  }

  /* ------------------------------------------------------------------
     STRUMENTI DEL COCKPIT: PFD e ND
     ------------------------------------------------------------------ */
  function fitCanvas(canvas) {
    var dpr = Math.min(2, window.devicePixelRatio || 1), r = canvas.getBoundingClientRect();
    var W = Math.max(2, Math.round(r.width * dpr)), H = Math.max(2, Math.round(r.height * dpr));
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    var x = canvas.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0);
    return { x: x, W: W, H: H, dpr: dpr };
  }
  function drawPFD(canvas, S) {
    var c = fitCanvas(canvas), x = c.x, W = c.W, H = c.H, d = c.dpr;
    x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
    var cx = W * 0.5, cy = H * 0.52, R = Math.min(W * 0.26, H * 0.36);
    var ppd = R / 20;
    x.save();
    x.beginPath(); x.rect(cx - R, cy - R, R * 2, R * 2); x.clip();
    x.translate(cx, cy); x.rotate(-(S.bank || 0) * DEG); x.translate(0, (S.pitch || 0) * ppd);
    x.fillStyle = '#1f78d1'; x.fillRect(-R * 3, -R * 6, R * 6, R * 6);
    x.fillStyle = '#7a4a22'; x.fillRect(-R * 3, 0, R * 6, R * 6);
    x.strokeStyle = '#fff'; x.lineWidth = 1.5 * d;
    x.beginPath(); x.moveTo(-R * 3, 0); x.lineTo(R * 3, 0); x.stroke();
    x.font = '500 ' + 10 * d + 'px "DM Sans",system-ui,sans-serif'; x.fillStyle = '#fff';
    for (var pp = -30; pp <= 30; pp += 5) {
      if (!pp) continue;
      var y = -pp * ppd, len = pp % 10 === 0 ? R * 0.4 : R * 0.2;
      x.beginPath(); x.moveTo(-len, y); x.lineTo(len, y); x.stroke();
      if (pp % 10 === 0) x.fillText(Math.abs(pp), len + 4 * d, y + 4 * d);
    }
    x.restore();
    x.strokeStyle = '#ffd84a'; x.lineWidth = 4 * d;
    x.beginPath(); x.moveTo(cx - R * 0.6, cy); x.lineTo(cx - R * 0.2, cy); x.lineTo(cx - R * 0.2, cy + R * 0.08); x.stroke();
    x.beginPath(); x.moveTo(cx + R * 0.6, cy); x.lineTo(cx + R * 0.2, cy); x.lineTo(cx + R * 0.2, cy + R * 0.08); x.stroke();
    x.fillStyle = '#ffd84a'; x.fillRect(cx - 3 * d, cy - 3 * d, 6 * d, 6 * d);
    function tape(xL, val, step, label, unitW) {
      var k = clamp(W / d / 260, 0.68, 1), tw = W * (k < 1 ? 0.185 : 0.14), th = R * 2; if (k < 1) xL = unitW ? W * 0.805 : W * 0.01;
      x.fillStyle = 'rgba(70,74,84,.85)'; x.fillRect(xL, cy - th / 2, tw, th);
      x.save(); x.beginPath(); x.rect(xL, cy - th / 2, tw, th); x.clip();
      x.fillStyle = '#fff'; x.strokeStyle = '#fff'; x.lineWidth = d;
      x.font = '500 ' + 11 * d * k + 'px "DM Sans",system-ui,sans-serif';
      var pxPer = th / (step * 8);
      var base = Math.floor(val / step) * step;
      for (var v = base - step * 5; v <= base + step * 5; v += step) {
        var yy = cy - (v - val) * pxPer;
        x.beginPath(); x.moveTo(xL + (unitW ? tw - 8 * d : 0), yy); x.lineTo(xL + (unitW ? tw : 8 * d), yy); x.stroke();
        if (v >= 0) x.fillText(String(v), xL + (unitW ? 4 * d : 12 * d) * k, yy + 4 * d * k);
      }
      x.restore();
      x.fillStyle = '#000'; x.strokeStyle = '#fff'; x.lineWidth = 1.5 * d;
      x.fillRect(xL - 2 * d, cy - 13 * d, tw + 4 * d, 26 * d); x.strokeRect(xL - 2 * d, cy - 13 * d, tw + 4 * d, 26 * d);
      x.fillStyle = '#3ee07a'; x.font = '600 ' + 14 * d * k + 'px "DM Sans",system-ui,sans-serif';
      x.fillText(String(Math.round(val)), xL + (k < 1 ? 3 : 6) * d, cy + 5 * d);
      x.fillStyle = '#58b4ff'; x.font = '500 ' + 10 * d + 'px "DM Sans",system-ui,sans-serif';
      x.fillText(label, xL + 4 * d, cy - th / 2 - 6 * d);
    }
    tape(W * 0.04, S.gs || 0, 20, 'KT', false);
    tape(W * 0.82, S.alt || 0, 500, 'FT', true);
    x.fillStyle = '#3ee07a'; x.font = '600 ' + 11 * d + 'px "DM Sans",system-ui,sans-serif';
    var fma = S.fma ? S.fma : S.onGround ? ['THR REF', 'TO/GA', 'TO/GA'] : S.sub === 'approach' || S.sub === 'flare' ? ['SPD', 'G/S', 'LOC'] : ['SPD', 'VNAV PTH', 'LNAV'];
    fma.forEach(function (t, i) { x.fillText(t, W * (0.22 + i * 0.2), 18 * d); });
    x.fillStyle = 'rgba(70,74,84,.85)'; x.fillRect(cx - R, H - 26 * d, R * 2, 22 * d);
    x.fillStyle = '#fff'; x.fillText('HDG ' + ('00' + Math.round(S.hdg == null ? 312 : S.hdg)).slice(-3) + '°   M ' + ((S.gs || 0) / 573).toFixed(3), cx - R * 0.8, H - 10 * d);
  }
  /* scostamento dal sentiero di discesa (ILS) e velocità consigliata sul PFD */
  function drawILS(canvas, o) {
    var x = canvas.getContext('2d'), W = canvas.width, H = canvas.height, d = Math.min(2, window.devicePixelRatio || 1);
    var cx = W * 0.5, cy = H * 0.52, R = Math.min(W * 0.26, H * 0.36);
    if (o.spd) { x.fillStyle = '#ff7be0'; x.font = '600 ' + 11 * d + 'px "DM Sans",system-ui,sans-serif'; x.fillText(String(o.spd), W * 0.04 + 4 * d, cy + R + 13 * d); }
    if (o.loc == null) return;
    x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = 1.3 * d; x.fillStyle = '#ff4fd8';
    function scale(px, py, hor, v) {
      for (var i = -2; i <= 2; i++) { if (!i) continue; x.beginPath(); x.arc(px + (hor ? i * R * 0.35 : 0), py + (hor ? 0 : i * R * 0.35), 2.2 * d, 0, TAU); x.stroke(); }
      x.beginPath(); if (hor) { x.moveTo(px, py - 5 * d); x.lineTo(px, py + 5 * d); } else { x.moveTo(px - 5 * d, py); x.lineTo(px + 5 * d, py); } x.stroke();
      var k = clamp(v, -2.4, 2.4) * R * 0.35, a = px + (hor ? k : 0), b = py + (hor ? 0 : k), z = 6 * d;
      x.beginPath(); x.moveTo(a, b - z); x.lineTo(a + z, b); x.lineTo(a, b + z); x.lineTo(a - z, b); x.closePath(); x.fill();
    }
    scale(cx, cy + R - 9 * d, true, o.loc); scale(cx + R - 9 * d, cy, false, o.gs);
  }
  function drawND(canvas, S, legs) {
    var c = fitCanvas(canvas), x = c.x, W = c.W, H = c.H, d = c.dpr;
    x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
    var cx = W / 2, cy = H * 0.88, R = Math.min(W * 0.46, H * 0.78);
    x.strokeStyle = '#fff'; x.lineWidth = 1.2 * d;
    x.beginPath(); x.arc(cx, cy, R, Math.PI * 1.18, Math.PI * 1.82); x.stroke();
    x.strokeStyle = 'rgba(255,255,255,.35)'; x.setLineDash([3 * d, 5 * d]);
    x.beginPath(); x.arc(cx, cy, R / 2, Math.PI * 1.18, Math.PI * 1.82); x.stroke(); x.setLineDash([]);
    x.font = '500 ' + 10 * d + 'px "DM Sans",system-ui,sans-serif'; x.fillStyle = '#fff';
    for (var hdg = 270; hdg <= 360; hdg += 10) {
      var a = (hdg - 312) * DEG - Math.PI / 2;
      var x1 = cx + Math.cos(a) * R, y1 = cy + Math.sin(a) * R;
      x.beginPath(); x.moveTo(x1, y1); x.lineTo(cx + Math.cos(a) * (R - 8 * d), cy + Math.sin(a) * (R - 8 * d)); x.stroke();
      if (hdg % 30 === 0) x.fillText(String(hdg / 10), x1 - 6 * d, y1 - 6 * d);
    }
    var prog = S.progress || 0;
    var rangeP = 0.35;
    x.strokeStyle = '#ff4fd8'; x.lineWidth = 2 * d; x.fillStyle = '#ff4fd8';
    x.beginPath(); x.moveTo(cx, cy);
    var pts = (legs || []).filter(function (L) { return L.at > prog; }).concat([{ wp: (window.T || String)('TUO'), at: 1 }]);
    pts.forEach(function (L, i) {
      var dy = (L.at - prog) / rangeP * R, dx = Math.sin(i * 1.7) * R * 0.08;
      x.lineTo(cx + dx, cy - dy);
    });
    x.stroke();
    pts.forEach(function (L, i) {
      var dy = (L.at - prog) / rangeP * R, dx = Math.sin(i * 1.7) * R * 0.08;
      if (dy > R * 1.05) return;
      x.save(); x.translate(cx + dx, cy - dy); x.rotate(Math.PI / 4); x.strokeRect(-4 * d, -4 * d, 8 * d, 8 * d); x.restore();
      x.fillText(L.wp, cx + dx + 9 * d, cy - dy + 4 * d);
    });
    x.fillStyle = '#fff';
    x.beginPath(); x.moveTo(cx, cy - 10 * d); x.lineTo(cx + 7 * d, cy + 8 * d); x.lineTo(cx - 7 * d, cy + 8 * d); x.closePath(); x.fill();
    x.fillStyle = '#3ee07a'; x.font = '600 ' + 11 * d + 'px "DM Sans",system-ui,sans-serif';
    x.fillText('GS ' + Math.round(S.gs || 0) + '  TAS ' + Math.round((S.gs || 0) * 1.02), 10 * d, 18 * d);
    x.fillStyle = '#58b4ff'; x.fillText('TRK 312 MAG', W - 110 * d, 18 * d);
  }

  window.SkyEngine = {
    view: function (canvas, kind, opts) { return new View(canvas, kind, opts); },
    update: update,
    setTime: setTime,
    setWeather: setWeather,
    lightning: lightning,
    drawMap: drawMap,
    drawPFD: drawPFD,
    drawND: drawND,
    drawILS: drawILS,
    fit: fitCanvas,
    state: E,
    palettes: PAL
  };
})();
