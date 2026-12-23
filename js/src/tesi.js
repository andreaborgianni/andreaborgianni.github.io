/* Mensola della tesi: EI = 560 kN m2, L = 5 m, q = 3000 N/m. Elementi di Hermite, carichi consistenti,
   EI di ogni elemento preso nel punto medio (eq. 8.22). Riproduce le tabelle 8.1 e 8.2. */
import { THREE, V, lerp, clamp, PI, canvasTex, std, phys, cyl, box, mergeGeometries, studio, light, adder, viewer } from './kit.js';
const L = 5, EI1 = 560000, EI2 = 280000, b = 2;
export function esatta(x, q, step) {
  const e = EI1, M = (x, E) => q / (24 * E) * (x ** 4 - 4 * L * x ** 3 + 6 * L * L * x * x), T = (x, E) => q / (6 * E) * (x ** 3 - 3 * L * x * x + 3 * L * L * x);
  if (!step || x <= b) return -M(x, e); return -(M(x, EI2) - M(b, EI2) + M(b, e) + (T(b, e) - T(b, EI2)) * (x - b));
}
export function fem(N, q, step) {
  const h = L / N, n = 2 * N + 2, K = Array.from({ length: n }, () => new Float64Array(n + 1));
  for (let e = 0; e < N; e++) { const E = step && (e + .5) * h > b ? EI2 : EI1, c = E / h ** 3, k = [[12, 6 * h, -12, 6 * h], [6 * h, 4 * h * h, -6 * h, 2 * h * h], [-12, -6 * h, 12, -6 * h], [6 * h, 2 * h * h, -6 * h, 4 * h * h]], f = [h / 2, h * h / 12, h / 2, -h * h / 12]; for (let i = 0; i < 4; i++) { K[2 * e + i][n] -= q * f[i]; for (let j = 0; j < 4; j++) K[2 * e + i][2 * e + j] += c * k[i][j]; } }
  const u = new Float64Array(n); for (let i = 2; i < n; i++) { let p = i; for (let r = i; r < n; r++) if (Math.abs(K[r][i]) > Math.abs(K[p][i])) p = r; [K[i], K[p]] = [K[p], K[i]]; for (let r = i + 1; r < n; r++) { const m = K[r][i] / K[i][i]; if (m) for (let c = i; c <= n; c++) K[r][c] -= m * K[i][c]; } } for (let i = n - 1; i >= 2; i--) { let s = K[i][n]; for (let j = i + 1; j < n; j++) s -= K[i][j] * u[j]; u[i] = s / K[i][i]; }
  return x => { const e = Math.min(N - 1, Math.max(0, Math.floor(x / h - 1e-9))), s = x / h - e, a = 2 * e; return u[a] * (1 - 3 * s * s + 2 * s ** 3) + u[a + 1] * h * (s - 2 * s * s + s ** 3) + u[a + 2] * (3 * s * s - 2 * s ** 3) + u[a + 3] * h * (s ** 3 - s * s); };
}
export default function (root, opt) {
  return viewer(root, ctx => {
    const { scene, T, nf } = ctx, add = adder(scene); studio(ctx, { top: '#0c1a2b', bottom: '#1f3f60', low: '#16304b', env: .55 }); light(ctx, { p: [4.5, 6, 5], t: [2.5, 0, 0], r: 3.6, i: 3.2 }); const rl = new THREE.DirectionalLight(0x7fb4ff, 1.2); rl.position.set(-3, 2, -4); scene.add(rl);
    const grid = canvasTex(512, 512, (x) => { x.fillStyle = '#17334f'; x.fillRect(0, 0, 512, 512); for (let i = 0; i <= 8; i++) { x.fillStyle = i % 4 ? 'rgba(150,195,240,.16)' : 'rgba(150,195,240,.42)'; x.fillRect(i * 64 - 1, 0, i % 4 ? 2 : 3, 512); x.fillRect(0, i * 64 - 1, 512, i % 4 ? 2 : 3); } }); grid.wrapS = grid.wrapT = THREE.RepeatWrapping; grid.repeat.set(30, 30); scene.fog = new THREE.Fog(0x1c3a59, 11, 26);
    add(new THREE.PlaneGeometry(60, 60).rotateX(-PI / 2).translate(2.5, -1.35, 0), std(0xffffff, .85, 0, { map: grid }), scene, false).receiveShadow = true;
    /* incastro */
    add(box(.5, 1.9, 1.5, -.25, -.4, 0), std(0xaab4be, .8)); const hz = canvasTex(256, 256, (x) => { x.fillStyle = '#e8ecef'; x.fillRect(0, 0, 256, 256); x.strokeStyle = '#33475a'; x.lineWidth = 7; for (let i = -8; i < 16; i++) { x.beginPath(); x.moveTo(i * 32, 256); x.lineTo(i * 32 + 150, 0); x.stroke(); } }); add(new THREE.PlaneGeometry(.5, 1.9).translate(-.25, -.4, .752), std(0xffffff, .8, 0, { map: hz }));
    add(mergeGeometries([box(.05, .5, .42, .025, 0, 0), cyl(.022, .04, .06, .19, .15, 'x', 6), cyl(.022, .04, .06, -.19, .15, 'x', 6), cyl(.022, .04, .06, .19, -.15, 'x', 6), cyl(.022, .04, .06, -.19, -.15, 'x', 6)].map(g => g.toNonIndexed())), std(0x5b6570, .4, .8));
    /* trave a I deformabile, colorata per elementi */
    const sec = [[-1, -1], [1, -1], [1, -.82], [.13, -.82], [.13, .82], [1, .82], [1, 1], [-1, 1], [-1, .82], [-.13, .82], [-.13, -.82], [-1, -.82]], NR = 200, ns = sec.length, bg = new THREE.BufferGeometry(), P = new Float32Array(NR * ns * 6 * 3), C = new Float32Array(P.length); bg.setAttribute('position', new THREE.BufferAttribute(P, 3)); bg.setAttribute('color', new THREE.BufferAttribute(C, 3)); const beam = add(bg, std(0xffffff, .34, .55, { vertexColors: true, side: THREE.DoubleSide })); beam.frustumCulled = false; const cap = add(new THREE.BufferGeometry(), std(0xdfe5ea, .4, .5, { side: THREE.DoubleSide }));
    const line = (c, r) => { const o = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: c, toneMapped: false })); scene.add(o); return pts => { o.geometry.dispose(); o.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 90, r, 8); }; };
    const lE = line(0xff4a3d, .013), lF = line(0x4d94ff, .011), nodes = Array.from({ length: 11 }, () => add(new THREE.SphereGeometry(.062, 24, 16), phys({ color: 0x3f8cff, roughness: .25, clearcoat: 1, emissive: 0x0b2d6b })));
    const sh = new THREE.CylinderGeometry(.009, .009, 1, 10).translate(0, .5, 0), hd = new THREE.ConeGeometry(.032, .09, 16).rotateX(PI).translate(0, .045, 0), am = std(0xff9a3d, .4, 0, { emissive: 0x7a3200 }), NA = 21, arr = Array.from({ length: NA }, () => [add(sh, am), add(hd, am)]);
    const bar = line(0xff9a3d, .008);
    let q = 3000, N = 1, step = false, qd = 0, mix = 0, F0 = null, dirty = true, t = 0; const AMP = 8;
    const hud = ctx.$('.ap3-hud'), c = hud.getContext('2d');
    const lb = () => ctx.view === 'trave'; ctx.label('Incastro', 'u', scene, [-.2, .55, .5], lb); ctx.label('Nodo', 'd', nodes[0], [0, 0, .05], () => lb() && !ctx.small); ctx.label('Cambio di rigidezza', 'u', scene, [2, .55, 0], () => step);
    const inQ = ctx.input('q', v => { q = v; dirty = true; }); ctx.input('n', v => { N = v; dirty = true; }); ctx.act('caso', e => { step = !step; e.setAttribute('aria-pressed', step); dirty = true; });
    function calc() {
      const f = fem(N, 3000, step), ex = x => esatta(x, 3000, step), tip = Math.abs((f(L) - ex(L)) / ex(L)) * 100, mid = Math.abs((f(L / 2) - ex(L / 2)) / ex(L / 2)) * 100; ctx.out('n', String(N)); ctx.out('mid', nf(mid < 5e-7 ? 0 : mid, 2) + '%'); ctx.out('tip', nf(tip < 5e-7 ? 0 : tip, 2) + '%'); ctx.out('q', nf(q) + ' N/m'); F0 = f;
      const w = 520, h = 300, sm = ctx.small, fs = sm ? 33 : 22, lx = sm ? 72 : 58, X = x => lx + x / L * (w - lx - 38); let mx = 0; const E = Array.from({ length: 201 }, (_, i) => { const x = i / 200 * L, v = Math.abs(f(x) - ex(x)) * q / 3; mx = Math.max(mx, v); return v; }); const S = [2, 5, 10, 20, 50].find(v => v >= mx * 1.04) || 100, Y = v => h - 54 - v / S * (h - 112); c.clearRect(0, 0, w, h); c.font = `500 ${fs}px "DM Sans",sans-serif`; c.fillStyle = '#c3ccd6'; c.fillText(T(sm ? 'Scarto' : 'Scarto dalla soluzione esatta') + ' (mm)', 16, fs + 9); c.textAlign = 'right'; c.strokeStyle = 'rgba(255,255,255,.16)'; c.lineWidth = 1.5; for (const k of [0, .5, 1]) { const v = S * k; c.beginPath(); c.moveTo(lx, Y(v)); c.lineTo(w - 38, Y(v)); c.stroke(); c.fillText(nf(v, v % 1 ? 1 : 0), lx - 10, Y(v) + fs * .35); } c.textAlign = 'center'; for (let i = 0; i <= 5; i += sm ? 5 : 1) c.fillText(i === 5 ? '5 m' : i, X(i), h - 16); c.textAlign = 'left';
      c.beginPath(); E.forEach((v, i) => i ? c.lineTo(X(i / 200 * L), Y(v)) : c.moveTo(X(0), Y(v))); c.strokeStyle = '#ff8a33'; c.lineWidth = 5; c.lineJoin = 'round'; c.stroke(); c.fillStyle = '#5b9dff'; for (let i = 0; i <= N; i++) { c.beginPath(); const x = i / N * L; c.arc(X(x), Y(Math.abs(f(x) - ex(x)) * q / 3), 7, 0, 7); c.fill(); }
    }
    const A = new THREE.Color('#e4e9ee'), B = new THREE.Color('#8fa3b8'), cur = new Float32Array(NR + 1), rr = [];
    function shape(k) {
      const s = qd / 3000, ex = x => esatta(x, 3000, step) * s, target = x => ex(x) + AMP * (F0(x) - esatta(x, 3000, step)) * s; let mv = 0; for (let i = 0; i <= NR; i++) { const v = target(i / NR * L), o = cur[i]; cur[i] = Math.abs(v - o) < 1e-5 ? v : lerp(o, v, k); mv = Math.max(mv, Math.abs(v - o)); }
      for (let i = 0; i <= NR; i++) { const x = i / NR * L, a = Math.max(0, i - 1), z = Math.min(NR, i + 1), th = Math.atan2(cur[z] - cur[a], (z - a) / NR * L), hh = step && x > b ? .078 : .105, cs = Math.cos(th), sn = Math.sin(th); rr[i] = sec.map(([u, v]) => [x - sn * v * hh, cur[i] + cs * v * hh, u * .075]); }
      let o = 0; for (let i = 0; i < NR; i++) { const e = Math.floor((i + .5) / NR * N) % 2 ? B : A; for (let j = 0; j < ns; j++) { const j2 = (j + 1) % ns; for (const p of [rr[i][j], rr[i][j2], rr[i + 1][j], rr[i][j2], rr[i + 1][j2], rr[i + 1][j]]) { P[o] = p[0]; P[o + 1] = p[1]; P[o + 2] = p[2]; C[o] = e.r; C[o + 1] = e.g; C[o + 2] = e.b; o += 3; } } } bg.attributes.position.needsUpdate = bg.attributes.color.needsUpdate = true; bg.computeVertexNormals();
      const e = rr[NR], cp = []; for (const [i, j, k2, l] of [[0, 1, 2, 11], [8, 5, 6, 7], [10, 3, 4, 9]]) for (const m of [i, j, k2, i, k2, l]) cp.push(...e[m]); cap.geometry.setAttribute('position', new THREE.Float32BufferAttribute(cp, 3)); cap.geometry.computeVertexNormals(); cap.frustumCulled = false;
      const pe = [], pb = []; for (let i = 0; i <= 60; i++) { const x = i / 60 * L; pe.push(V(x, ex(x), .1)); } lE(pe); lF(Array.from({ length: 101 }, (_, i) => V(i / 100 * L, cur[i * 2], .098)));
      nodes.forEach((n, i) => { n.visible = i <= N; if (n.visible) { const x = i / N * L; n.position.set(x, cur[Math.round(i / N * NR)], .1); } });
      const la = .1 + .34 * s; arr.forEach(([a, h2], i) => { const x = (i + .15) / (NA - .7) * L, y = lerp(ex(x), cur[Math.round(x / L * NR)], .5) + .15 + Math.abs(ex(x) - cur[Math.round(x / L * NR)]) * .5; a.visible = h2.visible = s > .01; a.position.set(x, y + .08, 0); a.scale.y = la; h2.position.set(x, y, 0); pb.push(V(x, y + .08 + la, 0)); }); bar(pb); return mv;
    }
    let mv = 1; if (document.fonts) document.fonts.ready.then(() => { dirty = true; });
    return { exposure: 1.02, views: { trave: { p: [4.9, 1.15, 6.2], t: [2.45, -.15, 0], fit: 3.3, wide: .6, spin: 1, maxP: 1.5 }, vicino: { p: [3.1, .15, 2.6], t: [2.5, -.16, 0], fit: 1.15, maxP: 1.5 }, punta: { p: [6.1, .1, 2.2], t: [4.75, -.42, 0], fit: 1.15, maxP: 1.5 } },
      still: () => !dirty && mv < 1e-4 && Math.abs(qd - q) < 1, step: dt => { if (dirty) { calc(); dirty = false; } qd = Math.abs(q - qd) < 1 ? q : lerp(qd, q, Math.min(1, dt * 5)); mv = shape(Math.min(1, dt * 6)); } };
  }, opt);
}
