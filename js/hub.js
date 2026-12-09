/* =====================================================================
   HUB — animazioni della landing page
   1) entrata degli elementi
   2) cielo notturno su canvas con stelle e un aereo che passa
   3) parallasse dei livelli di sfondo e luce che segue il puntatore
   4) transizione d'uscita verso le due scelte
   5) progressi del gioco letti da localStorage
   ===================================================================== */
(function () {
  'use strict';
  var T = window.T || function (s) { return s; };

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  /* ---------- 1) entrata ---------- */
  requestAnimationFrame(function () {
    document.body.classList.add('ready');
  });

  /* ---------- 2) cielo su canvas ---------- */
  var cv = document.getElementById('sky');
  var cx = cv.getContext('2d');
  var W = 0, H = 0, dpr = 1;
  var stars = [];
  var plane = { x: -0.2, y: 0.22, t: 0, wait: 2 };

  function resize() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = window.innerWidth;
    H = window.innerHeight;
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round((W * H) / 9000);
    stars = [];
    for (var i = 0; i < n; i++) {
      stars.push({ x: Math.random(), y: Math.random(), r: Math.random() * 1.1 + 0.2, p: Math.random() * 6.28, s: 0.4 + Math.random() * 1.4 });
    }
  }

  function drawSky(t, dt) {
    cx.clearRect(0, 0, W, H);
    var mx = parseFloat(root.style.getPropertyValue('--mx')) || 0;
    var my = parseFloat(root.style.getPropertyValue('--my')) || 0;

    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      var a = reduce ? 0.6 : 0.35 + 0.65 * Math.abs(Math.sin(t * 0.0006 * s.s + s.p));
      cx.fillStyle = 'rgba(255,255,255,' + (a * 0.8).toFixed(3) + ')';
      cx.fillRect(s.x * W - mx * 6 * s.r, s.y * H - my * 6 * s.r, s.r, s.r);
    }

    if (reduce) return;

    /* aereo: attraversa lo schermo con luci di navigazione e strobo */
    if (plane.wait > 0) {
      plane.wait -= dt;
      return;
    }
    plane.x += dt * 0.035;
    plane.y -= dt * 0.006;
    var px = plane.x * W, py = plane.y * H;
    var strobe = (t % 1200) < 70;
    cx.fillStyle = 'rgba(255,90,80,.9)';
    cx.beginPath(); cx.arc(px - 6, py + 1, 1.3, 0, 7); cx.fill();
    cx.fillStyle = 'rgba(90,255,140,.9)';
    cx.beginPath(); cx.arc(px + 6, py - 1, 1.3, 0, 7); cx.fill();
    if (strobe) {
      var g = cx.createRadialGradient(px, py, 0, px, py, 16);
      g.addColorStop(0, 'rgba(255,255,255,.9)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      cx.fillStyle = g;
      cx.beginPath(); cx.arc(px, py, 16, 0, 7); cx.fill();
    }
    /* scia di condensazione */
    var tr = cx.createLinearGradient(px - 260, py + 14, px, py);
    tr.addColorStop(0, 'rgba(255,255,255,0)');
    tr.addColorStop(1, 'rgba(255,255,255,.18)');
    cx.strokeStyle = tr;
    cx.lineWidth = 2;
    cx.beginPath(); cx.moveTo(px - 260, py + 14); cx.lineTo(px - 4, py); cx.stroke();

    if (plane.x > 1.25) {
      plane.x = -0.25;
      plane.y = 0.12 + Math.random() * 0.3;
      plane.wait = 6 + Math.random() * 6;
    }
  }

  var last = performance.now();
  function loop(now) {
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    drawSky(now, dt);
    applyParallax(dt);
    if (!document.hidden) requestAnimationFrame(loop);
  }
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) { last = performance.now(); requestAnimationFrame(loop); }
  });

  /* ---------- 3) parallasse ---------- */
  var tx = 0, ty = 0, cxp = 0, cyp = 0;
  var layers = [].slice.call(document.querySelectorAll('[data-depth]'));

  window.addEventListener('pointermove', function (e) {
    tx = (e.clientX / window.innerWidth - 0.5) * 2;
    ty = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  window.addEventListener('deviceorientation', function (e) {
    if (e.gamma == null) return;
    tx = Math.max(-1, Math.min(1, e.gamma / 30));
    ty = Math.max(-1, Math.min(1, (e.beta - 40) / 30));
  });

  function applyParallax(dt) {
    if (reduce) return;
    cxp += (tx - cxp) * Math.min(1, dt * 4);
    cyp += (ty - cyp) * Math.min(1, dt * 4);
    root.style.setProperty('--mx', cxp.toFixed(3));
    root.style.setProperty('--my', cyp.toFixed(3));
    for (var i = 0; i < layers.length; i++) {
      var d = parseFloat(layers[i].getAttribute('data-depth')) || 0;
      var isCard = layers[i].classList.contains('card');
      var k = isCard ? 60 : 400;
      layers[i].style.transform = 'translate3d(' + (-cxp * d * k).toFixed(2) + 'px,' + (-cyp * d * k).toFixed(2) + 'px,0)';
    }
  }

  /* luce che segue il puntatore dentro le schede */
  [].forEach.call(document.querySelectorAll('.card'), function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--cx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--cy', (e.clientY - r.top) + 'px');
    });
  });

  /* ---------- 4) transizione d'uscita ---------- */
  var curtain = document.getElementById('curtain');
  var curtainTxt = document.getElementById('curtainTxt');
  [].forEach.call(document.querySelectorAll('[data-go]'), function (a) {
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1 || reduce) return;
      e.preventDefault();
      var isGame = a.classList.contains('game');
      curtain.classList.toggle('game', isGame);
      curtainTxt.textContent = isGame ? T('Imbarco in corso · volo AB2026') : T('Apertura del sito personale');
      curtain.classList.add('on');
      setTimeout(function () { window.location.href = a.getAttribute('href'); }, 620);
    });
  });
  /* tornando indietro dalla cronologia il velo non deve restare chiuso */
  window.addEventListener('pageshow', function () { curtain.classList.remove('on'); });

  /* ---------- 5) progressi del gioco ---------- */
  try {
    var raw = localStorage.getItem('ab2026-save');
    if (raw) {
      var save = JSON.parse(raw);
      var n = save && save.stamps ? Object.keys(save.stamps).filter(function (k) { return save.stamps[k]; }).length : 0;
      var info = document.getElementById('saveInfo');
      var go = document.querySelector('.card.game .go');
      if (save && save.cockpit) {
        info.textContent = T('Cockpit sbloccato');
      } else if (n > 0) {
        info.textContent = T('Timbri') + ' ' + n + '/6';
      }
      if (n > 0 || (save && save.cockpit)) {
        info.hidden = false;
        go.firstChild.nodeValue = T('Riprendi il volo') + ' ';
      }
    }
  } catch (err) {
    /* localStorage non disponibile (navigazione privata): l’hub funziona comunque */
  }

  window.addEventListener('resize', resize);
  resize();
  requestAnimationFrame(loop);
})();
