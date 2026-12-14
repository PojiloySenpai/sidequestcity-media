

// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
// ██  SCENE: "Light it up". Granny plugs in her Christmas lights and blacks out the whole street.                      ██
// ██  Street runs along x. Granny's house at x 0, front wall z -10, faces +z. 0-1.1 plug · 1.1 lights race ·           ██
// ██  2.95 transformer bang · 3.05-4.05 the street dies house by house · 5.4 NEW HIGH SCORE.                           ██
// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
const stage = new Stage($('c')), scene = stage.scene, NOLAMP = [];
mood({ sky: [.17, .19, .36], ground: [.10, .08, .19], key: [.16, .20, .42], fog: [.13, .10, .26], fogRange: [16, 80], fill: [.30, .28, .32] });
const SKY = nightSky(scene), skyM = SKY.children[1].material;

const TP = 1.10, TB = 3.05, TM = 5.2;                 // plug in, transformer bang, title
const SOCK = [1.05, .95, -8.2];

// ------------------------------------------------------------ textures
const snowT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#dfe6f4'); speckle(g, 0, 0, 256, 256, 5000, .10, .25, 2); for (let i = 0; i < 30; i++) blot(g, rnd() * 256, rnd() * 256, 10 + rnd() * 30, 0x9aa6c8, .25); }, { aniso: 8 });
const asphalt = tex(512, 512, (g) => { rect(g, 0, 0, 512, 512, '#5c5a72'); speckle(g, 0, 0, 512, 512, 14000, .30, .20, 2); for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(20,16,34,${.1 + rnd() * .22})`; g.fillRect(rnd() * 480, rnd() * 480, 30 + rnd() * 110, 20 + rnd() * 80); } for (let i = 0; i < 40; i++) blot(g, rnd() * 512, rnd() * 512, 6 + rnd() * 20, 0xdfe6f4, .35); }, { aniso: 8 });
const paving = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#8a86a0'); speckle(g, 0, 0, 256, 256, 5000, .22, .16, 2); for (let i = 0; i < 4; i++) { rect(g, i * 64, 0, 3, 256, 'rgba(20,14,34,.7)'); rect(g, 0, i * 64, 256, 3, 'rgba(20,14,34,.7)'); } for (let i = 0; i < 30; i++) blot(g, rnd() * 256, rnd() * 256, 8 + rnd() * 16, 0xeef2fa, .45); }, { aniso: 8 });
const roofT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#e4eaf6'); speckle(g, 0, 0, 256, 256, 3000, .12, .3, 2); for (let i = 0; i < 18; i++) blot(g, rnd() * 256, rnd() * 256, 8 + rnd() * 20, 0x8a90b0, .3); rect(g, 0, 238, 256, 18, '#6a5a6a'); });
const sidingT = (base) => tex(128, 128, (g) => { rect(g, 0, 0, 128, 128, base); for (let y = 0; y < 128; y += 8) { rect(g, 0, y, 128, 2, css(base, .62)); rect(g, 0, y + 2, 128, 1, css(base, 1.25)); } speckle(g, 0, 0, 128, 128, 600, .15, .08, 2); grime(g, 0, 0, 128, 128, 30, .25); });
// a house front, 8 m wide, h m tall, at 32 px a metre. Windows [cx, y0, y1, w], door at x 0
function frontTex(base, trim, h, wins) {
  const P = 32, W = 8 * P, H = Math.round(h * P), X = (x) => (x + 4) * P, Y = (y) => H - y * P;
  return tex(W, H, (g) => { rect(g, 0, 0, W, H, base); for (let y = 0; y < H; y += 8) { rect(g, 0, y, W, 2, css(base, .62)); rect(g, 0, y + 2, W, 1, css(base, 1.25)); } speckle(g, 0, 0, W, H, 1600, .15, .08, 2); grime(g, 0, 0, W, H, 60, .25);
    for (const [cx, y0, y1, w] of wins) { rect(g, X(cx - w / 2) - 6, Y(y1) - 6, w * P + 12, (y1 - y0) * P + 12, trim); rect(g, X(cx - w / 2), Y(y1), w * P, (y1 - y0) * P, '#141834'); rect(g, X(cx - w / 2) - 9, Y(y0) + 4, w * P + 18, 7, css(trim, 1.1)); }
    rect(g, X(-.6), Y(2.25), 1.2 * P, 2.25 * P, trim); rect(g, X(-.5), Y(2.15), P, 2.15 * P, '#5a3428'); rect(g, X(-.42), Y(2.0), .84 * P, .5 * P, '#3a2018'); rect(g, X(-.42), Y(1.3), .84 * P, .9 * P, '#4a281e'); rect(g, X(.3), Y(1.15), 4, 6, '#e0c070'); });
}
const winTex = (c, tv) => tex(64, 64, (g) => { const z = g.createLinearGradient(0, 0, 0, 64); z.addColorStop(0, css(c, 1)); z.addColorStop(1, css(c, .55)); g.fillStyle = z; g.fillRect(0, 0, 64, 64); if (tv) blot(g, 40, 44, 22, 0x9ad0ff, .8); g.fillStyle = 'rgba(80,20,30,.55)'; g.fillRect(0, 0, 12, 64); g.fillRect(52, 0, 12, 64); rect(g, 30, 0, 4, 64, '#1a1020'); rect(g, 0, 30, 64, 4, '#1a1020'); if (!tv && c === '#ffc070') { g.fillStyle = 'rgba(20,10,20,.6)'; g.beginPath(); g.arc(22, 38, 6, 0, 6.3); g.fill(); g.fillRect(16, 44, 12, 20); } });
const WT = [winTex('#ffc070'), winTex('#ffb060', true), winTex('#ffd890'), winTex('#ff9a60')];

// ------------------------------------------------------------ houses
const WINS1 = [[-2.5, .95, 2.35, 1.5], [2.5, .95, 2.35, 1.5]], WINS2 = [...WINS1, [-2.5, 3.4, 4.6, 1.3], [0, 3.4, 4.6, 1.1], [2.5, 3.4, 4.6, 1.3]];
const HOUSES = [];
function house(x, face, o) {
  const zf = face > 0 ? -10 : 10, g = group(scene, x, 0, zf); g.rotation.y = face > 0 ? 0 : Math.PI;
  const w = 8, d = 8, h = o.two ? 5.8 : 3.4, r = o.two ? 2.2 : 2.6, wins = o.two ? WINS2 : WINS1, ov = .45, sl = r / (d / 2), ye = h - ov * sl, W2 = w / 2 + .35;
  new Build().quad([-w / 2, 0, 0], [w / 2, 0, 0], [w / 2, h, 0], [-w / 2, h, 0], 8, Math.ceil(h)).mesh(mat({ map: frontTex(o.wall, o.trim || '#e8e2d8', h, wins) }), g);
  const sd = new Build(), su = (L) => [0, 0, L / 2.2, h / 2.2];
  sd.quad([w / 2, 0, 0], [w / 2, 0, -d], [w / 2, h, -d], [w / 2, h, 0], 4, 3, su(d)).quad([-w / 2, 0, -d], [-w / 2, 0, 0], [-w / 2, h, 0], [-w / 2, h, -d], 4, 3, su(d)).quad([w / 2, 0, -d], [-w / 2, 0, -d], [-w / 2, h, -d], [w / 2, h, -d], 4, 3, su(w));
  sd.tri([w / 2, h, 0], [w / 2, h, -d], [w / 2, h + r, -d / 2], [0, 0], [d / 2.2, 0], [d / 4.4, r / 2.2]).tri([-w / 2, h, -d], [-w / 2, h, 0], [-w / 2, h + r, -d / 2], [0, 0], [d / 2.2, 0], [d / 4.4, r / 2.2]);
  sd.mesh(mat({ map: sidingT(o.wall) }), g);
  new Build().quad([-W2, ye, ov], [W2, ye, ov], [W2, h + r + .06, -d / 2], [-W2, h + r + .06, -d / 2], 6, 3, [0, 0, 2, 1]).quad([W2, ye, -d - ov], [-W2, ye, -d - ov], [-W2, h + r + .06, -d / 2], [W2, h + r + .06, -d / 2], 6, 3, [0, 0, 2, 1]).mesh(mat({ map: roofT }), g);
  const tr = new Build().ink('#4a3a4a').at(0, ye - .1, ov - .04).box(w + .75, .2, .1).at(); tr.ink('#7a7080').box(1.5, .2, .9, 0, .1, .45).box(.7, 1.4, .7, 2.2, h + r - .2, -d / 2 - 1.2); tr.mesh(mat({ map: CLOTH }), g);
  const wm = mat({ map: WT[o.wt ?? 0], unlit: true, glow: 1 }), wb = new Build(); for (const [cx, y0, y1, ww] of wins) wb.quad([cx - ww / 2, y0, .03], [cx + ww / 2, y0, .03], [cx + ww / 2, y1, .03], [cx - ww / 2, y1, .03]); wb.mesh(wm, g);
  const H = { x, face, zf, g, wm, h, dies: o.granny ? 99 : TB + .15 + Math.abs(x) * .018 + .05 * hash(x, face), lit: o.lit ?? 1 }; HOUSES.push(H); return H;
}
const PAL = ['#8a9ab8', '#b88a7a', '#8aa88a', '#c0aa80', '#8a7aa8', '#a0a4b8', '#b87a8a', '#7aa0a8'];
const GRAN = house(0, 1, { wall: '#c8b8d0', trim: '#f0e8f0', granny: true, lit: .18, wt: 3 });
[-66, -55, -44, -33, -22, -11, 11, 22, 33].forEach((x, i) => house(x, 1, { wall: PAL[i], two: i % 2 === 0, wt: i % 4 }));
[-60.5, -49.5, -38.5, -27.5, -16.5, -5.5, 5.5, 16.5, 27.5].forEach((x, i) => house(x, -1, { wall: PAL[(i + 3) % 8], two: i % 2 === 1, wt: (i + 1) % 4 }));

// ------------------------------------------------------------ ground: road, pavements, snow, paths
const flat = (b, x0, z0, x1, z1, y, s = 1.6, uv) => b.quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], Math.ceil((x1 - x0) / s), Math.ceil((z1 - z0) / s), uv);
const road = flat(new Build(), -220, -4, 70, 4, 0).mesh(wetMat(stage, asphalt, { metres: 8, wet: .85 }), scene, { lamps: NOLAMP, amb: .9 }); stage.dry.push(road);
const pave = flat(flat(new Build(), -220, -5.8, 70, -4, .14), -220, 4, 70, 5.8, .14).mesh(wetMat(stage, paving, { metres: 4, wet: .45 }), scene, { lamps: NOLAMP, amb: .95 }); stage.dry.push(pave);
const kb = new Build().ink('#8d88a8'); for (let x = -220; x < 70; x += 3) { kb.quad([x, 0, -4], [x + 3, 0, -4], [x + 3, .145, -4], [x, .145, -4]); kb.quad([x + 3, 0, 4], [x, 0, 4], [x, .145, 4], [x + 3, .145, 4]); } const kerb = kb.mesh(mat({ map: CLOTH }), scene); stage.dry.push(kerb);
const sn = new Build(); flat(sn, -220, -80, 70, -5.8, .15, 3.0, [0, 0, 72, 18.5]); flat(sn, -220, 5.8, 70, 80, .15, 3.0, [0, 0, 72, 18.5]); const snow = sn.mesh(mat({ map: snowT }), scene); stage.dry.push(snow);
{ const p = new Build().ink('#7a7890'); for (const H of HOUSES) { const s = H.face; flat(p, H.x - .6, s > 0 ? -10 : 5.8, H.x + .6, s > 0 ? -5.8 : 10, .17, 1.2, [0, 0, 1, 3]); } const pm = p.mesh(mat({ map: paving }), scene); stage.dry.push(pm); }
// snow banks along the kerbs
{ const b = new Build().ink('#e8eef8'); for (let x = -68; x < 68; x += 2.2) for (const s of [-1, 1]) if (hash(x, s) > .35) b.at(x + hash(x, s * 3) * 1.4, .14, s * 5.55).ball(.5 + .5 * hash(s, x), .25, .3, 7, 3); b.mesh(mat({ map: snowT }), scene); }

// ------------------------------------------------------------ street lamps (they will die), the pole with the transformer
const LAMPS = [];
for (const [x, z, rot] of [[-27.5, -5.2, -Math.PI / 2], [-16.5, -5.2, -Math.PI / 2], [-5.5, -5.2, -Math.PI / 2], [16.5, -5.2, -Math.PI / 2], [27.5, -5.2, -Math.PI / 2], [-22, 5.2, Math.PI / 2], [-11, 5.2, Math.PI / 2], [11, 5.2, Math.PI / 2], [22, 5.2, Math.PI / 2], [-38, -5.2, -Math.PI / 2], [38, 5.2, Math.PI / 2], [-49.5, -5.2, -Math.PI / 2], [-60.5, -5.2, -Math.PI / 2], [-33, 5.2, Math.PI / 2], [-44, 5.2, Math.PI / 2], [-55, 5.2, Math.PI / 2], [-66, 5.2, Math.PI / 2]]) {
  const wrap = group(scene), l = streetLamp(wrap, [], x, z, rot); let head = null; wrap.traverse((m) => { if (m.material && m.material.uniforms && m.material.uniforms.uGlow.value === 2) head = m.material; });
  LAMPS.push({ ...l, head, x, dies: TB + .12 + Math.abs(x) * .018 + .04 * hash(x, z) });
}
const PX = -7.6, PZ = -5.5;
{ const b = new Build().ink('#5a4a3e'); b.at(PX, 0, PZ).tube(.16, .12, 8.4, 8).at(); b.beam([PX - 1.1, 7.7, PZ], [PX + 1.1, 7.7, PZ], .12); b.ink('#2a2a34').beam([PX - 70, 7.85, PZ], [PX + 80, 7.85, PZ], .03).beam([PX - 70, 7.65, PZ + .02], [PX + 80, 7.65, PZ + .02], .03).beam([PX + 1, 7.7, PZ], [6, 4.2, -10], .025);
  b.ink('#7a8090').at(PX + .34, 6.3, PZ).tube(.34, .34, .9, 10).ink('#3a3e4a').at(PX + .34, 7.2, PZ).ball(.36, .1, .36, 10, 3).at(); b.mesh(mat({ map: CLOTH, env: .3 }), scene); }
const TRX = [PX + .34, 6.75, PZ + .3];

// Granny's car in the drive
const sedan = car({ paint: SPEC.car, plate: SPEC.plate, trim: '#8a5230', shine: .85, dirt: true, lights: 0 }, scene); sedan.g.position.set(5.55, .15, -8.6);
// her fence, the socket on a post
{ const b = new Build().ink('#f0ece4'); for (let x = -4; x <= 4.01; x += .5) if (Math.abs(x) > .8) b.box(.08, .8, .06, x, .55, -6.15); b.box(3.3, .08, .05, -2.4, .78, -6.15).box(3.3, .08, .05, 2.4, .78, -6.15).box(3.3, .08, .05, -2.4, .4, -6.15).box(3.3, .08, .05, 2.4, .4, -6.15); b.mesh(mat({ map: CLOTH }), scene);
  new Build().ink('#6a4a34').box(.12, 1.05, .12, SOCK[0] + .1, .62, SOCK[2]).ink('#d8d4cc').box(.12, .34, .3, SOCK[0], SOCK[1], SOCK[2]).ink('#1a1820').box(.02, .05, .03, SOCK[0] - .062, SOCK[1] + .04, SOCK[2] - .06).box(.02, .05, .03, SOCK[0] - .062, SOCK[1] + .04, SOCK[2] + .06).mesh(mat({}), scene); }
// the tree in the yard and the wire reindeer
const TREE = [-2.75, -7.5];
new Build().ink('#24503a').at(TREE[0], .15, TREE[1]).loft([Build.ring(.95, .95, 0, 10), Build.ring(.7, .7, .9, 10), Build.ring(.42, .42, 1.8, 10), Build.ring(.04, .04, 2.75, 10)]).at(TREE[0], 0, TREE[1]).ink('#4a3020').tube(.1, .1, .3, 6).mesh(mat({ map: CLOTH }), scene, { crease: 50 });
const RD = [3.0, -7.3];
const DEER = [[-.6, 0], [-.55, .55], [-.6, .75], [-.45, .95], [.25, .95], [.45, 1.15], [.55, 1.45], [.7, 1.48], [.75, 1.35], [.55, 1.05], [.45, .75], [.5, 0], null, [.55, 1.45], [.5, 1.8], [.35, 2.0], null, [.5, 1.8], [.7, 2.0], [.8, 2.2], null, [-.45, .95], [-.72, 1.1]];
{ const b = new Build().ink('#8a8a90'); let prev = null; for (const q of DEER) { if (q && prev) b.beam([RD[0] + prev[0], prev[1] + .15, RD[1]], [RD[0] + q[0], q[1] + .15, RD[1]], .02); prev = q; } b.mesh(mat({}), scene); }

// ------------------------------------------------------------ the bulbs: every one waits for the wave from the socket
const _c = new THREE.Color(), BULBS = [], COL = ['#ff2a2a', '#2aff5a', '#3a7aff', '#ffd02a', '#ff5ad0'], WARM = '#fff0c0';
const addB = (x, y, z, c, s = 1) => BULBS.push({ p: [x, y, z], c: hex(c), s, k: BULBS.length });
const line = (a, b, step, cf) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.max(1, Math.round(L / step)); for (let i = 0; i <= n; i++) { const u = i / n; addB(lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u), cf(BULBS.length)); } };
const multi = (i) => COL[i % 5];
line([-4.35, 3.32, -9.5], [4.35, 3.32, -9.5], .27, multi);                                     // eaves
line([-4.35, 6.05, -14], [4.35, 6.05, -14], .27, multi);                                       // ridge
for (const s of [-1, 1]) line([s * 4.37, 3.32, -9.5], [s * 4.37, 6.05, -14], .27, multi);      // rakes
for (let j = 1; j < 5; j++) { const u = j / 5; line([-4.2, lerp(3.32, 6.05, u), lerp(-9.5, -14, u)], [4.2, lerp(3.32, 6.05, u), lerp(-9.5, -14, u)], .45, (i) => COL[(i + j) % 5]); }   // net on the roof
for (const s of [-1, 1]) line([s * 4.02, .25, -9.95], [s * 4.02, 3.2, -9.95], .27, multi);     // corners
for (const [cx, y0, y1, w] of WINS1) { const a = cx - w / 2 - .12, b = cx + w / 2 + .12, y = y0 - .1, Y = y1 + .1, z = -9.93; line([a, y, z], [b, y, z], .25, multi); line([b, y, z], [b, Y, z], .25, multi); line([b, Y, z], [a, Y, z], .25, multi); line([a, Y, z], [a, y, z], .25, multi); }
line([-.68, 0.1, -9.93], [-.68, 2.35, -9.93], .25, multi); line([-.68, 2.35, -9.93], [.68, 2.35, -9.93], .25, multi); line([.68, 2.35, -9.93], [.68, .1, -9.93], .25, multi);
for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; addB(Math.cos(a) * .3, 1.75 + Math.sin(a) * .3, -9.9, i % 2 ? '#2aff5a' : '#ff2a2a'); }   // wreath
for (let i = 0; i < 30; i++) { const x = lerp(-4.2, 4.2, i / 29); for (let k = 1; k <= 1 + (i % 3); k++) addB(x, 3.3 - k * .2, -9.48, WARM); }                // icicles
line([-4, .82, -6.1], [-.8, .82, -6.1], .26, multi); line([.8, .82, -6.1], [4, .82, -6.1], .26, multi);    // fence
for (let i = 0; i < 80; i++) { const u = i / 80, a = u * 6.283 * 4.5, r = lerp(.98, .08, u); addB(TREE[0] + Math.cos(a) * r, .2 + u * 2.6, TREE[1] + Math.sin(a) * r, COL[i % 5]); }    // tree spiral
addB(TREE[0], 2.95, TREE[1], '#fff27a', 2.6);
{ let prev = null; for (const q of DEER) { if (q && prev) line([RD[0] + prev[0], prev[1] + .15, RD[1]], [RD[0] + q[0], q[1] + .15, RD[1]], .14, () => WARM); prev = q; } }
for (const B of BULBS) { const d = Math.hypot(B.p[0] - SOCK[0], (B.p[1] - SOCK[1]) * .8, B.p[2] - SOCK[2]); B.on = TP + .04 + d / 7.5 + .04 * hash(B.k); }
const NBUL = []; for (const H of HOUSES) { if (H.dies > 50) continue; const h = H.h, ye = h - .45 * ((H.h > 4 ? 2.2 : 2.6) / 4) - .08; for (let i = 0; i <= 26; i++) { const lx = lerp(-4.2, 4.2, i / 26); NBUL.push({ p: [H.x + H.face * lx, ye, H.zf + H.face * .4], c: hex((H.x * 7 + i) % 3 === 0 ? WARM : COL[(i + Math.abs(H.x)) % 5]), H }); } for (let i = 0; i < 5; i++) NBUL.push({ p: [H.x + H.face * lerp(-.6, .6, i / 4), 2.4, H.zf + H.face * .1], c: hex(WARM), H }); }
const nbul = new THREE.InstancedMesh(new Build().ball(1, 1.25, 1, 6, 4).geo(), mat({ unlit: true, glow: 1.6 }), NBUL.length); nbul.frustumCulled = false; scene.add(nbul); NBUL.forEach((B, i) => { nbul.setMatrixAt(i, _m.compose(_v.set(...B.p), _q.identity(), _s.setScalar(.11))); nbul.setColorAt(i, _c.setRGB(...B.c)); });
const bulbM = mat({ unlit: true, glow: 1.6 }), bulbs = new THREE.InstancedMesh(new Build().ball(1, 1.25, 1, 6, 4).geo(), bulbM, BULBS.length); bulbs.frustumCulled = false; scene.add(bulbs);
BULBS.forEach((B, i) => { bulbs.setMatrixAt(i, _m.compose(_v.set(...B.p), _q.identity(), _s.setScalar(.065 * B.s))); bulbs.setColorAt(i, _c.setRGB(...B.c.map((v) => v * .15))); });

// ------------------------------------------------------------ the plug, its cable, Granny, the neighbour
const plug = group(scene); new Build().ink('#ff8a2a').box(.42, .34, .4, -.21, 0, 0).ink('#d06a1a').box(.08, .28, .34, -.44, 0, 0).ink('#e8ecf4').box(.24, .05, .06, .12, .05, -.1).box(.24, .05, .06, .12, .05, .1).ink('#ffd23a').box(.02, .12, .2, .005, -.08, 0).mesh(mat({ env: .3, glow: .1 }), plug);
const cable = new THREE.InstancedMesh(new Build().ink('#2a7a3a').box(.09, .09, 1).geo(), mat({}), 30); cable.frustumCulled = false; scene.add(cable);
const nana = person({ old: true, skin: '#f0bfa0', hair: '#f3eff6', style: 'bun', glasses: true, frames: '#ff4aa0', top: SPEC.cardigan, topTex: KNIT, pearls: true, head: 1.75, build: 1.15, pants: '#5a4a6a', lift: .08, moods: ['grit', 'focus', 'smug'] }, scene);
const NB = HOUSES.find((H) => H.x === -11 && H.face > 0), guy = person({ style: 'bald', skin: '#e6b08c', hair: '#4a3020', top: '#6a7ab0', pants: '#4a5070', head: 1.3, moods: ['shock'] }, scene);

// ------------------------------------------------------------ sparks
const sparks = []; for (const [t0, p, n, sp] of [[0, SOCK, 14, 2], [.45, SOCK, 14, 2], [.8, SOCK, 18, 2.4], [TP, SOCK, 70, 3.5], [TB, TRX, 160, 7], [TB + .22, TRX, 60, 5]]) for (let j = 0; j < n; j++) sparks.push({ t0: t0 + rnd() * .06, p: [p[0] + rr(-.1, .1), p[1] + rr(-.1, .1), p[2] + rr(-.1, .1)], v: [rr(-sp, sp), rr(.5, sp * 1.1), rr(-sp, sp)], l: rr(.25, .8) });
const smoke = []; for (let i = 0; i < 40; i++) smoke.push({ t0: TB + rnd() * .5, p: [TRX[0] + rr(-.3, .3), TRX[1], TRX[2]], v: [rr(-.4, .4), rr(.6, 1.4), rr(-.3, .3)], s: rr(.3, .6), l: rr(1.2, 2.4) });
const air = new Sprites(4200, scene);

// ------------------------------------------------------------ HUD extras: the objective box
const obj = document.createElement('div'); obj.style.cssText = 'left:66px;top:262px;padding:18px 26px 20px;background:rgba(10,8,30,.62);border:4px solid rgba(255,226,62,.85);border-radius:10px';
obj.innerHTML = '<div style="font:400 34px/1 \'Archivo Black\';color:#ffe23e;letter-spacing:2px;margin-bottom:12px;text-shadow:0 3px 0 #000">OBJECTIVE</div><div class="serif" style="font-size:52px;color:#fff6e4;position:static">Light up the house</div>'; $('hud').append(obj);
$('stars').style.left = '520px'; const starEls = makeStars($('stars'), 5), titleEl = makeTitle($('title'), SPEC.title); $('sub').textContent = SPEC.sub; fitText($('sub'), 900);
const STAR_T = [3.3, 3.55, 3.8, 4.05, 4.3];

// ------------------------------------------------------------ one frame, from t alone
const UP = new V3(0, 1, 0), look = new V3();
const lampOn = (L, t) => { const a = t - L.dies; if (a < -.25) return 1; if (a > 0) return 0; return hash(Math.floor(t * 30), L.x) > .5 ? 1 : .15; };
const winOn = (H, t) => { if (H.dies > 50) return H.lit; const a = t - H.dies; if (a < -.18) return H.lit; if (a > 0) return .03; return hash(Math.floor(t * 30), H.x + H.face) > .45 ? H.lit : .2; };
const deadFrac = (t) => HOUSES.reduce((s, H) => s + (H.dies < 50 && t > H.dies ? 1 : 0), 0) / (HOUSES.length - 1);
function blaze(t) { const on = smooth(TP, TP + 1.25, t), dip = t > TB && t < TB + .32 ? (hash(Math.floor(t * 30), 7) > .5 ? .25 : .9) : 1; return on * dip * (1 + 1.1 * deadFrac(t)); }
const CAM = [[0, 2.35, 1.3, -6.4, .3, 1.42, -8.4, 50], [1.06, 2.05, 1.25, -6.65, .35, 1.4, -8.4, 48], [1.25, 2.0, 1.3, -6.55, .3, 1.5, -8.7, 50], [2.2, .4, 1.8, 9.6, 0, 3.0, -10, 54], [2.45, .6, 1.9, 10, -.2, 3.0, -10, 54], [3.05, 22, 30, -3, -12, 0, -5.5, 60], [4.69, 20.5, 28.5, -3, -12, 0, -5.2, 60], [4.7, .7, 1.5, -5.4, -.45, 1.78, -7.9, 46], [8.8, .45, 1.55, -5.9, -.45, 1.8, -7.9, 44]];
function cam(t) { const K = (i) => CAM.map((k) => [k[0], k[i]]); return [1, 2, 3, 4, 5, 6, 7].map((i) => kf(t, K(i))); }

function pose(t) {
  // --- lights, chosen fresh every frame: the six strongest hit everything, the next eight the moving and painted things
  const [cx, cy, cz, tx, ty, tz, fov] = cam(t), F = [];
  const bz = blaze(t), bk = smooth(TP + .05, TP + .5, t);
  F.push({ p: [-2.8, 2.4, -7.6], r: 12, c: [1.0, .4, .45].map((v) => v * bz), w: 900 }, { p: [2.8, 2.4, -7.6], r: 12, c: [.4, .85, .55].map((v) => v * bz), w: 900 }, { p: [0, 4.6, -8.4], r: 14, c: [.85, .68, .4].map((v) => v * bz), w: 900 });
  const sa = t - TP; if (sa > 0 && sa < .4) F.push({ p: SOCK, r: 5, c: [3, 3.2, 4].map((v) => v * Math.exp(-sa * 10)), w: 5000 });
  const ba = t - TB; if (ba > 0 && ba < .9) { const f = Math.exp(-ba * 4) * (hash(Math.floor(t * 30), 3) > .3 ? 1 : .3); F.push({ p: TRX, r: 16, c: [2.2 * f, 2.8 * f, 5 * f], w: 5000 }); }
  F.push({ p: [0, 2.6, -9.2], r: 5, c: [.8, .55, .3].map((v) => v * (1 - bk * .5)), w: 300 });
  for (const L of LAMPS) { const k = lampOn(L, t); if (k > 0) F.push({ p: L.p, r: L.r, c: L.c.map((v) => v * k), w: 40 * k / (1 + Math.hypot(L.p[0] - tx, L.p[2] - tz) / 10) }); }
  for (const H of HOUSES) { if (H.dies > 50) continue; const k = winOn(H, t); if (k > .05) F.push({ p: [H.x, 1.7, H.zf + H.face * 1.3], r: 7, c: [.9 * k, .58 * k, .3 * k], w: 14 * k / (1 + Math.hypot(H.x - tx, H.zf - tz) / 10) }); }
  F.sort((a, b) => b.w - a.w);
  for (let i = 0; i < ND; i++) { const l = F[i]; l ? flashLight(i, ...l.p, l.r, ...l.c) : flashLight(i, 0, -99, 0, 1, 0, 0, 0); }
  for (let i = 0; i < NL; i++) { const l = F[ND + i]; if (l) { G.uLP.value[i].set(...l.p, l.r); G.uLC.value[i].set(...l.c); } else G.uLC.value[i].set(0, 0, 0); }
  const dark = smooth(TB + .2, 4.2, t), wk = smooth(2.5, 3.0, t) * (t < 4.695 ? 1 : 0); G.uFogR.value.set(lerp(16, 38, wk), lerp(80, 150, wk)); G.uFogC.value.set(lerp(.13, .06, dark), lerp(.10, .045, dark), lerp(.26, .13, dark)); G.uAmbT.value.set(lerp(.17, .05, dark), lerp(.19, .055, dark), lerp(.36, .13, dark)); G.uAmbB.value.set(lerp(.10, .03, dark), lerp(.08, .025, dark), lerp(.19, .07, dark));

  // --- the houses' windows and the lamp heads
  for (const H of HOUSES) H.wm.uniforms.uGlow.value = H.dies > 50 ? .18 + .25 * bz : winOn(H, t) * 1.1;
  NBUL.forEach((B, i) => { const k = clamp(winOn(B.H, t) / B.H.lit) * (.85 + .15 * Math.sin(t * 4 + i)); nbul.setColorAt(i, _c.setRGB(...B.c.map((v) => v * (.06 + k)))); }); nbul.instanceColor.needsUpdate = true;
  { const a = t - (TB + 1.15); skyM.uniforms.uGlow.value = a < -.2 ? 1 : a < 0 ? (hash(Math.floor(t * 30), 11) > .5 ? 1 : .3) : lerp(.3, .12, smooth(0, .4, a)); }
  for (const L of LAMPS) if (L.head) L.head.uniforms.uGlow.value = .05 + 1.95 * lampOn(L, t);

  // --- bulbs: off, then the wave, then a slow chase
  for (let i = 0; i < BULBS.length; i++) { const B = BULBS[i], a = t - B.on; let k = .13; if (a > 0) { k = 1 + 1.6 * Math.exp(-a * 7) ; k *= .78 + .22 * Math.sin(t * 5 + (B.k % 3) * 2.1); k *= (t > TB && t < TB + .32) ? (hash(Math.floor(t * 30), 7) > .5 ? .2 : .9) : 1; } bulbs.setColorAt(i, _c.setRGB(...B.c.map((v) => v * k))); } bulbs.instanceColor.needsUpdate = true;

  // --- the plug: slides in, then stays
  const px = kf(t, [[0, SOCK[0] - .72], [.7, SOCK[0] - .5], [.85, SOCK[0] - .56], [TP - .02, SOCK[0] - .2, 'in'], [TP, SOCK[0] - .18]]), jig = t < TP ? .012 * Math.sin(t * 31) * (1 - smooth(.9, TP, t)) : 0;
  plug.position.set(px, SOCK[1] + jig, SOCK[2] + jig * .6);
  { const A = [px - .48, SOCK[1], SOCK[2]], P = []; for (let i = 0; i <= 30; i++) { const u = i / 30, s = u * 7; P.push([lerp(A[0], -1.0, smooth(0, 1, u)) - .6 * Math.sin(u * 3.1), Math.max(.18, A[1] * (1 - smooth(0, .25, u)) + .17), lerp(A[2], -9.95, smooth(.2, 1, u)) + .4 * Math.sin(u * 2.4)]); }
    for (let i = 0; i < 30; i++) { const a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); _v.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); look.set(b[0], b[1], b[2]); _m.lookAt(_v, look, UP); _q.setFromRotationMatrix(_m); cable.setMatrixAt(i, _m.compose(_v, _q, _s.set(1, 1, L))); } cable.instanceMatrix.needsUpdate = true; }

  // --- Granny: leans in with both hands on the plug, then steps back, hands on hips, very pleased
  const back = smooth(TP + .25, TP + .8, t), turn = smooth(TP + .35, TP + 1.0, t);
  nana.g.position.set(lerp(px - .82, SOCK[0] - 1.55, back), .15, lerp(SOCK[2], SOCK[2] + .5, back)); nana.g.rotation.y = lerp(Math.PI / 2, .35, turn);
  nana.setMood(t < TP + .4 ? 'grit' : 'smug'); POSE.idle(nana, t * .6, 1);
  const lean = lerp(.42, -.05, back) + .03 * ring(t, TP, 16, 6); nana.torso.rotation.set(lean, .06 * Math.sin(t * 2) * back, 0); nana.hips.position.y = .92 - .06 * (1 - back);
  nana.head.rotation.set(lerp(-.25, .12, back) + .06 * Math.sin((t - TP) * 4) * back, lerp(-.1, .25, back) * (1 - smooth(TB - .1, TB + .2, t)) , .05 * Math.sin(t * 2.4) * back + .1 * back);
  nana.g.updateMatrixWorld(true);
  for (const [k, s] of [['L', 1], ['R', -1]]) { if (back < .5) { _v.set(px - .24, SOCK[1] - .02, SOCK[2] - s * .22); nana.torso.worldToLocal(_v); const m = 1 - back * 2; const hx = s * .24, hy = .0, hz = .02; nana.reach(k, lerp(hx, _v.x, m), lerp(hy, _v.y, m), lerp(hz, _v.z, m), [s * .8, -.6, .2]); } else nana.reach(k, s * .25, .02 + .01 * Math.sin(t * 3), .03, [s, .1, -.4]); }

  // --- the neighbour: comes out when his house dies
  { const a = t - NB.dies - .35; guy.g.visible = a > 0; const st = smooth(0, .7, a); guy.g.position.set(-10.6, .15, lerp(-10.1, -8.9, st)); guy.g.rotation.y = lerp(0, 1.15, smooth(.4, 1.0, a)); guy.setMood('shock'); POSE.idle(guy, t, 3); for (const [k, s] of [['L', 1], ['R', -1]]) { guy.arm[k].sh.rotation.set(-.3, 0, s * (.5 + .9 * smooth(.6, 1.1, a))); guy.arm[k].el.rotation.set(-1.4 * smooth(.6, 1.1, a), 0, 0); } }

  // --- sprites
  air.begin();
  for (const L of LAMPS) { const k = lampOn(L, t); if (k > 0) { const [x, y, z] = L.lamp; air.put(1, x, y, z, 1.9, 1, .62, .26, .55 * k, { add: 1 }); air.put(1, x, y, z, .5, 1, .9, .7, .8 * k, { add: 1 }); } }
  for (const H of HOUSES) { if (H.dies > 50) continue; const k = winOn(H, t); if (k > .1) air.put(1, H.x, 1.9, H.zf + H.face * .6, 6, 1, .7, .4, .2 * k, { add: 1 }); }
  for (const B of NBUL) { const k = clamp(winOn(B.H, t) / B.H.lit); if (k > .1) air.put(1, B.p[0], B.p[1], B.p[2], clamp(.035 * Math.hypot(B.p[0] - cx, B.p[1] - cy, B.p[2] - cz), .12, .9), B.c[0] * .9 + .1, B.c[1] * .9 + .1, B.c[2] * .9 + .1, .5 * k, { add: 1 }); }
  const zoom = clamp(Math.hypot(cx, cz + 9) / 14, .6, 2.2);
  for (const B of BULBS) { const a = t - B.on; if (a <= 0) continue; const k = (1 + 1.4 * Math.exp(-a * 7)) * (t > TB && t < TB + .32 ? (hash(Math.floor(t * 30), 7) > .5 ? .2 : .9) : 1) * (1 + .5 * deadFrac(t)); air.put(1, B.p[0], B.p[1], B.p[2], clamp(.032 * Math.hypot(B.p[0] - cx, B.p[1] - cy, B.p[2] - cz), .07, .5) * B.s, B.c[0] * .9 + .1, B.c[1] * .9 + .1, B.c[2] * .9 + .1, .42 * Math.min(1.4, k), { add: 1 }); }
  if (bz > 0) { air.put(1, 0, 3.4, -9.2, 12 + 4 * deadFrac(t), 1, .62, .55, .16 * Math.min(1.6, bz), { add: 1 }); air.put(1, TREE[0], 1.5, TREE[1], 3.2, .6, 1, .6, .2 * Math.min(1.6, bz), { add: 1 }); }
  for (const f of sparks) { const a = t - f.t0; if (a < 0 || a > f.l) continue; const y = f.p[1] + f.v[1] * a - 4.5 * a * a; if (y < .16) continue; const b = 1 - a / f.l; air.put(1, f.p[0] + f.v[0] * a, y, f.p[2] + f.v[2] * a, .04, .8 + .2 * b, .85, 1, 1.4 * b, { add: 1, vel: [f.v[0] * .03, (f.v[1] - 9 * a) * .03, f.v[2] * .03] }); }
  if (sa > 0 && sa < .14) air.put(1, SOCK[0] - .05, SOCK[1], SOCK[2], .9 * (1 - sa * 5), .8, .9, 1, 1.3, { add: 1 });
  if (ba > 0 && ba < .5) air.put(1, TRX[0], TRX[1], TRX[2], 14 * (1 - ba * 1.6), .6, .75, 1, 1.2 * (1 - ba * 2), { add: 1 });
  for (const f of smoke) { const a = t - f.t0; if (a < 0 || a > f.l) continue; const u = a / f.l; air.put(0, f.p[0] + f.v[0] * a, f.p[1] + f.v[1] * a, f.p[2] + f.v[2] * a, f.s + 1.2 * u, .55, .52, .6, .45 * (1 - u) * Math.min(1, a * 6), { rot: a + f.s * 9 }); }
  // snow: fixed in the world, wrapped in a box round the camera
  for (let i = 0; i < 1400; i++) { const W = 26, D = 26, Hh = 14, x0 = hash(i, 1) * W, z0 = hash(i, 2) * D, y0 = hash(i, 3) * Hh, sp = .8 + .6 * hash(i, 4); const x = cx + mod(x0 + .3 * t + .25 * Math.sin(t * 1.3 + i) - cx, W) - W / 2, z = cz + mod(z0 - cz, D) - D / 2, y = cy + mod(y0 - sp * t - cy, Hh) - Hh / 2; if (y < .1) continue; air.put(1, x, y, z, .05 + .04 * hash(i, 5), .9, .93, 1, .75, {}); }
  air.end();

  // --- camera
  const shake = 1.2 * (sa > 0 ? Math.exp(-sa * 9) : 0) + 2.2 * (ba > 0 ? Math.exp(-ba * 6) : 0), C = stage.cam;
  C.position.set(cx + .04 * shake * wob(t, 53, 71, 97) + .015 * wob(t, 3, 5, 7), cy + .04 * shake * wob(t, 61, 83, 101) + .01 * wob(t, 4, 6, 9), cz + .04 * shake * wob(t, 47, 67, 89));
  look.set(tx, ty + .03 * shake * wob(t, 67, 89, 113), tz); C.up.set(0, 1, 0); C.lookAt(look); C.rotateZ(.012 * Math.sin(t * 1.3) + .01 * shake * wob(t, 49, 73, 91)); C.fov = fov; C.updateProjectionMatrix();
}
function hud(t) {
  $('radar').style.display = 'none'; $('prompt').style.visibility = 'hidden';
  obj.style.opacity = t < 2.45 ? 1 : clamp(1 - (t - 2.45) * 5); const pop = t > TP + .3 ? Math.exp(-(t - TP - .3) * 8) : 0; obj.style.transform = `scale(${(1 + .12 * pop - .1 * clamp((t - 2.45) * 5)).toFixed(3)})`; obj.style.transformOrigin = '0 0';
  const done = t > TP + .3; obj.firstChild.textContent = done ? 'OBJECTIVE COMPLETE' : 'OBJECTIVE'; obj.firstChild.style.color = done ? '#7dff8a' : '#ffe23e'; obj.firstChild.style.fontSize = done ? '25px' : '34px'; obj.lastChild.style.fontSize = done ? '48px' : '52px'; obj.lastChild.textContent = done ? 'House: lit' : 'Light up the house'; obj.style.borderColor = done ? 'rgba(120,255,140,.9)' : 'rgba(255,226,62,.85)';
  starEls.forEach(({ g, s }, i) => { const a = t - STAR_T[i], live = i < SPEC.stars && a >= 0, blink = t > TM ? (mod(t * 4, 1) < .6 ? 1 : .35) : 1; s.style.opacity = live ? blink : 0; const k = live ? 1 + .95 * Math.exp(-a * 9) * Math.cos(a * 17) : 1; g.setAttribute('transform', `scale(${k.toFixed(3)}) rotate(${(live ? -30 * Math.exp(-a * 8) : 0).toFixed(1)})`); s.setAttribute('fill', a >= 0 && a < .08 ? '#ffffff' : '#ffd034'); });
  const T = $('title'), b = t - TM; T.style.visibility = b >= 0 ? 'visible' : 'hidden'; const k = b < .20 ? lerp(1.12, .95, EASE.in(clamp(b / .14))) : 1 + .05 * Math.exp(-(b - .2) * 9) * Math.cos((b - .2) * 24); T.style.transform = `scale(${k.toFixed(4)})`; T.style.opacity = clamp(b / .08); T.style.filter = b > .13 && b < .22 ? 'brightness(1.9)' : 'none';
  const S = $('sub'), d = t - TM - .1; S.style.visibility = d >= 0 ? 'visible' : 'hidden'; S.style.opacity = clamp(d / .1); S.style.transform = `translateY(${(18 * Math.exp(-Math.max(0, d) * 14)).toFixed(1)}px)`;
}
function renderAt(t) { stage.look.exposure = lerp(1.14, .8, smooth(TB + .2, 4.3, t)) + .2 * smooth(4.65, 4.71, t); stage.render(t, pose, { ghost: .22, back: 1 / 45 }); hud(t); }
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
