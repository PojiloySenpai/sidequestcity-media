
// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
// ██  SCENE: "Dig out before 9 AM". Mrs. Alvarez, dawn, snowy driveway. Cars nose to the camera: hers LEFT, neighbour's  ██
// ██  RIGHT. 0-1.3 face close-up · 1.3-3.3 she shovels, every scoop lands on the neighbour's car · 3.3 CAR FREE, cheer   ██
// ██  3.6 neighbour walks in with his own shovel · 4.55 MISSION PASSED · 7.8 back to the same face (loop).                ██
// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
const stage = new Stage($('c')), scene = stage.scene;
mood({ sky: [.62, .64, .92], ground: [.46, .42, .62], key: [.62, .44, .36], keyDir: [-.5, .55, .7], fog: [.86, .74, .84], fogRange: [26, 95], fill: [.22, .22, .28] });
nightSky(scene, { top: [.14, .22, .55], mid: [.50, .44, .76], low: [1.0, .66, .58], moon: [0, -1, 0] });

const T0 = 1.3, PER = .25, NS = 8, FLT = .4, TFREE = 3.3, TN = 3.45, TM = 4.55, TBACK = 7.8, DEND = 8.9;
const THIT = 5.75;
const relT = (i) => T0 + PER * (i + .6);
const HER = [-.45, 3.2], CARX = [-1.75, 1.75];
const P0 = [.45, 1.5, 3.55], P1 = [1.75, 1.55, -.1];

// ------------------------------------------------------------ textures
const snowT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#e4ecfb'); speckle(g, 0, 0, 256, 256, 3500, .10, .10, 2); for (let i = 0; i < 40; i++) blot(g, rnd() * 256, rnd() * 256, 10 + rnd() * 26, 0xb4c4ec, .22); }, { aniso: 8 });
const capT = tex(64, 64, (g) => { rect(g, 0, 0, 64, 64, '#f6f9ff'); speckle(g, 0, 0, 64, 64, 300, .08, .08, 1); });
const wallT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#b86a58'); for (let y = 0; y < 256; y += 16) { rect(g, 0, y, 256, 3, 'rgba(40,10,10,.5)'); rect(g, 0, y + 3, 256, 2, 'rgba(255,220,200,.2)'); } speckle(g, 0, 0, 256, 256, 1500, .12, .08, 2); });
const winT = tex(128, 128, (g) => { rect(g, 0, 0, 128, 128, '#e8e0d0'); const z = g.createLinearGradient(0, 8, 0, 120); z.addColorStop(0, '#ffe39a'); z.addColorStop(1, '#ffb050'); g.fillStyle = z; g.fillRect(8, 8, 112, 112); rect(g, 60, 8, 8, 112, '#e8e0d0'); rect(g, 8, 60, 112, 8, '#e8e0d0'); rect(g, 8, 8, 20, 112, 'rgba(120,40,20,.45)'); rect(g, 100, 8, 20, 112, 'rgba(120,40,20,.45)'); });
const doorT = tex(64, 128, (g) => { rect(g, 0, 0, 64, 128, '#2e5a8c'); rect(g, 8, 10, 48, 50, '#24486e'); rect(g, 8, 68, 48, 50, '#24486e'); rect(g, 46, 66, 6, 8, '#e8c860'); });
const pineT = tex(64, 64, (g) => { rect(g, 0, 0, 64, 64, '#2a6a4a'); speckle(g, 0, 0, 64, 64, 400, .2, .1, 2); rect(g, 0, 0, 64, 20, '#f4f8ff'); });
const woodT = tex(32, 32, (g) => { rect(g, 0, 0, 32, 32, '#a8764a'); speckle(g, 0, 0, 32, 32, 60, .15, .1, 1); });
const quadN = (a, b, c, d, nu, nv, uv) => new Build().quad(a, b, c, d, nu, nv, uv);

// ------------------------------------------------------------ the street
const snowM = mat({ map: snowT, glow: .08 });
quadN([-40, 0, 45], [40, 0, 45], [40, 0, -30], [-40, 0, -30], 24, 24, [0, 0, 20, 18]).mesh(snowM, scene);
// house behind the cars
const hw = mat({ map: wallT });
quadN([-9, 0, -5.4], [9, 0, -5.4], [9, 4.4, -5.4], [-9, 4.4, -5.4], 12, 6, [0, 0, 6, 3]).mesh(hw, scene);
new Build().ink('#f6f9ff').box(19, .5, 2.2, 0, 4.6, -5.8).mesh(mat({ map: capT, glow: .15 }), scene);
new Build().ink('#5a3a3a').box(19.4, .3, 2.6, 0, 4.3, -5.8).mesh(mat({}), scene);
for (const x of [-5.5, -1.7, 1.7, 5.5]) quadN([x - .8, 1.5, -5.36], [x + .8, 1.5, -5.36], [x + .8, 3.1, -5.36], [x - .8, 3.1, -5.36], 1, 1).mesh(mat({ map: winT, unlit: true, glow: .9 }), scene);
quadN([-.55, 0, -5.36], [.55, 0, -5.36], [.55, 2.2, -5.36], [-.55, 2.2, -5.36], 1, 1).mesh(mat({ map: doorT }), scene);
// pines and snow banks around
for (const [x, z, s] of [[-6.5, 1, 1.1], [6.2, 0, 1.2], [-8, -3, 1.4], [8.5, -3, 1.3]]) { const p = new Build().ink('#7a5a3a').tube(.16 * s, .12 * s, 1 * s).ink('#ffffff'); p.at(0, 1 * s, 0).tube(1.1 * s, .5 * s, 1.2 * s, 9).at(0, 2 * s, 0).tube(.85 * s, .3 * s, 1.1 * s, 9).at(0, 2.9 * s, 0).tube(.55 * s, .02, 1.0 * s, 9); p.mesh(mat({ map: pineT, glow: .1 }), group(scene, x, 0, z)); }
const bankM = mat({ map: capT, glow: .12 });
for (const [x, z, rx, rz] of [[-5, 2.5, 1.8, 1.1], [5.4, 3, 2.2, 1.2], [0, -4.2, 3, 1], [-9, 4, 3, 1.3], [9, 5, 3, 1.4]]) new Build().ink('#ffffff').ball(rx, .45, rz, 10, 4).mesh(bankM, group(scene, x, .05, z));
for (const [x, z, rx, rz] of [[-2.6, 6.3, 1.6, .8], [2.7, 6.6, 1.8, .9], [0, 8.2, 2.4, .9]]) new Build().ink('#ffffff').ball(rx, .38, rz, 10, 4).mesh(bankM, group(scene, x, .02, z));
// kerb line + driveway shade
quadN([-4.2, .01, 45], [4.2, .01, 45], [4.2, .01, -5], [-4.2, .01, -5], 4, 12).mesh(mat({ map: tex(32, 32, (g) => { rect(g, 0, 0, 32, 32, '#c4cde4'); speckle(g, 0, 0, 32, 32, 80, .1, .1, 1); }), glow: .05 }), scene);

// ------------------------------------------------------------ the two cars + their snow
const carA = car({ paint: '#d9503f', plate: 'ALVAREZ', dirt: 0 }, scene), carB = car({ paint: '#3a70c8', plate: 'NEIGHBR', dirt: 0 }, scene);
carA.g.position.set(CARX[0], 0, 0); carB.g.position.set(CARX[1], 0, 0);
const capMat = mat({ map: capT, glow: .18 });
const mkCap = (x) => { const g = group(scene, x, 1.0, 0); new Build().ink('#ffffff').ball(1.02, .74, 2.0, 12, 7).mesh(capMat, g); return g; };
const capA = mkCap(CARX[0]), capB = mkCap(CARX[1]);
const driftA = group(scene, -1.25, .02, 3.55); new Build().ink('#ffffff').ball(1.0, .55, .75, 10, 5).mesh(capMat, driftA);
const driftB = group(scene, 1.9, .02, 3.1); new Build().ink('#ffffff').ball(.8, .45, .6, 10, 5).mesh(capMat, driftB);
// flying scoops
const chunks = [...Array(3)].map(() => { const g = group(scene); new Build().ink('#ffffff').ball(.2, .16, .2, 7, 4).at(.15, .06, .1).ball(.11, .09, .1, 6, 3).mesh(mat({ map: capT, glow: .35 }), g); g.visible = false; return g; });

// ------------------------------------------------------------ people and shovels
const BEANIE = (p, col) => { const H = p.H; new Build().ink(col).at(0, .90 * H, -.08 * H).ball(.60 * H, .42 * H, .58 * H, 12, 7).ink('#ffe9a8').at(0, .79 * H, -.07 * H).tube(.605 * H, .62 * H, .15 * H, 14).ink(col).at(0, 1.27 * H, -.08 * H).ball(.12 * H, .12 * H, .12 * H, 6, 4).mesh(mat({ map: KNIT, glow: .1 }), p.head, { crease: 60 }); };
const her = person({ style: 'bun', hair: '#2a1a1a', skin: '#c88e6a', top: '#8a3cc8', topTex: KNIT, pants: '#3a3a52', shoes: '#2a2a2a', head: 1.2, build: 1.2, moods: ['calm', 'focus', 'grit', 'shock', 'smug'] }, scene); BEANIE(her, '#f0a020');
const nbr = person({ style: 'short', hair: '#6a4a2a', skin: '#e6b08c', top: '#2f8fd8', topTex: KNIT, pants: '#4a4a3a', shoes: '#2a2a2a', head: 1.2, build: 1.3, moods: ['calm', 'focus', 'grit', 'shock', 'smug'] }, scene); BEANIE(nbr, '#2a2a3a');
function mkShovel(parent, col) { const s = group(parent); new Build().ink('#ffffff').beam([0, -.62, 0], [0, .52, 0], .04, .04).mesh(mat({ map: woodT }), s); new Build().ink('#ffffff').beam([-.11, .53, 0], [.11, .53, 0], .04, .04).beam([-.11, .46, 0], [-.11, .56, 0], .04, .04).beam([.11, .46, 0], [.11, .56, 0], .04, .04).mesh(mat({ map: woodT }), s);
  const bl = new Build().ink(col).at(0, -.86, .05, .2).box(.34, .40, .03).at(-.16, -.84, .09, .2).box(.03, .36, .1).at(.16, -.84, .09, .2).box(.03, .36, .1).mesh(mat({ env: .25, glow: .1 }), s); return s; }
const shovelH = mkShovel(her.torso, '#e8602a'), shovelN = mkShovel(nbr.torso, '#3ac86a');
const _w = new V3();
function grip(p, sv) { p.g.updateMatrixWorld(true); for (const [s, y] of [['R', .40], ['L', -.10]]) { _w.set(0, y, 0).applyQuaternion(sv.quaternion).add(sv.position); p.reach(s, _w.x, _w.y, _w.z, [0, -1, -.3]); } }

// ------------------------------------------------------------ sprites
const air = new Sprites(2600, scene);

// ------------------------------------------------------------ HUD
const stars = makeStars($('stars'), 3); $('stars').style.top = '240px'; $('stars').style.left = '600px';
const titleEl = makeTitle($('title'), SPEC.title); $('sub').textContent = SPEC.sub; $('sub').style.cssText += ';color:#fff;font-size:62px;background:rgba(10,8,30,.82);padding:14px 0;text-shadow:0 3px 0 #000;left:100px;width:880px'; fitText($('sub'), 840);
const obj = document.createElement('div'); obj.style.cssText = 'left:90px;top:170px;padding:22px 32px 26px;background:rgba(10,8,30,.7);border:4px solid rgba(255,226,62,.9);border-radius:10px';
obj.innerHTML = '<div style="font:400 34px/1 \'Archivo Black\';color:#ffe23e;letter-spacing:2px;margin-bottom:12px;text-shadow:0 3px 0 #000">MISSION</div><div class="serif" style="font-size:54px;color:#fff6e4;position:static">Dig out the car &#128663;</div><div style="font:400 40px/1 \'Archivo Black\';color:#ff6a5a;margin-top:14px;text-shadow:0 3px 0 #000;letter-spacing:1px">BEFORE 9 AM</div>'; $('hud').append(obj);
const meter = document.createElement('div'); meter.style.cssText = 'left:100px;top:1560px;width:560px;font:400 34px/1 \'Archivo Black\';color:#fff6e4;letter-spacing:2px;text-shadow:0 3px 0 #000';
meter.innerHTML = '<span id="sl">SNOW 100%</span><div style="margin-top:12px;height:36px;border:4px solid #fff6e4;background:rgba(10,8,30,.75);padding:3px;box-sizing:border-box"><div id="nf" style="height:100%;width:100%;background:#8fd0ff"></div></div>'; $('hud').append(meter);
const mkPop = (txt, top, col) => { const d = document.createElement('div'); d.style.cssText = `left:0;width:1080px;top:${top}px;text-align:center;font:400 112px/1 'Archivo Black';color:${col};-webkit-text-stroke:11px #12203a;paint-order:stroke fill;visibility:hidden;text-shadow:0 10px 0 #12203a`; d.textContent = txt; $('hud').append(d); return d; };
const freePop = mkPop('CAR FREE!', 700, '#fff6a0');
const nf = meter.querySelector('#nf'), sl = meter.querySelector('#sl');

// ------------------------------------------------------------ one frame, from t alone
const look = new V3();
const faceShot = (t) => t < T0 || t >= TBACK;
const sc = (t) => faceShot(t) ? 0 : t;                         // the world state: loop back = start state
const done = (t, k) => { let n = 0; for (let i = 0; i < NS; i++) n += smooth(relT(i) - .1, relT(i) + .1, t) * k; return n / NS; };
const landed = (t) => { let n = 0; for (let i = 0; i < NS; i++) n += smooth(relT(i) + FLT - .05, relT(i) + FLT + .12, t); return n / NS; };
function camAt(t) {
  if (faceShot(t)) { const q = t < T0 ? t : 0; return [HER[0] + .02, 1.66, HER[1] + kf(q, [[0, 1.55], [T0, 1.3]]), HER[0], 1.58, HER[1], 34]; }
  if (t < 3.3) return [kf(t, [[T0, -.5], [3.3, .15]]), kf(t, [[T0, 1.2], [3.3, 1.4]]), kf(t, [[T0, 9.6], [3.3, 9.2]]), kf(t, [[T0, -.1], [3.3, .2]]), 1.75, 1.0, 48];
  return [kf(t, [[3.3, .15], [4.3, .3]]), kf(t, [[3.3, 1.4], [4.3, 1.45]]), kf(t, [[3.3, 9.2], [4.3, 7.9]]), kf(t, [[3.3, .2], [4.3, .3]]), kf(t, [[3.3, 1.75], [4.3, 1.6]]), kf(t, [[3.3, 1.0], [4.3, 3.2]]), kf(t, [[3.3, 48], [4.3, 46]])];
}
function pose(t) {
  const [cx, cy, cz, tx, ty, tz, fov] = camAt(t), face = faceShot(t), ws = sc(t);
  for (let i = 0; i < ND; i++) flashLight(i, 0, -99, 0, 1, 0, 0, 0);
  for (let i = 0; i < NL; i++) G.uLC.value[i].set(0, 0, 0);

  // --- caps of snow: hers melts away with every scoop, his grows
  const dn = done(ws, 1), ln = landed(ws);
  const sa = 1 - dn; capA.visible = sa > .03; capA.scale.set(Math.max(.01, sa), Math.max(.01, Math.pow(sa, .8)), Math.max(.01, sa));
  const sb = ln * 1.28; capB.visible = sb > .05; capB.scale.set(Math.max(.01, sb), Math.max(.01, Math.pow(sb, .85)), Math.max(.01, sb));
  driftA.scale.set(1, Math.max(.01, 1 - dn), 1); driftA.visible = dn < .97; driftB.scale.setScalar(Math.max(.01, ln * 1.2)); driftB.visible = ln > .05;

  // --- Mrs. Alvarez
  const her0 = ws < TFREE, hx = HER[0], hz = HER[1];
  her.g.position.set(hx, 0, hz);
  if (face) {
    her.g.rotation.y = 0; POSE.idle(her, (t < T0 ? t : 0) * .8, 1); her.hips.position.y = .92; her.setMood('focus'); const q = t < T0 ? t : 0;
    her.head.rotation.set(.04 + .03 * Math.sin(q * 6), .10 * Math.sin(q * 3.5), .05 * Math.sin(q * 5)); her.torso.rotation.set(.04, 0, 0);
    shovelH.position.set(.34, .1, .1); shovelH.rotation.set(0, 0, -.05); grip(her, shovelH);
  } else if (her0) {
    const u = (t - T0) / PER, i = Math.floor(u), p = u - i, m = smooth(.3, .6, p) - smooth(.82, 1, p), yaw = -.8 + 1.7 * m, phi = -.9 - 1.45 * m;
    her.g.rotation.y = 0; her.hips.position.y = .92 - .04 * Math.sin(p * Math.PI * 2) ; her.setMood(m > .4 ? 'grit' : 'focus');
    POSE.idle(her, t, 1); her.torso.rotation.set(.28 * (1 - m) , yaw, .06 * Math.sin(t * 12)); her.head.rotation.set(.1 * (1 - m), -yaw * .35, 0);
    for (const s of ['L', 'R']) { her.leg[s].hp.rotation.set(-.15 * her.leg[s].s * Math.sin(t * 12.6), 0, her.leg[s].s * .1); her.leg[s].kn.rotation.set(.12, 0, 0); }
    shovelH.position.set(0, .05, .38); shovelH.rotation.set(phi, 0, 0); grip(her, shovelH);
  } else {
    const a = t - TFREE; her.g.rotation.y = kf(t, [[TFREE, .0], [5.0, 0], [5.4, 1.4]]); POSE.cheer(her, a * .8, 0); her.hips.position.y = .92 + .14 * Math.abs(Math.sin(a * 7)) * (t < 5.0 ? 1 : Math.max(0, 1 - (t - 5.0) * 2));
    her.setMood(t < 5.2 ? 'smug' : t < THIT ? 'grit' : 'smug'); her.torso.rotation.set(0, 0, .05 * Math.sin(a * 7)); her.head.rotation.set(-.08, 0, 0);
    if (t < 5.3) { shovelH.position.set(0, .88, .05); shovelH.rotation.set(0, 0, 1.5708); } else {
      const th = t < 5.55 ? lerp(1.5708, 2.4, smooth(5.3, 5.55, t)) : lerp(2.4, 5.2, EASE.in(clamp((t - 5.55) / (THIT - 5.55))));
      const rec = t > THIT ? .12 * Math.exp(-(t - THIT) * 9) * Math.cos((t - THIT) * 30) : 0;
      shovelH.position.set(0, .75, .25); shovelH.rotation.set(t < 5.3 ? 0 : th + rec, 0, t < 5.55 ? (1 - smooth(5.3, 5.55, t)) * 1.5708 : 0); her.torso.rotation.x = t > 5.55 && t < THIT ? .3 : 0; }
    grip(her, shovelH);
    if (t >= 5.0) { for (const s of ['L', 'R']) { her.leg[s].hp.rotation.set(0, 0, her.leg[s].s * .08); her.leg[s].kn.rotation.set(0, 0, 0); } }
  }
  shovelH.visible = true;

  // --- neighbour: walks in with his own shovel, sees the hill
  nbr.g.visible = !face && t >= TN - .1;
  if (nbr.g.visible) {
    const wx = kf(t, [[TN, 3.0], [4.1, .8]]), wk = t < 4.1;
    nbr.g.position.set(wx, 0, 3.2); nbr.g.rotation.y = kf(t, [[TN, -1.45], [3.95, -1.3], [4.25, 0]]);
    if (wk) { POSE.walk(nbr, (t - TN) * 1.5, 0, .8); nbr.hips.position.y = .92 - .03 * Math.abs(Math.cos((t - TN) * 9)); } else { POSE.idle(nbr, t, 3); nbr.hips.position.y = .92; }
    nbr.setMood(t < 4.0 ? 'calm' : 'shock'); const hh = t > THIT ? Math.exp(-(t - THIT) * 3.5) : 0, osc = Math.cos((t - THIT) * 14);
    nbr.head.rotation.set(.35 * hh, .25 * hh * osc, .5 * hh * osc); if (t > THIT) { nbr.torso.rotation.set(-.2 * hh, 0, .25 * hh * osc); nbr.hips.position.y = .92 - .12 * hh; }
    shovelN.position.set(0, .5, .22); shovelN.rotation.set(0, 0, 1.45); grip(nbr, shovelN);
  }

  // --- flying scoops
  chunks.forEach((c) => { c.visible = false; });
  for (let i = 0; i < NS; i++) { const a = (ws - relT(i)) / FLT; if (a < 0 || a > 1 || face) continue; const c = chunks[i % 3]; c.visible = true; const arc = 1.7 * 4 * a * (1 - a); c.position.set(lerp(P0[0], P1[0], a), lerp(P0[1], P1[1], a) + arc, lerp(P0[2], P1[2], a)); c.rotation.set(a * 5, a * 3, a * 4); c.scale.setScalar(2.2 - .6 * a); }

  // --- sprites
  air.begin();
  for (let i = 0; i < NS; i++) {
    const r = ws - relT(i), l = r - FLT;
    if (r > 0 && r < .5 && !face) for (let k = 0; k < 4; k++) { const a = 1 - r / .5, hh = hash(i, k); air.put(0, lerp(P0[0], P1[0], Math.min(1, r / FLT)) - .05 * k * (1 - 0), lerp(P0[1], P1[1], Math.min(1, r / FLT)) + 1.7 * 4 * Math.min(1, r / FLT) * (1 - Math.min(1, r / FLT)) - .06 * k, lerp(P0[2], P1[2], Math.min(1, r / FLT)), .42 + .12 * k, 1, 1, 1, .7 * a * (1 - k * .2), {}); }
    if (l > 0 && l < .5 && !face) for (let k = 0; k < 7; k++) { const a = 1 - l / .5, ang = hash(i, 10 + k) * 6.28, sp = .8 + hash(i, 20 + k) * 1.8; air.put(0, P1[0] + Math.cos(ang) * sp * l, P1[1] - .2 + 1.4 * l - 2 * l * l + .3 * hash(i, 30 + k), P1[2] + Math.sin(ang) * sp * l * .8, .35 + .5 * l, .97, .98, 1, .75 * a, {}); }
    // dig puff on her side
    const dg = ws - (T0 + PER * i + .05); if (dg > 0 && dg < .4 && !face) { const a = 1 - dg / .4; for (let k = 0; k < 3; k++) air.put(0, -1.0 + .3 * k - .5 * dg, .35 + .6 * dg, 3.55 - .1 * k, .3 + .3 * dg, .96, .98, 1, .5 * a, {}); }
  }
  // breath
  const bt = face ? (t < T0 ? t : 0) : t; for (let k = 0; k < 3; k++) { const ph = mod(bt * 1.4 + k / 3, 1), s = face ? 1 : 0; air.put(0, HER[0] + .06 + .1 * ph, 1.5 + .35 * ph, HER[1] + .25 + .1 * ph, .08 + .26 * ph, .98, .98, 1, .55 * Math.sin(Math.PI * ph) * s, {}); }
  // snowfall
  for (let i = 0; i < 360; i++) { const W = 14, D = 22, Hh = 8, x0 = hash(i, 1) * W, z0 = hash(i, 2) * D, y0 = hash(i, 3) * Hh; const xx = cx - 7 + mod(x0 + .2 * Math.sin(t * .7 + i), W), zz = cz - 20 + mod(z0, D), yy = mod(y0 - .7 * t, Hh); air.put(1, xx, yy, zz, .035 + .025 * hash(i, 5), 1, 1, 1, .8, {}); }
  if (!face && t > THIT && t < THIT + 1.5) { const q = t - THIT, a = clamp(1 - q / 1.5); for (let k = 0; k < 5; k++) { const an = q * 7 + k * 1.2566; air.put(1, .8 + .32 * Math.cos(an), 1.95 + .06 * Math.sin(q * 9 + k), 3.2 + .32 * Math.sin(an), .32, 1, .88, .2, 1 * a, {}); } }
  if (!face && t > THIT && t < THIT + .5) { const q = t - THIT; for (let k = 0; k < 8; k++) { const an = hash(k, 77) * 6.28, sp = .6 + hash(k, 78) * 1.4; air.put(0, .5 + Math.cos(an) * sp * q, 1.5 + 1.2 * q - 2 * q * q, 3.3 + Math.sin(an) * sp * q * .6, .3 + .5 * q, .97, .98, 1, .8 * (1 - q / .5), {}); } }
  air.end();

  // --- camera
  const C = stage.cam, la = t - TFREE;
  C.position.set(cx + .012 * wob(t, 3, 5, 7), cy + .008 * wob(t, 4, 6, 9), cz);
  look.set(tx, ty, tz); C.up.set(0, 1, 0); C.lookAt(look); C.rotateZ(.012 * Math.sin(t * 1.3) + (face ? 0 : .03 * Math.sin(t * 2.1))); C.fov = fov; C.updateProjectionMatrix();
}
function hud(t) {
  $('radar').style.display = 'none'; $('prompt').style.visibility = 'hidden';
  const ws = sc(t), face = faceShot(t);
  obj.style.opacity = face ? 1 : clamp(1 - (t - T0) * 6); obj.style.transform = 'scale(1.0)'; obj.style.transformOrigin = '0 0'; obj.style.visibility = (t < T0 + .2 || t >= TBACK) ? 'visible' : 'hidden';
  const pct = face ? 1 : 1 - done(ws, 1); nf.style.width = (pct * 100).toFixed(1) + '%'; sl.textContent = 'SNOW ' + Math.round(pct * 100) + '%'; nf.style.background = pct > .5 ? '#8fd0ff' : pct > .15 ? '#ffd23a' : '#ff6a5a';
  const sq = TN + .55; stars.forEach((s, i) => { const q = clamp((t - (sq + i * .13)) / .1); s.s.style.opacity = t >= TBACK ? 0 : q; $('stars').style.visibility = (t >= sq && t < TBACK) ? 'visible' : 'hidden'; });
  { const q = t - TFREE; freePop.style.visibility = q >= 0 && q < .55 ? 'visible' : 'hidden'; freePop.style.transform = `rotate(-5deg) scale(${(1.5 - .5 * EASE.out(clamp(q / .1))).toFixed(3)})`; }
  const T = $('title'), b = t - TM; T.style.visibility = b >= 0 ? 'visible' : 'hidden'; const k = b < .20 ? lerp(1.12, .95, EASE.in(clamp(b / .14))) : 1 + .05 * Math.exp(-(b - .2) * 9) * Math.cos((b - .2) * 24); T.style.transform = `scale(${k.toFixed(4)})`; T.style.opacity = clamp(b / .08) * (1 - clamp((t - (TBACK - .2)) / .15)); T.style.filter = b > .13 && b < .22 ? 'brightness(1.9)' : 'none';
  const S = $('sub'), d = t - TM - .1; S.style.visibility = d >= 0 ? 'visible' : 'hidden'; S.style.opacity = clamp(d / .1) * (1 - clamp((t - (TBACK - .2)) / .15)); S.style.transform = `translateY(${(18 * Math.exp(-Math.max(0, d) * 14)).toFixed(1)}px)`;
}
function renderAt(t) { stage.look.exposure = 1.3; stage.render(t, pose, { ghost: .12, back: 1 / 45 }); hud(t); }
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
