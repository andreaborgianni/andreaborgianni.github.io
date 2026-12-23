/* Prova di trazione dell'attacco cinture. CURVA: letta dal grafico "Shoulder" della prova reale (0-16,55 mm, max 13,79 kN). */
import { THREE, V, lerp, clamp, PI, rnd, canvasTex, carbon, std, phys, extr, rrect, cyl, box, bolt, mergeGeometries, studio, light, floor, adder, viewer } from './kit.js';
const CURVA = [0.18, 0.46, 0.69, 1.06, 1.31, 1.66, 2.12, 2.54, 2.74, 3.14, 3.55, 4.13, 4.68, 5.19, 5.67, 6.18, 6.62, 7.15, 7.49, 8.07, 8.46, 8.72, 8.97, 9.09, 9.36, 9.55, 9.92, 9.94, 10.1, 10.52, 10.75, 11.12, 11.25, 11.53, 11.71, 11.99, 12.22, 12.31, 12.55, 12.68, 12.91, 13.21, 13.42, 13.56, 13.79], DM = 16.5468;
CURVA[CURVA.length - 1] = 13.79; CURVA[0] = 0;
export const forza = mm => { const u = clamp(mm / DM, 0, 1) * (CURVA.length - 1), i = Math.min(CURVA.length - 2, u | 0); return lerp(CURVA[i], CURVA[i + 1], u - i); };
const steel = () => std(0x8d9298, .34, .95), dark = () => std(0x4a4d52, .42, .9);
/* pezzo nuovo: unico pezzo lavorato, due bulloni alle estremità, barra al centro (mm) */
export function nuovo(add, p, bolts = true) {
  const g = new THREE.Group(); p.add(g); const m = std(0x6f747b, .36, .95);
  for (const s of [-1, 1]) { add(extr(rrect(28, 28, 4), 22, { holes: [[0, 0, 4.4]], bevel: 1 }).translate(s * 53, 0, 1), m, g); add(cyl(9.5, .8, s * 53, 0, 23.6, 'z', 32), std(0x35383c, .5, .8), g); if (bolts) add(cyl(6.6, 7, s * 53, 0, 27, 'z', 24), std(0x24262a, .4, .8), g), add(cyl(3.3, .6, s * 53, 0, 30.6, 'z', 6), std(0x0c0d0f, .8), g); }
  add(extr([[-40, -10], [40, -10], [44, -13], [44, 13], [40, 10], [-40, 10], [-44, 13], [-44, -13]], 7, { bevel: 1.4 }).translate(0, 0, 14.5), m, g); return g;
}
/* pezzo dell'anno scorso: lamiera piegata a C con quattro fori */
export function vecchio(add, p) {
  const g = new THREE.Group(); p.add(g); const m = std(0x7c8086, .33, .95, { side: THREE.DoubleSide });
  add(extr(rrect(104, 78, 2), 3, { holes: [[0, 17, 4.2], [0, -14, 4.2], [-38, 2, 4.2], [38, 2, 4.2]] }), m, g);
  for (const s of [-1, 1]) { const e = new THREE.Shape(); e.moveTo(-52, 0); e.lineTo(52, 0); e.lineTo(54, 14); e.quadraticCurveTo(0, 40, -54, 14); e.closePath(); add(extr(e, 3, { holes: [[0, 15, 5.5]] }).rotateX(PI / 2).translate(0, s * 39 + 1.5, 1), m, g); } return g;
}
export function antisub(add, p, w, h, holes, side) {
  const g = new THREE.Group(); p.add(g); const m = std(0x858990, .32, .95, { side: THREE.DoubleSide });
  add(extr(rrect(w, h, 1.5), 3, { holes }), m, g);
  for (const s of [-1, 1]) { const L = side ? h : w, e = [[-L / 2, 0], [L / 2, 0], [L / 2, 14], [L / 2 - 10, 24], [-L / 2 + 10, 24], [-L / 2, 14]], b = extr(e, 3, { holes: [[0, 13, 4.5]] }).rotateX(PI / 2); if (side) b.rotateZ(PI / 2).translate(s * w / 2 + 1.5, 0, 1); else b.translate(0, s * h / 2 + 1.5, 1); add(b, m, g); } return g;
}
export default function (root, opt) {
  return viewer(root, ctx => {
    const { scene, T, nf } = ctx, W = new THREE.Group(); W.scale.setScalar(.001); scene.add(W); const add = adder(W);
    studio(ctx, { top: '#93a1ae', bottom: '#dfe4e7', low: '#aab0b4', env: .55 }); light(ctx, { p: [.9, 1.7, 1.5], r: .85, i: 2.7 }); const rim = new THREE.DirectionalLight(0xbfd8ff, 1.1); rim.position.set(-1.6, .8, -1); scene.add(rim);
    const lab = new THREE.Group(), tav = new THREE.Group(); W.add(lab, tav);
    /* officina */
    const conc = canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#8b8d8e'; x.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { const v = 110 + rnd() * 60 | 0; x.fillStyle = `rgba(${v},${v},${v},.35)`; x.fillRect(rnd() * w, rnd() * h, 2, 2); } }); conc.wrapS = conc.wrapT = THREE.RepeatWrapping; conc.repeat.set(8, 8);
    add(new THREE.CircleGeometry(6000, 48).rotateX(-PI / 2).translate(0, -640, 0), std(0xffffff, .8, 0, { map: conc }), lab);
    const wall = canvasTex(1024, 512, (x, w, h) => { x.fillStyle = '#d9dcda'; x.fillRect(0, 0, w, h); x.fillStyle = '#5d7f79'; x.fillRect(0, h - 120, w, 120); for (let i = 0; i < 4; i++) { const X = 40 + i * 250; x.fillStyle = '#4c726b'; x.fillRect(X, 60, 200, 230); const g = x.createLinearGradient(0, 70, 0, 280); g.addColorStop(0, '#dff1ff'); g.addColorStop(1, '#fbfffb'); x.fillStyle = g; x.fillRect(X + 10, 70, 180, 210); x.fillStyle = 'rgba(120,140,150,.35)'; for (let k = 0; k < 13; k++) x.fillRect(X + 10, 74 + k * 16, 180, 3); } });
    add(new THREE.PlaneGeometry(15600, 2600).translate(0, 660, -2100), new THREE.MeshBasicMaterial({ map: (wall.wrapS = THREE.RepeatWrapping, wall.repeat.set(3, 1), wall), color: 0xb9bdbd }), lab, false);
    /* macchina */
    const chrome = std(0xdfe3e7, .14, 1), body = std(0x9fa5ab, .38, .85), blk = std(0x26282c, .5, .4);
    add(box(1250, 90, 620, 0, -640 + 45, -60), std(0x5e6468, .5, .6), lab);
    for (const s of [-1, 1]) { add(cyl(46, 1500, s * 440, 200, -120), chrome, lab); add(cyl(74, 60, s * 440, -520, -120), body, lab); }
    add(mergeGeometries([cyl(118, 150, 0, -475, 0), cyl(118, 60, 0, -372, 0, 'y', 40, 84), cyl(80, 50, 0, -320, 0)]), body, lab);
    const bb = []; for (let i = 0; i < 12; i++) bb.push(cyl(9, 12, Math.cos(i / 6 * PI) * 142, -546, Math.sin(i / 6 * PI) * 142, 'y', 6)); add(cyl(165, 14, 0, -548, 0), body, lab); add(mergeGeometries(bb), blk, lab);
    const top = new THREE.Group(); lab.add(top);
    add(box(1060, 150, 250, 0, 860, -100), std(0x6b7176, .5, .6), lab);
    add(mergeGeometries([cyl(112, 190, 0, 590, 0), cyl(84, 260, 0, 720, 0)]), blk, top); add(cyl(150, 90, 0, 470, 0), body, top); add(cyl(154, 20, 0, 416, 0), chrome, top);
    const tb = []; for (let i = 0; i < 12; i++) tb.push(cyl(11, 10, Math.cos((i + .5) / 6 * PI) * 122, 402, Math.sin((i + .5) / 6 * PI) * 122, 'y', 6)); add(mergeGeometries(tb), blk, top);
    add(box(84, 70, 54, 0, 372, 20), std(0x7b8087, .4, .9), top);
    /* telaio di acciaio e pannello in carbonio */
    const rust = canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#85614d'; x.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { const g = x.createRadialGradient(0, 0, 0, 0, 0, 40), c = rnd(); g.addColorStop(0, c > .6 ? 'rgba(150,92,58,.28)' : c > .3 ? 'rgba(70,52,46,.2)' : 'rgba(128,120,116,.22)'); g.addColorStop(1, 'transparent'); x.save(); x.translate(rnd() * w, rnd() * h); x.scale(1 + rnd(), .6 + rnd()); x.fillStyle = g; x.fillRect(-40, -40, 80, 80); x.restore(); } }); rust.wrapS = rust.wrapT = THREE.RepeatWrapping; rust.repeat.set(.003, .003);
    const fr = () => { const s = rrect(440, 420, 6), h = new THREE.Path(); h.moveTo(-135, -120); h.lineTo(-135, 130); h.lineTo(135, 130); h.lineTo(135, -120); h.closePath(); s.holes.push(h); return extr(s, 14, { bevel: 1 }); }, rm = std(0xffffff, .72, .45, { map: rust });
    add(fr().translate(0, 0, 4), rm, lab); add(fr().translate(0, 0, -34), rm, lab);
    const pan = add(new THREE.BoxGeometry(400, 380, 22).translate(0, 0, -8), carbon(16, 15, { roughness: .5, clearcoat: .5 }), lab);
    const fb = []; for (const [x, y] of [[-190, 180], [0, 180], [190, 180], [-190, -180], [0, -180], [190, -180], [-190, 0], [190, 0]]) fb.push(bolt(10, x, y, 19)); add(mergeGeometries(fb), dark(), lab);
    add(mergeGeometries([box(120, 100, 50, 0, -255, -8)]), rm, lab);
    /* attacco e cinghia */
    const pz = new THREE.Group(); pz.position.z = 3; lab.add(pz); nuovo(add, pz);
    const web = canvasTex(128, 128, (x) => { x.fillStyle = '#17191c'; x.fillRect(0, 0, 128, 128); for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) { x.fillStyle = (i + j) % 2 ? '#24272c' : '#101114'; x.fillRect(i * 8, j * 8, 7, 7); } x.fillStyle = '#d9560b'; x.fillRect(8, 0, 6, 128); x.fillRect(114, 0, 6, 128); }); web.wrapS = web.wrapT = THREE.RepeatWrapping; web.repeat.set(1, 14);
    const NS = 60, sg = new THREE.BufferGeometry(), sp = new Float32Array((NS + 1) * 4 * 3), su = [], si = []; for (let i = 0; i <= NS; i++) for (let k = 0; k < 4; k++) su.push([0, 1, 1, 0][k], i / NS); for (let i = 0; i < NS; i++) for (let k = 0; k < 4; k++) { const a = i * 4 + k, b = i * 4 + (k + 1) % 4; si.push(a, b, a + 4, b, b + 4, a + 4); }
    sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); sg.setAttribute('uv', new THREE.Float32BufferAttribute(su, 2)); sg.setIndex(si); const strap = add(sg, std(0xffffff, .85, 0, { map: web, side: THREE.DoubleSide }), lab); strap.frustumCulled = false;
    function belt(d) { /* anello attorno alla barra: (y,z) */
      const zc = 3 + 18, r = 8, yb = -4 + d * .12, yt = 345 + d, pts = [];
      for (let i = 0; i <= 22; i++) pts.push([lerp(yt, yb, i / 22), lerp(26, zc + r, Math.min(1, i / 22 * 1.02)), 0, 1]);
      for (let i = 1; i < 16; i++) { const a = i / 16 * PI; pts.push([yb - Math.sin(a) * (r + 3), zc + Math.cos(a) * r, -Math.sin(a), Math.cos(a)]); }
      for (let i = 0; i <= 22; i++) pts.push([lerp(yb, yt, i / 22), lerp(zc - r, 16, i / 22), 0, -1]);
      for (let i = 0; i <= NS; i++) { const p = pts[Math.min(pts.length - 1, i)]; const h = 1.3; [[-24, -h], [24, -h], [24, h], [-24, h]].forEach(([x, n], k) => { const o = (i * 4 + k) * 3; sp[o] = x; sp[o + 1] = p[0] + p[2] * n; sp[o + 2] = p[1] + p[3] * n; }); }
      sg.attributes.position.needsUpdate = true; sg.computeVertexNormals();
    }
    /* confronto sul tavolo */
    floor(add, tav, 900, 0x7d868e, -1);
    const lay = (g, x, z, r = 0) => { g.rotation.set(-PI / 2, 0, r); g.position.set(x, 0, z); return g; };
    const a1 = lay(nuovo(add, tav, false), -95, 75, .06), a2 = lay(vecchio(add, tav), -95, -45, -.05), b1 = lay(antisub(add, tav, 47, 40, [[0, 0, 5]], true), 85, 75, -.08), b2 = lay(antisub(add, tav, 65, 45, [[-20, 0, 4.3], [20, 0, 4.3]], false), 85, -40, .05);
    const oc = () => ctx.view === 'confronto'; ctx.label('Attacco nuovo', 'd', a1, [0, -14, 20], oc); ctx.label('Attacco dell’anno scorso', 'u', a2, [0, 39, 24], oc); ctx.label('Antisub nuovo', 'd', b1, [0, -18, 6], oc); ctx.label('Antisub dell’anno scorso', 'u', b2, [0, 22, 24], oc);
    const op = () => ctx.view === 'attacco'; ctx.label('Unico pezzo in 42NiCr', 'd', pz, [-22, -10, 22], op); ctx.label('Due bulloni', '', pz, [53, 0, 31], op); ctx.label('Cinghia', 'r', lab, [-24, 95, 28], op); ctx.label('Pannello in carbonio', 'r', lab, [-100, 70, 5], op);
    /* grafico */
    const hud = ctx.$('.ap3-hud'), hc = hud.getContext('2d'); let F = 0, dd = 0, drawn = -1;
    function graph() {
      if (Math.abs(drawn - dd) < .004) return; drawn = dd; const w = 520, h = 340, sm = ctx.small, fs = sm ? 33 : 22, lx = sm ? 66 : 58, X = m => lx + m / 18 * (w - lx - 22), Y = f => h - (sm ? 54 : 62) - f / 14 * (h - (sm ? 112 : 112)), c = hc; c.clearRect(0, 0, w, h); c.font = `500 ${fs}px "DM Sans",sans-serif`; c.fillStyle = '#c3ccd6'; c.fillText(T('Forza') + ' (kN)', 16, fs + 9); c.textAlign = 'right'; if (!sm) c.fillText(T('Spostamento') + ' (mm)', w - 16, h - 10);
      c.strokeStyle = 'rgba(255,255,255,.14)'; c.lineWidth = 1.5; for (const f of [0, 5, 10]) { c.beginPath(); c.moveTo(lx, Y(f)); c.lineTo(w - 22, Y(f)); c.stroke(); c.fillText(f, lx - 10, Y(f) + fs * .35); } c.textAlign = 'center'; for (const m of [5, 10, 15]) c.fillText(sm && m === 15 ? '15 mm' : m, X(m), h - (sm ? 16 : 36)); c.textAlign = 'left';
      const path = to => { c.beginPath(); for (let i = 0; i <= 90; i++) { const m = to * i / 90; i ? c.lineTo(X(m), Y(forza(m))) : c.moveTo(X(m), Y(forza(m))); } }; c.lineJoin = 'round'; path(DM); c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 3; c.stroke(); path(dd); c.strokeStyle = '#ff8a33'; c.lineWidth = 6; c.stroke(); c.beginPath(); c.arc(X(dd), Y(F), 9, 0, 7); c.fillStyle = '#fff'; c.fill();
    }
    let d = 0, auto = false, t = 0; const inp = ctx.input('d', v => { d = v; auto = false; bt(); }), bA = ctx.act('go', () => { auto = !auto; if (auto) { if (d >= DM - .05) d = 0; if (ctx.view === 'confronto') ctx.goto('prova'); } bt(); }); const bt = () => { bA.textContent = T(auto ? 'Ferma la prova' : 'Avvia la prova'); };
    if (document.fonts) document.fonts.ready.then(() => { drawn = -1; graph(); });
    return { exposure: .98, views: { prova: { p: [.62, .30, 1.25], t: [0, .10, 0], fit: .98, spin: 1 }, attacco: { p: [.16, .10, .42], t: [0, .015, .01], fit: .235 }, confronto: { p: [.05, .42, .42], t: [-.005, 0, .012], fit: .33, wide: .72, mode: 1 } },
      enter: n => { lab.visible = n !== 'confronto'; scene.environmentIntensity = lab.visible ? .55 : .8; tav.visible = !lab.visible; hud.style.opacity = lab.visible ? 1 : 0; },
      still: () => !auto && Math.abs(d - dd) < .01,
      step: dt => { t += dt; if (auto) { d += dt * 1.9; if (d >= DM) { d = DM; auto = false; bt(); } inp.value = d; } dd = Math.abs(d - dd) < .003 ? d : lerp(dd, d, Math.min(1, dt * 12)); F = forza(dd); belt(dd); top.position.y = dd; top.position.x = auto ? Math.sin(t * 90) * F * .006 : 0; pz.position.y = dd * .10; ctx.out('d', nf(dd, 1) + ' mm'); ctx.out('f', nf(F, 1) + ' kN'); graph(); } };
  }, opt);
}
