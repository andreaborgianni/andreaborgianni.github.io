/* =====================================================================
   visits.js · contatore delle visite
   Servizio gratuito senza registrazione: countapi.mileshilliard.com
   - Una visita = una sessione del browser: aprire più pagine del sito
     nella stessa scheda conta una sola volta.
   - Il numero compare negli elementi con l'attributo data-visits.
   - Se il servizio non risponde, il contatore resta nascosto e il sito
     funziona come sempre.
   Per ripartire da zero basta cambiare KEY con un nome nuovo.
   ===================================================================== */
(function () {
  'use strict';
  var KEY = 'andreaborgianni-github-io-visite';
  var BASE = 'https://countapi.mileshilliard.com/api/v1/';
  var SEEN = 'ab-visit-counted';

  var counted = false;
  try { counted = sessionStorage.getItem(SEEN) === '1'; } catch (e) { /* ok */ }
  if (location.protocol === 'file:') return;

  function show(n) {
    var loc = (window.I18N && window.I18N.locale) || 'it-IT';
    var word = window.T ? window.T(n === 1 ? 'visita' : 'visite') : (n === 1 ? 'visita' : 'visite');
    [].forEach.call(document.querySelectorAll('[data-visits]'), function (el) {
      el.textContent = n.toLocaleString(loc) + ' ' + word;
      el.hidden = false;
    });
  }

  var ctl = window.AbortController ? new AbortController() : null;
  var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 6000);
  fetch(BASE + (counted ? 'get/' : 'hit/') + KEY, { cache: 'no-store', signal: ctl ? ctl.signal : undefined })
    .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
    .then(function (d) {
      clearTimeout(timer);
      var n = parseInt(d && d.value, 10);
      if (!isFinite(n)) return;
      try { sessionStorage.setItem(SEEN, '1'); } catch (e) { /* ok */ }
      show(n);
    })
    .catch(function () { clearTimeout(timer); });
})();
