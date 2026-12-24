/* AeroPod in 3D: bici da corsa in strada, vento, sensore smontabile.
   Il sensore è il modello CAD vero (meshes.json); bici e paesaggio sono disegnati qui.
   Coordinate della bici in mm: x = sinistra, y = indietro, z = alto. Compilare con: vedi README. */
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { toCreasedNormals, mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import MESH from './aeropod-mesh.json';

export const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI, H = 905;
export const LOGO_A = 'M2 90 L38.5 10 V38.6 L30.7 57 H38.5 V68 H26.03 L16.7 90 Z';
export const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
let seed = 7; export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

export function canvasTex(w, h, fn, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
/* sezione (superellisse) trascinata lungo una curva: tubi aero, sella, manubrio */
export function loft(st, ref, o = {}) {
  const N = Math.ceil((o.n || 40) * dett), M = Math.ceil((o.m || 28) * dett), curve = new THREE.CatmullRomCurve3(st.map(s => V(...s.p)), false, 'centripetal');
  const pos = [], idx = [], uv = [], R0 = V(...ref);
  const us = st.map((s, i) => i / (st.length - 1));
  for (let i = 0; i <= N; i++) {
    const u = i / N, c = curve.getPoint(u), T = curve.getTangent(u);
    let k = 0; while (k < us.length - 2 && u > us[k + 1]) k++;
    let f = (u - us[k]) / (us[k + 1] - us[k]); f = f * f * (3 - 2 * f);
    const g = q => lerp(st[k][q] ?? 2, st[k + 1][q] ?? 2, f), a = g('a'), b = g('b'), e = 2 / g('e');
    const A = R0.clone().addScaledVector(T, -R0.dot(T)).normalize(), B = V(0, 0, 0).crossVectors(T, A);
    for (let j = 0; j <= M; j++) {
      const t = j / M * PI * 2, C = Math.cos(t), S = Math.sin(t);
      const p = c.clone().addScaledVector(A, a * Math.sign(C) * Math.abs(C) ** e).addScaledVector(B, b * Math.sign(S) * Math.abs(S) ** e);
      pos.push(p.x, p.y, p.z); uv.push(j / M, u);
    }
  }
  const W = M + 1;
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * W + j; idx.push(a, a + 1, a + W, a + 1, a + W + 1, a + W); }
  for (const e of [0, N]) { const c = curve.getPoint(e / N), k = pos.length / 3; pos.push(c.x, c.y, c.z); uv.push(0, 0); for (let j = 0; j < M; j++) e ? idx.push(k, e * W + j, e * W + j + 1) : idx.push(k, j + 1, j); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
export const tube = (pts, r, n = 48, m = 12, closed = false) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V(...p)), closed, 'centripetal'), n, r, m, closed);
/* cilindro con asse lungo x */
export const cylX = (r, w, x, y, z, seg = 40, r2 = r) => { const g = new THREE.CylinderGeometry(r, r2, w, seg); g.rotateZ(PI / 2); g.translate(x, y, z); return g; };

/* pochi segmenti sul telefono */
const dett = Math.min(innerWidth, innerHeight) < 600 ? .62 : 1;
/* puntini casuali scritti direttamente nei pixel */
export function grana(x, w, h, n, col, a, sz = 2) {
  const im = x.getImageData(0, 0, w, h), d = im.data;
  for (let i = 0; i < n; i++) { const c = col(), s = 1 + (rnd() * sz | 0), X = rnd() * (w - s) | 0, Y = rnd() * (h - s) | 0; for (let v = 0; v < s; v++) for (let u = 0; u < s; u++) { const o = ((Y + v) * w + X + u) * 4; d[o] += (c[0] - d[o]) * a; d[o + 1] += (c[1] - d[o + 1]) * a; d[o + 2] += (c[2] - d[o + 2]) * a; } }
  x.putImageData(im, 0, 0);
}
/* disco del freno: fori a sette lati, sembrano tondi e costano poco */
export function foro(R, r, n, rad, q, th) {
  const ring = (cx, cy, k, m) => Array.from({ length: m }, (_, i) => new THREE.Vector2(cx + Math.cos(i / m * PI * 2) * k, cy + Math.sin(i / m * PI * 2) * k)), s = new THREE.Shape(ring(0, 0, R, 64)); s.holes.push(new THREE.Path(ring(0, 0, r, 48)));
  for (let i = 0; i < n; i++) { const a = i / n * PI * 2, k = rad(i); s.holes.push(new THREE.Path(ring(Math.cos(a) * k, Math.sin(a) * k, q, 7))); } return new THREE.ExtrudeGeometry(s, { depth: th, bevelEnabled: false });
}
/* vernice lucida: sul telefono un materiale piu semplice, molto piu rapido da preparare e da disegnare */
export function lucido(o) {
  if (dett === 1) return new THREE.MeshPhysicalMaterial(o);
  const { clearcoat = 0, clearcoatRoughness, transmission, ...k } = o; k.roughness = (k.roughness ?? .5) * (1 - clearcoat * .35); return new THREE.MeshStandardMaterial(k);
}
export const respiro = () => new Promise(r => setTimeout(r));
export function skyMaterial(SUN) {
  return new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { sun: { value: SUN } },
    vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader: `varying vec3 d;uniform vec3 sun;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.;a*=.5;}return s;}
      void main(){vec3 v=normalize(d);float y=max(v.y,0.);
      vec3 c=mix(vec3(.60,.74,.86),vec3(.10,.28,.62),pow(y,.52));float s=max(dot(v,sun),0.);
      c=mix(c,vec3(1.,.86,.66),.32*exp(-y*7.));c+=vec3(1.,.82,.56)*(pow(s,8.)*.22+pow(s,900.)*14.);
      if(v.y>.015){vec2 q=v.xz/(v.y+.09)*1.25;float k=smoothstep(.50,.80,fb(q))*smoothstep(.015,.16,v.y);c=mix(c,vec3(1.02,.99,.95)*(.82+.25*fb(q*2.+3.)),k*.86);}
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` });
}

export async function mount(root, opt = {}) {
  const T = opt.T || (s => s), stage = root.querySelector('.ap3-stage'), $ = s => root.querySelector(s);
  const small = Math.min(innerWidth, innerHeight) < 600, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const R = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.06; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.shadowMap.autoUpdate = !small; R.debug.checkShaderErrors = false;
  R.domElement.setAttribute('role', 'img'); R.domElement.setAttribute('aria-label', T('Modello 3D del sensore AeroPod montato su una bici da corsa'));
  stage.prepend(R.domElement);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(34, 1, 0.02, 900);
  scene.fog = new THREE.Fog(0xc9dbe8, 45, 330);

  /* ---------- cielo, luce, riflessi ---------- */
  const SUN = V(-0.62, 0.62, 0.48).normalize();
  const skyMat = skyMaterial(SUN);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 20), skyMat); sky.frustumCulled = false; sky.renderOrder = -10; scene.add(sky);
  {
    const es = new THREE.Scene(), g = new THREE.Mesh(new THREE.CircleGeometry(60, 24), new THREE.MeshBasicMaterial({ color: 0x4c4d45 })); g.rotation.x = -PI / 2; g.position.y = -1.2;
    es.add(new THREE.Mesh(sky.geometry, skyMat), g); const pm = new THREE.PMREMGenerator(R); scene.environment = pm.fromScene(es, 0.01, 0.1, 100).texture; scene.environmentIntensity = 0.75;
  }
  const sun = new THREE.DirectionalLight(0xffe6c4, 3.3); sun.position.copy(SUN).multiplyScalar(6); sun.castShadow = true;
  sun.shadow.mapSize.setScalar(small ? 1024 : 2048); Object.assign(sun.shadow.camera, { left: -1.7, right: 1.7, top: 1.7, bottom: -1.7, near: 1, far: 12 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.004; sun.shadow.radius = 3;
  sun.target.position.set(0, 0.5, -0.35); scene.add(sun, sun.target);

  await respiro();
  /* ---------- strada e campagna: tutto scorre, la bici resta ferma ---------- */
  const LOOP = 160, scroll = [];                                   // scroll: texture da far scorrere
  function strip(w, x, y, tex, rep, len, mat = {}) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(rep, 400 / len); scroll.push({ tex, len });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 400), new THREE.MeshStandardMaterial({ map: tex, roughness: 1, envMapIntensity: 0.5, ...mat })); m.rotation.x = -PI / 2; m.position.set(x, y, 0); m.receiveShadow = true; scene.add(m); return m;
  }
  const RW = 6.4, RX = 2.15;
  strip(RW, RX, 0, canvasTex(small ? 512 : 1024, small ? 512 : 1024, (x, w, h) => {
    x.fillStyle = '#65666a'; x.fillRect(0, 0, w, h);
    grana(x, w, h, w * w * .057 | 0, () => { const v = 74 + rnd() * 58; return [v, v, v + 2]; }, .45);
    for (let i = 0; i < 26; i++) { const g = x.createRadialGradient(0, 0, 0, 0, 0, 90); g.addColorStop(0, `rgba(${rnd() > .5 ? '30,30,34' : '150,148,142'},.10)`); g.addColorStop(1, 'transparent'); x.save(); x.translate(rnd() * w, 90 + rnd() * (h - 180)); x.scale(1 + rnd() * 1.4, 1); x.fillStyle = g; x.fillRect(-90, -90, 180, 180); x.restore(); }
    x.fillStyle = 'rgba(236,234,226,.93)'; const px = w / RW; x.fillRect(.26 * px, 0, .12 * px, h); x.fillRect(w - .38 * px, 0, .12 * px, h);
    x.fillRect(w / 2 - .06 * px, 0, .12 * px, h * .42);
    grana(x, w, h, w * 3, () => [96, 96, 98], .4);
  }), 1, 8, { roughness: .93 });
  /* un tratto unico per colore: molto piu veloce che un filo d'erba alla volta */
  const GS = small ? 256 : 512, grass = (a, b, c) => canvasTex(GS, GS, (x, w, h) => { x.fillStyle = a; x.fillRect(0, 0, w, h); for (let k = 0; k < 12; k++) { x.strokeStyle = [b, c, a, 'rgba(255,240,150,.18)'][k % 4]; x.lineWidth = 1 + (k % 3) * .4; x.beginPath(); for (let i = 0; i < (small ? 260 : 1000); i++) { const X = rnd() * w, Y = rnd() * h; x.moveTo(X, Y); x.lineTo(X + rnd() * 6 - 3, Y - 5 - rnd() * 9); } x.stroke(); } });
  const gA = grass('#6d7c3a', '#8b964a', '#505f28'), gB = grass('#a08a45', '#bda458', '#7d6c34');
  strip(3, RX - RW / 2 - 1.5, -.012, gA, 1.5, 2); strip(3, RX + RW / 2 + 1.5, -.012, gA.clone(), 1.5, 2);
  strip(190, RX - RW / 2 - 98, -.03, gB, 48, 4); strip(190, RX + RW / 2 + 98, -.03, grass('#7f8c44', '#99a456', '#606f33'), 48, 4);

  const movers = [], dm = new THREE.Object3D();
  function scatter(geo, mat, list, sh) {
    const m = new THREE.InstancedMesh(geo, mat, list.length); m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m); movers.push({ m, list, sh }); return m;
  }
  function shade(g, lo, hi) { g.computeBoundingBox(); const b = g.boundingBox, p = g.attributes.position, c = [], A = new THREE.Color(lo), B = new THREE.Color(hi), C = new THREE.Color(); for (let i = 0; i < p.count; i++) { const t = (p.getY(i) - b.min.y) / (b.max.y - b.min.y); C.lerpColors(A, B, clamp(t * .8 + (rnd() - .5) * .5 + .1, 0, 1)); c.push(C.r, C.g, C.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); return g; }
  const leaf = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: false, envMapIntensity: .55 });
  const wob = (g, k) => { const p = g.attributes.position, v = V(0, 0, 0); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const q = Math.sin(v.x * 7.3 + v.y * 5.1) * Math.cos(v.z * 8.7 - v.y * 6.3) + .6 * Math.sin(v.y * 17 + v.x * 13) * Math.cos(v.z * 19); v.multiplyScalar(1 + 0); v.x *= 1 + q * k; v.z *= 1 + q * k; p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; };
  const cy = []; for (let i = 0; i <= 26; i++) { const t = i / 26; cy.push(new THREE.Vector2(Math.max(.001, .62 * Math.sin(PI * Math.pow(t, .62)) ** .8 * (1 - t * .25)), .35 + t * 7.4)); }
  const cypress = shade(wob(new THREE.LatheGeometry(cy, 26), .13), '#1c2c16', '#4b6330');
  const trunkM = new THREE.MeshStandardMaterial({ color: 0x5c4a38, roughness: 1 });
  const cl = []; for (let z = 0; z < LOOP; z += 8) { cl.push({ x: RX - RW / 2 - 4.6 + (rnd() - .5) * .3, z, s: .85 + rnd() * .35, r: rnd() * 6 }); cl.push({ x: RX + RW / 2 + 5 + (rnd() - .5) * .3, z: z + 4, s: .85 + rnd() * .35, r: rnd() * 6 }); }
  scatter(cypress, leaf, cl); scatter(new THREE.CylinderGeometry(.09, .13, .6, 8).translate(0, .3, 0), trunkM, cl);
  const blob = canvasTex(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 6, 64, 64, 62); g.addColorStop(0, 'rgba(14,20,8,.62)'); g.addColorStop(1, 'rgba(14,20,8,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
  const shG = new THREE.PlaneGeometry(2.2, 6.4).rotateX(-PI / 2).rotateY(Math.atan2(-SUN.x, -SUN.z)).translate(1.9, .012, -1.5);
  scatter(shG, new THREE.MeshBasicMaterial({ map: blob, transparent: true, depthWrite: false, fog: true }), cl.map(c => ({ ...c, r: 0 })));
  const oli = mergeGeometries([[0, 2.3, 0, 1.25], [.9, 2, .3, .85], [-.8, 2.1, -.4, .95], [.2, 2.9, -.5, .8], [-.3, 1.9, .8, .8]].map(([x, y, z, r]) => wob(new THREE.SphereGeometry(r, 14, 10), .10).scale(1, .82, 1).translate(x, y, z)));
  shade(oli, '#4d5c39', '#9aa97c');
  const ol = []; for (let i = 0; i < (small ? 34 : 70); i++) { const l = rnd() > .5; ol.push({ x: l ? RX - RW / 2 - 11 - rnd() * 55 : RX + RW / 2 + 12 + rnd() * 60, z: rnd() * LOOP, s: .8 + rnd() * .6, r: rnd() * 6 }); }
  scatter(oli, leaf, ol); scatter(new THREE.CylinderGeometry(.13, .22, 1.7, 7).translate(0, .85, 0), trunkM, ol);
  /* delineatori stradali */
  const post = mergeGeometries([[.0, .5, 1, '#ece9e2'], [.0, .86, .16, '#1b1c1f'], [.0, .86, .07, '#d8342a']].map(([, y, h, c], i) => { const g = new THREE.BoxGeometry(.1 + i * .004, h, .06 + i * .004).translate(0, y, 0), C = new THREE.Color(c); g.setAttribute('color', new THREE.Float32BufferAttribute(Array.from({ length: 24 }, () => [C.r, C.g, C.b]).flat(), 3)); return g; }));
  const pl = []; for (let z = 0; z < LOOP; z += 16) pl.push({ x: RX - RW / 2 - .55, z, s: .9, r: 0 }, { x: RX + RW / 2 + .55, z, s: .9, r: 0 });
  scatter(post, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .6 }), pl);
  /* casali in pietra */
  const stone = canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#c4a67c'; x.fillRect(0, 0, w, h); for (let r = 0; r < 16; r++) for (let c = -1; c < 9; c++) { const v = rnd(); x.fillStyle = `rgba(${178 + v * 40},${152 + v * 36},${112 + v * 32},.8)`; x.fillRect(c * 32 + (r % 2) * 16 + 1, r * 16 + 1, 26 + rnd() * 5, 13); } });
  function house() {
    stone.wrapS = stone.wrapT = THREE.RepeatWrapping; stone.repeat.set(3, 2.4); const g = new THREE.Group(), wall = new THREE.MeshStandardMaterial({ map: stone, roughness: 1 }), roof = new THREE.MeshStandardMaterial({ color: 0xa85634, roughness: 1 }), dark = new THREE.MeshStandardMaterial({ color: 0x3d4c3c, roughness: .8 });
    const box = (w, h, d, x, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wall); b.position.set(x, h / 2, z); g.add(b); const s = new THREE.Shape([new THREE.Vector2(-w / 2 - .4, 0), new THREE.Vector2(w / 2 + .4, 0), new THREE.Vector2(0, w * .24)]); const r = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: d + .8, bevelEnabled: false }), roof); r.position.set(x, h, z - d / 2 - .4); g.add(r);
      for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) for (let k = 0; k < Math.floor(h / 2.8); k++) { const q = new THREE.Mesh(new THREE.BoxGeometry(.08, 1.25, .85), dark); q.position.set(x + sx * (w / 2 + .02), 1.6 + k * 2.7, z - d / 2 + (i + .5) * d / 3); g.add(q); } };
    box(8, 6, 13, 0, 0); box(5, 4, 6, 1, 9.2); box(4.2, 9, 4.2, -1.5, -7.6); return g;
  }
  const houses = [[-33, 34], [38, 82], [-52, 118]].map(([x, z]) => { const h = house(); h.userData.z = z; h.position.x = x; h.rotation.y = x > 0 ? -.3 : .25; scene.add(h); return h; });
  /* colline */
  [[120, 13, 0x7d9150, 1], [185, 25, 0x7f9574, 2.3], [265, 44, 0x8ea6ab, 4.1]].forEach(([r, h, c, k]) => {
    const n = 220, pos = [], idx = []; for (let i = 0; i <= n; i++) { const a = i / n * PI * 2, y = h * (.42 + .30 * Math.sin(a * 3 + k) + .18 * Math.sin(a * 7 + k * 2) + .08 * Math.sin(a * 17 + k)); const e = Math.pow(Math.abs(Math.cos(a)), 14) * .75; pos.push(Math.sin(a) * r, -1, Math.cos(a) * r, Math.sin(a) * r * 1.03, Math.max(.5, y * (1 - e)), Math.cos(a) * r * 1.03); if (i < n) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    scene.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide, fog: true })));
  });

  await respiro();
  /* ---------- bici da corsa ---------- */
  const B = new THREE.Group(); B.rotation.x = -PI / 2; B.scale.setScalar(.001); scene.add(B);
  const add = (g, m, p = B, sh = true) => { const o = new THREE.Mesh(g, m); o.castShadow = sh; o.receiveShadow = true; p.add(o); return o; };
  const phys = lucido;
  const weave = canvasTex(64, 64, (x) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const k = ((i + j) >> 1) % 2; x.fillStyle = k ? '#17191d' : '#23262b'; x.fillRect(i * 8, j * 8, 8, 8); } }); weave.wrapS = weave.wrapT = THREE.RepeatWrapping;
  const paint = phys({ color: 0x1d2733, metalness: .55, roughness: .30, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: 1.7 }), orange = phys({ color: 0xf0640a, metalness: .15, roughness: .35, clearcoat: 1, clearcoatRoughness: .06 });
  const cw = weave.clone(); cw.repeat.set(10, 40); const carbon = phys({ map: cw, color: 0xffffff, roughness: .42, metalness: .2, clearcoat: .8, clearcoatRoughness: .15 });
  const rimM = phys({ color: 0x1b1d21, roughness: .36, metalness: .2, clearcoat: .7, clearcoatRoughness: .18 });
  const std = (c, r, m = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
  const steel = std(0xc4c9cf, .28, 1), dkm = std(0x3a3d42, .38, .9), rubber = std(0x1d1e20, .86), tan = std(0x9a6a3c, .8), tape = std(0x1a1b1e, .92), blk = std(0x18191b, .5, .2);
  const FA = [0, -113, 340], RA = [0, 877, 340], BB = [0, 473, 270];
  add(loft([{ p: [0, 97, 868], a: 27, b: 21, e: 2.3 }, { p: [0, 75, 796], a: 29, b: 20, e: 2.3 }, { p: [0, 50, 714], a: 31, b: 23, e: 2.3 }], [0, 1, 0]), paint);
  add(loft([{ p: [0, 84, 838], a: 21, b: 18, e: 2.7 }, { p: [0, 330, 797], a: 17, b: 17, e: 2.7 }, { p: [0, 604, 752], a: 16, b: 13, e: 2.6 }], [0, 0, 1]), paint);
  add(loft([{ p: [0, 58, 752], a: 32, b: 20, e: 2.6 }, { p: [0, 250, 522], a: 31, b: 23, e: 3 }, { p: [0, 462, 284], a: 33, b: 29, e: 2.8 }], [0, 1, 1]), paint);
  add(loft([{ p: [0, 474, 262], a: 28, b: 27, e: 2.6 }, { p: [0, 512, 408], a: 27, b: 15, e: 2.4 }, { p: [0, 565, 582], a: 27, b: 14, e: 2.4 }, { p: [0, 617, 760], a: 25, b: 14, e: 2.4 }], [0, 1, 0]), paint);
  add(loft([{ p: [0, 606, 726], a: 20, b: 10, e: 2.3 }, { p: [0, 680, 976], a: 19, b: 10, e: 2.3 }], [0, 1, 0]), carbon);
  add(cylX(30, 78, 0, 473, 270), paint); add(cylX(23, 84, 0, 473, 270), dkm);
  for (const s of [-1, 1]) {
    add(loft([{ p: [s * 30, 488, 268], a: 19, b: 9, e: 2.6 }, { p: [s * 34, 590, 286], a: 16, b: 7, e: 2.4 }, { p: [s * 62, 770, 322], a: 13, b: 7, e: 2.4 }, { p: [s * 68, 872, 341], a: 12, b: 6, e: 2.4 }], [0, 0, 1]), paint);
    add(loft([{ p: [s * 13, 582, 640], a: 14, b: 8, e: 2.2 }, { p: [s * 34, 640, 577], a: 11, b: 6, e: 2.2 }, { p: [s * 60, 790, 430], a: 9, b: 6, e: 2.2 }, { p: [s * 68, 876, 346], a: 9, b: 6, e: 2.2 }], [0, 1, 0]), paint);
    add(loft([{ p: [s * 18, 46, 706], a: 27, b: 17, e: 2.3 }, { p: [s * 37, 30, 652], a: 25, b: 8.5, e: 2.2 }, { p: [s * 47, -14, 520], a: 22, b: 7, e: 2.2 }, { p: [s * 53, -72, 405], a: 16, b: 6, e: 2.2 }, { p: [s * 55, -113, 340], a: 11, b: 6, e: 2.2 }], [0, 1, 0]), paint);
    add(loft([{ p: [s * 47.2, -14, 520], a: 22.5, b: 7.4, e: 2.2 }, { p: [s * 53.1, -72, 405], a: 16.5, b: 6.5, e: 2.2 }, { p: [s * 55, -111, 343], a: 11.5, b: 6.6, e: 2.2 }], [0, 1, 0]), orange);
  }
  add(loft([{ p: [-22, 45, 706], a: 29, b: 22 }, { p: [22, 45, 706], a: 29, b: 22 }], [0, 1, 0], { n: 6 }), paint);
  /* logo sul tubo obliquo e nome sull'orizzontale */
  const decal = canvasTex(1024, 200, (x) => { x.font = '800 128px Archivo,"DM Sans",Arial,sans-serif'; x.textBaseline = 'middle'; x.save(); x.translate(6, 6); x.scale(1.85, 1.85); x.fillStyle = '#ff7a1c'; x.fill(new Path2D(LOGO_A)); x.fillStyle = '#fff'; x.fill(new Path2D(opt.logoB), 'evenodd'); x.restore(); x.fillStyle = '#fff'; x.fillText('BORGIANNI', 224, 108); });
  const decalM = new THREE.MeshStandardMaterial({ map: decal, transparent: true, roughness: .4, polygonOffset: true, polygonOffsetFactor: -2 });
  for (const s of [-1, 1]) { const d = add(new THREE.PlaneGeometry(246, 48), decalM, B, false), a = Math.atan2(-236, 208); const m = new THREE.Matrix4(), X = V(0, s * -Math.cos(a), s * -Math.sin(a) ), Z = V(s, 0, 0); if (s < 0) X.negate(); const xd = s > 0 ? V(0, .661, -.75) : V(0, -.661, .75); m.makeBasis(xd, V(0, 0, 0).crossVectors(Z, xd), Z); d.quaternion.setFromRotationMatrix(m); d.position.set(s * 23.4, 214, 566); }

  /* manubrio integrato, leve, attacco */
  const cock = new THREE.Group(); cock.position.z = H; B.add(cock);
  add(loft([{ p: [0, 4, -3], a: 13, b: 18, e: 3.2 }, { p: [0, 50, -4], a: 14, b: 18, e: 3.2 }, { p: [0, 96, -8], a: 15, b: 24, e: 2.8 }, { p: [0, 114, -10], a: 11, b: 15, e: 2.4 }], [0, 0, 1]), carbon, cock);
  add(loft([{ p: [0, 104, 6], a: 23, b: 23 }, { p: [0, 92, -40], a: 25, b: 23 }], [0, 1, 0], { n: 4 }), blk, cock);
  add(loft([{ p: [-196, 6, 0], a: 17, b: 11, e: 2.1 }, { p: [-130, 6, 0], a: 24, b: 10 }, { p: [0, 6, 0], a: 24, b: 10 }, { p: [130, 6, 0], a: 24, b: 10 }, { p: [196, 6, 0], a: 17, b: 11, e: 2.1 }], [0, 1, 0], { n: 60 }), carbon, cock);
  for (const s of [-1, 1]) {
    add(loft([{ p: [s * 150, 6, 0], a: 23, b: 11 }, { p: [s * 192, 2, 0], a: 15, b: 13 }, { p: [s * 207, -22, 0], a: 13, b: 13 }, { p: [s * 209, -62, -3], a: 13, b: 13 }, { p: [s * 211, -88, -26], a: 13, b: 13 }, { p: [s * 214, -88, -66], a: 13, b: 13 }, { p: [s * 217, -64, -104], a: 13, b: 13 }, { p: [s * 220, -22, -122], a: 13, b: 13 }, { p: [s * 222, 42, -126], a: 13, b: 13 }], [s * -.15, 1, .35], { n: 90, m: 20 }), tape, cock);
    add(new THREE.SphereGeometry(12.8, 20, 14).translate(s * 222, 42.6, -126), orange, cock);
    add(loft([{ p: [s * 208, -34, 9], a: 13, b: 13 }, { p: [s * 209, -76, 13], a: 17, b: 15, e: 2.5 }, { p: [s * 210, -112, 20], a: 19, b: 14, e: 2.4 }, { p: [s * 209, -134, 38], a: 17, b: 12 }, { p: [s * 208, -140, 52], a: 7, b: 7 }], [0, 0, 1]), std(0x232427, .75), cock);
    add(loft([{ p: [s * 212, -128, 26], a: 9, b: 5 }, { p: [s * 214, -146, -6], a: 8, b: 4 }, { p: [s * 217, -142, -50], a: 7, b: 3.4 }, { p: [s * 222, -124, -92], a: 6, b: 3 }], [s * 1, 0, 0]), blk, cock);
  }
  /* sella */
  add(loft([{ p: [0, 566, 1000], a: 15, b: 7 }, { p: [0, 580, 1003], a: 19, b: 13, e: 2.3 }, { p: [0, 660, 1001], a: 23, b: 15, e: 2.4 }, { p: [0, 735, 1002], a: 48, b: 14, e: 2.5 }, { p: [0, 790, 1008], a: 70, b: 13, e: 2.6 }, { p: [0, 822, 1012], a: 60, b: 8, e: 2.3 }], [1, 0, 0], { m: 36 }), std(0x1c1d20, .62));
  for (const s of [-1, 1]) add(tube([[s * 9, 588, 994], [s * 21, 640, 976], [s * 22, 720, 975], [s * 30, 790, 996]], 3.5), steel);
  for (const s of [-1, 1]) add(loft([{ p: [s * 50.5, 715, 503], a: 10.6, b: 6.7 }, { p: [s * 60, 790, 430], a: 9.6, b: 6.6 }, { p: [s * 68, 874, 348], a: 9.6, b: 6.6 }], [0, 1, 0]), orange);
  add(new THREE.BoxGeometry(56, 44, 22).translate(0, 681, 976), blk);

  /* ruote */
  const spin = [], blurM = new THREE.MeshBasicMaterial({ color: 0x24262a, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
  let discG;
  function wheel(c, rear) {
    const w = new THREE.Group(); w.position.set(...c); B.add(w);
    const lat = (pts, m, seg = 128) => { const g = new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg); g.rotateZ(PI / 2); return add(g, m, w); };
    const rm = []; for (let i = 0; i <= 28; i++) { const t = i / 28 * PI * 2; const r = 291 - Math.cos(t) * 27; rm.push([r, -Math.sin(t) * 13.6 * (.72 + .28 * -Math.cos(t)) * (Math.abs(Math.sin(t)) ** -.25 || 0)]); } rm.forEach(p => { if (!isFinite(p[1])) p[1] = 0; });
    lat(rm, rimM);
    const ty = []; for (let i = 0; i <= 18; i++) { const t = -2.5 + i / 18 * 5; ty.push([325.5 + Math.cos(t) * 14.5, -Math.sin(t) * 14]); } lat(ty, rubber);
    for (const s of [-1, 1]) { const sw = []; for (let i = 0; i <= 5; i++) { const t = 1.5 + i / 5 * .85; sw.push([325.5 + Math.cos(t) * 14.9, s * Math.sin(t) * 14.4]); } const m = lat(sw, tan); m.material.side = THREE.DoubleSide; }
    add(mergeGeometries([cylX(15, 66, 0, 0, 0), cylX(23, 4, -26, 0, 0), cylX(23, 4, 26, 0, 0), cylX(9, 104, 0, 0, 0)]), dkm, w);
    const sp = []; const N = 20; for (let i = 0; i < N; i++) { const s = i % 2 ? 1 : -1, a = i / N * PI * 2, b = a + (i % 4 < 2 ? 1 : -1) * .95, p = V(s * 26, Math.cos(b) * 21, Math.sin(b) * 21), q = V(s * 2, Math.cos(a) * 270, Math.sin(a) * 270), L = p.distanceTo(q), g = new THREE.CylinderGeometry(1.1, 1.1, L, 5); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), q.clone().sub(p).normalize())); g.translate(...p.add(q).multiplyScalar(.5).toArray()); sp.push(g); }
    const spM = std(0x24262a, .4, .7); spM.transparent = true; add(mergeGeometries(sp), spM, w);
    /* disco del freno, lato sinistro */
    add(discG = discG || foro(80, 64, 30, k => k % 2 ? 69 : 75, 2.2, 1.8).rotateY(PI / 2).translate(36, 0, 0), steel, w);
    const arms = []; for (let i = 0; i < 6; i++) arms.push(new THREE.BoxGeometry(2, 9, 52).translate(37, 0, 41).applyMatrix4(new THREE.Matrix4().makeRotationX(i * PI / 3))); add(mergeGeometries(arms), dkm, w);
    const bl = new THREE.Mesh(new THREE.RingGeometry(24, 268, 64).rotateY(PI / 2), blurM); w.add(bl);
    if (rear) { const cs = []; [11, 12, 13, 14, 15, 17, 19, 21, 24, 27, 30].forEach((t, i) => cs.push(gear(t, -47 + i * 2.6, 1.7, .55))); add(mergeGeometries(cs), std(0xaab0b7, .32, 1), w); }
    spin.push({ w, spM, k: 1 }); return w;
  }
  function gear(t, x, th, inner) { const r = t * 12.7 / 2 / PI, s = new THREE.Shape(), n = t * 4; for (let i = 0; i < n; i++) { const a = i / n * PI * 2, q = r + [-3.4, 1.2, 3.4, 1.2][i % 4]; i ? s.lineTo(Math.cos(a) * q, Math.sin(a) * q) : s.moveTo(Math.cos(a) * q, Math.sin(a) * q); } s.closePath(); const h = new THREE.Path(); h.absarc(0, 0, r * inner, 0, PI * 2, true); s.holes.push(h); return new THREE.ExtrudeGeometry(s, { depth: th, bevelEnabled: false, curveSegments: 24 }).rotateY(PI / 2).translate(x, 0, 0); }
  await respiro(); wheel(FA); await respiro(); wheel(RA, true); await respiro();
  add(mergeGeometries([cylX(8, 128, ...FA), cylX(8, 150, ...RA)]), dkm);
  add(new THREE.BoxGeometry(24, 58, 30).rotateX(-1.05).translate(46, -47, 392), blk); add(new THREE.BoxGeometry(24, 58, 30).rotateX(.25).translate(47, 806, 372), blk);
  /* guarnitura, pedali, catena, cambio */
  const crank = new THREE.Group(); crank.position.set(...BB); B.add(crank);
  add(mergeGeometries([gear(52, -46, 2.2, .82), gear(36, -40, 2, .8)]), std(0x4a4e55, .3, 1), crank);
  const sp4 = []; for (let i = 0; i < 4; i++) sp4.push(new THREE.BoxGeometry(5, 17, 78).translate(-48, 0, 44).applyMatrix4(new THREE.Matrix4().makeRotationX(i * PI / 2 + .4))); add(mergeGeometries(sp4), dkm, crank);
  const ped = [];
  for (const s of [-1, 1]) { const y = s * -172.5; add(loft([{ p: [s * 50, 0, 0], a: 19, b: 9, e: 2.6 }, { p: [s * 57, y * .5, 0], a: 14, b: 8, e: 2.8 }, { p: [s * 62, y, 0], a: 13, b: 8, e: 2.4 }], [0, 0, 1]), carbon, crank); const p = new THREE.Group(); p.position.set(s * 70, y, 0); crank.add(p); add(cylX(5, 34, s * 8, 0, 0, 12), steel, p); add(loft([{ p: [s * 34, 34, 0], a: 26, b: 6, e: 3 }, { p: [s * 34, -2, 0], a: 30, b: 9, e: 3 }, { p: [s * 34, -42, 2], a: 15, b: 5, e: 2.2 }], [1, 0, 0]), blk, p); ped.push(p); }
  const cx = -45, ch = [], arc = (c, r, a, b, n, x = cx) => { for (let i = 0; i <= n; i++) { const t = lerp(a, b, i / n); ch.push([x, c[0] + Math.cos(t) * r, c[1] + Math.sin(t) * r]); } };
  arc([473, 270], 106, -PI / 2 - .1, -PI / 2 - PI - .05, 16); arc([877, 340], 31, PI / 2 + .05, -.5, 8, -40); arc([890, 266], 11, 2.5, 3.9, 4, -40); arc([872, 188], 12, .3, -PI / 2, 5, -41);
  const chT = canvasTex(64, 16, (x) => { x.fillStyle = '#8d939b'; x.fillRect(0, 0, 64, 16); x.fillStyle = '#2b2d31'; x.fillRect(22, 0, 20, 16); x.fillStyle = '#d8dce0'; x.fillRect(4, 5, 8, 6); x.fillRect(52, 5, 8, 6); }); chT.wrapS = chT.wrapT = THREE.RepeatWrapping; chT.repeat.set(62, 2);
  const chain = add(tube(ch, 3.6, 260, 6, true), new THREE.MeshStandardMaterial({ map: chT, metalness: .9, roughness: .35 }));
  const pul = [[890, 266], [872, 188]].map(([y, z]) => { const g = new THREE.Group(); g.position.set(-41, y, z); B.add(g); add(gear(11, -1, 2, .35), blk, g); return g; });
  add(loft([{ p: [-47, 893, 274], a: 13, b: 3 }, { p: [-47, 881, 226], a: 10, b: 3 }, { p: [-47, 871, 182], a: 13, b: 3 }], [0, 1, 0]), carbon);
  add(loft([{ p: [-60, 882, 326], a: 12, b: 8, e: 2.6 }, { p: [-64, 896, 296], a: 15, b: 11, e: 2.8 }, { p: [-54, 892, 268], a: 13, b: 9, e: 2.6 }], [0, 1, 0]), dkm);
  /* borraccia */
  const bot = new THREE.Group(); bot.position.set(0, 356, 452); bot.rotation.x = Math.atan2(212, 238) ; B.add(bot);
  add(new THREE.LatheGeometry([[0, -86], [34, -86], [36.5, -82], [36.5, 28], [33, 36], [33, 48], [36.5, 56], [36.5, 72], [30, 84], [14, 90], [14, 104], [10, 110], [0, 110]].map(p => new THREE.Vector2(...p)), 36).rotateX(PI / 2), phys({ color: 0xe9ebee, roughness: .35, transmission: 0 }), bot);
  add(new THREE.CylinderGeometry(37, 37, 34, 36, 1, true).rotateX(PI / 2).translate(0, 0, -26), orange, bot);
  add(mergeGeometries([new THREE.TorusGeometry(38.5, 3, 8, 36).translate(0, 0, -62), new THREE.TorusGeometry(38.5, 3, 8, 36).translate(0, 0, 8)]), carbon, bot);

  await respiro();
  /* ---------- sensore: geometria CAD originale ---------- */
  const dec = (s, C) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new C(u.buffer); };
  function part(n, ang = .6) { const m = MESH[n], q = dec(m.p, Uint16Array), P = new Float32Array(q.length); for (let i = 0; i < q.length; i++) P[i] = q[i] * m.s + m.o[i % 3]; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setIndex(new THREE.BufferAttribute(dec(m.i, Uint16Array), 1)); const c = toCreasedNormals(g, ang); c.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(c.attributes.position.count * 2), 2)); return c; }
  add(part('mount', .4), std(0x5b616b, .38, .85), cock);
  const piv = new THREE.Group(); piv.position.set(0, -68, -12); cock.add(piv);
  const asa = phys({ color: 0xeef0f2, roughness: .5, clearcoat: .25, clearcoatRoughness: .4, side: THREE.DoubleSide }), brass = std(0xd2a545, .26, 1), inox = std(0xb8bec6, .25, 1);
  const parts = [];
  const pp = (n, m, off, base = [0, 0, 0], ang) => { const o = add(part(n, ang), m, piv); o.position.set(base[0], base[1] + 68, base[2] + 12); parts.push({ o, b: o.position.clone(), off: V(...off) }); return o; };
  pp('lid', asa, [0, 0, 0]); pp('body', asa, [0, 0, -92]);
  pp('manifold', std(0x3d6fd6, .4), [0, 0, -13]); pp('board', std(0x1f6b3a, .55, .1), [0, 0, -30]); pp('battery', std(0xb9c2cc, .35, .6), [0, 0, -48]);
  pp('sheath', brass, [0, -72, 0]); pp('tip', std(0x2b2f36, .45), [0, -100, 0]);
  for (const [x, z] of [[0, 0], [-1.4, 0], [1.4, 0], [0, 1.4], [0, -1.4]]) pp('cap_c', inox, [x * 5, -36, z * 5], [x, 0, z]);
  pp('plug', std(0x2b2e33, .8), [0, 34, -92]);
  for (const [x, y] of [[-9.5, -36], [9.5, -36], [-15.5, -95], [15.5, -95]]) pp('lid_screws0', inox, [0, 0, -124], [x, y, -50]);
  const thumb = add(part('thumb'), inox, cock), nut = add(part('nut'), inox, cock);
  const led = add(new THREE.SphereGeometry(1.5, 12, 8), new THREE.MeshBasicMaterial({ color: 0x46ff8c }), piv, false); led.position.set(0, -46 + 68, -22.2 + 12);
  const lg = new THREE.Mesh(new THREE.PlaneGeometry(36, 13.5), new THREE.MeshStandardMaterial({ map: decal2(), transparent: true, roughness: .5, polygonOffset: true, polygonOffsetFactor: -2 }));
  function decal2() { return canvasTex(512, 192, (x) => { x.translate(6, 0); x.scale(1.9, 1.9); x.fillStyle = '#f0640a'; x.fill(new Path2D(LOGO_A)); x.fillStyle = '#14171c'; x.fill(new Path2D(opt.logoB), 'evenodd'); x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#14171c'; x.font = '700 62px Archivo,Arial,sans-serif'; x.fillText('AeroPod', 212, 122); }); }
  const lids = [-1, 1].map(s => { const d = lg.clone(); d.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0, s, 0), V(0, 0, 1), V(s, 0, 0))); d.position.set(s * 22.06, -76 + 68, -40 + 12); d.receiveShadow = true; piv.add(d); parts.push({ o: d, b: d.position.clone(), off: V(0, 0, -92) }); return d; });
  /* ciclocomputer */
  const sc = document.createElement('canvas'); sc.width = 320; sc.height = 512; const sx = sc.getContext('2d'), scT = new THREE.CanvasTexture(sc); scT.colorSpace = THREE.SRGBColorSpace; scT.anisotropy = 8;
  const rr = (w, h, r) => { const s = new THREE.Shape(); s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.absarc(w / 2 - r, -h / 2 + r, r, -PI / 2, 0); s.lineTo(w / 2, h / 2 - r); s.absarc(w / 2 - r, h / 2 - r, r, 0, PI / 2); s.lineTo(-w / 2 + r, h / 2); s.absarc(-w / 2 + r, h / 2 - r, r, PI / 2, PI); s.lineTo(-w / 2, -h / 2 + r); s.absarc(-w / 2 + r, -h / 2 + r, r, PI, PI * 1.5); return s; };
  const pc = new THREE.Group(); pc.position.set(0, -62, 18); cock.add(pc);
  add(new THREE.ExtrudeGeometry(rr(50, 82, 9), { depth: 11, bevelSize: 1.6, bevelThickness: 1.6, bevelSegments: 3 }), std(0x202327, .4, .2), pc);
  const scr = add(new THREE.PlaneGeometry(43, 68.8).translate(0, 2, 12.9), new THREE.MeshBasicMaterial({ map: scT, toneMapped: false }), pc, false);

  await respiro();
  /* ---------- vento ---------- */
  const wind = new THREE.Group(); B.add(wind);
  const windM = (c, a) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { o: { value: 0 }, a: { value: 0 }, c: { value: new THREE.Color(c) }, L: { value: a } },
    vertexShader: 'varying vec2 u;varying vec3 n,w;varying float z;void main(){u=uv;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);w=normalize(-m.xyz);z=-m.z;gl_Position=projectionMatrix*m;}',
    fragmentShader: 'varying vec2 u;varying vec3 n,w;varying float z;uniform float o,a,L;uniform vec3 c;void main(){float t=fract(u.x*L-o);float d=pow(t,2.2);float e=smoothstep(0.,.10,u.x)*(1.-smoothstep(.82,1.,u.x));float f=.35+.65*abs(dot(n,w));gl_FragColor=vec4(c,(.16+.84*d)*e*f*a*smoothstep(.10,.34,z));\n#include <colorspace_fragment>\n}' });
  const wM = [];
  const line = (pts, c, r, L) => { const m = windM(c, L); m.uniforms.o.value = rnd(); m.userData = { p: rnd(), L }; wM.push(m); const o = new THREE.Mesh(tube(pts, r, 150, 6), m); o.renderOrder = 5; wind.add(o); };
  const zP = H - 34;
  for (const x of [-46, -24, 0, 24, 46]) for (const dz of [-34, -12, 12, 34]) {
    if (!x && Math.abs(dz) < 20) continue;
    const k = Math.hypot(x / 34, dz / 30) || 1, q = clamp(1.32 / k, 1, 2.2), X = x * q + Math.sign(x) * 5, Z = dz * (dz > 0 ? 1 : q);
    const up = dz > 0 ? 64 + dz * .3 : 0;
    line([[x, -900, zP + dz], [x, -420, zP + dz], [x * 1.04, -200, zP + dz], [X, -112, zP + Z + up * .35], [X, -66, zP + Z + up], [X, -10, zP + Z + up * 1.15 + (dz < 0 ? -4 : 0)], [X * 1.02, 60, zP + Z + up * 1.1], [X * .9, 260, zP + Z * 1.1 + up * .7], [x * .9, 560, zP + dz + up * .4]], 0xd9efff, 1.35, 3);
  }
  line([[0, -900, zP], [0, -600, zP], [0, -400, zP], [0, -247, zP]], 0xffc23d, 2, 3);
  for (const s of [-1, 1]) for (const [x, z] of [[70, 820], [60, 700], [52, 600], [120, 905]]) line([[s * x, -950, z], [s * x, -480, z], [s * (x + 14), -160, z + 4], [s * (x + 26), 60, z + 4], [s * (x + 20), 420, z], [s * (x + 24), 760, z + 6], [s * x, 1250, z]], 0xd9efff, 1.5, 3.5);

  /* ---------- etichette dello spaccato ---------- */
  const LB = [['Sonda a cinque fori', 6, [0, -239, -34]], ['Guaina in ottone', 5, [0, -165, -34]], ['Collettore di pressione', 2, [-11, -88, -33]], ['Scheda con i sensori', 3, [15, -62, -42]], ['Batteria', 4, [-12, -62, -49]], ['Guscio stampato in 3D', 1, [22, -70, -46]]].map(([t, i, p], n) => { const e = document.createElement('span'); e.className = 'ap3-lb' + ['  d', ' u', '', ' r', '', ' r'][n]; const eb = document.createElement('b'); eb.textContent = T(t); e.appendChild(eb); stage.appendChild(e); return { e, i, p: V(p[0], p[1] + 68, p[2] + 12), r: n % 2 }; });

  /* ---------- stato e comandi ---------- */
  let run = false, vis = true, last = 0, off = 0, dead = false, idle = 0, live = false;
  const st = { v: 0, vt: reduce ? 0 : 40, cda: .243, tilt: 0, tiltT: 0, ex: 0, exT: 0, view: 'bici', wind: 1, t: 0 };
  const ctl = new OrbitControls(cam, R.domElement); Object.assign(ctl, { enableDamping: true, dampingFactor: .07, enablePan: false, enableZoom: false, minDistance: .16, maxDistance: 4.2, maxPolarAngle: 1.56, rotateSpeed: .75 });
  R.domElement.style.touchAction = 'pan-y';
  const h = H / 1000, asp = () => stage.clientWidth / stage.clientHeight;
  const VW = { bici: { p: [-1.75, 1.12, 1.95], t: [0, .56, -.36], fit: 1.55 }, sensore: { p: [-.46, h + .10, .62], t: [0, h - .03, .09], fit: .50 }, sonda: { p: [-.15, h + .035, .42], t: [0, h - .034, .225], fit: .13 }, dentro: { p: [-.40, h + .0, .66], t: [0, h - .082, .15], fit: .33 } };
  let fly = null;
  function goto(n, now) {
    ctl.autoRotate = !reduce && n === 'bici' && !root.classList.contains('used'); st.view = n; st.exT = n === 'dentro' ? 1 : 0; const v = VW[n], t = V(...v.t), d = V(...v.p).sub(t), need = v.fit / 2 / Math.tan(cam.fov * PI / 360) / Math.min(1, asp()) * 1.12;
    const p = t.clone().add(d.normalize().multiplyScalar(Math.max(need, .2))); if (p.y < .12) p.y = .12;
    if (now || reduce) { cam.position.copy(p); ctl.target.copy(t); ctl.update(); } else fly = { a: cam.position.clone(), b: p, ta: ctl.target.clone(), tb: t, k: 0 };
    root.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === n)); wake();
  }
  root.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => goto(b.dataset.view)));
  root.querySelectorAll('[data-zoom]').forEach(b => b.addEventListener('click', () => { const d = cam.position.clone().sub(ctl.target), L = clamp(d.length() * (b.dataset.zoom > 0 ? .75 : 1.33), ctl.minDistance, ctl.maxDistance); fly = { a: cam.position.clone(), b: ctl.target.clone().add(d.setLength(L)), ta: ctl.target.clone(), tb: ctl.target.clone(), k: .35 }; wake(); }));
  ctl.autoRotate = !reduce; ctl.autoRotateSpeed = -.5;
  ctl.addEventListener('start', () => { fly = null; ctl.autoRotate = false; root.classList.add('used'); });
  /* due dita: zoom */
  { const pt = {}; let d0 = 0; const el = R.domElement, dist = () => { const k = Object.values(pt); return Math.hypot(k[0][0] - k[1][0], k[0][1] - k[1][1]); };
    el.addEventListener('pointerdown', e => { pt[e.pointerId] = [e.clientX, e.clientY]; if (Object.keys(pt).length === 2) d0 = dist(); }); el.addEventListener('pointermove', e => { if (!pt[e.pointerId]) return; pt[e.pointerId] = [e.clientX, e.clientY]; if (Object.keys(pt).length === 2 && d0) { const d = dist(), q = cam.position.clone().sub(ctl.target); q.setLength(clamp(q.length() * d0 / d, ctl.minDistance, ctl.maxDistance)); cam.position.copy(ctl.target).add(q); d0 = d; } });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(k => el.addEventListener(k, e => { delete pt[e.pointerId]; d0 = 0; })); }
  const nf = (v, d) => v.toLocaleString(document.documentElement.lang || 'it', { minimumFractionDigits: d, maximumFractionDigits: d });
  const iv = $('[data-in=v]'), ic = $('[data-in=cda]'), it = $('[data-in=tilt]'); iv.value = st.vt; ic.value = st.cda; it.value = 0;
  function calc() {
    const v = st.vt / 3.6, q = .5 * 1.225 * v * v, P = q * v * st.cda;
    $('[data-out=v]').textContent = nf(st.vt, 0) + ' km/h'; $('[data-out=cda]').textContent = nf(st.cda, 3) + ' m²'; $('[data-out=tilt]').textContent = nf(st.tiltT, 0) + '°';
    $('[data-out=q]').textContent = nf(q, 0) + ' Pa'; $('[data-out=p]').textContent = nf(P, 0) + ' W';
    sx.fillStyle = '#05070a'; sx.fillRect(0, 0, 320, 512); sx.textAlign = 'center'; const row = (y, l, val, u, c, s) => { sx.fillStyle = '#8b97a5'; sx.font = '600 27px "DM Sans",Arial,sans-serif'; sx.fillText(l, 160, y); sx.fillStyle = c; sx.font = `700 ${s}px Archivo,Arial,sans-serif`; sx.fillText(val, 160, y + s * .98); if (u) { sx.fillStyle = '#8b97a5'; sx.font = '600 24px "DM Sans",Arial,sans-serif'; sx.fillText(u, 160, y + s + 28); } };
    row(44, 'CdA', nf(st.cda, 3), '', '#ff9a4d', 104); sx.fillStyle = '#20262e'; sx.fillRect(20, 172, 280, 3); row(214, T('Velocità'), nf(st.vt, 0), 'km/h', '#fff', 84); sx.fillStyle = '#20262e'; sx.fillRect(20, 342, 280, 3); row(382, T('Aria'), nf(P, 0) + ' W', '', '#8fd3ff', 76); scT.needsUpdate = true; wake();
  }
  iv.addEventListener('input', () => { st.vt = +iv.value; calc(); }); ic.addEventListener('input', () => { st.cda = +ic.value; calc(); });
  it.addEventListener('input', () => { st.tiltT = +it.value; calc(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(calc); calc();

  /* ---------- ciclo di disegno: si ferma fuori schermo ---------- */
  let fr = 0;
  function size() { const w = stage.clientWidth, hh = stage.clientHeight; R.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.5 : 1.75) * q); R.setSize(w, hh, false); cam.aspect = w / hh; cam.updateProjectionMatrix(); }
  let q = 1, slow = 0; const v3 = V(0, 0, 0);
  function step(dt) {
    st.t += dt; st.v = lerp(st.v, st.vt, Math.min(1, dt * 1.6)); if (Math.abs(st.v - st.vt) < .02) st.v = st.vt; st.tilt = lerp(st.tilt, st.tiltT, Math.min(1, dt * 7)); st.ex = lerp(st.ex, st.exT, Math.min(1, dt * 4.5));
    const m = st.v / 3.6; off = (off + m * dt) % 1600;
    for (const s of scroll) s.tex.offset.y = (off / s.len) % 1;
    for (const o of movers) { o.list.forEach((c, i) => { let z = ((c.z - off) % LOOP + LOOP) % LOOP - LOOP * .5; dm.position.set(c.x, 0, z); dm.rotation.set(0, c.r, 0); dm.scale.setScalar(c.s); dm.updateMatrix(); o.m.setMatrixAt(i, dm.matrix); }); o.m.instanceMatrix.needsUpdate = true; }
    for (const g of houses) g.position.z = ((g.userData.z - off) % LOOP + LOOP) % LOOP - LOOP * .5;
    const w = m / .34, bl = clamp((st.v - 9) / 22, 0, 1); for (const s of spin) { s.w.rotation.x += w * dt * (1 - bl * .55); s.spM.opacity = 1 - bl * .82; } blurM.opacity = bl * .17;
    const cr = Math.min(9.4, w * 15 / 52 * 1.0); crank.rotation.x += cr * dt; ped.forEach(p => p.rotation.x = -crank.rotation.x); pul.forEach(p => p.rotation.x += cr * dt * 4.7); chT.offset.x -= cr * dt * 1.4;
    const j = reduce ? 0 : m / 12; B.position.y = (Math.sin(st.t * 31) * .0005 + Math.sin(st.t * 47) * .0003) * j;
    piv.rotation.x = -st.tilt * PI / 180; for (const p of parts) p.o.position.copy(p.b).addScaledVector(p.off, st.ex);
    const wa = clamp(st.v / 28, 0, 1) * (1 - st.ex * .85) * .8; for (const k of wM) { k.uniforms.a.value = wa; k.userData.p = (k.userData.p + dt * m * .17) % 1; k.uniforms.o.value = k.userData.p; } wind.visible = wa > .01;
    if (fly) { fly.k = Math.min(1, fly.k + dt / 1.3); const e = fly.k < .5 ? 4 * fly.k ** 3 : 1 - (-2 * fly.k + 2) ** 3 / 2; cam.position.lerpVectors(fly.a, fly.b, e); ctl.target.lerpVectors(fly.ta, fly.tb, e); if (fly.k >= 1) fly = null; }
    ctl.update(); if (cam.position.y < .08) cam.position.y = .08; sky.position.copy(cam.position);
    root.classList.toggle('open', st.ex > .75);
    if (st.ex > .5) { const W = stage.clientWidth, Hh = stage.clientHeight; piv.updateWorldMatrix(true, true); for (const l of LB) { v3.copy(l.p).addScaledVector(parts[l.i].off, st.ex); piv.localToWorld(v3); v3.project(cam); l.e.style.transform = `translate(${((v3.x + 1) / 2 * W).toFixed(1)}px,${((1 - v3.y) / 2 * Hh).toFixed(1)}px)`; } }
  }
  function frame(now) {
    if (!run) return; const raw = (now - last) / 1000; last = now; const dt = Math.min(.05, raw);
    if (raw < .5) { slow = raw > .034 ? slow + 1 : Math.max(0, slow - 1); if (slow > 45 && q > .55) { q *= .8; slow = 0; size(); } }
    step(dt); if (small && ++fr % 3 === 0) R.shadowMap.needsUpdate = true; R.render(scene, cam);
    const still = st.v === 0 && st.vt === 0 && !fly && Math.abs(st.ex - st.exT) < .002 && Math.abs(st.tilt - st.tiltT) < .01;
    idle = still ? idle + 1 : 0; if (idle > 90) { run = false; return; } requestAnimationFrame(frame);
  }
  function wake() { idle = 0; if (!live || run || !vis || document.hidden || dead) return; run = true; last = performance.now(); requestAnimationFrame(frame); }
  ctl.addEventListener('change', () => { if (!run) wake(); });
  new IntersectionObserver(e => { vis = e[0].isIntersecting; vis ? wake() : run = false; }).observe(stage);
  document.addEventListener('visibilitychange', () => document.hidden ? run = false : wake());
  new ResizeObserver(() => { size(); if (!run && live) { R.render(scene, cam); } }).observe(stage);
  R.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); dead = true; run = false; root.classList.remove('ready'); });
  size(); goto('bici', true); st.v = st.vt; step(.016); await respiro(); await R.compileAsync(scene, cam); R.shadowMap.needsUpdate = true; R.render(scene, cam); root.classList.add('ready'); live = true; wake();
  return { st, goto, cam, ctl, step, render: () => R.render(scene, cam), stop: () => { run = false; dead = true; }, info: R.info };
}
