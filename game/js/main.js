/* =====================================================================
   VOLO AB2026 · main.js
   Logica di gioco, simulazione del volo, parallasse 3D, luci dinamiche,
   interazioni (tendina, tavolino, IFE, PSU, oggetti), timbri, quiz,
   dialoghi, salvataggio in localStorage e finale nel cockpit.
   Dipende da: story-data.js (STORY), audio.js (CabinAudio),
               sky-engine.js (SkyEngine)
   ===================================================================== */
(function () {
  'use strict';

  var T = window.T || function (s) { return s; };
  if (window.I18N && window.STORY && !window.STORY.__i18n) { window.I18N.deep(window.STORY); window.STORY.__i18n = true; }
  var ST = window.STORY, AU = window.CabinAudio, SKY = window.SkyEngine;
  if (!ST || !SKY) return;
  var K = ST.KNOWLEDGE;
  var doc = document, body = doc.body;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mobileMQ = window.matchMedia('(max-width: 860px)');

  function $(id) { return doc.getElementById(id); }
  function qsa(sel, root) { return [].slice.call((root || doc).querySelectorAll(sel)); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function approach(v, target, rate) { return v < target ? Math.min(target, v + rate) : Math.max(target, v - rate); }
  function count(o) { return Object.keys(o || {}).filter(function (k) { return o[k] && k.charAt(0) !== '_'; }).length; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmt(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  var sfx = AU ? AU.sfx : new Proxy({}, { get: function () { return function () {}; } });

  /* =================================================================
     SALVATAGGIO
     ================================================================= */
  var KEY = ST.meta.saveKey;
  function blank(settings) {
    return {
      v: ST.meta.saveVersion, stamps: {}, items: {}, legs: {}, crew: {}, quiz: {}, quizDone: false,
      night: false, nightIdx: 0, doorOpen: false, cockpit: false, playMs: 0, callIdx: 0, bagSeen: {}, stars: 0, flights: 0, paper: 0,
      settings: settings || { sound: true, auto: true, time: 'day', weather: 'clear' }
    };
  }
  function load() {
    try {
      var raw = JSON.parse(localStorage.getItem(KEY));
      if (raw && raw.v === ST.meta.saveVersion) {
        var b = blank();
        Object.keys(b).forEach(function (k) { if (raw[k] == null) raw[k] = b[k]; });
        raw.settings = Object.assign(b.settings, raw.settings || {});
        return raw;
      }
    } catch (e) { /* salvataggio illeggibile: si riparte */ }
    return blank();
  }
  var G = load();
  var saveTimer = 0;
  function save() { clearTimeout(saveTimer); saveTimer = setTimeout(saveNow, 250); }
  function saveNow() { try { localStorage.setItem(KEY, JSON.stringify(G)); } catch (e) { /* spazio pieno o navigazione privata */ } }

  /* =================================================================
     CONOSCENZA
     ================================================================= */
  var ANEDDOTI = ST.crew.topics.filter(function (t) { return /^aneddoto/.test(t.id); }).map(function (t) { return t.id; });
  function knowledge(g) {
    g = g || G;
    var n = count(g.items) * K.item + count(g.legs) * K.leg + count(g.quiz) * K.quizAnswer +
      ANEDDOTI.filter(function (id) { return g.crew[id]; }).length * K.crewTopic + (g.night ? K.night : 0);
    return Math.min(100, Math.round(n));
  }
  var lastK = knowledge();

  /* =================================================================
     STATO DEL VOLO
     ================================================================= */
  var CRUISE = ST.route.cruiseAltFt;
  var TS = 3;                                  // accelerazione visiva dello scorrimento del paesaggio
  var S = {
    alt: 0, gs: 0, pitch: 0, bank: 0, vs: 0, n1: 0.12, onGround: true, reverse: false,
    phase: 'gate', sub: 'gate', progress: 0, distX: 0, flap: 0, gear: 1, spoiler: 0,
    turb: 0, turbTarget: 0, turbDur: 0, wingFlex: 0, rwyX: null, shakeY: 0, timer: 0,
    turbClock: 70, cruiseAnnounced: false, flapsSet: 0
  };
  var screen = 'gate';
  var shade = 0;

  var PHASE_OF = { gate: 'gate', arrived: 'gate', taxi: 'takeoff', roll: 'takeoff', rotate: 'takeoff', climb: 'takeoff',
    cruise: 'cruise', turb: 'turbulence', descent: 'landing', approach: 'landing', flare: 'landing', rollout: 'landing', taxiIn: 'landing' };
  var LABEL = { gate: 'GATE', arrived: T('ARRIVO'), taxi: T('RULLAGGIO'), roll: T('CORSA DI DECOLLO'), rotate: T('ROTAZIONE'), climb: T('SALITA'),
    cruise: T('CROCIERA'), turb: T('TURBOLENZA'), descent: T('DISCESA'), approach: T('AVVICINAMENTO'), flare: T('RICHIAMATA'), rollout: T('ATTERRATO'), taxiIn: T('RULLAGGIO') };
  var BELT_ON = { gate: 1, taxi: 1, roll: 1, rotate: 1, climb: 1, turb: 1, descent: 1, approach: 1, flare: 1, rollout: 1, taxiIn: 1 };

  function pa(key) {
    var txt = ST.announcements[key];
    if (!txt) return;
    if (AU) AU.announce();
    toast('📢', txt, 'pa');
  }

  function setSub(sub) {
    S.sub = sub; S.timer = 0;
    var ph = PHASE_OF[sub] || 'cruise';
    if (ph !== S.phase) {
      S.phase = ph;
      ['gate', 'takeoff', 'cruise', 'turbulence', 'landing'].forEach(function (p) { body.classList.toggle('phase-' + p, p === ph); });
    }
    body.classList.toggle('rolling', sub === 'roll' || sub === 'taxi');
  }

  function goAirborne(alt, gs) {
    S.onGround = false; S.alt = alt; S.gs = gs; S.gear = 0; S.flap = 0; S.pitch = 2; S.rwyX = null; S.reverse = false; S.spoiler = 0;
  }

  function setPhase(name, opt) {
    opt = opt || {};
    if (name === 'gate') {
      S.alt = 0; S.gs = 0; S.onGround = true; S.pitch = 0; S.gear = 1; S.flap = 0; S.spoiler = 0; S.reverse = false; S.rwyX = null;
      S.turbTarget = 0; S.progress = opt.keepProgress ? S.progress : 0;
      setSub('gate');
    } else if (name === 'takeoff') {
      if (!S.onGround) setPhase('gate');
      S.progress = 0;
      setSub('taxi');
      pa('takeoff');
    } else if (name === 'cruise') {
      if (S.onGround || S.alt < 9500 || PHASE_OF[S.sub] === 'landing') { goAirborne(opt.jump ? CRUISE : 10000, opt.jump ? 470 : 280); S.progress = Math.max(S.progress, 0.12); }
      S.turbTarget = 0;
      setSub('cruise');
    } else if (name === 'turbulence') {
      if (S.onGround || S.alt < 9500 || PHASE_OF[S.sub] === 'landing') { goAirborne(CRUISE, 470); S.progress = Math.max(S.progress, 0.2); }
      S.turbTarget = 0.45 + Math.random() * 0.5;
      S.turbDur = 14 + Math.random() * 8;
      setSub('turb');
      pa('turbulence');
    } else if (name === 'landing') {
      if (S.onGround) { goAirborne(12000, 290); S.progress = Math.max(S.progress, 0.85); }
      S.turbTarget = 0;
      setSub('descent');
      pa('descent');
    }
    updateSigns(true);
  }

  /* ---------- integrazione del volo (tempo di gioco accelerato) ---------- */
  function updateSim(dt) {
    S.timer += dt;
    var auto = G.settings.auto;
    var storm = SKY.state.weather === 'storm' && !S.onGround ? 0.22 : 0;
    switch (S.sub) {
      case 'gate':
      case 'arrived':
        S.gs = approach(S.gs, 0, 10 * dt); S.n1 = lerp(S.n1, 0.12, dt);
        if (auto && screen === 'cabin' && !anyOverlay() && !DLG.open) {
          if (S.sub === 'gate' && S.timer > 16) setPhase('takeoff');
          if (S.sub === 'arrived' && S.timer > 30 && knowledge() < 100) { setPhase('gate'); }
        }
        break;
      case 'taxi':
        S.gs = approach(S.gs, 16, 4 * dt); S.n1 = lerp(S.n1, 0.3, dt * 2); S.flap = approach(S.flap, 0.35, dt * 0.3);
        if (S.timer > 7) setSub('roll');
        break;
      case 'roll':
        S.n1 = lerp(S.n1, 1, dt * 1.5); S.gs += 9.5 * dt;
        if (S.gs >= 150) setSub('rotate');
        break;
      case 'rotate':
        S.n1 = 1; S.gs += 3 * dt; S.pitch = approach(S.pitch, 14, 4 * dt);
        if (S.pitch > 7) { S.onGround = false; S.alt += 30 * dt; }
        if (S.pitch >= 14) setSub('climb');
        break;
      case 'climb':
        S.n1 = lerp(S.n1, 0.95, dt); S.alt += 270 * dt; S.pitch = approach(S.pitch, 12, 2 * dt); S.gs = approach(S.gs, 260, 4 * dt);
        if (S.gear > 0 && S.alt > 400) { if (S.gear === 1) sfx.gear(false); S.gear = approach(S.gear, 0, dt * 0.5); }
        if (S.alt > 3000 && S.flap > 0) { if (S.flapsSet !== 1) { sfx.flaps(); S.flapsSet = 1; } S.flap = approach(S.flap, 0, dt * 0.2); }
        S.progress += dt * 0.0012;
        if (S.alt >= 10000) { setSub('cruise'); S.cruiseAnnounced = false; pa('climb'); updateSigns(); }
        break;
      case 'cruise':
      case 'turb':
        if (S.alt < CRUISE - 50) { S.alt = Math.min(CRUISE, S.alt + 260 * dt); S.pitch = approach(S.pitch, 6, 2 * dt); S.n1 = lerp(S.n1, 0.92, dt); }
        else {
          S.pitch = approach(S.pitch, 2.2, 1 * dt); S.n1 = lerp(S.n1, 0.78, dt * 0.5);
          if (!S.cruiseAnnounced) { S.cruiseAnnounced = true; pa('cruise'); }
        }
        S.gs = approach(S.gs, 480, 4 * dt);
        S.gear = approach(S.gear, 0, dt * 0.5); S.flap = approach(S.flap, 0, dt * 0.2);
        S.progress = Math.min(0.93, S.progress + dt / 330);
        S.bank = Math.sin(performance.now() / 9000) * 1.5;
        if (S.sub === 'turb') {
          if (S.timer > S.turbDur) { S.turbTarget = 0; setSub('cruise'); updateSigns(); }
        } else if (auto && S.alt >= CRUISE - 50 && knowledge() < 100) {
          S.turbClock -= dt;
          if (S.turbClock <= 0) { S.turbClock = 80 + Math.random() * 80; if (Math.random() < 0.6) setPhase('turbulence'); }
        }
        break;
      case 'descent':
        S.alt = Math.max(3200, S.alt - 320 * dt); S.pitch = approach(S.pitch, -1.5, dt); S.gs = approach(S.gs, 250, 5 * dt);
        S.n1 = lerp(S.n1, 0.42, dt); S.spoiler = S.timer < 6 ? 0.4 : 0; S.bank = approach(S.bank, 0, dt);
        if (S.alt < 7000) S.flap = approach(S.flap, 0.25, dt * 0.15);
        S.progress = lerp(S.progress, 0.97, dt * 0.08);
        if (S.alt <= 3200) setSub('approach');
        break;
      case 'approach':
        S.alt = Math.max(50, S.alt - 80 * dt); S.pitch = approach(S.pitch, 3, dt); S.gs = approach(S.gs, 148, 3 * dt);
        S.n1 = lerp(S.n1, 0.55, dt); S.flap = approach(S.flap, 1, dt * 0.15);
        if (S.flapsSet !== 2) { sfx.flaps(); S.flapsSet = 2; }
        if (S.alt < 2200 && S.gear < 1) { if (S.gear === 0) sfx.gear(true); S.gear = approach(S.gear, 1, dt * 0.5); }
        if (S.alt > 400 || S.rwyX == null) S.rwyX = S.distX + ((S.alt - 50) / 80 + 3) * S.gs * 0.000514 * TS;
        S.progress = lerp(S.progress, 0.995, dt * 0.08);
        if (S.alt <= 50) setSub('flare');
        break;
      case 'flare':
        S.alt = Math.max(0, S.alt - 12 * dt); S.pitch = approach(S.pitch, 5, 2 * dt); S.n1 = lerp(S.n1, 0.25, dt * 2); S.gs = approach(S.gs, 140, 2 * dt);
        if (S.alt <= 0) {
          S.onGround = true; S.alt = 0; S.spoiler = 1; S.reverse = true;
          sfx.touchdown(); SH.v += 260; SH.wv += 10;
          setSub('rollout');
        }
        break;
      case 'rollout':
        S.pitch = approach(S.pitch, 0, 3 * dt); S.gs = Math.max(20, S.gs - 7 * dt);
        S.n1 = lerp(S.n1, S.gs > 70 ? 0.85 : 0.2, dt * 2);
        if (S.gs < 70) S.reverse = false;
        if (S.gs <= 22) { S.spoiler = 0; setSub('taxiIn'); }
        break;
      case 'taxiIn':
        S.gs = approach(S.gs, 14, 3 * dt); S.flap = approach(S.flap, 0, dt * 0.3); S.n1 = lerp(S.n1, 0.25, dt);
        if (S.timer > 7) arrive();
        break;
    }
    if (S.sub !== 'cruise' && S.sub !== 'turb') S.bank = approach(S.bank, 0, dt * 2);
    S.turb = lerp(S.turb, Math.max(S.turbTarget, storm), dt * 0.8);
    S.distX += S.gs * 0.000514 * TS * dt;
    if (S.distX > 1e6) S.distX = 0;
  }

  function arrive() {
    S.progress = 1; S.gs = 0; S.reverse = false; S.rwyX = null;
    setSub('arrived');
    pa('landing');
    setTimeout(function () { updateSigns(); }, 3000);
    if (knowledge() >= 100 && !G.doorOpen) setTimeout(unlockDoor, 1000);
  }

  /* ---------- segnali cinture ---------- */
  var beltOn = null;
  function updateSigns(silent) {
    var on = !!BELT_ON[S.sub] && !(S.sub === 'climb' && S.alt >= 10000);
    if (S.sub === 'arrived') on = S.timer < 3;
    var el = $('signBelt');
    if (on !== beltOn) {
      el.classList.toggle('on', on);
      if (beltOn !== null && !silent && screen === 'cabin') {
        sfx.seatbelt();
        el.classList.remove('blink'); void el.offsetWidth; el.classList.add('blink');
      }
      beltOn = on;
    }
  }

  /* =================================================================
     VIBRAZIONI E FLESSIONE DELL'ALA (molle accoppiate)
     ================================================================= */
  var SH = { y: 0, v: 0, x: 0, xv: 0, r: 0, w: 0, wv: 0, next: 0.5 };
  var shakeEl = $('cabinShake'), wingFlexEl = doc.querySelector('.wing-flex');
  function updateShake(dt) {
    var t = S.turb;
    SH.next -= dt;
    if (t > 0.04 && SH.next <= 0) {
      var imp = (0.3 + Math.random() * 0.7) * t;
      var dir = Math.random() < 0.55 ? 1 : -1;
      SH.v += dir * imp * 260; SH.xv += (Math.random() - 0.5) * imp * 90; SH.wv += dir * imp * 34;
      if (imp > 0.14) sfx.bump(imp);
      SH.next = 0.22 + Math.random() * (1.7 - t * 1.2);
    }
    if (S.onGround && S.gs > 4) {
      var rough = S.gs / 160;
      SH.v += (Math.random() - 0.5) * rough * 70; SH.wv += (Math.random() - 0.5) * rough * 6;
    }
    SH.v += (-140 * SH.y - 11 * SH.v) * dt; SH.y += SH.v * dt;
    SH.xv += (-90 * SH.x - 10 * SH.xv) * dt; SH.x += SH.xv * dt;
    SH.wv += (-38 * SH.w - 2.6 * SH.wv - SH.v * 0.04) * dt; SH.w += SH.wv * dt;
    var k = reduce ? 0 : 1;
    var ty = clamp(SH.y * 0.06, -14, 14) * k, tx = clamp(SH.x * 0.05, -8, 8) * k, rot = clamp(SH.y * 0.0015 + SH.x * 0.001, -0.6, 0.6) * k;
    shakeEl.style.transform = 'translate3d(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px,0) rotate(' + rot.toFixed(3) + 'deg)';
    var lift = S.onGround ? 0 : 0.9;
    S.wingFlex = lift + clamp(SH.w * 0.12, -4, 4) * (reduce ? 0.2 : 1);
    if (wingFlexEl) wingFlexEl.style.transform = 'rotate(' + S.wingFlex.toFixed(3) + 'deg)';
    S.shakeY = ty;
    body.classList.toggle('turb-light', t > 0.12 && t <= 0.55);
    body.classList.toggle('turb-strong', t > 0.55);
  }

  /* =================================================================
     PARALLASSE 3D (mouse o giroscopio)
     ================================================================= */
  var PX = { tx: 0, ty: 0, x: 0, y: 0 };
  var scene = $('cabinScene');
  window.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    PX.tx = (e.clientX / window.innerWidth - 0.5) * 2;
    PX.ty = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });
  window.addEventListener('deviceorientation', function (e) {
    if (e.gamma == null) return;
    PX.tx = clamp(e.gamma / 25, -1, 1);
    PX.ty = clamp((e.beta - 45) / 25, -1, 1);
  });
  var lastPitch = 0;
  function updateParallax(dt) {
    if (reduce) return;
    PX.x += (PX.tx - PX.x) * Math.min(1, dt * 4);
    PX.y += (PX.ty - PX.y) * Math.min(1, dt * 4);
    scene.style.setProperty('--px', PX.x.toFixed(3));
    scene.style.setProperty('--py', PX.y.toFixed(3));
    var p = -S.pitch * 0.12;
    if (Math.abs(p - lastPitch) > 0.05) { lastPitch = p; scene.style.setProperty('--pitch', p.toFixed(2) + 'deg'); }
  }

  /* =================================================================
     LUCE CHE ENTRA DAL FINESTRINO
     ================================================================= */
  var patch = doc.createElement('div');
  patch.className = 'sunpatch'; patch.id = 'sunPatch';
  $('layerSeat').appendChild(patch);
  var winBox = { cx: 22, cy: 44, w: 16, h: 43 };
  function measure() {
    var sr = scene.getBoundingClientRect(), wr = $('win').getBoundingClientRect();
    if (!sr.width) return;
    winBox = { cx: (wr.left + wr.width / 2 - sr.left) / sr.width * 100, cy: (wr.top + wr.height / 2 - sr.top) / sr.height * 100, w: wr.width / sr.width * 100, h: wr.height / sr.height * 100 };
  }
  function updateLights() {
    var E = SKY.state, P = E.pal, elev = P.sunElev;
    var sunUp = clamp((elev + 2) / 6, 0, 1);
    var moon = clamp((-elev - 6) / 10, 0, 1) * 0.4;
    var storm = E.weather === 'storm' ? 0.3 : 1;
    var I = (sunUp * (elev > 35 ? 0.55 : 1) + moon) * (1 - shade) * (1 - E.inCloud * 0.85) * (1 - E.cover.low * 0.35) * storm;
    var low = clamp(1 - elev / 40, 0, 1);
    var col = sunUp > 0.05 ? P.sun : [175, 195, 255];
    var c = col.map(function (v) { return v | 0; }).join(',');
    var left = winBox.cx + winBox.w * (0.35 + low * 1.35) + S.bank * 0.4;
    var top = winBox.cy + winBox.h * (0.55 - low * 0.45) - S.pitch * 0.6 + S.shakeY * 0.05;
    patch.style.left = left.toFixed(2) + '%';
    patch.style.top = top.toFixed(2) + '%';
    patch.style.width = (winBox.w * (1.2 + low * 0.6)).toFixed(2) + '%';
    patch.style.height = (winBox.h * (0.7 - low * 0.2)).toFixed(2) + '%';
    patch.style.transform = 'translate(-50%,-50%) skewX(' + (-12 - low * 18 + S.bank).toFixed(1) + 'deg)';
    patch.style.clipPath = 'inset(' + (shade * 100).toFixed(0) + '% 0 0 0 round 50%)';
    patch.style.background = 'radial-gradient(ellipse at 50% 50%,rgba(' + c + ',.42) 0%,rgba(' + c + ',.2) 38%,rgba(' + c + ',.06) 58%,rgba(' + c + ',0) 72%)';
    patch.style.opacity = clamp(I, 0, 1).toFixed(3);
    var spillA = ((0.1 + P.amb * 0.28) * (1 - shade * 0.85) * (1 - E.inCloud * 0.4) + E.flash * 0.45);
    body.style.setProperty('--spill', 'rgba(' + c + ',' + spillA.toFixed(3) + ')');
    $('cabLight').style.setProperty('--dark', clamp(shade * 0.22 * P.amb + (E.weather === 'storm' ? 0.08 : 0), 0, 0.35).toFixed(3));
  }

  /* =================================================================
     NOTIFICHE, HUD, OBIETTIVI
     ================================================================= */
  function toast(icon, text, cls) {
    var t = doc.createElement('div');
    t.className = 'toast' + (cls ? ' ' + cls : '');
    t.innerHTML = '<span class="ico" aria-hidden="true">' + icon + '</span><span>' + esc(text) + '</span>';
    $('toasts').appendChild(t);
    var all = qsa('.toast', $('toasts'));
    if (all.length > 4) all[0].remove();
    setTimeout(function () { t.remove(); }, 4800);
  }
  function bump(el) { if (!el) return; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }

  function objective() {
    var O = ST.objectives;
    if (knowledge() >= 100 && G.doorOpen) return G.stars ? O.done : T(G.cockpit ? 'Obiettivo: fai atterrare l’AB2026 a TUO' : 'Obiettivo: alzati e raggiungi il cockpit');
    if (!G.items.boarding) return O.start;
    if (!G.items.magazine) return O.magazine;
    if (!G.items.backpack) return O.backpack;
    if (!G.items.headphones) return O.headphones;
    if (!G.crew.studi || ANEDDOTI.some(function (id) { return !G.crew[id]; })) return O.crew;
    if (count(G.quiz) < ST.quiz.length) return O.quiz;
    if (!G.items.wings) return T('Obiettivo: passa in galley a ritirare il regalo dell’assistente di volo');
    if (!G.night) return O.night;
    return O.map;
  }
  function hintKey() {
    if (knowledge() >= 100) return 'done';
    if (!G.items.boarding) return 'start';
    if (!G.items.magazine) return 'noMagazine';
    if (!G.items.backpack) return 'noBackpack';
    if (!G.items.headphones) return 'noHeadphones';
    if (count(G.quiz) < ST.quiz.length) return 'noQuiz';
    if (!G.night) return 'noNight';
    return 'almost';
  }
  var lastObj = '';
  function updateHUD() {
    var k = knowledge();
    $('knowFill').style.setProperty('--k', k + '%');
    $('knowPct').textContent = k + '%';
    $('know').setAttribute('aria-valuenow', k);
    $('know').classList.toggle('full', k >= 100);
    $('ppKnow').textContent = k + '%';
    $('stampCount').textContent = count(G.stamps);
    $('itemCount').textContent = count(G.items);
    if (!G.doorOpen) $('doorScreen').textContent = k + '%';
    if (k > lastK) {
      bump($('know'));
      sfx.knowledge();
      toast('✦', '+' + (k - lastK) + '% ' + T('Conoscenza'), 'know-t');
      if (k >= 100 && lastK < 100) setTimeout(onComplete, 1200);
    }
    lastK = k;
    var o = objective();
    if (o !== lastObj) {
      var el = $('objective'); el.textContent = o; lastObj = o;
      el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
    }
    var map = { bin: 'backpack', pocket: 'magazine', ife: 'headphones', boarding: 'boarding' };
    Object.keys(map).forEach(function (h) { qsa('[data-hot="' + h + '"]').forEach(function (b) { b.classList.toggle('done', !!G.items[map[h]]); }); });
    var gal = doc.querySelector('[data-hot="galley"]');
    if (gal) gal.classList.toggle('done', ANEDDOTI.every(function (id) { return G.crew[id]; }) && !!G.crew.studi);
    var door = doc.querySelector('[data-hot="cockpit"]');
    door.classList.toggle('unlocked', !!G.doorOpen);
    if (G.doorOpen) { $('doorScreen').textContent = 'OPEN'; $('doorLed').title = T('Porta sbloccata'); }
    save();
  }
  function updatePhaseLabel() {
    var lbl = LABEL[S.sub] || 'CROCIERA';
    if (S.sub === 'cruise' && S.alt < CRUISE - 60) lbl = 'SALITA';
    $('hudPhase').textContent = lbl + ' · ' + fmt(S.alt) + ' ft';
  }

  /* =================================================================
     OVERLAY
     ================================================================= */
  var OV = [];
  function anyOverlay() { return OV.length > 0; }
  function openOv(id) {
    var el = $(id);
    if (OV.indexOf(id) < 0) OV.push(id);
    el.hidden = false; el.classList.remove('closing');
    var x = el.querySelector('.ov-x'); if (x) setTimeout(function () { x.focus({ preventScroll: true }); }, 60);
  }
  function closeOv(id) {
    var el = $(id);
    if (!el || el.hidden) return;
    OV = OV.filter(function (o) { return o !== id; });
    el.classList.add('closing');
    setTimeout(function () {
      el.hidden = true; el.classList.remove('closing');
      if (id === 'ovInspect') { var v = $('insMedia').querySelector('video'); if (v) v.pause(); doc.querySelector('.inspect').classList.remove('magazine'); }
      if (id === 'ovInspect' && binOpen) { binOpen = false; doc.querySelector('.bin').classList.remove('open'); sfx.bin(false); }
      afterClose();
    }, 240);
  }
  function afterClose() { if (!anyOverlay()) processQueue(); }
  doc.addEventListener('click', function (e) {
    var x = e.target.closest('[data-close]');
    if (x) { closeOv(x.closest('.overlay').id); return; }
    if (e.target.classList && e.target.classList.contains('overlay')) closeOv(e.target.id);
  });
  doc.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (OV.length) closeOv(OV[OV.length - 1]);
    else if (DLG.open) closeDialog();
  });

  /* =================================================================
     ISPEZIONE: oggetti, pagine della rivista, tappe, progetti
     ================================================================= */
  var INS = { pages: [], i: 0 };
  function openInspect(pages, opt) {
    opt = opt || {};
    INS.pages = pages.filter(function (p) { return p.text.length || p.img || p.video; });
    INS.i = 0;
    doc.querySelector('.inspect').classList.toggle('magazine', !!opt.magazine);
    renderInspect();
    openOv('ovInspect');
  }
  function renderInspect(turn) {
    var p = INS.pages[INS.i]; if (!p) return;
    var media = $('insMedia');
    if (p.video) media.innerHTML = '<video src="' + p.video + '" poster="' + (p.img || '') + '" controls playsinline muted autoplay loop></video>';
    else if (p.img) media.innerHTML = '<img src="' + p.img + '" alt="' + esc(p.title) + '">' + (p.cap ? '<span class="cap">' + esc(p.cap) + '</span>' : '');
    else media.innerHTML = '';
    $('insKick').textContent = p.kicker || '';
    $('insTitle').textContent = p.title;
    $('insText').innerHTML = (p.tags && p.tags.length ? '<div class="tags">' + p.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' : '') +
      p.text.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('');
    var nav = '';
    if (INS.pages.length > 1) nav += '<button type="button" data-ins="-1" aria-label="' + T('Pagina precedente') + '"' + (INS.i === 0 ? ' disabled' : '') + '>‹</button><span class="pg">' + (INS.i + 1) + ' / ' + INS.pages.length + '</span><button type="button" data-ins="1" aria-label="' + T('Pagina successiva') + '"' + (INS.i === INS.pages.length - 1 ? ' disabled' : '') + '>›</button>';
    if (p.link) nav += '<a class="btn ghost link" href="' + p.link + '" target="_blank" rel="noopener">' + (p.linkLabel || T('Apri nel portfolio')) + ' ↗</a>';
    $('insNav').innerHTML = nav;
    if (turn) {
      var box = doc.querySelector('.inspect');
      [media, $('insText')].forEach(function (el) { el.classList.remove('turn'); void el.offsetWidth; el.classList.add('turn'); });
      if (box) sfx.pageTurn();
    }
  }
  $('insNav').addEventListener('click', function (e) {
    var b = e.target.closest('[data-ins]'); if (!b) return;
    INS.i = clamp(INS.i + (+b.getAttribute('data-ins')), 0, INS.pages.length - 1);
    renderInspect(true);
  });

  function itemPages(it) {
    return it.pages.map(function (pg) {
      return { kicker: pg.kicker || it.kicker, title: pg.title, img: pg.img, tags: pg.tags, link: pg.link, text: ST.filled(pg.text) };
    });
  }

  /* =================================================================
     OGGETTI, TAPPE, TIMBRI
     ================================================================= */
  var QUEUE = [];
  var newStamps = {};
  function findItem(id, silentOpen) {
    var it = ST.byId(ST.items, id); if (!it) return;
    if (!G.items[id]) {
      G.items[id] = true;
      sfx.found();
      toast(it.icon, T('Oggetto trovato:') + ' ' + it.name, 'stamp-t');
      bump($('hudBag'));
      ST.legs.forEach(function (L) { if (L.unlock === 'item:' + id) queueLeg(L.id); });
      updateHUD();
    }
    if (!silentOpen) openInspect(itemPages(it), { magazine: id === 'magazine' });
    else processQueue();
  }
  function queueLeg(id) { if (!G.legs[id] && QUEUE.indexOf(id) < 0) QUEUE.push(id); }
  var stampBusy = false;
  function processQueue() {
    if (stampBusy || !QUEUE.length || anyOverlay() || screen !== 'cabin') return;
    var id = QUEUE.shift();
    var L = ST.byId(ST.legs, id);
    if (!L || G.legs[id]) { processQueue(); return; }
    stampBusy = true;
    G.legs[id] = true;
    var s = ST.byId(ST.stamps, L.stamp);
    if (s) { G.stamps[s.id] = true; newStamps[s.id] = true; }
    stampFX(s, function () {
      toast('🛂', T('Timbro: {s} · tappa {w} sulla mappa').replace('{s}', s ? s.label : L.title).replace('{w}', L.wp), 'stamp-t');
      bump($('hudPassport'));
      updateHUD();
      stampBusy = false;
      setTimeout(processQueue, 350);
    });
  }
  function stampHTML(s, isNew, big) {
    var shape = s.shape === 'round' ? ' round' : s.shape === 'tri' ? ' tri' : '';
    return '<div class="stamp' + shape + (isNew ? ' new' : '') + (big ? ' big' : '') + '" style="--ink:' + s.ink + ';--r:' + s.r + 'deg"><span><b>' + esc(s.code) + '</b>' + esc(s.label) + '<small>' + esc(s.small) + '</small><span class="st-date">' + ST.meta.flight + '</span></span></div>';
  }
  function stampFX(s, done) {
    var fx = $('stampFx');
    if (!s) { done(); return; }
    var ink = $('stampFxInk');
    var tmp = doc.createElement('div'); tmp.innerHTML = stampHTML(s, false, true);
    var el = tmp.firstChild; el.id = 'stampFxInk';
    ink.replaceWith(el);
    fx.hidden = false; fx.classList.remove('shake'); void fx.offsetWidth; fx.classList.add('shake');
    setTimeout(function () { sfx.stamp(); }, reduce ? 0 : 330);
    setTimeout(function () { fx.hidden = true; done(); }, reduce ? 300 : 1650);
  }

  function legPage(L) {
    return { kicker: L.wp + ' · ' + ST.pick(L.year, L.yearFallback) + ' · ' + L.place, title: L.title, img: L.img, text: ST.filled(L.text) };
  }

  /* =================================================================
     PASSAPORTO SFOGLIABILE
     ================================================================= */
  var PP = { idx: 0 };
  function ppPages() {
    var st = ST.stamps;
    function grid(list) {
      return '<div class="pp-stamps">' + list.map(function (s) { return G.stamps[s.id] ? stampHTML(s, newStamps[s.id]) : '<div class="stamp empty">' + T('Da scoprire') + '</div>'; }).join('') + '</div>';
    }
    var nst = count(G.stamps);
    var p1 = '<p class="pp-kick">' + T('Visti · Visas') + '</p><h2>' + T('Timbri di viaggio') + '</h2>' + grid(st.slice(0, 4)) + '<p class="pp-note">' + T('{n} di {m} timbri').replace('{n}', nst).replace('{m}', st.length) + '</p>';
    var p2 = '<p class="pp-kick">' + T('Visti · Visas') + '</p><h2>' + T('Timbri di viaggio') + '</h2>' + grid(st.slice(4)) +
      (G.doorOpen ? '<div class="pp-stamps" style="margin-top:18px">' + stampHTML({ code: 'CKPT', label: 'Cockpit', small: T('Accesso autorizzato'), shape: 'rect', ink: '#1f9e55', r: -6 }, false) + '</div>' : '<p class="pp-note">' + T('Con tutti i timbri e la Conoscenza al 100% qui comparirà il visto del cockpit.') + '</p>');
    var rows = [[T('Oggetti trovati'), count(G.items) + ' / ' + ST.items.length], [T('Tappe scoperte'), count(G.legs) + ' / ' + ST.legs.length],
      [T('Quiz di bordo'), count(G.quiz) + ' / ' + ST.quiz.length], [T('Racconti dell’equipaggio'), ANEDDOTI.filter(function (id) { return G.crew[id]; }).length + ' / ' + ANEDDOTI.length],
      [T('Messaggio tra le stelle'), G.night ? T('trovato') : T('da trovare')], [T('Conoscenza'), knowledge() + '%']];
    var p3 = '<p class="pp-kick">' + T('Registro di volo') + '</p><h2>' + T('Diario del passeggero') + '</h2><div class="pp-id" style="grid-template-columns:1fr"><dl>' +
      rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl></div>';
    var p4 = '<p class="pp-kick">' + T('Annotazioni') + '</p><h2>' + T('Buon viaggio') + '</h2><p style="font:500 14px/1.6 var(--sans);color:#4a4130">' + T('Questo passaporto si aggiorna da solo: ogni scoperta a bordo lascia un timbro. Il viaggio vero comincia quando scrivi ad Andrea.') + '</p><p class="pp-note">' + ST.meta.email + '</p>';
    return [p1, p2, p3, p4];
  }
  function openPassport() {
    var stampIdx = Object.keys(newStamps).map(function (id) { return ST.stamps.map(function (s) { return s.id; }).indexOf(id); });
    PP.idx = mobileMQ.matches ? (stampIdx.some(function (i) { return i >= 4; }) ? 2 : stampIdx.length ? 1 : 0) : (stampIdx.some(function (i) { return i >= 4; }) ? 1 : 0);
    renderPassport(false);
    openOv('ovPassport');
    newStamps = {};
  }
  function renderPassport(animate) {
    var pages = ppPages(), leaves = $('ppLeaves'), book = $('ppBook');
    if (mobileMQ.matches) {
      var seq = ['id'].concat(pages);
      PP.idx = clamp(PP.idx, 0, seq.length - 1);
      book.classList.toggle('show-id', PP.idx === 0);
      leaves.innerHTML = PP.idx === 0 ? '' : '<div class="pp-page pp-front' + (animate ? ' turn' : '') + '" style="position:absolute;inset:0">' + seq[PP.idx] + '</div>';
      $('ppPage').textContent = T('Pagina {n} di {m}').replace('{n}', PP.idx + 1).replace('{m}', seq.length);
      $('ppPrev').disabled = PP.idx === 0; $('ppNext').disabled = PP.idx === seq.length - 1;
      return;
    }
    book.classList.remove('show-id');
    var leafData = [[pages[0], pages[1]], [pages[2], pages[3]]];
    if (!leaves.children.length || leaves.getAttribute('data-n') !== String(leafData.length) || !animate) {
      leaves.setAttribute('data-n', leafData.length);
      leaves.innerHTML = leafData.map(function (lf, i) {
        return '<div class="pp-leaf" data-i="' + i + '"><div class="pp-front pp-page">' + lf[0] + '</div><div class="pp-back pp-page">' + lf[1] + '</div></div>';
      }).join('');
    }
    qsa('.pp-leaf', leaves).forEach(function (lf, i) {
      var turned = i < PP.idx;
      if (animate && lf.classList.contains('turned') !== turned) { lf.classList.add('flipping'); setTimeout(function () { lf.classList.remove('flipping'); }, 1000); }
      lf.classList.toggle('turned', turned);
      lf.style.zIndex = turned ? (10 + i) : (10 + leafData.length - i);
    });
    var labels = [T('Visti 1–4'), T('Visti 5–6 · Registro'), T('Annotazioni')];
    $('ppPage').textContent = labels[PP.idx];
    $('ppPrev').disabled = PP.idx === 0; $('ppNext').disabled = PP.idx === leafData.length;
  }
  $('ppPrev').addEventListener('click', function () { PP.idx--; sfx.pageTurn(); renderPassport(true); });
  $('ppNext').addEventListener('click', function () { PP.idx++; sfx.pageTurn(); renderPassport(true); });
  mobileMQ.addEventListener && mobileMQ.addEventListener('change', function () { if (!$('ovPassport').hidden) { PP.idx = 0; renderPassport(false); } });

  /* =================================================================
     ZAINO
     ================================================================= */
  function openBag() {
    $('bagGrid').innerHTML = ST.items.map(function (it) {
      if (!G.items[it.id]) return '<div class="bag-slot"><span><span class="ico" aria-hidden="true">?</span>' + T('Da trovare') + '</span></div>';
      var isNew = !G.bagSeen[it.id];
      return '<button type="button" class="bag-slot got' + (isNew ? ' new' : '') + '" data-item="' + it.id + '"><span><span class="ico" aria-hidden="true">' + it.icon + '</span>' + esc(it.name) + '</span></button>';
    }).join('');
    ST.items.forEach(function (it) { if (G.items[it.id]) G.bagSeen[it.id] = true; });
    save();
    openOv('ovBag');
  }
  $('bagGrid').addEventListener('click', function (e) {
    var b = e.target.closest('[data-item]'); if (!b) return;
    var it = ST.byId(ST.items, b.getAttribute('data-item'));
    closeOv('ovBag');
    setTimeout(function () { openInspect(itemPages(it), { magazine: it.id === 'magazine' }); }, 260);
  });

  /* =================================================================
     DIALOGHI
     ================================================================= */
  var DLG = { open: false, lines: [], i: 0, typing: 0, choices: null, after: null, onClose: null };
  function showDialog(o) {
    var d = $('dialog');
    DLG.open = true; DLG.lines = o.lines.filter(ST.isFilled); DLG.i = 0; DLG.choices = o.choices || null; DLG.after = o.after || null; DLG.onClose = o.onClose || DLG.onClose;
    if (!DLG.lines.length) DLG.lines = ['…'];
    $('dlgName').textContent = o.name || (ST.crew.name ? ST.crew.name + ' · ' + ST.crew.role : ST.crew.role);
    $('dlgPortrait').classList.toggle('andrea', o.portrait === 'andrea');
    d.hidden = false; body.classList.add('dlg-open');
    typeLine();
  }
  function typeLine() {
    var txt = DLG.lines[DLG.i], el = $('dlgText'), n = 0;
    clearInterval(DLG.typing);
    $('dlgChoices').innerHTML = '';
    $('dlgNext').hidden = true;
    el.classList.add('typing'); $('dialog').classList.add('talking');
    if (reduce) { el.textContent = txt; lineDone(); return; }
    el.textContent = '';
    DLG.typing = setInterval(function () {
      n += 2;
      el.textContent = txt.slice(0, n);
      if (n % 6 === 0) sfx.typeTick();
      if (n >= txt.length) { clearInterval(DLG.typing); DLG.typing = 0; lineDone(); }
    }, 24);
  }
  function lineDone() {
    var el = $('dlgText');
    el.textContent = DLG.lines[DLG.i];
    el.classList.remove('typing'); $('dialog').classList.remove('talking');
    var last = DLG.i >= DLG.lines.length - 1;
    if (!last) { $('dlgNext').hidden = false; return; }
    if (DLG.after) { var a = DLG.after; DLG.after = null; a(); }
    if (DLG.choices && DLG.choices.length) {
      $('dlgChoices').innerHTML = DLG.choices.map(function (c, i) { return '<button type="button" data-ch="' + i + '"' + (c.seen ? ' class="seen"' : '') + '>' + esc(c.label) + '</button>'; }).join('');
    } else $('dlgNext').hidden = false;
  }
  function nextLine() {
    if (DLG.typing) { clearInterval(DLG.typing); DLG.typing = 0; lineDone(); return; }
    if (DLG.i < DLG.lines.length - 1) { DLG.i++; typeLine(); return; }
    if (!DLG.choices) closeDialog();
  }
  function closeDialog() {
    clearInterval(DLG.typing); DLG.typing = 0;
    DLG.open = false; $('dialog').hidden = true; body.classList.remove('dlg-open');
    var gal = doc.querySelector('.galley'); if (gal) gal.classList.remove('open');
    var cb = DLG.onClose; DLG.onClose = null; if (cb) cb();
    processQueue();
  }
  $('dlgNext').addEventListener('click', nextLine);
  $('dlgText').addEventListener('click', nextLine);
  $('dlgChoices').addEventListener('click', function (e) {
    var b = e.target.closest('[data-ch]'); if (!b) return;
    var c = DLG.choices[+b.getAttribute('data-ch')];
    sfx.ui();
    if (c && c.fn) c.fn();
  });

  /* ---------- assistente di volo ---------- */
  function crewChoices() {
    var list = ST.crew.topics.map(function (t) { return { label: t.ask, seen: !!G.crew[t.id], fn: function () { sayTopic(t); } }; });
    if (G.quizDone && !G.items.wings) list.unshift({ label: T('Hai un regalo per me?'), fn: giveWings });
    list.push({ label: T('Dammi un consiglio'), fn: function () { showDialog({ lines: [ST.crew.hints[hintKey()]], choices: crewChoices() }); } });
    list.push({ label: T('Grazie, a dopo'), fn: closeDialog });
    return list;
  }
  function sayTopic(t) {
    var lines = ST.filled(t.lines, t.fallbackLines);
    showDialog({
      lines: lines, choices: crewChoices(),
      after: function () {
        if (!G.crew[t.id]) {
          G.crew[t.id] = true;
          if (t.unlockLeg) queueLeg(t.unlockLeg);
          updateHUD();
          DLG.choices = crewChoices();
        }
      }
    });
  }
  function giveWings() {
    showDialog({ lines: [ST.crew.quizReward], after: function () { setTimeout(function () { closeDialog(); findItem('wings'); }, 900); } });
  }
  function talkCrew() {
    var gal = doc.querySelector('.galley'); if (gal) gal.classList.add('open');
    sfx.ui();
    var lines = G.crew._met ? [ST.crew.greetingAgain] : ST.crew.greeting;
    G.crew._met = true; save();
    showDialog({ lines: lines, choices: crewChoices() });
  }

  /* =================================================================
     INTERAZIONI IN CABINA
     ================================================================= */
  var binOpen = false;
  var HOT = {
    bin: function () {
      var b = doc.querySelector('.bin');
      binOpen = true; b.classList.add('open'); sfx.bin(true);
      setTimeout(function () { findItem('backpack'); }, reduce ? 0 : 650);
    },
    pocket: function () { findItem('magazine'); },
    ife: function () {
      if (!G.items.headphones) { findItem('headphones'); return; }
      openIFE('map');
    },
    tray: toggleTray,
    boarding: function () { findItem('boarding'); },
    passport: openPassport,
    galley: talkCrew,
    cockpit: function () { standUp(9.55); },
    window: windowClick
  };
  doc.addEventListener('click', function (e) {
    var h = e.target.closest('[data-hot]');
    if (!h || screen !== 'cabin') return;
    var k = h.getAttribute('data-hot');
    if (k === 'window' && suppressWinClick) { suppressWinClick = false; return; }
    if (DLG.open && k !== 'galley') closeDialog();
    if (HOT[k]) HOT[k]();
  });

  /* ---------- tavolino e servizio ---------- */
  var pendingDrink = null;
  function toggleTray() {
    var open = !body.classList.contains('tray-open');
    body.classList.toggle('tray-open', open);
    sfx.tray(open);
    if (open && pendingDrink) { var d = pendingDrink; pendingDrink = null; setTimeout(function () { serve(d); }, 900); }
    if (!open && !G.items.boarding) toast('💡', T('Sul tavolino c’erano la carta d’imbarco e il passaporto'));
  }
  function serve(it) {
    var dr = $('drink');
    dr.style.setProperty('--drink', it.drink); dr.style.setProperty('--lvl', it.level || '60%');
    dr.classList.toggle('cold', !it.hot);
    dr.hidden = false;
    sfx.click();
    $('svcStatus').textContent = ST.serviceServed;
    toast(it.icon, it.name + ': ' + ST.serviceServed);
  }
  function order(it) {
    qsa('.svc-item').forEach(function (b) { b.classList.toggle('ordered', b.getAttribute('data-svc') === it.id); });
    $('svcStatus').textContent = ST.serviceReply;
    sfx.ui();
    setTimeout(function () {
      if (!it.drink) { toast(it.icon, it.name + ': ' + ST.serviceServed); $('svcStatus').textContent = ST.serviceServed; return; }
      if (body.classList.contains('tray-open')) serve(it);
      else { pendingDrink = it; $('svcStatus').textContent = ST.serviceNeedTray; toast('🛎️', ST.serviceNeedTray); }
    }, 3200);
  }

  /* ---------- tendina parasole: trascinamento e pulsanti ---------- */
  var winEl = $('win'), suppressWinClick = false;
  function setShade(v, sound) {
    var old = shade;
    shade = clamp(v, 0, 1);
    winEl.style.setProperty('--shade', shade.toFixed(3));
    var on = Math.round(shade * 5);
    qsa('#ecDots i').forEach(function (d, i) { d.classList.toggle('on', i < on); });
    if (sound && Math.abs(old - shade) > 0.02) sfx.shade(shade > old, Math.abs(shade - old));
  }
  (function () {
    var drag = null;
    winEl.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.ec')) return;
      drag = { y: e.clientY, s: shade, h: winEl.getBoundingClientRect().height, moved: false, id: e.pointerId };
    });
    window.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dy = e.clientY - drag.y;
      if (!drag.moved && Math.abs(dy) > 7) { drag.moved = true; winEl.classList.add('dragging'); try { winEl.setPointerCapture(drag.id); } catch (er) { /* ok */ } }
      if (drag.moved) setShade(drag.s + dy / drag.h, false);
    });
    function end() {
      if (!drag) return;
      if (drag.moved) { suppressWinClick = true; winEl.classList.remove('dragging'); sfx.shade(shade > drag.s, Math.abs(shade - drag.s)); setTimeout(function () { suppressWinClick = false; }, 60); }
      drag = null;
    }
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
  })();
  $('ecUp').addEventListener('click', function () { setShade(Math.min(1, Math.round(shade * 4 + 1) / 4), true); });
  $('ecDown').addEventListener('click', function () { setShade(Math.max(0, Math.round(shade * 4 - 1) / 4), true); });

  /* ---------- finestrino: messaggi notturni e descrizione ---------- */
  var msgTimer = 0;
  function windowClick() {
    if (shade > 0.85) { toast('🪟', T('La tendina è abbassata: trascinala in su per guardare fuori')); return; }
    var night = SKY.state.timeName === 'night';
    if (night) {
      var msgs = ST.nightMessages.filter(ST.isFilled);
      var m = $('winMsg');
      m.textContent = msgs[G.nightIdx % msgs.length];
      G.nightIdx++;
      m.classList.remove('show'); void m.offsetWidth; m.classList.add('show');
      clearTimeout(msgTimer); msgTimer = setTimeout(function () { m.classList.remove('show'); }, 8000);
      sfx.knowledge();
      if (!G.night) { G.night = true; toast('✨', T('Hai trovato un messaggio segreto tra le stelle')); }
      updateHUD();
      return;
    }
    var oat = Math.max(-56.5, 15 - 1.98 * S.alt / 1000);
    var lines = S.onGround
      ? [T(S.progress >= 1 ? 'Il piazzale di arrivo scorre lento.' : 'Il piazzale di Pisa scorre lento.') + ' ' + T(S.gs > 20 ? 'Si corre sulla pista.' : 'I carrelli dei bagagli fanno avanti e indietro.')]
      : [T('Fuori ci sono {t} °C a {a} piedi.').replace('{t}', Math.round(oat)).replace('{a}', fmt(S.alt)) + (SKY.state.weather === 'storm' ? ' ' + T('Nuvole cariche di pioggia.') : ''),
        T('L’ala flette verso l’alto in volo: è il carico aerodinamico che la piega.'),
        T('Di notte, da qui, le stelle raccontano altro.')];
    toast('🪟', lines[(Math.random() * lines.length) | 0]);
  }

  /* ---------- PSU ---------- */
  $('psuLight').addEventListener('click', function () {
    var on = !body.classList.contains('reading-on');
    body.classList.toggle('reading-on', on); this.setAttribute('aria-pressed', on); sfx.click();
  });
  $('psuVent').addEventListener('click', function () {
    var on = !body.classList.contains('vent-on');
    body.classList.toggle('vent-on', on); this.setAttribute('aria-pressed', on); sfx.vent(on);
  });
  var callTimer = 0;
  $('psuCall').addEventListener('click', function () {
    var btn = this, on = !body.classList.contains('call-on');
    body.classList.toggle('call-on', on); btn.setAttribute('aria-pressed', on);
    clearTimeout(callTimer);
    if (!on) { sfx.click(); return; }
    sfx.call();
    callTimer = setTimeout(function () {
      var r = ST.crew.callReplies[G.callIdx % ST.crew.callReplies.length]; G.callIdx++;
      showDialog({ lines: [r], choices: crewChoices(), onClose: function () { body.classList.remove('call-on'); btn.setAttribute('aria-pressed', 'false'); } });
    }, 2400);
  });

  /* =================================================================
     IFE
     ================================================================= */
  var IFE = { tab: 'map', cam: 'tail', views: {}, selected: null };
  function openIFE(tab) {
    openOv('ovIfe');
    selectTab(tab || IFE.tab);
    sfx.ui();
  }
  function selectTab(tab) {
    IFE.tab = tab;
    qsa('.ife-tabs button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-tab') === tab); b.setAttribute('aria-selected', b.getAttribute('data-tab') === tab); });
    qsa('.ife-pane').forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-pane') === tab); });
    if (tab === 'map') renderLegs();
    if (tab === 'service') renderService();
    if (tab === 'films') renderFilms();
    if (tab === 'quiz') renderQuiz();
    if (tab === 'cabin') renderMoods();
    if (PG && tab !== 'game') PG.stop();
    if (tab === 'cams') requestAnimationFrame(function () { Object.keys(IFE.views).forEach(function (k) { IFE.views[k].resize(); }); });
  }
  $('ovIfe').querySelector('.ife-tabs').addEventListener('click', function (e) {
    var b = e.target.closest('[data-tab]'); if (b) { sfx.ui(); selectTab(b.getAttribute('data-tab')); }
  });
  qsa('.cam-switch button').forEach(function (b) {
    b.addEventListener('click', function () {
      IFE.cam = b.getAttribute('data-cam');
      qsa('.cam-switch button').forEach(function (x) { x.classList.toggle('on', x === b); });
      $('camLabel').textContent = ST.cams[IFE.cam];
      sfx.ui();
    });
  });
  function camView() {
    if (!IFE.views[IFE.cam]) IFE.views[IFE.cam] = SKY.view($('ifeCam'), IFE.cam, { maxDpr: 1.5 });
    return IFE.views[IFE.cam];
  }

  /* ---------- mini-gioco, luci e zoom della mappa ---------- */
  var PG = null;
  function paper() { return PG || (PG = window.PaperPlane.create({ canvas: $('ifeGame'), sfx: sfx, fit: SKY.fit, best: G.paper, onBest: function (n) { G.paper = n; save(); } })); }
  function renderMoods() {
    qsa('#moodGrid button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-v') === G.settings.time); });
    $('moodShade').value = Math.round(shade * 100); $('moodRead').checked = body.classList.contains('reading-on');
  }
  $('moodGrid').addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (b) { sfx.ui(); setTime(b.getAttribute('data-v')); renderMoods(); } });
  $('moodShade').addEventListener('input', function () { setShade(this.value / 100, false); });
  $('moodRead').addEventListener('change', function () { $('psuLight').click(); });
  $('moodLook').addEventListener('click', function () { setShade(0, true); closeOv('ovIfe'); });
  var MZ = { z: 1, x: 0, y: 0 }, mapEl = $('ifeMap');
  function zoomMap(k, cx, cy) {
    var r = mapEl.getBoundingClientRect(), n = clamp(MZ.z * k, 1, 6), q = n / MZ.z;
    cx = cx == null ? 0 : cx - r.left - r.width / 2; cy = cy == null ? 0 : cy - r.top - r.height / 2;
    MZ.x = cx - (cx - MZ.x) * q; MZ.y = cy - (cy - MZ.y) * q; MZ.z = n; panLimit();
  }
  function panLimit() { var r = mapEl.getBoundingClientRect(), a = r.width * (MZ.z - 1) / 2, b = r.height * (MZ.z - 1) / 2; MZ.x = clamp(MZ.x, -a, a); MZ.y = clamp(MZ.y, -b, b); }
  mapEl.addEventListener('wheel', function (e) { e.preventDefault(); zoomMap(e.deltaY < 0 ? 1.2 : 1 / 1.2, e.clientX, e.clientY); }, { passive: false });
  qsa('[data-zoom]').forEach(function (b) { b.addEventListener('click', function () { sfx.ui(); zoomMap(b.getAttribute('data-zoom') > 0 ? 1.5 : 1 / 1.5); }); });
  (function () {
    var pts = {};
    mapEl.addEventListener('pointerdown', function (e) { pts[e.pointerId] = [e.clientX, e.clientY]; try { mapEl.setPointerCapture(e.pointerId); } catch (er) { /* ok */ } });
    mapEl.addEventListener('pointermove', function (e) {
      var p = pts[e.pointerId]; if (!p) return; var ids = Object.keys(pts);
      if (ids.length === 2) {
        var o = pts[ids[0] === String(e.pointerId) ? ids[1] : ids[0]], d0 = Math.hypot(p[0] - o[0], p[1] - o[1]), d1 = Math.hypot(e.clientX - o[0], e.clientY - o[1]);
        if (d0 > 10) zoomMap(d1 / d0, (e.clientX + o[0]) / 2, (e.clientY + o[1]) / 2);
      } else { MZ.x += e.clientX - p[0]; MZ.y += e.clientY - p[1]; panLimit(); }
      pts[e.pointerId] = [e.clientX, e.clientY];
    });
    ['pointerup', 'pointercancel'].forEach(function (k) { mapEl.addEventListener(k, function (e) { delete pts[e.pointerId]; }); });
  })();

  function renderLegs() {
    var cur = ST.legs.filter(function (L) { return L.at <= S.progress; }).pop();
    $('ifeLegs').innerHTML = ST.legs.map(function (L) {
      var v = !!G.legs[L.id];
      return '<li class="' + (v ? 'visited' : 'locked') + (cur && cur.id === L.id ? ' current' : '') + '"><button type="button" data-leg="' + L.id + '"' + (v ? '' : ' aria-disabled="true"') + '>' +
        '<span class="yr">' + esc(v ? ST.pick(L.year, L.yearFallback) : '') + '</span><span class="wp">' + L.wp + '</span><span class="tt" data-l="' + T('da scoprire') + '">' + esc(v ? L.title : T('Tappa {w}').replace('{w}', L.wp)) + '</span></button></li>';
    }).join('');
  }
  $('ifeLegs').addEventListener('click', function (e) {
    var b = e.target.closest('[data-leg]'); if (!b) return;
    var L = ST.byId(ST.legs, b.getAttribute('data-leg'));
    if (!G.legs[L.id]) { sfx.deny(); toast('🗺️', T('Tappa {w}: ancora da scoprire esplorando la cabina').replace('{w}', L.wp)); return; }
    IFE.selected = L.id;
    openInspect([legPage(L)]);
  });
  function renderTelemetry() {
    var oat = S.alt > 0 ? Math.max(-56.5, 15 - 1.98 * S.alt / 1000) : 15;
    $('tAlt').textContent = fmt(S.alt) + ' ft';
    $('tAltM').textContent = fmt(S.alt * 0.3048) + ' m';
    $('tMach').textContent = (S.gs / 573).toFixed(2);
    $('tGs').textContent = fmt(S.gs * 1.852) + ' km/h';
    $('tWind').textContent = S.onGround ? '—' : Math.round(18 + S.alt / 1000 * 1.2) + ' kt';
    $('tOat').textContent = Math.round(oat) + ' °C';
    $('tDist').textContent = fmt(ST.route.distanceKm * (1 - S.progress)) + ' km';
    var d = new Date();
    $('ifeClock').textContent = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  function renderService() {
    $('svcGrid').innerHTML = ST.service.map(function (s) {
      return '<button type="button" class="svc-item" data-svc="' + s.id + '"><span class="ico" aria-hidden="true">' + s.icon + '</span><b>' + esc(s.name) + '</b><small>' + esc(s.desc) + '</small></button>';
    }).join('');
  }
  $('svcGrid').addEventListener('click', function (e) {
    var b = e.target.closest('[data-svc]'); if (b) order(ST.byId(ST.service, b.getAttribute('data-svc')));
  });

  function renderFilms() {
    $('films').innerHTML = ST.films.map(function (f, i) {
      return '<button type="button" class="film" data-film="' + i + '"><span class="th" style="background-image:url(\'' + f.img + '\')"></span>' + (f.wip ? '<span class="wip">' + T('In corso') + '</span>' : '') +
        '<span class="meta"><small>' + esc(f.team) + '</small><b>' + esc(f.title) + '</b></span></button>';
    }).join('');
  }
  $('films').addEventListener('click', function (e) {
    var b = e.target.closest('[data-film]'); if (!b) return;
    var f = ST.films[+b.getAttribute('data-film')];
    openInspect([{ kicker: f.team, title: f.title, img: f.img, video: f.video, link: f.link, text: f.wip ? [T('Progetto in corso: i risultati arriveranno a fine stagione.')] : [T('Apri la scheda completa nel portfolio per foto, verifiche e risultati.')] }]);
  });

  /* ---------- quiz ---------- */
  var QZ = { i: null, picked: {} };
  function nextOpen() { for (var i = 0; i < ST.quiz.length; i++) if (!G.quiz[i]) return i; return -1; }
  function renderQuiz() {
    var box = $('quiz');
    if (QZ.i === null || G.quiz[QZ.i]) QZ.i = nextOpen();
    if (QZ.i < 0) {
      var n = count(G.quiz);
      box.innerHTML = '<div class="quiz-end"><div class="score">' + n + '/' + ST.quiz.length + '</div><h3 class="quiz-q">' + T('Quiz completato!') + '</h3><p>' +
        T(G.items.wings ? 'La spilla con le ali è già nel tuo zaino.' : 'Passa in galley: l’assistente di volo ha un regalo per te.') + '</p>' +
        '<div class="quiz-actions" style="justify-content:center"><button type="button" class="btn ghost" data-qz="replay">' + T('Rivedi le domande') + '</button>' +
        (G.items.wings ? '' : '<button type="button" class="btn primary" data-qz="galley">' + T('Vai in galley') + '</button>') + '</div></div>';
      return;
    }
    var q = ST.quiz[QZ.i];
    QZ.picked = {};
    box.innerHTML = '<div class="quiz-top"><div class="quiz-dots">' + ST.quiz.map(function (x, i) { return '<i class="' + (G.quiz[i] ? 'ok' : i === QZ.i ? 'on' : '') + '"></i>'; }).join('') + '</div><span class="quiz-n">' + T('Domanda {n} di {m}').replace('{n}', QZ.i + 1).replace('{m}', ST.quiz.length) + '</span></div>' +
      '<h3 class="quiz-q">' + esc(q.q) + '</h3><div class="quiz-opts">' + q.options.map(function (o, i) { return '<button type="button" data-ans="' + i + '"><span class="k">' + 'ABCD'[i] + '</span>' + esc(o) + '</button>'; }).join('') + '</div><div id="quizFb"></div>';
  }
  $('quiz').addEventListener('click', function (e) {
    var a = e.target.closest('[data-ans]');
    var c = e.target.closest('[data-qz]');
    if (c) {
      var what = c.getAttribute('data-qz');
      if (what === 'next') { QZ.i = nextOpen(); if (QZ.i < 0) { G.quizDone = true; updateHUD(); toast('🪽', T('Quiz completato: l’assistente di volo ti aspetta in galley')); } renderQuiz(); }
      if (what === 'replay') { QZ.i = 0; renderReview(); }
      if (what === 'galley') { closeOv('ovIfe'); setTimeout(talkCrew, 300); }
      return;
    }
    if (!a || a.disabled) return;
    var q = ST.quiz[QZ.i], k = +a.getAttribute('data-ans');
    if (k === q.answer) {
      a.classList.add('ok');
      qsa('[data-ans]', $('quiz')).forEach(function (b) { b.disabled = true; });
      sfx.found();
      var first = !G.quiz[QZ.i];
      G.quiz[QZ.i] = true;
      $('quizFb').innerHTML = '<p class="quiz-fb ok">' + esc(q.explain) + '</p><div class="quiz-actions"><button type="button" class="btn primary" data-qz="next">' + T(nextOpen() < 0 ? 'Fine' : 'Avanti') + '</button></div>';
      qsa('.quiz-dots i', $('quiz'))[QZ.i].className = 'ok';
      if (first) updateHUD();
      if (nextOpen() < 0) { G.quizDone = true; save(); }
    } else {
      a.classList.add('ko'); a.disabled = true; sfx.deny();
      $('quizFb').innerHTML = '<p class="quiz-fb">' + T('Non proprio. Riprova con un’altra risposta.') + '</p>';
    }
  });
  function renderReview() {
    $('quiz').innerHTML = '<h3 class="quiz-q">' + T('Le risposte giuste') + '</h3><div class="quiz-opts">' + ST.quiz.map(function (q) {
      return '<button type="button" class="ok" disabled><span class="k">✓</span>' + esc(q.q) + ' · ' + esc(q.options[q.answer]) + '</button>';
    }).join('') + '</div>';
  }

  /* =================================================================
     COCKPIT
     ================================================================= */
  function onComplete() {
    if (G.doorOpen) return;
    unlockDoor();                                /* l'atterraggio ora lo fa il giocatore, dal cockpit */
  }
  function unlockDoor() {
    if (G.doorOpen) return;
    G.doorOpen = true;
    sfx.success();
    setTimeout(function () { pa('cockpitOpen'); }, 900);
    toast('🔓', T('La porta del cockpit è aperta: alzati e vai in fondo al corridoio'));
    var door = doc.querySelector('[data-hot="cockpit"]');
    door.classList.add('unlocked');
    updateHUD();
    saveNow();
  }
  /* ---------- corridoio in prima persona ---------- */
  var AI = null, aisleOn = false, aislePlace = '';
  function standUp(goal) {
    if (screen !== 'cabin' || aisleOn) { if (AI && goal) AI.A.goal = goal; return; }
    if (DLG.open) closeDialog();
    if (body.classList.contains('tray-open')) toggleTray();
    if (!AI) AI = window.Aisle.create({ canvas: $('aisleCv'), reduce: reduce, shake: function () { return S.shakeY; }, doorOpen: function () { return G.doorOpen; }, know: knowledge, arrive: function () { aislePlace = ''; } });
    aisleOn = true; body.classList.add('in-aisle'); $('aisleView').hidden = false;
    AI.resize(); AI.A.v = 0; AI.A.dir = 0; AI.A.goal = goal || 1.6; aislePlace = '';
    sfx.seatbelt();
  }
  function sitDown() {
    aisleOn = false; body.classList.remove('in-aisle'); $('aisleView').hidden = true;
    if (AI) { AI.A.z = 0.05; AI.A.dir = 0; AI.A.goal = null; }
    sfx.seatbelt(); requestAnimationFrame(resizeAll);
  }
  var ACT = {
    sit: { label: 'Siediti al 23A', fn: sitDown },
    open: { label: 'Apri la tendina', fn: function () { AI.A.openT = 1; sfx.shade(false, 0.6); } },
    shut: { label: 'Chiudi la tendina', fn: function () { AI.A.openT = 0; sfx.shade(true, 0.6); } },
    crew: { label: 'Parla con l’assistente di volo', fn: function () { talkCrew(); } },
    note: { label: 'Leggi il foglietto', fn: function () { sfx.pageTurn(); toast('📝', T('«Codice della porta: prima il gate, poi la fila. Due cifre e due cifre.» Guarda la carta d’imbarco.')); } },
    code: { label: 'Digita il codice', fn: function () { openKeypad(); } },
    enter: { label: 'Entra nel cockpit', fn: function () { enterCockpit(); } }
  };
  function aisleActs() {
    var p = AI.place(), list = p === 'seat' ? ['sit'] : p === 'curtain' ? [AI.A.openT ? 'shut' : 'open'] : p === 'galley' ? (G.doorOpen ? ['crew'] : ['crew', 'note']) : p === 'door' ? [G.doorOpen ? 'enter' : 'code'] : [];
    var key = list.join();
    if (key === aislePlace) return; aislePlace = key;
    $('aisleActs').innerHTML = list.map(function (k, i) { return '<button type="button" class="btn ' + (i ? 'ghost' : 'primary') + '" data-act="' + k + '">' + esc(T(ACT[k].label)) + (i ? '' : ' <kbd>E</kbd>') + '</button>'; }).join('');
  }
  function act(k) { if (!k || !ACT[k]) return; sfx.ui(); AI.A.goal = null; ACT[k].fn(); aislePlace = ''; }
  $('aisleActs').addEventListener('click', function (e) { var b = e.target.closest('[data-act]'); if (b) act(b.getAttribute('data-act')); });
  $('aisleCv').addEventListener('click', function () { if (!DLG.open) AI.A.goal = AI.next(); });
  $('aisleCv').addEventListener('pointermove', function (e) { if (e.pointerType !== 'touch') AI.A.yawT = (e.clientX / window.innerWidth - 0.5) * 0.3; });
  qsa('[data-walk]').forEach(function (b) {
    var v = +b.getAttribute('data-walk');
    b.addEventListener('pointerdown', function (e) { e.preventDefault(); AI.A.dir = v; });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (n) { b.addEventListener(n, function () { AI.A.dir = 0; }); });
    b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  });
  $('btnStand').addEventListener('click', function () { standUp(); });

  /* ---------- tastierino: gate (01) + fila (23) dalla carta d'imbarco ---------- */
  var KP = '', CODE = '0123';
  function openKeypad() { KP = ''; kpShow(); $('kpNext').textContent = T('Conoscenza') + ' ' + knowledge() + '% · ' + objective(); openOv('ovKeypad'); }
  function kpShow(cls) { $('kpScreen').textContent = (KP + '––––').slice(0, 4).split('').join(' '); $('kpScreen').className = 'kp-screen' + (cls ? ' ' + cls : ''); }
  $('kpGrid').innerHTML = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', '✓'].map(function (k) { return '<button type="button" data-k="' + k + '"' + (k === '⌫' ? ' aria-label="' + T('Cancella') + '"' : k === '✓' ? ' aria-label="' + T('Conferma') + '"' : '') + '>' + k + '</button>'; }).join('');
  function kpPress(k) {
    if (k === '⌫') KP = KP.slice(0, -1); else if (k !== '✓' && KP.length < 4) KP += k;
    sfx.click(); kpShow();
    if (KP.length === 4) {
      var ok = KP === CODE; kpShow(ok ? 'ok' : 'ko');
      if (ok) setTimeout(function () { closeOv('ovKeypad'); unlockDoor(); aislePlace = ''; }, 450);
      else { sfx.deny(); setTimeout(function () { KP = ''; kpShow(); }, 700); }
    }
  }
  $('kpGrid').addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (b) kpPress(b.getAttribute('data-k')); });

  /* ---------- cockpit: briefing, volo, esito ---------- */
  var CK = { alt: 9000, gs: 250, pitch: 1, bank: 0, onGround: false, phase: 'cruise', sub: 'cruise', progress: 0.9, distX: 0, flap: 0, gear: 0, spoiler: 0, turb: 0, wingFlex: 0, rwyX: null, shakeY: 0 };
  var ckViews = null, PI = null, flying = false, landed = false, flown = false;
  function card(id) { ['ckStart', 'ckEnd'].forEach(function (c) { $(c).hidden = c !== id; }); $('screen-cockpit').classList.toggle('flying', !id); }
  function enterCockpit() {
    G.cockpit = true; saveNow();
    sfx.door(); closeDialog();
    screen = 'cockpit'; flying = false; landed = false; flown = false;
    $('screen-cabin').hidden = true; $('screen-cockpit').hidden = false;
    body.classList.remove('state-cabin'); body.classList.add('state-cockpit');
    var intro = $('ckIntro'), clone = intro.cloneNode(true); intro.parentNode.replaceChild(clone, intro);
    CK.distX = S.distX;
    if (!PI) PI = window.Pilot.create({
      sky: SKY, sfx: sfx, reduce: reduce, toast: toast, distX: function () { return CK.distX; }, end: flightEnd,
      weather: function (storm) { SKY.setWeather(storm ? 'storm' : G.settings.weather); if (storm) SKY.lightning(); },
      ui: function (u) {
        $('ckGear').setAttribute('aria-pressed', !!u.gear); $('ckAp').setAttribute('aria-pressed', u.ap); $('ckFlap').setAttribute('aria-pressed', u.flap > 0);
        $('ckFlapT').textContent = T('Flap ' + (u.flap === 0 ? '0' : u.flap === 1 ? '30' : '15'));
      }
    });
    if (!ckViews) ckViews = { sky: SKY.view($('ckSky'), 'nose', { maxDpr: 1.25, overlay: PI.overlay }) };
    requestAnimationFrame(function () { ckViews.sky.resize(); });
    card('ckStart');
    setTimeout(function () { if (screen === 'cockpit' && !flying) $('ckFly').focus({ preventScroll: true }); }, 2400);
    updateHUD();
  }
  function takeOver(final) { flying = true; flown = true; landed = false; if (final) PI.retry(); else PI.start(); card(null); lastCue = ''; if (doc.activeElement) doc.activeElement.blur(); if (final) PI.F.D = 13; }
  function endStats(list) { $('ckStats').innerHTML = list.map(function (s) { return '<li><b>' + s[0] + '</b><small>' + esc(s[1]) + '</small></li>'; }).join(''); }
  function story() { return knowledge() >= 100 ? ST.cockpit.text + (ST.isFilled(ST.cockpit.personal) ? ' ' + ST.cockpit.personal : '') : T('Se vuoi conoscere meglio Andrea, in cabina ci sono altri timbri da trovare. Se hai già un progetto in mente, scrivigli.'); }
  function flightEnd(r) {
    flying = false;
    setTimeout(function () {
      if (screen !== 'cockpit') return;
      $('ckRetry').hidden = false; $('ckAgain').hidden = false;
      if (r.ok) {
        landed = true; G.flights++; G.stars = Math.max(G.stars || 0, r.stars); saveNow();
        $('ckKick').textContent = T('Atterrato a TUO') + (r.ap ? ' · ' + T('con autopilota') : '');
        $('ckStars').innerHTML = [1, 2, 3].map(function (n) { return '<i class="' + (n <= r.stars ? 'on' : '') + '">★</i>'; }).join('');
        $('ckEndTitle').textContent = T(r.stars === 3 ? 'Atterraggio perfetto!' : r.stars === 2 ? 'Bel volo!' : 'Tutti a terra, sani e salvi.');
        $('ckText').textContent = story();
        endStats([[r.fpm, T('piedi al minuto al contatto')], [r.off + ' m', T('dal centro pista')], [r.comfort + '%', T('passeggeri contenti')]]);
        $('ckRetry').textContent = T('Rifai l’atterraggio');
        sfx.success(); confetti();
      } else {
        $('ckKick').textContent = T('Riattaccata'); $('ckStars').innerHTML = '';
        $('ckEndTitle').textContent = T('Quasi. Si riprova!');
        $('ckText').textContent = r.why + ' ' + T('Nessun problema: riparti da 13 km dalla pista.');
        $('ckStats').innerHTML = ''; $('ckRetry').textContent = T('Riprova l’atterraggio');
      }
      $('ckLinks').hidden = !r.ok; card('ckEnd'); updateHUD();
      setTimeout(function () { var f = r.ok ? doc.querySelector('#ckLinks .btn') : $('ckRetry'); f.focus({ preventScroll: true }); }, 60);
    }, r.ok ? 900 : 500);
  }
  function showContacts() {
    $('ckKick').textContent = T('Contatti'); $('ckStars').innerHTML = ''; $('ckEndTitle').textContent = 'Andrea Borgianni'; $('ckText').textContent = story();
    endStats([[count(G.stamps) + '/' + ST.stamps.length, ST.cockpit.stats[0].label], [count(G.items) + '/' + ST.items.length, ST.cockpit.stats[1].label], [Math.max(1, Math.round(G.playMs / 60000)), ST.cockpit.stats[2].label]]);
    $('ckLinks').hidden = false; $('ckRetry').hidden = true; $('ckAgain').hidden = false; $('ckAgain').textContent = T('Prendi i comandi'); card('ckEnd');
  }
  function leaveCockpit() {
    if (PI) PI.stop(); flying = false; SKY.setWeather(G.settings.weather);
    screen = 'cabin';
    $('screen-cockpit').hidden = true; $('screen-cabin').hidden = false;
    body.classList.remove('state-cockpit'); body.classList.add('state-cabin');
    if (landed) { S.alt = 0; S.onGround = true; S.pitch = 0; S.bank = 0; S.gear = 1; S.flap = 0; S.turbTarget = 0; arrive(); }
    requestAnimationFrame(resizeAll); aislePlace = '';
  }
  $('ckFly').addEventListener('click', function () { takeOver(false); });
  $('ckFinal').addEventListener('click', function () { takeOver(true); });
  $('ckRetry').addEventListener('click', function () { takeOver(true); });
  $('ckAgain').addEventListener('click', function () { this.textContent = T('Vola di nuovo'); takeOver(false); });
  $('ckContacts').addEventListener('click', showContacts);
  /* salta: ogni pulsante porta alla fase successiva, senza toccare i progressi */
  function skipToCockpit() {
    if (screen === 'gate') { startGame(true); var w = setInterval(function () { if (screen !== 'gate') { clearInterval(w); if (screen === 'cabin') enterCockpit(); } }, 60); return; }
    if (screen === 'cabin') enterCockpit();
  }
  ['btnSkipGate', 'btnSkip', 'btnSkipAisle'].forEach(function (id) { $(id).addEventListener('click', skipToCockpit); });
  $('ckSkip').addEventListener('click', function () {
    if (!flying) return;
    if (PI.F.D > 14) { takeOver(true); return; }
    PI.stop(); flying = false; showContacts();
  });
  $('ckExit').addEventListener('click', function () { PI.stop(); leaveCockpit(); });
  qsa('[data-ck-back]').forEach(function (b) { b.addEventListener('click', leaveCockpit); });
  $('ckGear').addEventListener('click', function () { PI.gear(); this.blur(); });
  $('ckFlap').addEventListener('click', function () { PI.flaps(); this.blur(); });
  $('ckAp').addEventListener('click', function () { PI.ap(); this.blur(); });
  $('ckThr').addEventListener('input', function () { if (PI) PI.throttle(this.value / 100); });
  $('ckThr').addEventListener('change', function () { this.blur(); });
  /* cloche: trascinamento sul pomello o sul parabrezza */
  [$('ckStick'), $('ckSky')].forEach(function (el, n) {
    var id = null, sx = 0, sy = 0;
    el.addEventListener('pointerdown', function (e) {
      if (!flying || id !== null) return; e.preventDefault(); id = e.pointerId;
      if (n) { sx = e.clientX; sy = e.clientY; } else { var r = el.getBoundingClientRect(); sx = r.left + r.width / 2; sy = r.top + r.height / 2; }
      try { el.setPointerCapture(id); } catch (er) { /* ok */ } mv(e);
    });
    function mv(e) { if (e.pointerId !== id) return; var k = n ? 110 : el.clientWidth * 0.36; PI.stick(clamp((e.clientX - sx) / k, -1, 1), clamp((e.clientY - sy) / k, -1, 1), true); }
    el.addEventListener('pointermove', mv);
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (k) { el.addEventListener(k, function (e) { if (e.pointerId === id) { id = null; PI.stick(0, 0, false); } }); });
  });
  var lastCue = '';
  function cockpitUI() {
    var f = PI.F, c = PI.cue(), key = c.join('|');
    if (key !== lastCue) { lastCue = key; $('ckCue').textContent = c[0]; $('ckCue').className = 'ck-cue ' + c[1]; if (c[1] === 'bad') sfx.deny(); }
    $('ckSpd').textContent = Math.round(f.spd); $('ckAlt').textContent = fmt(PI.S.alt); $('ckSkip').textContent = T(f.D > 14 ? 'Salta all’atterraggio »' : 'Salta ai contatti »'); $('ckDist').textContent = Math.max(0, f.D).toFixed(f.D < 10 ? 1 : 0); $('ckComfort').textContent = Math.round(f.comfort);
    $('ckThr').value = Math.round(f.thr * 100);
    $('ckKnob').style.transform = 'translate(' + (f.cx * 34).toFixed(1) + '%,' + (f.cy * 34).toFixed(1) + '%)';
  }

  /* ---------- tastiera ---------- */
  function gameKey(e, down) {
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && e.target.type !== 'range') return;
    if (screen === 'cockpit') { if (flying && PI.key(e, down)) e.preventDefault(); return; }
    if (screen !== 'cabin' || e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (!$('ovKeypad').hidden) { if (down && (/^\d$/.test(k) || k === 'Backspace')) { kpPress(k === 'Backspace' ? '⌫' : k); e.preventDefault(); } return; }
    if (!$('ovIfe').hidden && IFE.tab === 'game' && (k === ' ' || k === 'ArrowUp')) { if (!e.repeat) paper().press(down); e.preventDefault(); return; }
    if (anyOverlay()) return;
    var dir = k === 'ArrowUp' || k === 'w' ? 1 : k === 'ArrowDown' || k === 's' ? -1 : 0;
    if (dir) {
      if (DLG.open) return;
      e.preventDefault();
      if (!aisleOn) { if (down && dir > 0) { standUp(); AI.A.goal = null; AI.A.dir = 1; } return; }
      AI.A.dir = down ? dir : AI.A.dir === dir ? 0 : AI.A.dir; return;
    }
    if (!aisleOn) return;
    if (k === 'a' || k === 'ArrowLeft') AI.A.yawT = down ? -0.32 : 0;
    if (k === 'd' || k === 'ArrowRight') AI.A.yawT = down ? 0.32 : 0;
    if (k === 'e' && down && !e.repeat && !DLG.open) act(aislePlace.split(',')[0]);
  }
  doc.addEventListener('keydown', function (e) { gameKey(e, true); });
  doc.addEventListener('keyup', function (e) { gameKey(e, false); });
  window.addEventListener('blur', function () { if (AI) AI.A.dir = 0; });

  function confetti() {
    if (reduce) return;
    var box = doc.createElement('div'); box.className = 'confetti';
    var cols = ['#F57A1F', '#FF9A55', '#3ee07a', '#58b4ff', '#ffd84a', '#ffffff'];
    for (var i = 0; i < 90; i++) {
      var c = doc.createElement('i');
      c.style.left = (Math.random() * 100) + '%';
      c.style.background = cols[i % cols.length];
      c.style.animationDelay = (Math.random() * 0.9) + 's';
      c.style.animationDuration = (2.4 + Math.random() * 1.6) + 's';
      c.style.transform = 'rotate(' + (Math.random() * 360) + 'deg)';
      box.appendChild(c);
    }
    $('screen-cockpit').appendChild(box);
    setTimeout(function () { box.remove(); }, 5000);
  }
  /* =================================================================
     MENU E IMPOSTAZIONI
     ================================================================= */
  function setTime(name, instant) {
    ['dawn', 'day', 'golden', 'dusk', 'night'].forEach(function (t) { body.classList.toggle('time-' + t, t === name); });
    SKY.setTime(name, instant);
    G.settings.time = name; save();
    if (name !== 'night') $('winMsg').classList.remove('show');
  }
  function setWeather(name, instant) {
    ['clear', 'cloudy', 'storm'].forEach(function (t) { body.classList.toggle('wx-' + t, t === name); });
    SKY.setWeather(name, instant);
    G.settings.weather = name; save();
  }
  function setSound(on) {
    G.settings.sound = on; save();
    if (AU) AU.setEnabled(on);
    $('hudSound').setAttribute('aria-pressed', on);
    $('optSound').checked = on;
  }
  function openMenu() {
    var ph = S.phase;
    qsa('#segPhase button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-v') === ph); });
    qsa('#segTime button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-v') === G.settings.time); });
    qsa('#segWeather button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-v') === G.settings.weather); });
    $('optSound').checked = G.settings.sound; $('optAuto').checked = G.settings.auto;
    resetArm(false);
    openOv('ovMenu');
  }
  function segHandler(id, fn) {
    $(id).addEventListener('click', function (e) {
      var b = e.target.closest('[data-v]'); if (!b) return;
      qsa('button', $(id)).forEach(function (x) { x.classList.toggle('on', x === b); });
      sfx.ui(); fn(b.getAttribute('data-v'));
    });
  }
  segHandler('segPhase', function (v) { closeOv('ovMenu'); setPhase(v, { jump: true }); });
  segHandler('segTime', function (v) { setTime(v); });
  segHandler('segWeather', function (v) { setWeather(v); });
  $('optSound').addEventListener('change', function () { setSound(this.checked); });
  $('optAuto').addEventListener('change', function () { G.settings.auto = this.checked; save(); });
  var resetArmed = 0;
  function resetArm(on) {
    var b = $('btnReset');
    clearTimeout(resetArmed);
    b.textContent = T(on ? 'Conferma: cancella tutti i progressi' : 'Reset progressi');
    b.classList.toggle('primary', on); b.classList.toggle('ghost', !on);
    if (on) resetArmed = setTimeout(function () { resetArm(false); }, 4000);
    b.dataset.armed = on ? '1' : '';
  }
  $('btnReset').addEventListener('click', function () {
    if (!this.dataset.armed) { resetArm(true); sfx.deny(); return; }
    try { localStorage.removeItem(KEY); } catch (e) { /* ok */ }
    location.reload();
  });
  $('hudMenu').addEventListener('click', openMenu);
  $('hudPassport').addEventListener('click', openPassport);
  $('hudBag').addEventListener('click', openBag);
  $('hudSound').addEventListener('click', function () { if (AU) AU.init(); setSound(!G.settings.sound); });
  $('hudHints').addEventListener('click', function () {
    var on = !body.classList.contains('hints-on');
    body.classList.toggle('hints-on', on); this.setAttribute('aria-pressed', on);
    this.textContent = T(on ? 'Nascondi punti interattivi' : 'Mostra punti interattivi');
  });

  /* =================================================================
     IMBARCO E AVVIO
     ================================================================= */
  var views = {};
  function resizeAll() {
    Object.keys(views).forEach(function (k) { views[k].resize(); });
    Object.keys(IFE.views).forEach(function (k) { IFE.views[k].resize(); });
    if (ckViews) ckViews.sky.resize();
    if (AI && aisleOn) AI.resize();
    measure();
  }
  window.addEventListener('resize', function () { clearTimeout(resizeAll.t); resizeAll.t = setTimeout(resizeAll, 120); });

  function initGate() {
    var k = knowledge();
    var has = k > 0 || count(G.items) > 0;
    $('btnContinue').hidden = !has;
    if (has) { $('continueInfo').textContent = '· ' + k + '%'; $('btnNew').textContent = T('Nuovo volo'); $('btnNew').classList.replace('primary', 'ghost'); $('btnContinue').classList.replace('ghost', 'primary'); }
    $('optAudio').checked = G.settings.sound;
    setTime(G.settings.time, true);
    setWeather(G.settings.weather, true);
    views.gate = SKY.view($('gateSky'), 'gate', { maxDpr: 1.5 });
  }

  function startGame(resume) {
    if (AU) { AU.init(); }
    var audioOn = $('optAudio').checked;
    if (!resume) {
      var keep = G.settings; G = blank(keep); lastK = 0; saveNow();
    }
    setSound(audioOn);
    var gate = $('screen-gate');
    gate.classList.add('leaving');
    setTimeout(function () {
      gate.hidden = true; gate.classList.remove('leaving');
      $('screen-cabin').hidden = false;
      body.classList.remove('state-gate'); body.classList.add('state-cabin', 'js-shake');
      screen = 'cabin';
      if (!views.win) {
        var rc = doc.createElement('canvas'); rc.className = 'win-rain';
        $('winMsg').parentNode.insertBefore(rc, $('winMsg'));
        views.win = SKY.view($('sky'), 'window', { rainCanvas: rc });
      }
      requestAnimationFrame(resizeAll);
      setShade(0);
      if (resume) { setPhase('cruise', { jump: true }); S.cruiseAnnounced = true; }
      else {
        setPhase('gate');
        setTimeout(function () { pa('boarding'); }, 800);
        setTimeout(function () { if (screen === 'cabin' && !anyOverlay()) talkCrew(); }, 3800);
      }
      updateSigns(true);
      lastObj = '';
      updateHUD();
      if (G.doorOpen) doc.querySelector('[data-hot="cockpit"]').classList.add('unlocked');
      else if (knowledge() >= 100) setTimeout(unlockDoor, 1200);
    }, reduce ? 50 : 750);
  }
  $('btnNew').addEventListener('click', function () { startGame(false); });
  $('btnContinue').addEventListener('click', function () { startGame(true); });

  /* lampi: bagliore in cabina e tuono */
  SKY.state.onLightning = function (dist) {
    if (screen !== 'cabin') return;
    var l = $('lightning');
    l.classList.remove('flash'); void l.offsetWidth; l.classList.add('flash');
    sfx.thunder(dist);
  };

  /* =================================================================
     CICLO PRINCIPALE
     ================================================================= */
  var last = performance.now(), frameN = 0, lightAcc = 0, slowAcc = 0, audioAcc = 0;
  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000); last = now; frameN++;
    if (screen === 'gate') {
      SKY.update(dt, S);
      if (views.gate) views.gate.render(S, dt);
    } else if (screen === 'cabin') {
      updateSim(dt);
      updateShake(dt);
      updateParallax(dt);
      SKY.update(dt, S);
      var ifeOpen = !$('ovIfe').hidden;
      if (aisleOn) { AI.update(dt); if (!anyOverlay() || frameN % 3 === 0) AI.draw(SKY.state); aisleActs(); }
      else if (views.win && (!anyOverlay() || frameN % 3 === 0)) views.win.render(S, dt);
      lightAcc += dt; slowAcc += dt; audioAcc += dt;
      if (lightAcc > 0.07) { lightAcc = 0; updateLights(); }
      if (audioAcc > 0.15 && AU) {
        audioAcc = 0;
        AU.setFlight({ n1: S.n1, speed: S.gs / 480, ground: S.onGround, rain: SKY.state.rain, vent: body.classList.contains('vent-on'), reverse: S.reverse });
      }
      if (slowAcc > 0.25) {
        slowAcc = 0;
        updatePhaseLabel(); updateSigns();
        SKY.drawMap($('miniMap'), S, { route: ST.route, legs: ST.legs, visited: G.legs, mini: true });
        $('miniProgress').style.width = (S.progress * 100).toFixed(1) + '%';
        if (ifeOpen && IFE.tab === 'map') renderTelemetry();
      }
      if (ifeOpen) {
        if (IFE.tab === 'map' && frameN % 4 === 0) SKY.drawMap($('ifeMap'), S, { route: ST.route, legs: ST.legs, visited: G.legs, selected: IFE.selected, zoom: MZ.z, panX: MZ.x, panY: MZ.y });
        if (IFE.tab === 'cams') camView().render(S, dt);
        if (IFE.tab === 'game') paper().frame(dt);
      }
      G.playMs += dt * 1000;
    } else if (screen === 'cockpit') {
      var live = flying || landed, V = live || flown ? PI.S : CK;
      if (live) { PI.update(dt); CK.distX = PI.S.distX; }
      else { CK.distX += CK.gs * 0.000514 * TS * dt; CK.bank = reduce ? 0 : Math.sin(now / 7000) * 3; CK.pitch = 1 + Math.sin(now / 5000) * 0.6; }
      SKY.update(dt, V);
      ckViews.sky.render(V, dt);
      if (!reduce) $('ckPanel').style.transform = flying && V.shakeY ? 'translateY(' + (V.shakeY * 0.5).toFixed(1) + 'px)' : '';
      if (frameN % 2 === 0) {
        if (flying) { PI.instruments($('ckPfd'), $('ckNd')); cockpitUI(); }
        else if (!landed && !flown) { SKY.drawPFD($('ckPfd'), CK); SKY.drawND($('ckNd'), CK, ST.legs); }
      }
      audioAcc += dt;
      if (audioAcc > 0.15 && AU) { audioAcc = 0; AU.setFlight({ n1: live ? V.n1 : 0.6, speed: V.gs / 480, ground: V.onGround, rain: SKY.state.rain, reverse: V.reverse }); }
      G.playMs += dt * 1000;
    }
    requestAnimationFrame(frame);
  }

  initGate();
  updateHUD();
  requestAnimationFrame(frame);

  /* accesso per il debug dalla console */
  window.AB2026 = { S: S, get G() { return G; }, knowledge: knowledge, setPhase: setPhase, unlockDoor: unlockDoor, enterCockpit: enterCockpit, standUp: standUp, get aisle() { return AI; }, get pilot() { return PI; } };
})();
