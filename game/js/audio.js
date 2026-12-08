/* =====================================================================
   VOLO AB2026 · audio.js
   Audio procedurale con Web Audio API: nessun file mp3.

   Ambiente continuo (modulato da main.js con CabinAudio.setFlight):
     rombo  : rumore marrone filtrato passa-basso (bassa frequenza dei turbofan)
     ruggito: rumore rosa in passa-banda (getto e scarico)
     fischio: due oscillatori in battimento (pale del fan, sale con N1)
     aria   : rumore bianco filtrato (flusso d'aria sulla fusoliera)
     ronzio : impianti di bordo e condizionamento
     bocchetta, pioggia: livelli separati
   Effetti: ding-dong di chiamata, segnale cinture, tendina, tavolino,
   timbro, oggetto trovato, successo, accesso negato, tuono, carrello,
   atterraggio, sobbalzi di turbolenza, porta del cockpit.
   Voce: annunci del comandante e dell'equipaggio con Web Speech API.
   ===================================================================== */
(function () {
  'use strict';

  var A = {
    ctx: null, master: null, amb: null, sfx: null, nodes: {},
    enabled: true, voice: true, speaking: false,
    noise: {}, voices: [], queue: []
  };

  function now() { return A.ctx.currentTime; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  /* ---------------- buffer di rumore ---------------- */
  function makeNoise(type, seconds) {
    var c = A.ctx, len = Math.floor(c.sampleRate * seconds);
    var buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    var b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, last = 0;
    for (var i = 0; i < len; i++) {
      var w = Math.random() * 2 - 1;
      if (type === 'white') d[i] = w;
      else if (type === 'pink') {
        b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852;
        b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898;
        d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11; b6 = w * 0.115926;
      } else {
        last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5;
      }
    }
    /* dissolvenza ai capi per un loop senza click */
    var fade = Math.floor(c.sampleRate * 0.05);
    for (var j = 0; j < fade; j++) { var k = j / fade; d[j] *= k; d[len - 1 - j] *= k; }
    return buf;
  }
  function loop(buf, rate) {
    var s = A.ctx.createBufferSource(); s.buffer = buf; s.loop = true;
    if (rate) s.playbackRate.value = rate;
    s.start(); return s;
  }
  function gain(v, dest) { var g = A.ctx.createGain(); g.gain.value = v; if (dest) g.connect(dest); return g; }
  function filter(type, f, q, dest) {
    var fl = A.ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; if (q != null) fl.Q.value = q;
    if (dest) fl.connect(dest); return fl;
  }
  function ramp(param, v, tau) { param.setTargetAtTime(v, now(), tau || 0.5); }

  /* ---------------- avvio (richiede un gesto dell'utente) ---------------- */
  function init() {
    if (A.ctx) { if (A.ctx.state === 'suspended') A.ctx.resume(); return true; }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    var c = A.ctx = new AC();
    var comp = c.createDynamicsCompressor();
    comp.threshold.value = -16; comp.knee.value = 12; comp.ratio.value = 3.5; comp.attack.value = 0.01; comp.release.value = 0.25;
    comp.connect(c.destination);
    A.master = gain(A.enabled ? 0.9 : 0, comp);
    A.amb = gain(0, A.master);
    A.ambDuck = gain(1, A.amb);
    A.turbMod = gain(1, A.ambDuck);
    A.sfx = gain(0.85, A.master);

    A.noise.white = makeNoise('white', 2.5);
    A.noise.pink = makeNoise('pink', 4);
    A.noise.brown = makeNoise('brown', 5);

    var N = A.nodes, bus = A.turbMod;
    /* rombo profondo */
    N.rumbleG = gain(0.2, bus);
    N.rumbleF = filter('lowpass', 160, 0.7, N.rumbleG);
    loop(A.noise.brown).connect(N.rumbleF);
    /* ruggito del getto */
    N.roarG = gain(0.05, bus);
    N.roarF = filter('bandpass', 420, 0.7, N.roarG);
    loop(A.noise.pink, 0.9).connect(N.roarF);
    /* fischio del fan: due oscillatori leggermente stonati */
    N.whineG = gain(0.008, bus);
    N.whineF = filter('bandpass', 2400, 6, N.whineG);
    N.whine1 = c.createOscillator(); N.whine1.type = 'triangle'; N.whine1.frequency.value = 2200;
    N.whine2 = c.createOscillator(); N.whine2.type = 'sine'; N.whine2.frequency.value = 2213;
    N.whine1.connect(N.whineF); N.whine2.connect(N.whineF); N.whine1.start(); N.whine2.start();
    /* tono del fan più basso (N1) */
    N.fanG = gain(0.02, bus);
    N.fanF = filter('lowpass', 500, 1, N.fanG);
    N.fan = c.createOscillator(); N.fan.type = 'sawtooth'; N.fan.frequency.value = 110;
    N.fan.connect(N.fanF); N.fan.start();
    /* flusso d'aria sulla fusoliera */
    N.airG = gain(0.03, bus);
    N.airLP = filter('lowpass', 5200, 0.5, N.airG);
    N.airHP = filter('highpass', 900, 0.5, N.airLP);
    loop(A.noise.white).connect(N.airHP);
    /* impianti di bordo */
    N.humG = gain(0.012, A.ambDuck);
    N.hum = c.createOscillator(); N.hum.type = 'sine'; N.hum.frequency.value = 118;
    N.hum2 = c.createOscillator(); N.hum2.type = 'sine'; N.hum2.frequency.value = 236.5;
    var h2 = gain(0.35, N.humG);
    N.hum.connect(N.humG); N.hum2.connect(h2); N.hum.start(); N.hum2.start();
    /* bocchetta dell'aria personale */
    N.ventG = gain(0, A.ambDuck);
    N.ventF = filter('bandpass', 2600, 0.6, N.ventG);
    loop(A.noise.white, 1.03).connect(N.ventF);
    /* pioggia sul vetro */
    N.rainG = gain(0, A.ambDuck);
    N.rainF = filter('bandpass', 5200, 0.4, N.rainG);
    loop(A.noise.white, 0.97).connect(N.rainF);

    ramp(A.amb.gain, 0.85, 1.6);
    loadVoices();
    document.addEventListener('visibilitychange', function () {
      if (!A.ctx) return;
      if (document.hidden) A.ctx.suspend(); else A.ctx.resume();
    });
    return true;
  }

  /* ---------------- modulazione dell'ambiente ----------------
     p.n1 0-1 spinta, p.speed 0-1 velocità, p.ground 0-1 a terra,
     p.turb 0-1, p.rain 0-1, p.vent bool, p.reverse bool         */
  var last = {};
  function setFlight(p) {
    if (!A.ctx) return;
    var N = A.nodes, n1 = clamp(p.n1 || 0, 0, 1.1), sp = clamp(p.speed || 0, 0, 1.2);
    var key = [n1.toFixed(2), sp.toFixed(2), (p.ground ? 1 : 0), (p.rain || 0).toFixed(2), p.vent ? 1 : 0, p.reverse ? 1 : 0].join();
    if (key === last.key) return;
    last.key = key;
    var rev = p.reverse ? 0.35 : 0;
    ramp(N.rumbleG.gain, 0.12 + n1 * 0.32 + rev + (p.ground ? sp * 0.2 : 0), 0.6);
    ramp(N.rumbleF.frequency, 120 + n1 * 300 + rev * 300, 0.8);
    ramp(N.roarG.gain, 0.02 + n1 * 0.1 + rev * 0.3, 0.6);
    ramp(N.roarF.frequency, 300 + n1 * 600, 0.8);
    ramp(N.whineG.gain, 0.004 + n1 * 0.016, 0.8);
    ramp(N.whine1.frequency, 1900 + n1 * 1700, 1.2);
    ramp(N.whine2.frequency, 1912 + n1 * 1716, 1.2);
    ramp(N.fanG.gain, 0.006 + n1 * 0.022, 0.8);
    ramp(N.fan.frequency, 70 + n1 * 95, 1.2);
    ramp(N.airG.gain, 0.012 + sp * 0.11, 0.9);
    ramp(N.airLP.frequency, 2600 + sp * 4200, 0.9);
    ramp(N.ventG.gain, p.vent ? 0.05 : 0, 0.25);
    ramp(N.rainG.gain, (p.rain || 0) * 0.07, 0.8);
  }

  /* ---------------- mattoni per gli effetti ---------------- */
  function tone(f, t0, dur, o) {
    o = o || {};
    var c = A.ctx, osc = c.createOscillator(), g = c.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(f, t0);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t0 + (o.glide || dur));
    if (o.detune) osc.detune.value = o.detune;
    var v = o.vol == null ? 0.2 : o.vol, at = o.attack || 0.005;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(v, t0 + at);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    if (o.filter) { var fl = filter(o.filter.type, o.filter.f, o.filter.q); g.connect(fl); fl.connect(o.dest || A.sfx); }
    else g.connect(o.dest || A.sfx);
    osc.start(t0); osc.stop(t0 + dur + 0.05);
    return osc;
  }
  function burst(t0, dur, o) {
    o = o || {};
    var c = A.ctx, s = c.createBufferSource(), g = c.createGain();
    s.buffer = A.noise[o.noise || 'white'];
    if (o.rate) s.playbackRate.value = o.rate;
    var fl = filter(o.type || 'bandpass', o.f || 1000, o.q == null ? 1 : o.q);
    if (o.fTo) fl.frequency.exponentialRampToValueAtTime(o.fTo, t0 + dur);
    var v = o.vol == null ? 0.2 : o.vol;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(v, t0 + (o.attack || 0.004));
    if (o.hold) g.gain.setValueAtTime(v, t0 + o.hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    s.connect(fl); fl.connect(g); g.connect(o.dest || A.sfx);
    s.start(t0, Math.random() * 1.5); s.stop(t0 + dur + 0.05);
  }
  /* campanello con parziali inarmoniche, come i chime di cabina */
  function bell(f, t0, dur, vol) {
    tone(f, t0, dur, { vol: vol, attack: 0.004 });
    tone(f * 2.003, t0, dur * 0.55, { vol: vol * 0.28 });
    tone(f * 3.01, t0, dur * 0.3, { vol: vol * 0.1 });
    tone(f * 4.2, t0, dur * 0.12, { vol: vol * 0.05 });
    tone(f * 0.5, t0, dur * 0.8, { vol: vol * 0.12 });
  }
  function ready() { return A.ctx && A.enabled; }

  var SFX = {
    /* ding-dong di chiamata e degli annunci (alto poi basso) */
    dingDong: function () {
      if (!ready()) return; var t = now();
      bell(698.5, t, 1.9, 0.2); bell(554.4, t + 0.62, 2.4, 0.2);
    },
    /* chiamata dell'assistente: doppio ding-dong */
    call: function () {
      if (!ready()) return; var t = now();
      bell(880, t, 1.2, 0.16); bell(698.5, t + 0.32, 1.6, 0.16);
      bell(880, t + 1.0, 1.2, 0.12); bell(698.5, t + 1.32, 1.8, 0.12);
    },
    /* segnale delle cinture: un solo rintocco limpido */
    seatbelt: function () {
      if (!ready()) return; var t = now();
      bell(784, t, 1.7, 0.18);
    },
    click: function () {
      if (!ready()) return; var t = now();
      burst(t, 0.05, { type: 'highpass', f: 2500, vol: 0.18 });
      tone(1800, t, 0.03, { vol: 0.05, type: 'square', filter: { type: 'lowpass', f: 3000 } });
    },
    ui: function () {
      if (!ready()) return; var t = now();
      tone(1320, t, 0.06, { vol: 0.04 }); tone(1980, t + 0.01, 0.05, { vol: 0.02 });
    },
    /* tendina: fruscio filtrato con piccoli scatti del meccanismo */
    shade: function (down, amount) {
      if (!ready()) return; var t = now(), d = 0.25 + (amount || 0.5) * 0.4;
      burst(t, d, { type: 'bandpass', f: down ? 2600 : 1600, fTo: down ? 1400 : 3000, q: 1.6, vol: 0.12, hold: d * 0.6 });
      var n = Math.round(d * 22);
      for (var i = 0; i < n; i++) burst(t + i * d / n, 0.018, { type: 'highpass', f: 3500, vol: 0.035 });
      burst(t + d, 0.06, { type: 'lowpass', f: 900, vol: 0.12 });
    },
    /* tavolino: scatto del fermo, cigolio della cerniera, colpo a fine corsa */
    tray: function (open) {
      if (!ready()) return; var t = now();
      burst(t, 0.04, { type: 'highpass', f: 2200, vol: 0.2 });
      tone(1400, t, 0.04, { vol: 0.05, type: 'square', filter: { type: 'bandpass', f: 1800, q: 4 } });
      burst(t + 0.06, 0.45, { type: 'bandpass', f: open ? 900 : 1300, fTo: open ? 1400 : 800, q: 8, vol: 0.04, noise: 'pink' });
      var hit = t + (open ? 0.48 : 0.32);
      tone(110, hit, 0.25, { vol: 0.35, to: 60, glide: 0.2 });
      burst(hit, 0.12, { type: 'lowpass', f: 1200, vol: 0.25, noise: 'pink' });
      if (open) tone(150, hit + 0.12, 0.12, { vol: 0.12, to: 90 });
    },
    bin: function (open) {
      if (!ready()) return; var t = now();
      burst(t, 0.05, { type: 'highpass', f: 2000, vol: 0.2 });
      burst(t + 0.05, 0.5, { type: 'bandpass', f: 700, fTo: 1100, q: 3, vol: 0.06, noise: 'pink' });
      tone(open ? 90 : 120, t + 0.45, 0.3, { vol: 0.3, to: 55 });
    },
    /* timbro sul passaporto: colpo sordo e schiocco della carta */
    stamp: function () {
      if (!ready()) return; var t = now();
      tone(95, t, 0.22, { vol: 0.55, to: 42, glide: 0.18 });
      burst(t, 0.16, { type: 'lowpass', f: 2200, fTo: 500, vol: 0.4, noise: 'pink' });
      burst(t + 0.005, 0.05, { type: 'highpass', f: 3000, vol: 0.2 });
      burst(t + 0.12, 0.06, { type: 'bandpass', f: 1400, q: 2, vol: 0.06 });
    },
    found: function () {
      if (!ready()) return; var t = now();
      [1046.5, 1318.5, 1568].forEach(function (f, i) { tone(f, t + i * 0.08, 0.5, { vol: 0.09 }); tone(f * 2, t + i * 0.08, 0.25, { vol: 0.02 }); });
    },
    knowledge: function () {
      if (!ready()) return; var t = now();
      tone(1568, t, 0.35, { vol: 0.06 }); tone(2093, t + 0.07, 0.45, { vol: 0.05 });
    },
    success: function () {
      if (!ready()) return; var t = now();
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(function (f, i) {
        tone(f, t + i * 0.11, 1.2, { vol: 0.09, type: 'triangle' });
        tone(f * 2, t + i * 0.11, 0.6, { vol: 0.025 });
      });
      for (var j = 0; j < 14; j++) tone(2000 + Math.random() * 3000, t + 0.5 + j * 0.05, 0.25, { vol: 0.012 });
    },
    deny: function () {
      if (!ready()) return; var t = now();
      tone(220, t, 0.14, { vol: 0.12, type: 'square', filter: { type: 'lowpass', f: 900 } });
      tone(165, t + 0.16, 0.22, { vol: 0.12, type: 'square', filter: { type: 'lowpass', f: 800 } });
    },
    pageTurn: function () {
      if (!ready()) return; var t = now();
      burst(t, 0.3, { type: 'bandpass', f: 3200, fTo: 1800, q: 0.8, vol: 0.08, noise: 'pink' });
    },
    /* tuono: rumore marrone con rimbombo; più lontano = più ritardo e più cupo */
    thunder: function (dist) {
      if (!ready()) return;
      dist = dist == null ? 0.5 : dist;
      var t = now() + 0.2 + dist * 2.6, dur = 2.5 + dist * 2.5, v = 0.6 - dist * 0.35;
      burst(t, dur, { noise: 'brown', type: 'lowpass', f: 380 - dist * 220, q: 0.7, vol: v, attack: 0.04 + dist * 0.2 });
      for (var i = 0; i < 4; i++) burst(t + 0.3 + i * (0.35 + Math.random() * 0.4), 0.9, { noise: 'brown', type: 'lowpass', f: 160, vol: v * 0.6, attack: 0.05 });
      if (dist < 0.3) burst(t, 0.25, { type: 'highpass', f: 1500, vol: 0.2 });
    },
    gear: function (down) {
      if (!ready()) return; var t = now();
      var o = tone(85, t, 2.2, { vol: 0.08, type: 'sawtooth', to: down ? 70 : 110, glide: 2, filter: { type: 'lowpass', f: 400 } });
      burst(t, 2.2, { type: 'lowpass', f: 600, vol: 0.12, noise: 'brown', hold: 1.6, attack: 0.3 });
      tone(70, t + 2.1, 0.4, { vol: 0.5, to: 40 });
      burst(t + 2.1, 0.2, { type: 'lowpass', f: 1500, vol: 0.3, noise: 'pink' });
      return o;
    },
    flaps: function () {
      if (!ready()) return; var t = now();
      tone(180, t, 1.6, { vol: 0.04, type: 'sawtooth', to: 160, filter: { type: 'lowpass', f: 500 } });
    },
    touchdown: function () {
      if (!ready()) return; var t = now();
      tone(70, t, 0.5, { vol: 0.7, to: 35 });
      burst(t, 0.35, { type: 'lowpass', f: 800, vol: 0.5, noise: 'brown' });
      burst(t + 0.02, 0.35, { type: 'bandpass', f: 1500, fTo: 900, q: 6, vol: 0.12 });
      tone(55, t + 0.35, 0.4, { vol: 0.4, to: 35 });
    },
    bump: function (s) {
      if (!ready()) return; var t = now(); s = clamp(s, 0, 1);
      tone(60 + Math.random() * 20, t, 0.25 + s * 0.2, { vol: 0.1 + s * 0.45, to: 35 });
      burst(t, 0.18, { type: 'lowpass', f: 500, vol: 0.08 + s * 0.25, noise: 'brown' });
      if (s > 0.6) burst(t + 0.04, 0.12, { type: 'bandpass', f: 2400, q: 3, vol: 0.03 * s });
      if (A.turbMod) {
        var g = A.turbMod.gain; g.cancelScheduledValues(t);
        g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(1 + s * 0.5, t + 0.05); g.linearRampToValueAtTime(1, t + 0.5);
      }
    },
    vent: function (on) {
      if (!ready()) return; var t = now();
      burst(t, 0.12, { type: 'bandpass', f: on ? 900 : 600, q: 3, vol: 0.12 });
    },
    door: function () {
      if (!ready()) return; var t = now();
      tone(520, t, 0.08, { vol: 0.08, type: 'square', filter: { type: 'lowpass', f: 1200 } });
      tone(780, t + 0.1, 0.12, { vol: 0.08, type: 'square', filter: { type: 'lowpass', f: 1400 } });
      burst(t + 0.3, 0.12, { type: 'highpass', f: 1500, vol: 0.3 });
      tone(80, t + 0.32, 0.4, { vol: 0.5, to: 45 });
      burst(t + 0.5, 1.4, { type: 'bandpass', f: 400, fTo: 1600, q: 0.8, vol: 0.15, noise: 'pink', attack: 0.3 });
    },
    typeTick: function () {
      if (!ready()) return;
      tone(2400 + Math.random() * 400, now(), 0.02, { vol: 0.012 });
    }
  };

  /* ---------------- voce (Web Speech API) ---------------- */
  function loadVoices() {
    if (!('speechSynthesis' in window)) return;
    var pick = function () {
      var all = window.speechSynthesis.getVoices() || [];
      A.voices = all.filter(function (v) { return /^it/i.test(v.lang); });
    };
    pick();
    if (window.speechSynthesis.onvoiceschanged !== undefined) window.speechSynthesis.onvoiceschanged = pick;
  }
  function voiceFor(who) {
    if (!A.voices.length) return null;
    var male = /luca|diego|cosimo|giorgio|paolo|male|uomo/i, female = /alice|elsa|federica|paola|emma|isabella|female|donna/i;
    var want = who === 'crew' ? female : male;
    for (var i = 0; i < A.voices.length; i++) if (want.test(A.voices[i].name)) return A.voices[i];
    return A.voices[who === 'crew' ? A.voices.length - 1 : 0];
  }
  function speak(text, who) {
    if (!A.voice || !A.enabled || !('speechSynthesis' in window) || !text) return false;
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'it-IT';
    var v = voiceFor(who); if (v) u.voice = v;
    u.rate = who === 'crew' ? 1.03 : 0.97;
    u.pitch = who === 'crew' ? 1.12 : 0.88;
    u.volume = 0.95;
    u.onstart = function () { A.speaking = true; if (A.ambDuck) ramp(A.ambDuck.gain, 0.5, 0.3); };
    u.onend = u.onerror = function () { A.speaking = false; if (A.ambDuck) ramp(A.ambDuck.gain, 1, 0.6); };
    window.speechSynthesis.speak(u);
    return true;
  }
  /* annuncio: ding-dong, poi la voce del comandante */
  function announce(text, who) {
    SFX.dingDong();
    if (!A.voice) return;
    setTimeout(function () { speak(text, who || 'captain'); }, A.ctx ? 1500 : 0);
  }
  function stopVoice() { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); }

  function setEnabled(on) {
    A.enabled = !!on;
    if (A.master) ramp(A.master.gain, on ? 0.9 : 0, 0.15);
    if (!on) stopVoice();
  }
  function setVoice(on) { A.voice = !!on; if (!on) stopVoice(); }

  window.CabinAudio = {
    init: init,
    setFlight: setFlight,
    setEnabled: setEnabled,
    setVoice: setVoice,
    speak: speak,
    announce: announce,
    stopVoice: stopVoice,
    sfx: SFX,
    get enabled() { return A.enabled; },
    get voice() { return A.voice; },
    get ready() { return !!A.ctx; },
    get hasSpeech() { return 'speechSynthesis' in window; }
  };
})();
