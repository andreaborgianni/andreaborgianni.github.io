/* =====================================================================
   i18n.js · traduzioni del sito (italiano, inglese, spagnolo, francese)

   Come funziona
   - Il testo originale delle pagine è in italiano.
   - I dizionari (cartella i18n/) associano a ogni frase italiana le sue
     traduzioni: { "frase italiana": ["english", "español", "français"] }.
   - Al caricamento della pagina questo script sostituisce i testi, gli
     attributi (alt, title, aria-label) e il titolo della scheda.
   - La lingua scelta resta salvata (localStorage "lang"). Alla prima
     visita si usa la lingua del browser; se non è tra le quattro,
     l'inglese.
   - I pulsanti della lingua compaiono dentro ogni elemento con
     l'attributo data-lang-switch.
   - Dagli script si traduce con T('frase italiana').
   ===================================================================== */
(function () {
  'use strict';

  var LANGS = ['it', 'en', 'es', 'fr'];
  var NAMES = { it: 'Italiano', en: 'English', es: 'Español', fr: 'Français' };
  var LOCALE = { it: 'it-IT', en: 'en-GB', es: 'es-ES', fr: 'fr-FR' };
  var LABEL = { it: 'Lingua', en: 'Language', es: 'Idioma', fr: 'Langue' };

  function detect() {
    try { var s = localStorage.getItem('lang'); if (LANGS.indexOf(s) >= 0) return s; } catch (e) { /* ok */ }
    var list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'it']);
    for (var i = 0; i < list.length; i++) {
      var c = String(list[i] || '').slice(0, 2).toLowerCase();
      if (LANGS.indexOf(c) >= 0) return c;
    }
    return 'en';
  }

  var lang = detect();
  var col = LANGS.indexOf(lang) - 1;
  var D = window.__I18N_DICT || {};
  var NORM = {};

  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }
  function add(obj) { for (var k in obj) if (Object.prototype.hasOwnProperty.call(obj, k)) NORM[norm(k)] = obj[k]; }
  add(D);

  function lookup(s) {
    if (lang === 'it' || s == null) return null;
    var e = NORM[norm(s)];
    return e && e[col] != null ? e[col] : null;
  }
  function t(s) {
    var v = lookup(s);
    if (v == null) return s;
    var str = String(s), pre = str.match(/^\s*/)[0], post = str.match(/\s*$/)[0];
    return pre + v + post;
  }

  /* ---------- traduzione del DOM ---------- */
  var INLINE = { B: 1, STRONG: 1, I: 1, EM: 1, A: 1, BR: 1, SPAN: 1, SMALL: 1, CODE: 1, SUP: 1, SUB: 1, U: 1, MARK: 1, S: 1, ABBR: 1, TIME: 1 };
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, SVG: 1, CANVAS: 1, TEMPLATE: 1, IFRAME: 1, VIDEO: 1, TEXTAREA: 1 };
  var ATTRS = ['alt', 'title', 'aria-label', 'placeholder'];
  function hasText(s) { return /[A-Za-zÀ-ÿ]/.test(s); }
  function pureInline(el) {
    for (var i = 0; i < el.children.length; i++) {
      var c = el.children[i];
      if (!INLINE[c.tagName] || c.querySelector('svg,img,div,p,ul,ol,li,button,h1,h2,h3,h4,canvas,video,iframe,input,section')) return false;
      if (c.children.length && !pureInline(c)) return false;
    }
    return true;
  }
  function attrs(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      var v = el.getAttribute(ATTRS[i]);
      if (v && hasText(v)) { var tv = lookup(v); if (tv != null) el.setAttribute(ATTRS[i], tv); }
    }
  }
  function walk(el) {
    if (!el || el.nodeType !== 1 || el.hasAttribute('data-no-i18n')) return;
    if (SKIP[el.tagName.toUpperCase()]) { if (!/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/i.test(el.tagName)) attrs(el); return; }
    attrs(el);
    var direct = false;
    for (var i = 0; i < el.childNodes.length; i++) { var n = el.childNodes[i]; if (n.nodeType === 3 && hasText(n.textContent)) { direct = true; break; } }
    if (direct && el.children.length && pureInline(el)) {
      var v = lookup(el.innerHTML);
      if (v != null) {
        el.innerHTML = v;
        el.querySelectorAll('*').forEach(attrs);
        return;
      }
    }
    var kids = [].slice.call(el.childNodes);
    for (var j = 0; j < kids.length; j++) {
      var k = kids[j];
      if (k.nodeType === 3 && hasText(k.textContent)) { var tv = lookup(k.textContent); if (tv != null) k.textContent = t(k.textContent); }
      else if (k.nodeType === 1) walk(k);
    }
  }
  function apply(root) {
    if (lang === 'it') return;
    walk(root || document.body);
  }
  /* traduce in profondità le stringhe di un oggetto dati (usato dal gioco) */
  // Chiavi che contengono codici, percorsi o identificativi: non vanno tradotte
  var SKIP_KEYS = { id: 1, icon: 1, img: 1, video: 1, poster: 1, link: 1, href: 1, url: 1, key: 1, kind: 1, type: 1, wp: 1, code: 1,
    shape: 1, ink: 1, color: 1, svg: 1, storageKey: 1, leg: 1, item: 1, stamp: 1, unlock: 1, ref: 1, email: 1, linkedin: 1, cv: 1, seat: 1, flight: 1 };
  function deep(obj) {
    if (lang === 'it' || !obj) return obj;
    if (typeof obj === 'string') return t(obj);
    if (Array.isArray(obj)) { for (var i = 0; i < obj.length; i++) obj[i] = deep(obj[i]); return obj; }
    if (typeof obj === 'object') {
      for (var k in obj) {
        if (!Object.prototype.hasOwnProperty.call(obj, k) || typeof obj[k] === 'function' || SKIP_KEYS[k]) continue;
        obj[k] = deep(obj[k]);
      }
    }
    return obj;
  }

  /* ---------- pulsante della lingua ---------- */
  var CSS = '.lsw{position:relative;display:inline-flex;font-family:inherit;z-index:60}' +
    '.lsw-b{display:inline-flex;align-items:center;gap:5px;height:30px;padding:0 9px;border-radius:99px;cursor:pointer;font-family:inherit;font-size:12px;font-weight:600;line-height:1;letter-spacing:.06em;' +
    'color:inherit;background:transparent;border:1px solid color-mix(in srgb,currentColor 24%,transparent);transition:border-color .2s,background .2s}' +
    '.lsw-b:hover{border-color:color-mix(in srgb,currentColor 50%,transparent)}' +
    '.lsw-b:focus-visible{outline:2px solid #F57A1F;outline-offset:2px}' +
    '.lsw-b svg{width:14px;height:14px;flex:none;opacity:.8}' +
    '.lsw-m{position:absolute;right:0;top:calc(100% + 8px);min-width:156px;margin:0;padding:6px;list-style:none;border-radius:14px;' +
    'background:var(--lsw-bg,var(--bg,#15181f));color:var(--lsw-tx,var(--tx,#f2f3f5));border:1px solid color-mix(in srgb,var(--lsw-tx,var(--tx,#f2f3f5)) 14%,transparent);' +
    'box-shadow:0 18px 40px -14px rgba(0,0,0,.45);animation:lswIn .18s ease}' +
    '.lsw-m[hidden]{display:none}' +
    '.lsw.up .lsw-m{top:auto;bottom:calc(100% + 8px)}' +
    '.lsw.left .lsw-m{right:auto;left:0}' +
    '@keyframes lswIn{from{opacity:0;transform:translateY(-4px)}}' +
    '.lsw-m button{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;padding:9px 11px;border:0;border-radius:9px;background:none;color:inherit;' +
    'font-family:inherit;font-size:14px;font-weight:500;line-height:1.1;text-align:left;cursor:pointer}' +
    '.lsw-m button:hover,.lsw-m button:focus-visible{background:color-mix(in srgb,currentColor 9%,transparent);outline:none}' +
    '.lsw-m button span{font-weight:600;font-size:12px;line-height:1;font-family:inherit;letter-spacing:.08em;opacity:.55}' +
    '.lsw-m button[aria-current="true"]{color:#F57A1F}' +
    '.lsw-m button[aria-current="true"] span{opacity:1}' +
    '@media(max-width:430px){.lsw-b{padding:0 8px;height:28px}.lsw-b svg{display:none}}';
  var GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></svg>';
  function mount(slot) {
    if (slot.__lsw) return;
    slot.__lsw = true;
    if (!document.getElementById('lsw-css')) {
      var st = document.createElement('style'); st.id = 'lsw-css'; st.textContent = CSS; document.head.appendChild(st);
    }
    var box = document.createElement('div');
    box.className = 'lsw' + (slot.getAttribute('data-lang-switch') ? ' ' + slot.getAttribute('data-lang-switch') : '');
    box.innerHTML = '<button type="button" class="lsw-b" aria-haspopup="true" aria-expanded="false" aria-label="' + LABEL[lang] + ': ' + NAMES[lang] + '">' + GLOBE + lang.toUpperCase() + '</button>' +
      '<ul class="lsw-m" role="menu" hidden>' + LANGS.map(function (l) {
        return '<li role="none"><button type="button" role="menuitem" lang="' + l + '" data-l="' + l + '"' + (l === lang ? ' aria-current="true"' : '') + '>' + NAMES[l] + '<span>' + l.toUpperCase() + '</span></button></li>';
      }).join('') + '</ul>';
    slot.appendChild(box);
    var btn = box.querySelector('.lsw-b'), menu = box.querySelector('.lsw-m');
    function open(o) { menu.hidden = !o; btn.setAttribute('aria-expanded', o); if (o) { var c = menu.querySelector('[aria-current]'); if (c) c.focus(); } }
    btn.addEventListener('click', function (e) { e.stopPropagation(); open(menu.hidden); });
    menu.addEventListener('click', function (e) {
      var b = e.target.closest('[data-l]'); if (!b) return;
      e.stopPropagation();
      var l = b.getAttribute('data-l');
      if (l === lang) { open(false); return; }
      try { localStorage.setItem('lang', l); } catch (er) { /* ok */ }
      location.reload();
    });
    document.addEventListener('click', function (e) { if (!box.contains(e.target)) open(false); });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { open(false); btn.focus(); e.stopPropagation(); }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        var items = [].slice.call(menu.querySelectorAll('button')), i = items.indexOf(document.activeElement);
        if (i >= 0) { e.preventDefault(); items[(i + (e.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length].focus(); }
      }
    });
  }

  // Riga di scelta lingua (per i menu a tendina su telefono)
  function row(parent) {
    var r = document.createElement('div');
    r.className = 'lang-row'; r.setAttribute('role', 'group'); r.setAttribute('aria-label', 'Language');
    LANGS.forEach(function (l) {
      var b = document.createElement('button');
      b.type = 'button'; b.lang = l; b.textContent = l.toUpperCase(); b.title = NAMES[l];
      if (l === lang) b.setAttribute('aria-current', 'true');
      b.addEventListener('click', function () {
        if (l === lang) return;
        try { localStorage.setItem('lang', l); } catch (er) { /* ok */ }
        location.reload();
      });
      r.appendChild(b);
    });
    if (parent) parent.appendChild(r);
    return r;
  }

  window.I18N = { lang: lang, langs: LANGS, names: NAMES, locale: LOCALE[lang], t: t, add: add, apply: apply, deep: deep, mount: mount, row: row };
  window.T = t;

  /* ---------- avvio ---------- */
  document.documentElement.lang = lang;
  if (lang !== 'it') {
    document.title = t(document.title);
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', t(md.getAttribute('content')));
    apply(document.body);
  }
  [].forEach.call(document.querySelectorAll('[data-lang-switch]'), mount);
})();
