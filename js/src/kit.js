/* Impalcatura comune alle scene 3D dei progetti: un solo contesto WebGL che passa da una scena all'altra. */
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { V, lerp, rnd, canvasTex, lucido } from './aeropod3d.js';
export { THREE, V, lerp, rnd, canvasTex, mergeGeometries };
export { grana, foro, loft, tube, cylX, LOGO_A, skyMaterial } from './aeropod3d.js';
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), PI = Math.PI;
const all = [], S = { paused: false }; let R, active = null, run = false, last = 0, q = 1, slow = 0, env;
export const state = S, viewers = all;
const small = () => Math.min(innerWidth, innerHeight) < 600;
function renderer() {
  if (R) return R;
  R = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  R.toneMapping = THREE.ACESFilmicToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.debug.checkShaderErrors = false;
  const pm = new THREE.PMREMGenerator(R); env = pm.fromScene(new RoomEnvironment(), .03).texture;
  R.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); S.paused = true; if (active) active.root.classList.remove('ready'); });
  return R;
}
/* materiali */
export const std = (c, r, m = 0, o) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m, ...o });
export const phys = lucido;
let tw; export function carbon(rx, ry, o) {
  tw = tw || canvasTex(128, 128, (x) => { const n = 8, s = 16; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const a = ((i - j) % 4 + 4) % 4 < 2, g = a ? x.createLinearGradient(i * s, 0, i * s + s, 0) : x.createLinearGradient(0, j * s, 0, j * s + s); const [p, r] = a ? ['#16181b', '#3a3e44'] : ['#0b0c0e', '#1d2024']; g.addColorStop(0, p); g.addColorStop(.5, r); g.addColorStop(1, p); x.fillStyle = g; x.fillRect(i * s, j * s, s, s); } });
  const t = tw.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return phys({ map: t, roughness: .38, metalness: .25, clearcoat: .9, clearcoatRoughness: .12, ...o });
}
export function extr(pts, depth, o = {}) { const s = pts instanceof THREE.Shape ? pts : new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1]))); (o.holes || []).forEach(([x, y, r]) => { const h = new THREE.Path(); h.absarc(x, y, r, 0, PI * 2, true); s.holes.push(h); }); const b = o.bevel ?? .6; return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelSegments: 2, curveSegments: o.seg || 20 }); }
export function rrect(w, h, r, cx = 0, cy = 0) { const s = new THREE.Shape(), a = w / 2, b = h / 2; s.moveTo(cx - a + r, cy - b); s.lineTo(cx + a - r, cy - b); s.absarc(cx + a - r, cy - b + r, r, -PI / 2, 0); s.lineTo(cx + a, cy + b - r); s.absarc(cx + a - r, cy + b - r, r, 0, PI / 2); s.lineTo(cx - a + r, cy + b); s.absarc(cx - a + r, cy + b - r, r, PI / 2, PI); s.lineTo(cx - a, cy - b + r); s.absarc(cx - a + r, cy - b + r, r, PI, PI * 1.5); return s; }
export const cyl = (r, h, x, y, z, ax = 'y', seg = 40, r2 = r) => { const g = new THREE.CylinderGeometry(r2, r, h, seg); if (ax === 'x') g.rotateZ(PI / 2); if (ax === 'z') g.rotateX(PI / 2); return g.translate(x, y, z); };
export const box = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
/* bullone a testa esagonale con rondella, asse z */
export const bolt = (r, x, y, z) => mergeGeometries([cyl(r * 1.05, r * 1.1, x, y, z + r * .75, 'z', 6), cyl(r * 1.45, r * .25, x, y, z + r * .12, 'z', 24)].map(g => g.toNonIndexed()));
/* cilindro telescopico fra un perno fisso e un punto che si muove */
export function ram(p, add, A, len, r, rod, mBody, mRod, o = {}) {
  const g = new THREE.Group(); g.position.copy(A); p.add(g);
  add(mergeGeometries([cyl(r, len, 0, 0, len / 2 + 12, 'z'), cyl(r * 1.13, 9, 0, 0, 14, 'z'), cyl(r * 1.13, 9, 0, 0, len + 10, 'z')]), mBody, g);
  add(mergeGeometries([cyl(7, 22, 0, 0, 0, 'x', 20), cyl(6, 14, 0, 0, 7, 'z', 16)]), mRod, g);
  const rd = add(cyl(rod, 1, 0, 0, .5, 'z', 20), mRod, g), ey = add(cyl(rod * 1.9, 13, 0, 0, 0, 'x', 24), mRod, g);
  return P => { const d = P.distanceTo(A); g.up.set(0, 1, 0); g.lookAt(p.localToWorld(P.clone())); rd.position.z = len; rd.scale.z = Math.max(1, d - len); ey.position.z = d; };
}

export function studio(ctx, o = {}) {
  const { scene } = ctx, c1 = o.top || '#aeb9c4', c2 = o.bottom || '#eef1f3';
  scene.background = canvasTex(8, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, c1); g.addColorStop(.62, c2); g.addColorStop(1, o.low || c2); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  scene.environment = env; scene.environmentIntensity = o.env ?? .75;
}
/* pavimento che sfuma nello sfondo */
export function floor(add, p, r, c, y = 0, o = {}) {
  const a = canvasTex(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, '#fff'); g.addColorStop(.35, '#ddd'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }, false);
  const m = add(new THREE.CircleGeometry(r, 96).rotateX(-PI / 2).translate(0, y, 0), std(c, .85, 0, { alphaMap: a, transparent: true, depthWrite: false, envMapIntensity: .25, ...o }), p, false); m.renderOrder = -5; return m;
}
export function light(ctx, o) {
  const l = new THREE.DirectionalLight(o.c || 0xfff2e0, o.i || 2.6), k = o.r; l.position.set(...o.p); l.target.position.set(...(o.t || [0, 0, 0])); l.castShadow = true; l.shadow.mapSize.setScalar(small() ? 1024 : 2048);
  const d = l.position.distanceTo(l.target.position); Object.assign(l.shadow.camera, { left: -k, right: k, top: k, bottom: -k, near: Math.max(.01, d - k * 2.5), far: d + k * 3 }); l.shadow.bias = -.0004; l.shadow.normalBias = k * .004; l.shadow.radius = 4; (o.g || ctx.scene).add(l, l.target); return l;
}
/* adder: mesh con ombre */
export const adder = root => (g, m, p = root, sh = true) => { const o = new THREE.Mesh(g, m); o.castShadow = sh; o.receiveShadow = true; p.add(o); return o; };

export function viewer(root, build, opt = {}) {
  renderer(); const T = opt.T || (s => s), stage = root.querySelector('.ap3-stage'), touch = document.createElement('div'); touch.className = 'ap3-touch'; touch.setAttribute('role', 'img'); touch.setAttribute('aria-label', T(root.dataset.alt || '')); stage.prepend(touch);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(34, 1, .02, 900), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const labels = [], me = { root, stage, scene, cam, ratio: 0, idle: 0 };
  const ctx = { root, scene, cam, T, small: small(), reduce, R, logoB: opt.logoB, view: '', $: s => root.querySelector(s),
    nf: (v, d = 0) => { const s = v.toLocaleString(document.documentElement.lang || 'it', { minimumFractionDigits: d, maximumFractionDigits: d }); return /^-0([.,]0*)?$/.test(s) ? s.slice(1) : s; },
    out: (k, v) => { const e = root.querySelector(`[data-out=${k}]`); if (e && e.textContent !== v) e.textContent = v; },
    input: (k, fn) => { const e = root.querySelector(`[data-in=${k}]`); e.addEventListener('input', () => { fn(+e.value); me.idle = 0; kick(); }); return e; },
    act: (k, fn) => { const e = root.querySelector(`[data-act=${k}]`); e.addEventListener('click', () => { fn(e); me.idle = 0; kick(); }); return e; },
    label: (t, cls, obj, p, on) => { const e = document.createElement('span'), b = document.createElement('b'); e.className = 'ap3-lb ' + cls; b.textContent = T(t); e.append(b); stage.append(e); labels.push({ e, obj, p: V(...p), on }); },
    goto: (n, now) => go(n, now) };
  const d = build(ctx), ctl = new OrbitControls(cam, touch); me.ctl = ctl; me.d = d; me.ctx = ctx;
  Object.assign(ctl, { enableDamping: true, dampingFactor: .07, enablePan: false, enableZoom: false, minDistance: .1, maxDistance: 60, maxPolarAngle: 1.55, rotateSpeed: .75, autoRotateSpeed: -.5 }); touch.style.touchAction = 'pan-y';
  let fly = null, base = V(0, 0, 0);
  function go(n, now) {
    const v = d.views[n], cut = ctx.view && d.views[ctx.view].mode !== v.mode; ctx.view = n; if (d.enter) d.enter(n);
    const t = V(...v.t), dir = V(...v.p).sub(t), need = v.fit / 2 / Math.tan(cam.fov * PI / 360) / Math.min(1, cam.aspect * (v.wide || 1)) * 1.1, p = t.clone().add(dir.normalize().multiplyScalar(need));
    ctl.minDistance = need * .25; ctl.maxDistance = need * 1.7; ctl.minPolarAngle = v.minP ?? .1; ctl.maxPolarAngle = v.maxP ?? 1.55; ctl.autoRotate = !reduce && !!v.spin && !root.classList.contains('used'); base.set(0, 0, 0);
    if (now || cut || reduce) { fly = null; cam.position.copy(p); ctl.target.copy(t); ctl.update(); } else fly = { a: cam.position.clone(), b: p, ta: ctl.target.clone(), tb: t, k: 0 };
    root.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === n)); me.idle = 0; kick();
  }
  root.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => go(b.dataset.view)));
  const setLen = (L) => { const v = cam.position.clone().sub(ctl.target); return ctl.target.clone().add(v.setLength(clamp(L, ctl.minDistance, ctl.maxDistance))); };
  root.querySelectorAll('[data-zoom]').forEach(b => b.addEventListener('click', () => { fly = { a: cam.position.clone(), b: setLen(cam.position.distanceTo(ctl.target) * (b.dataset.zoom > 0 ? .75 : 1.33)), ta: ctl.target.clone(), tb: ctl.target.clone(), k: .35 }; me.idle = 0; kick(); }));
  ctl.addEventListener('start', () => { fly = null; ctl.autoRotate = false; root.classList.add('used'); me.idle = 0; kick(); }); ctl.addEventListener('change', () => { me.idle = Math.min(me.idle, 60); kick(); });
  { const pt = {}; let d0 = 0; const dist = () => { const k = Object.values(pt); return Math.hypot(k[0][0] - k[1][0], k[0][1] - k[1][1]); }, two = () => Object.keys(pt).length === 2;
    touch.addEventListener('pointerdown', e => { pt[e.pointerId] = [e.clientX, e.clientY]; if (two()) d0 = dist(); }); touch.addEventListener('pointermove', e => { if (!pt[e.pointerId]) return; pt[e.pointerId] = [e.clientX, e.clientY]; if (two() && d0) { const n = dist(); cam.position.copy(setLen(cam.position.distanceTo(ctl.target) * d0 / n)); d0 = n; } });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(k => touch.addEventListener(k, e => { delete pt[e.pointerId]; d0 = 0; })); }
  const v3 = V(0, 0, 0), shift = V(0, 0, 0);
  me.size = () => { const w = stage.clientWidth, h = stage.clientHeight; cam.aspect = w / h; cam.updateProjectionMatrix(); if (active === me) { R.setPixelRatio(Math.min(devicePixelRatio || 1, small() ? 1.5 : 1.75) * q); R.setSize(w, h, false); } };
  me.step = dt => {
    if (fly) { fly.k = Math.min(1, fly.k + dt / 1.3); const e = fly.k < .5 ? 4 * fly.k ** 3 : 1 - (-2 * fly.k + 2) ** 3 / 2; cam.position.lerpVectors(fly.a, fly.b, e); ctl.target.lerpVectors(fly.ta, fly.tb, e); if (fly.k >= 1) fly = null; }
    d.step(dt); if (d.follow) { shift.copy(d.follow()).sub(base); base.add(shift); cam.position.add(shift); ctl.target.add(shift); if (fly) for (const k of ['a', 'b', 'ta', 'tb']) fly[k].add(shift); }
    ctl.update(); if (d.sky) d.sky.position.copy(cam.position);
    const W = stage.clientWidth, H = stage.clientHeight; for (const l of labels) { const on = l.on(); l.e.classList.toggle('on', on); if (on) { l.obj.updateWorldMatrix(true, false); v3.copy(l.p); l.obj.localToWorld(v3); v3.project(cam); const px = (v3.x + 1) / 2 * W, b = l.e.firstChild, a = px + b.offsetLeft, w = b.offsetWidth; l.e.style.transform = `translate(${px.toFixed(1)}px,${((1 - v3.y) / 2 * H).toFixed(1)}px)`; b.style.transform = `translateX(${(a < 6 ? 6 - a : a + w > W - 6 ? W - 6 - a - w : 0).toFixed(0)}px)`; } }
  };
  me.render = () => { R.toneMappingExposure = d.exposure || 1; R.render(scene, cam); };
  me.info = R.info; me.goto = go; me.busy = () => fly || ctl.autoRotate || !d.still || !d.still();
  new IntersectionObserver(e => { me.ratio = e[e.length - 1].intersectionRatio; pick(); }, { threshold: [0, .1, .25, .4, .55, .7, .85, 1] }).observe(stage);
  new ResizeObserver(() => { me.size(); if (active === me && me.ok) { me.render(); kick(); } }).observe(stage);
  all.push(me); me.size(); go(Object.keys(d.views)[0], true); return me;
}
export function use(m) { if (active === m) return; if (active) active.root.classList.remove('ready'); active = m; if (!m) return; m.stage.prepend(R.domElement); m.size(); m.step(.001); m.idle = 0; if (m.ok) { m.render(); requestAnimationFrame(() => { if (active === m) m.root.classList.add('ready'); }); } else if (!m.wait) { m.wait = true; R.compileAsync(m.scene, m.cam).then(() => { m.ok = true; if (active === m) { active = null; use(m); kick(); } }); } }
function pick() { if (S.paused) return; const b = all.reduce((a, m) => m.ratio > (a ? a.ratio + (a === active ? .12 : 0) : .04) ? m : a, active && active.ratio > .04 ? active : null); if (!b) { run = false; return; } use(b); kick(); }
function kick() { if (run || S.paused || document.hidden || !active || !active.ok || active.ratio <= .02) return; run = true; last = performance.now(); requestAnimationFrame(frame); }
function frame(now) {
  if (!run) return; if (S.paused || !active) { run = false; return; } const raw = (now - last) / 1000; last = now;
  if (raw < .5) { slow = raw > .034 ? slow + 1 : Math.max(0, slow - 1); if (slow > 45 && q > .55) { q *= .8; slow = 0; active.size(); } }
  active.step(clamp(raw, .001, .05)); active.render(); active.idle = active.busy() ? 0 : active.idle + 1; if (active.idle > 90) { run = false; return; } requestAnimationFrame(frame);
}
document.addEventListener('visibilitychange', () => document.hidden ? run = false : kick());
