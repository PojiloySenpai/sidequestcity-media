

// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
// ██  SCENE: "Wish list delivery". Courier Dev has 2 minutes to Christmas, the street is a snowdrift, so he bats the   ██
// ██  parcel with a shovel. 0-1.2 face · 1.2-2.1 wind-up · 2.1 hit · 2.1-3.65 flight cam · 3.9 lands on the mat ·       ██
// ██  4.9 MISSION PASSED · 6.4 back to the same face (loop). Street runs along x, houses on the far side face +z.       ██
// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
const stage = new Stage($('c')), scene = stage.scene, NOLAMP = [];
mood({ sky: [.17, .19, .36], ground: [.10, .08, .19], key: [.16, .20, .42], fog: [.13, .10, .26], fogRange: [18, 90], fill: [.30, .28, .32] });
nightSky(scene);

const T0 = 2.1, T1 = 3.9, TM = 5.6, TCUT = 3.65, TBACK = 7.1, DEND = 9.0;
const DEVP = [14, 0, 1.2], P0 = [12.7, .58, 1.2], P1 = [-22, .37, -9.2], APEX = 11;
const U = (t) => clamp((t - T0) / (T1 - T0));
function parcelAt(t) { const u = U(t); return [lerp(P0[0], P1[0], u), lerp(P0[1], P1[1], u) + 4 * APEX * u * (1 - u), lerp(P0[2], P1[2], u)]; }

// ------------------------------------------------------------ textures
const snowT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#dfe6f4'); speckle(g, 0, 0, 256, 256, 5000, .10, .25, 2); for (let i = 0; i < 30; i++) blot(g, rnd() * 256, rnd() * 256, 10 + rnd() * 30, 0x9aa6c8, .25); }, { aniso: 8 });
const asphalt = tex(512, 512, (g) => { rect(g, 0, 0, 512, 512, '#5c5a72'); speckle(g, 0, 0, 512, 512, 14000, .30, .20, 2); for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(20,16,34,${.1 + rnd() * .22})`; g.fillRect(rnd() * 480, rnd() * 480, 30 + rnd() * 110, 20 + rnd() * 80); } for (let i = 0; i < 60; i++) blot(g, rnd() * 512, rnd() * 512, 6 + rnd() * 20, 0xdfe6f4, .38); }, { aniso: 8 });
const paving = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#8a86a0'); speckle(g, 0, 0, 256, 256, 5000, .22, .16, 2); for (let i = 0; i < 4; i++) { rect(g, i * 64, 0, 3, 256, 'rgba(20,14,34,.7)'); rect(g, 0, i * 64, 256, 3, 'rgba(20,14,34,.7)'); } for (let i = 0; i < 30; i++) blot(g, rnd() * 256, rnd() * 256, 8 + rnd() * 16, 0xeef2fa, .45); }, { aniso: 8 });
const roofT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#e4eaf6'); speckle(g, 0, 0, 256, 256, 3000, .12, .3, 2); for (let i = 0; i < 18; i++) blot(g, rnd() * 256, rnd() * 256, 8 + rnd() * 20, 0x8a90b0, .3); rect(g, 0, 238, 256, 18, '#6a5a6a'); });
const sidingT = (base) => tex(128, 128, (g) => { rect(g, 0, 0, 128, 128, base); for (let y = 0; y < 128; y += 8) { rect(g, 0, y, 128, 2, css(base, .62)); rect(g, 0, y + 2, 128, 1, css(base, 1.25)); } speckle(g, 0, 0, 128, 128, 600, .15, .08, 2); grime(g, 0, 0, 128, 128, 30, .25); });
function frontTex(base, trim, h, wins) {
  const P = 32, W = 8 * P, H = Math.round(h * P), X = (x) => (x + 4) * P, Y = (y) => H - y * P;
  return tex(W, H, (g) => { rect(g, 0, 0, W, H, base); for (let y = 0; y < H; y += 8) { rect(g, 0, y, W, 2, css(base, .62)); rect(g, 0, y + 2, W, 1, css(base, 1.25)); } speckle(g, 0, 0, W, H, 1600, .15, .08, 2); grime(g, 0, 0, W, H, 60, .25);
    for (const [cx, y0, y1, w] of wins) { rect(g, X(cx - w / 2) - 6, Y(y1) - 6, w * P + 12, (y1 - y0) * P + 12, trim); rect(g, X(cx - w / 2), Y(y1), w * P, (y1 - y0) * P, '#141834'); rect(g, X(cx - w / 2) - 9, Y(y0) + 4, w * P + 18, 7, css(trim, 1.1)); }
    rect(g, X(-.6), Y(2.25), 1.2 * P, 2.25 * P, trim); rect(g, X(-.5), Y(2.15), P, 2.15 * P, '#5a3428'); rect(g, X(-.42), Y(2.0), .84 * P, .5 * P, '#3a2018'); rect(g, X(-.42), Y(1.3), .84 * P, .9 * P, '#4a281e'); rect(g, X(.3), Y(1.15), 4, 6, '#e0c070'); });
}
const winTex = (c, tv) => tex(64, 64, (g) => { const z = g.createLinearGradient(0, 0, 0, 64); z.addColorStop(0, css(c, 1)); z.addColorStop(1, css(c, .55)); g.fillStyle = z; g.fillRect(0, 0, 64, 64); if (tv) blot(g, 40, 44, 22, 0x9ad0ff, .8); g.fillStyle = 'rgba(80,20,30,.55)'; g.fillRect(0, 0, 12, 64); g.fillRect(52, 0, 12, 64); rect(g, 30, 0, 4, 64, '#1a1020'); rect(g, 0, 30, 64, 4, '#1a1020'); });
const WT = [winTex('#ffc070'), winTex('#ffb060', true), winTex('#ffd890'), winTex('#ff9a60')];
const matT = tex(128, 64, (g) => { rect(g, 0, 0, 128, 64, '#5a3c26'); rect(g, 5, 5, 118, 54, '#c8a878'); rect(g, 8, 8, 112, 48, '#8a6a46'); words(g, 'HELLO', 64, 34, 24, '#2a1a10'); speckle(g, 0, 0, 128, 64, 500, .2, .1, 1); });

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
  const H = { x, face, zf, g, wm, h, target: !!o.target, lit: o.lit ?? 1 }; HOUSES.push(H); return H;
}
const PAL = ['#8a9ab8', '#b88a7a', '#8aa88a', '#c0aa80', '#8a7aa8', '#a0a4b8', '#b87a8a', '#7aa0a8'];
let hi = 0;
for (let x = -66; x <= 33; x += 11) { if (x === -22) house(x, 1, { wall: '#9ab0c8', trim: '#f4eee4', two: false, wt: 3, target: true }); else house(x, 1, { wall: PAL[hi % 8], two: hi % 2 === 0, wt: hi % 4 }); hi++; }
[-60.5, -49.5, -38.5, -27.5, -16.5, -5.5, 5.5, 16.5, 27.5, 38.5].forEach((x, i) => house(x, -1, { wall: PAL[(i + 3) % 8], two: i % 2 === 1, wt: (i + 1) % 4 }));
const TARGET = HOUSES.find((H) => H.target);

// ------------------------------------------------------------ ground
const flat = (b, x0, z0, x1, z1, y, s = 1.6, uv) => b.quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], Math.ceil((x1 - x0) / s), Math.ceil((z1 - z0) / s), uv);
const road = flat(new Build(), -220, -4, 70, 4, 0).mesh(wetMat(stage, asphalt, { metres: 8, wet: .85 }), scene, { lamps: NOLAMP, amb: .9 }); stage.dry.push(road);
const pave = flat(flat(new Build(), -220, -5.8, 70, -4, .14), -220, 4, 70, 5.8, .14).mesh(wetMat(stage, paving, { metres: 4, wet: .45 }), scene, { lamps: NOLAMP, amb: .95 }); stage.dry.push(pave);
const kb = new Build().ink('#8d88a8'); for (let x = -220; x < 70; x += 3) { kb.quad([x, 0, -4], [x + 3, 0, -4], [x + 3, .145, -4], [x, .145, -4]); kb.quad([x + 3, 0, 4], [x, 0, 4], [x, .145, 4], [x + 3, .145, 4]); } const kerb = kb.mesh(mat({ map: CLOTH }), scene); stage.dry.push(kerb);
const sn = new Build(); flat(sn, -220, -80, 70, -5.8, .15, 3.0, [0, 0, 72, 18.5]); flat(sn, -220, 5.8, 70, 80, .15, 3.0, [0, 0, 72, 18.5]); const snow = sn.mesh(mat({ map: snowT }), scene); stage.dry.push(snow);
{ const p = new Build().ink('#7a7890'); for (const H of HOUSES) { const s = H.face; flat(p, H.x - .6, s > 0 ? -10 : 5.8, H.x + .6, s > 0 ? -5.8 : 10, .17, 1.2, [0, 0, 1, 3]); } const pm = p.mesh(mat({ map: paving }), scene); stage.dry.push(pm); }
{ const b = new Build().ink('#e8eef8'); for (let x = -68; x < 68; x += 2.2) for (const s of [-1, 1]) if (hash(x, s) > .35) b.at(x + hash(x, s * 3) * 1.4, .14, s * 5.55).ball(.5 + .5 * hash(s, x), .25, .3, 7, 3); b.mesh(mat({ map: snowT }), scene); }
// a big drift across the road in the middle: why he cannot just walk
{ const b = new Build().ink('#eef2fa'); for (let i = 0; i < 9; i++) b.at(2 - i * 1.4 + hash(i, 2) * .6, 0, hash(i, 5) * 3 - 1.2).ball(1.5 + hash(i, 3), .55 + .35 * hash(i, 6), 1.4, 8, 4); b.mesh(mat({ map: snowT }), scene); }

// ------------------------------------------------------------ street lamps
const LAMPS = [];
for (const x of [-60.5, -49.5, -38.5, -27.5, -12.5, -5.5, 5.5, 16.5, 27.5]) LAMPS.push(streetLamp(group(scene), [], x, -5.2, -Math.PI / 2));
for (const x of [-66, -55, -44, -33, -22, -11, 0, 11, 22, 33]) LAMPS.push(streetLamp(group(scene), [], x, 5.2, Math.PI / 2));

// ------------------------------------------------------------ the target house: doormat, porch light, snowman
new Build().ink('#ffffff').box(1.3, .05, .8, 0, 0, 0).mesh(mat({ map: matT }), group(scene, P1[0], .2, P1[2] + .05));
const porch = mat({ unlit: true, glow: .1 }); new Build().ink('#ffe6a8').box(.22, .3, .18, 0, 0, 0).mesh(porch, group(scene, P1[0] + .95, 2.65, -9.88));
const SMX = P1[0] - 1.75, SMZ = -8.6;
{ const b = new Build().ink('#f4f8ff'); b.at(SMX, .17 + .45, SMZ).ball(.46, .44, .46, 10, 6).at(SMX, .17 + 1.0, SMZ).ball(.34, .3, .34, 10, 6); b.ink('#4a3020').beam([SMX - .3, .17 + 1.0, SMZ], [SMX - .95, .17 + 1.45, SMZ + .05], .035).beam([SMX + .3, .17 + 1.0, SMZ], [SMX + .9, .17 + 1.4, SMZ + .05], .035); b.mesh(mat({ map: snowT }), scene); }
const smHead = group(scene, SMX, .17 + 1.4, SMZ);
new Build().ink('#f4f8ff').ball(.27, .25, .27, 10, 6).mesh(mat({ map: snowT }), smHead);
new Build().ink('#c43030').at(0, .22, 0).tube(.2, .2, .13, 10).at(0, .02, 0).tube(.3, .3, .05, 10).mesh(mat({ map: CLOTH }), smHead);
new Build().ink('#ff8a24').at(0, -.02, .26, Math.PI / 2, 0, 0).tube(.05, .004, .34, 6).ink('#14121c').at(-.1, .08, .24).ball(.035, .035, .035, 5, 3).at(.1, .08, .24).ball(.035, .035, .035, 5, 3).mesh(mat({ glow: .2 }), smHead);

// ------------------------------------------------------------ Dev, the shovel, the parcel, the mound
const dev = person({ style: 'cap', cap: '#d8262e', skin: '#c98f6a', top: '#c4252c', topTex: KNIT, pants: '#2c3248', shoes: '#1a1a22', head: 1.25, build: 1.3, moods: ['grit', 'focus', 'smug', 'shock'] }, scene);
const sg = group(dev.torso, 0, .28, .12); sg.rotation.order = 'YXZ';
new Build().ink('#8a6a44').at(0, 0, -.25, Math.PI / 2, 0, 0).tube(.026, .026, 1.5, 6).at().ink('#e0a830').at(0, -.02, 1.45, 0, 0, 0).box(.5, .05, .56).ink('#8a92a4').box(.1, .07, .1, 0, 0, 1.2).mesh(mat({ map: CLOTH, env: .2 }), sg);
{ new Build().ink('#eef2fa').at(P0[0] + .05, .18, P0[2]).ball(.5, .3, .5, 8, 5).mesh(mat({ map: snowT }), scene); }
const parcel = group(scene);
new Build().ink('#d8262e').box(.5, .36, .42).ink('#f2c23a').box(.07, .385, .44).box(.52, .385, .07).ball(.1, .06, .06).mesh(mat({ map: CLOTH, glow: .4 }), parcel);
new Build().ink('#f2c23a').at(-.07, .2, 0, 0, 0, .4).ball(.11, .06, .07, 7, 4).at(.07, .2, 0, 0, 0, -.4).ball(.11, .06, .07, 7, 4).mesh(mat({ glow: .5 }), parcel);
const notePaper = group(parcel, .1, .19, .05); new Build().ink('#fff0b8').at(.0, 0, 0, -.5, .3, .1).box(.2, .012, .15).mesh(mat({ glow: .5 }), notePaper); notePaper.scale.setScalar(.001);

// ------------------------------------------------------------ sparks and sprites
const sparks = []; for (let j = 0; j < 70; j++) sparks.push({ t0: T0 + rnd() * .04, p: [P0[0] - .4 + rr(-.1, .1), P0[1] + rr(-.1, .1), P0[2] + rr(-.1, .1)], v: [rr(-4, 1), rr(-.5, 4.5), rr(-2.5, 2.5)], l: rr(.3, .8), k: j % 3 });
const dust = []; for (let j = 0; j < 26; j++) dust.push({ t0: T1 + rnd() * .04, p: [P1[0] + rr(-.4, .4), .25, P1[2] + rr(-.3, .3)], v: [rr(-1.6, 1.6), rr(.4, 2.2), rr(-1.2, 1.4)], s: rr(.25, .55), l: rr(.5, 1.0) });
const puffs = []; for (let j = 0; j < 22; j++) puffs.push({ t0: T0 + rnd() * .05, p: [P0[0] + rr(-.3, .3), .35, P0[2] + rr(-.3, .3)], v: [rr(-2.5, .8), rr(.3, 1.8), rr(-1.4, 1.4)], s: rr(.3, .6), l: rr(.5, 1.0) });
const sockT = tex(32, 64, (g) => { rect(g, 0, 0, 32, 64, '#f2f2f2'); for (let y = 6; y < 64; y += 14) rect(g, 0, y, 32, 6, '#d8262e'); });
const SOCKS = [0, 1].map((i) => { const g = group(scene); new Build().ink('#ffffff').at(0, 0, 0).tube(.07, .07, .3, 8).at(0, 0, .04, Math.PI / 2, 0, 0).tube(.07, .065, .24, 8).mesh(mat({ map: sockT, glow: .5 }), g); g.visible = false; return g; });
const SOCK_P = [[-.45, .25, .5], [.55, .3, .7]];
const air = new Sprites(4200, scene);

// ------------------------------------------------------------ HUD extras: mission card, note
$('stars').style.display = 'none';
const titleEl = makeTitle($('title'), SPEC.title); $('sub').textContent = SPEC.sub; fitText($('sub'), 900);
const obj = document.createElement('div'); obj.style.cssText = 'left:70px;top:230px;padding:22px 32px 26px;background:rgba(10,8,30,.7);border:4px solid rgba(255,226,62,.9);border-radius:10px';
obj.innerHTML = '<div style="font:400 34px/1 \'Archivo Black\';color:#ffe23e;letter-spacing:2px;margin-bottom:12px;text-shadow:0 3px 0 #000">MISSION</div><div class="serif" style="font-size:54px;color:#fff6e4;position:static">2 min to Christmas</div><div style="font:400 40px/1 \'Archivo Black\';color:#ff6a5a;margin-top:14px;text-shadow:0 3px 0 #000;letter-spacing:1px">11:58 PM</div>'; $('hud').append(obj);
const note = document.createElement('div'); note.style.cssText = 'left:130px;top:1500px;width:820px;padding:30px 34px 34px;background:#fff0b8;border:3px solid #c8a850;box-shadow:0 10px 0 rgba(0,0,0,.45);transform-origin:50% 50%;font:400 62px/1.25 \'Archivo Black\';color:#2d52d8;text-align:center;visibility:hidden';
note.innerHTML = 'Dear Santa,<br>I want socks.'; $('hud').append(note);
const clang = document.createElement('div'); clang.style.cssText = 'left:0;width:1080px;top:760px;text-align:center;font:400 190px/1 \'Archivo Black\';color:#fff6a0;-webkit-text-stroke:14px #2a0a10;paint-order:stroke fill;visibility:hidden;text-shadow:0 10px 0 #2a0a10'; clang.textContent = 'CLANG!'; $('hud').append(clang);

// ------------------------------------------------------------ one frame, from t alone
const UP = new V3(0, 1, 0), look = new V3();
function camAt(t) {
  if (t < 1.2) return [14.15, 1.7, kf(t, [[0, .2], [1.2, .42]]), 14, 1.63, 1.2, 34];
  if (t < T0) return [kf(t, [[1.2, 10.4], [T0, 11.0]]), .5, kf(t, [[1.2, 4.1], [T0, 3.5]]), 13.3, kf(t, [[1.2, .85], [T0, .75]]), 1.2, 50];
  if (t < TCUT) { const a = parcelAt(t - .22), b = parcelAt(t + .03), s = 1 - smooth(T0, T0 + .5, t); return [a[0] + lerp(2.8, 4.6, smooth(T0, TCUT, t)), a[1] + lerp(.3, 1.6, smooth(T0, T0 + .5, t)), a[2] + lerp(2.6, 3.0, s), b[0], b[1], b[2], 56]; }
  if (t < TBACK) return [kf(t, [[TCUT, -14.5], [TBACK, -15.5]]), kf(t, [[TCUT, 1.0], [TBACK, .85]]), kf(t, [[TCUT, -3.7], [TBACK, -4.3]]), P1[0], 1.1, -9.2, 48];
  return [14.15, 1.7, kf(t, [[TBACK, .42], [DEND, .2]]), 14, 1.63, 1.2, 34];
}
function pose(t) {
  const [cx, cy, cz, tx, ty, tz, fov] = camAt(t), F = [];
  const pa = parcelAt(t), fly = t > T0 && t < T1, ha = t - T0, la = t - T1;
  // lights, chosen fresh each frame
  for (const L of LAMPS) F.push({ p: L.p, r: L.r, c: L.c, w: 40 / (1 + Math.hypot(L.p[0] - tx, L.p[2] - tz) / 10) });
  const faceShot = t < 1.2 || t >= TBACK; if (faceShot) F.push({ p: [14.7, 2.3, -.5], r: 6, c: [1.0, .7, .55], w: 5000 });
  if (t >= 1.2 && t < T0 + .6) F.push({ p: [10.5, 2.4, 3.6], r: 9, c: [.9, .62, .5], w: 3000 });
  if (fly) F.push({ p: pa, r: 11, c: [1.4, .8, .45], w: 4500 });
  if (ha > 0 && ha < .5) { const f = Math.exp(-ha * 9); F.push({ p: P0, r: 9, c: [3.2 * f, 2.6 * f, 1.8 * f], w: 6000 }); }
  const lit = smooth(T1 + .02, T1 + .12, t); F.push({ p: [P1[0] + .95, 2.5, -9.2], r: 8, c: [1.5 * (.25 + lit), 1.1 * (.25 + lit), .6 * (.25 + lit)], w: 800 });
  if (la > 0 && la < .4) { const f = Math.exp(-la * 9); F.push({ p: [P1[0], 1.0, P1[2] + .3], r: 7, c: [2.4 * f, 2.0 * f, 1.4 * f], w: 6000 }); }
  for (const H of HOUSES) { if (Math.abs(H.x - tx) > 28) continue; const k = H.target ? .15 + .9 * lit : 1; F.push({ p: [H.x, 1.7, H.zf + H.face * 1.3], r: 7, c: [.9 * k, .58 * k, .3 * k], w: 14 * k / (1 + Math.hypot(H.x - tx, H.zf - tz) / 10) }); }
  F.sort((a, b) => b.w - a.w);
  for (let i = 0; i < ND; i++) { const l = F[i]; l ? flashLight(i, ...l.p, l.r, ...l.c) : flashLight(i, 0, -99, 0, 1, 0, 0, 0); }
  for (let i = 0; i < NL; i++) { const l = F[ND + i]; if (l) { G.uLP.value[i].set(...l.p, l.r); G.uLC.value[i].set(...l.c); } else G.uLC.value[i].set(0, 0, 0); }

  for (const H of HOUSES) H.wm.uniforms.uGlow.value = H.target ? .06 + 1.15 * lit : 1.0;
  porch.uniforms.uGlow.value = .12 + 1.6 * lit;

  // --- Dev
  const shot2 = t >= 1.2 && t < TBACK, fc = t < 1.2 || t >= TBACK;
  dev.g.position.set(...DEVP); dev.g.rotation.y = shot2 ? -Math.PI / 2 : Math.PI;
  dev.setMood(t < 1.2 ? 'grit' : t < 2.0 ? 'focus' : t < T0 + .3 ? 'grit' : t < 8.4 ? 'smug' : 'grit');
  POSE.idle(dev, t * .8, 1);
  const a = kf(t, [[1.2, .3], [1.9, 1.7], [2.0, 1.76], [T0, 0, 'in'], [2.3, -1.3, 'out'], [3.0, -1.1]]);
  if (shot2) { dev.torso.rotation.set(.12, a * .55, 0); sg.rotation.set(.55, a * .45, 0); dev.hips.position.y = .92 - .05 * Math.abs(a) / 1.7; } else { sg.rotation.set(1.2, 0, 0); sg.visible = false; }
  sg.visible = shot2;
  dev.head.rotation.set(.04 * Math.sin(t * 9), kf(t, [[0, 0], [.35, 0], [.62, .9], [1.1, .9], [1.2, .9]]), .03 * Math.sin(t * 31));
  if (shot2) { dev.head.rotation.set(.1, kf(t, [[1.2, .0], [T0, 0], [2.3, -.6]]) * .4, 0); }
  if (t >= TBACK) { dev.head.rotation.set(.03 * Math.sin(t * 4), 0, 0); if (t > 8.4) dev.head.rotation.set(.04 * Math.sin(t * 9), 0, .03 * Math.sin(t * 31)); }
  dev.g.updateMatrixWorld(true);
  if (shot2) for (const [k, s, z] of [['R', -1, .10], ['L', 1, .40]]) { _v.set(.0, 0, z); sg.localToWorld(_v); dev.torso.worldToLocal(_v); dev.arm[k].sh; dev.reach(k, _v.x, _v.y, _v.z, [s * .6, -.8, -.2]); }
  else if (t >= TBACK) { for (const k of ['L', 'R']) { dev.arm[k].sh.rotation.set(-.2, 0, dev.arm[k].s * .15); dev.arm[k].el.rotation.set(-.5, 0, 0); } }

  // --- parcel
  { const u = U(t), onMound = t <= T0, landed = t >= T1, bounce = landed ? .26 * Math.exp(-la * 6) * Math.abs(Math.sin(la * 11)) : 0;
    const p = onMound ? P0 : landed ? [P1[0], P1[1], P1[2]] : pa; parcel.position.set(p[0], p[1] + bounce, p[2]);
    const sp = (1 - u) * (1 - u) * 6.2832 * 3; parcel.rotation.set(onMound ? 0 : sp * 1.0, onMound ? .3 : sp * .4 + .3, onMound ? 0 : sp * .6); if (landed) parcel.rotation.set(0, .3 + .12 * Math.exp(-la * 5) * Math.sin(la * 13), 0);
    notePaper.scale.setScalar(.001 + smooth(T1 + .3, T1 + .55, t)); parcel.scale.setScalar(t > T0 && t < T1 ? 1.8 : t >= T1 ? lerp(1.8, 1, smooth(T1, T1 + .2, t)) : 1); }

  SOCKS.forEach((g, i) => { const a = t - (T1 + .22 + i * .08), up = 1.7, T = 2 * up / 9.8 * 1.0, v = 3.2; if (a < 0) { g.visible = false; return; } g.visible = true; const y = P1[1] + .1 + Math.max(0, v * a - 4.9 * a * a), ld = a > 2 * v / 9.8; const k = Math.min(a, 2 * v / 9.8) / (2 * v / 9.8); g.position.set(P1[0] + SOCK_P[i][0] * k, y + (ld ? .02 : 0), P1[2] + .3 + SOCK_P[i][2] * k); g.rotation.set(ld ? 0 : a * 7, i ? .5 : -.4, ld ? 1.5 : a * 5); });
  // --- snowman nods his "signature"
  { const nn = t - (T1 + .65); smHead.rotation.x = nn > 0 ? .38 * Math.exp(-nn * 1.6) * Math.abs(Math.sin(nn * 7)) : 0; }

  // --- sprites
  air.begin();
  for (const L of LAMPS) { const [x, y, z] = L.lamp; if (Math.abs(x - tx) > 40) continue; air.put(1, x, y, z, 1.9, 1, .62, .26, .55, { add: 1 }); air.put(1, x, y, z, .5, 1, .9, .7, .8, { add: 1 }); }
  for (const H of HOUSES) { if (Math.abs(H.x - tx) > 30) continue; const k = H.target ? lit : 1; if (k > .1) air.put(1, H.x, 1.9, H.zf + H.face * .6, 6, 1, .7, .4, .2 * k, { add: 1 }); }
  if (lit > 0) air.put(1, P1[0] + .95, 2.6, -9.6, 2.4, 1, .85, .5, .6 * lit, { add: 1 });
  // sparkle trail behind the parcel
  for (let k = 0; k < 34; k++) { const aa = t - k * .02; if (aa < T0 || aa > T1 || t > T1 + .05) continue; const p = parcelAt(aa), f = 1 - k / 34, j = hash(k, Math.floor(t * 30)); const c = k % 2 ? [1, .85, .4] : [1, .45, .5]; air.put(1, p[0] + (j - .5) * .25, p[1] + (hash(k, 7) - .5) * .25, p[2] + (hash(k, 9) - .5) * .25, .2 + .85 * f, c[0], c[1], c[2], 1.1 * f, { add: 1 }); }
  if (fly) air.put(1, pa[0], pa[1], pa[2], 1.3, 1, .8, .5, .5, { add: 1 });
  for (const f of sparks) { const aa = t - f.t0; if (aa < 0 || aa > f.l) continue; const y = f.p[1] + f.v[1] * aa - 5 * aa * aa; if (y < .16) continue; const b = 1 - aa / f.l, c = f.k === 0 ? [1, .86, .4] : f.k === 1 ? [1, .5, .5] : [.9, .95, 1]; air.put(1, f.p[0] + f.v[0] * aa, y, f.p[2] + f.v[2] * aa, .05, c[0], c[1], c[2], 1.3 * b, { add: 1, vel: [f.v[0] * .03, (f.v[1] - 10 * aa) * .03, f.v[2] * .03] }); }
  for (const f of puffs.concat(dust)) { const aa = t - f.t0; if (aa < 0 || aa > f.l) continue; const u = aa / f.l; air.put(0, f.p[0] + f.v[0] * aa * (1 - u * .5), f.p[1] + f.v[1] * aa - .6 * aa * aa, f.p[2] + f.v[2] * aa * (1 - u * .5), f.s + 1.0 * u, .92, .94, 1, .5 * (1 - u) * Math.min(1, aa * 8), { rot: aa + f.s * 9 }); }
  if (ha > 0 && ha < .14) air.put(1, P0[0], P0[1], P0[2], 1.8 * (1 - ha * 6), 1, .95, .8, 1.4, { add: 1 });
  if (la > 0 && la < .14) air.put(1, P1[0], .4, P1[2], 1.4 * (1 - la * 6), 1, .95, .8, 1.3, { add: 1 });
  for (let i = 0; i < 1400; i++) { const W = 26, D = 26, Hh = 14, x0 = hash(i, 1) * W, z0 = hash(i, 2) * D, y0 = hash(i, 3) * Hh, sp = .8 + .6 * hash(i, 4); const x = cx + mod(x0 + .3 * t + .25 * Math.sin(t * 1.3 + i) - cx, W) - W / 2, z = cz + mod(z0 - cz, D) - D / 2, y = cy + mod(y0 - sp * t - cy, Hh) - Hh / 2; if (y < .1) continue; air.put(1, x, y, z, .05 + .04 * hash(i, 5), .9, .93, 1, .75, {}); }
  air.end();

  // --- camera
  const shake = (ha > 0 ? 2.6 * Math.exp(-ha * 7) : 0) + (la > 0 ? 1.4 * Math.exp(-la * 8) : 0), C = stage.cam;
  C.position.set(cx + .04 * shake * wob(t, 53, 71, 97) + .012 * wob(t, 3, 5, 7), cy + .04 * shake * wob(t, 61, 83, 101) + .008 * wob(t, 4, 6, 9), cz + .04 * shake * wob(t, 47, 67, 89));
  look.set(tx, ty + .03 * shake * wob(t, 67, 89, 113), tz); C.up.set(0, 1, 0); C.lookAt(look); C.rotateZ(.012 * Math.sin(t * 1.3) + .01 * shake * wob(t, 49, 73, 91) + (t >= T0 && t < TCUT ? .09 : 0)); C.fov = fov; C.updateProjectionMatrix();
}
function hud(t) {
  $('radar').style.display = 'none'; $('prompt').style.visibility = 'hidden';
  const endShow = t > 8.2, sc = 1.25; obj.style.opacity = endShow ? 1 : t < T0 + .05 ? 1 : clamp(1 - (t - T0 - .05) * 5); obj.style.transform = `scale(${(sc * (endShow ? 1 : 1 - .1 * clamp((t - T0) * 5))).toFixed(3)})`; obj.style.transformOrigin = '0 0';
  obj.lastChild.textContent = (t < T0 || endShow) ? '11:58 PM' : '11:59 PM';
  const n = t - (T1 + .35); note.style.visibility = n >= 0 && t < 5.5 ? 'visible' : 'hidden'; const nk = n < .2 ? lerp(1.25, 1, EASE.out(clamp(n / .2))) : 1; note.style.transform = `rotate(-2.2deg) scale(${nk.toFixed(3)})`; note.style.opacity = clamp(n / .08) * (1 - clamp((t - 5.3) / .2));
  { const q = t - T0; clang.style.visibility = q >= 0 && q < .38 ? 'visible' : 'hidden'; clang.style.transform = `rotate(-7deg) scale(${(1.5 - .5 * EASE.out(clamp(q / .1))).toFixed(3)})`; }
  const T = $('title'), b = t - TM; T.style.visibility = b >= 0 ? 'visible' : 'hidden'; const k = b < .20 ? lerp(1.12, .95, EASE.in(clamp(b / .14))) : 1 + .05 * Math.exp(-(b - .2) * 9) * Math.cos((b - .2) * 24); T.style.transform = `scale(${k.toFixed(4)})`; T.style.opacity = clamp(b / .08) * (1 - clamp((t - 6.9) / .15)); T.style.filter = b > .13 && b < .22 ? 'brightness(1.9)' : 'none';
  const S = $('sub'), d = t - TM - .1; S.style.visibility = d >= 0 ? 'visible' : 'hidden'; S.style.opacity = clamp(d / .1) * (1 - clamp((t - 6.9) / .15)); S.style.transform = `translateY(${(18 * Math.exp(-Math.max(0, d) * 14)).toFixed(1)}px)`;
}
function renderAt(t) { stage.look.exposure = 1.12; stage.render(t, pose, { ghost: .22, back: 1 / 45 }); hud(t); }
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
