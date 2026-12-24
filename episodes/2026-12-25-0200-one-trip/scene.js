// SCENE: "One trip, 14 bags". Marta (30s, teal coat), apartment hallway, door in the right wall. Camera starts on her face.
// 0-1.3 face close-up + hook, BAGS 0/14 · 1.45-2.6 she hooks 14 bags onto both arms (counter climbs, GRIP drops) · 2.6-3.0 turns to the door
// 3.0-3.9 waddles to it · 3.9-4.3 squats, chin on the lever · 4.4 door swings open · 5.2 NEW HIGH SCORE · 8.2 same face (loop).
const stage = new Stage($('c')), scene = stage.scene;
mood({ sky: [.92, .88, .80], ground: [.60, .56, .52], key: [1.0, .93, .80], keyDir: [-.4, .8, .5], fog: [.86, .82, .74], fogRange: [40, 140], fill: [.56, .54, .54] });

const T0 = 1.3, TM = 5.2, TBACK = 8.2, PI = Math.PI;
const WR = 1.25, WL = -1.25, WZ = -2;           // right wall x, left wall x, back wall z
const DW = .94, DH = 2.08, HZ = -.47;           // door width, height, hinge z
const quadN = (a, b, c, d, nu, nv, uv) => new Build().quad(a, b, c, d, nu, nv, uv);

// ------------------------------------------------------------ textures
const floorT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#b98a5a'); for (let i = 0; i < 8; i++) { rect(g, 0, i * 32, 256, 2, '#8a6038'); rect(g, (i % 2) * 64 + 32, i * 32, 2, 32, '#8a6038'); } speckle(g, 0, 0, 256, 256, 1500, .08, .08, 2); grime(g, 0, 0, 256, 256, 20, .1); }, { aniso: 8 });
const wallT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#e8d8b8'); for (let i = 0; i < 8; i++) rect(g, i * 32, 0, 3, 256, '#d8c49c'); rect(g, 0, 190, 256, 66, '#b86a5a'); rect(g, 0, 186, 256, 6, '#f4ecd8'); speckle(g, 0, 0, 256, 256, 500, .05, .05, 2); });
const warmT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#e8b060'); for (let i = 0; i < 8; i++) rect(g, i * 32, 0, 3, 256, '#d89c48'); rect(g, 0, 190, 256, 66, '#c8683a'); speckle(g, 0, 0, 256, 256, 400, .05, .05, 2); });
const doorT = tex(128, 256, (g) => { rect(g, 0, 0, 128, 256, '#3a7a9a'); rect(g, 14, 16, 100, 100, '#2f6684'); rect(g, 14, 136, 100, 104, '#2f6684'); speckle(g, 0, 0, 128, 256, 300, .06, .06, 1); });
const doorB = tex(128, 256, (g) => { rect(g, 0, 0, 128, 256, '#f0e0c0'); speckle(g, 0, 0, 128, 256, 200, .05, .05, 1); });
const doorN = tex(128, 256, (g) => { rect(g, 0, 0, 128, 256, '#8a4a38'); rect(g, 14, 16, 100, 100, '#763c2c'); rect(g, 14, 136, 100, 104, '#763c2c'); });
const rugT = tex(64, 128, (g) => { rect(g, 0, 0, 64, 128, '#a8344a'); rect(g, 6, 6, 52, 116, '#d8647a'); rect(g, 12, 12, 40, 104, '#a8344a'); speckle(g, 0, 0, 64, 128, 200, .1, .1, 1); });
const matT = tex(64, 32, (g) => { rect(g, 0, 0, 64, 32, '#6a4a2a'); for (let i = 0; i < 8; i++) rect(g, i * 8, 0, 3, 32, '#52371c'); });
const COLS = ['#e8503a', '#2a7ad8', '#f0c43a', '#3cb85a', '#c85ad8', '#ff8a3a', '#2ac0c0'];
const bagTex = COLS.map((c, k) => tex(32, 32, (g) => { rect(g, 0, 0, 32, 32, c); rect(g, 0, 11 + (k % 3) * 3, 32, 5, 'rgba(0,0,0,.22)'); rect(g, 0, 0, 32, 3, 'rgba(255,255,255,.25)'); speckle(g, 0, 0, 32, 32, 40, .06, .06, 1); }));

// ------------------------------------------------------------ the hallway
quadN([WL, 0, 6], [WR, 0, 6], [WR, 0, WZ], [WL, 0, WZ], 10, 10, [0, 0, 3, 7]).mesh(mat({ map: floorT }), scene);
quadN([WL, 2.75, WZ], [WR, 2.75, WZ], [WR, 2.75, 6], [WL, 2.75, 6], 1, 1).mesh(mat({ tint: '#f2eadc' }), scene);
quadN([WL, 0, WZ], [WR, 0, WZ], [WR, 2.75, WZ], [WL, 2.75, WZ], 6, 4, [0, 0, 3, 2]).mesh(mat({ map: wallT }), scene);
quadN([WL, 0, 6], [WL, 0, WZ], [WL, 2.75, WZ], [WL, 2.75, 6], 10, 4, [0, 0, 8, 2]).mesh(mat({ map: wallT }), scene);
// right wall with a door opening (z -0.47..0.47)
const ZA = HZ, ZB = HZ + DW;
quadN([WR, 0, 6], [WR, 0, ZB], [WR, 2.75, ZB], [WR, 2.75, 6], 1, 1, [0, 0, 6, 2]).mesh(mat({ map: wallT }), scene);
quadN([WR, 0, ZA], [WR, 0, WZ], [WR, 2.75, WZ], [WR, 2.75, ZA], 1, 1, [0, 0, 2, 2]).mesh(mat({ map: wallT }), scene);
quadN([WR, DH, ZA], [WR, DH, ZB], [WR, 2.75, ZB], [WR, 2.75, ZA], 1, 1, [0, 0, 1, 1]).mesh(mat({ map: wallT }), scene);
new Build().ink('#f4ecd8').box(.1, DH + .08, .06, WR - .03, (DH + .08) / 2, ZA - .02).box(.1, DH + .08, .06, WR - .03, (DH + .08) / 2, ZB + .02).box(.1, .08, DW + .1, WR - .03, DH + .04, (ZA + ZB) / 2).mesh(mat({ tint: '#f4ecd8' }), scene);
// the room behind the door: warm, lit
quadN([WR, 0, 3], [4, 0, 3], [4, 0, -3], [WR, 0, -3], 4, 5, [0, 0, 3, 3]).mesh(mat({ map: floorT, glow: .05 }), scene);
quadN([4, 0, -3], [4, 0, 3], [4, 2.75, 3], [4, 2.75, -3], 2, 2, [0, 0, 3, 2]).mesh(mat({ map: warmT, glow: .25 }), scene);
quadN([WR, 0, -3], [4, 0, -3], [4, 2.75, -3], [WR, 2.75, -3], 2, 2, [0, 0, 2, 2]).mesh(mat({ map: warmT, glow: .2 }), scene);
quadN([4, 0, 3], [WR, 0, 3], [WR, 2.75, 3], [4, 2.75, 3], 2, 2, [0, 0, 2, 2]).mesh(mat({ map: warmT, glow: .2 }), scene);
quadN([WR, 2.75, -3], [4, 2.75, -3], [4, 2.75, 3], [WR, 2.75, 3], 1, 1).mesh(mat({ tint: '#e8c890', glow: .1 }), scene);
new Build().ink('#c8503a').box(.9, .5, 1.6, 3.4, .25, 0).box(.2, .5, 1.6, 3.85, .6, 0).mesh(mat({ tint: '#c8503a', glow: .3 }), scene);
new Build().ink('#fff4c0').ball(.2, .2, .2, 8, 6).mesh(mat({ tint: '#fff4c0', glow: 1.2 }), group(scene, 3.4, 1.9, -1.2));
new Build().ink('#5a4030').tube(.02, .02, 1.5).mesh(mat({ tint: '#5a4030' }), group(scene, 3.4, 0, -1.2));
// hallway dressing: neighbour door, doormat, runner, plant, ceiling lamp
const nd = group(scene, WL + .02, 0, -1.4);
quadN([0, 0, 0], [0, 0, -.9], [0, 2.0, -.9], [0, 2.0, 0], 1, 1).mesh(mat({ map: doorN }), nd);
new Build().ink('#e8c860').ball(.04, .04, .04, 6, 4).mesh(mat({ tint: '#e8c860', env: .6 }), group(nd, .04, 1.0, -.15));
new Build().ink('#d8c490').box(.9, .03, .5, WR - .55, .02, .0).mesh(mat({ map: matT }), scene);
new Build().ink('#d8647a').box(.9, .02, 4.5, -.2, .015, 1.5).mesh(mat({ map: rugT }), scene);
new Build().ink('#a85a3a').tube(.16, .12, .34).mesh(mat({ tint: '#a85a3a' }), group(scene, WL + .35, 0, -1.4));
new Build().ink('#3a9a4a').ball(.28, .3, .28, 8, 6).ball(.2, .25, .2, 8, 6).mesh(mat({ tint: '#3a9a4a' }), group(scene, WL + .35, .62, -1.4));
new Build().ink('#fff4c0').ball(.18, .1, .18, 8, 6).mesh(mat({ tint: '#fff4c0', glow: 1.2 }), group(scene, 0, 2.68, .3));
new Build().ink('#fff4c0').ball(.18, .1, .18, 8, 6).mesh(mat({ tint: '#fff4c0', glow: 1.2 }), group(scene, 0, 2.68, 2.8));
// the door itself (hinged at z = HZ, opens into the room)
const door = group(scene, WR + .03, 0, HZ);
quadN([0, 0, 0], [0, 0, DW], [0, DH, DW], [0, DH, 0], 1, 1).mesh(mat({ map: doorT }), door);
quadN([.05, 0, DW], [.05, 0, 0], [.05, DH, 0], [.05, DH, DW], 1, 1).mesh(mat({ map: doorB }), door);
new Build().ink('#2a5a76').box(.05, DH, .04, .025, DH / 2, .02).box(.05, DH, .04, .025, DH / 2, DW - .02).box(.05, .04, DW, .025, DH - .02, DW / 2).mesh(mat({ tint: '#2a5a76' }), door);
const lever = group(door, -.02, 1.02, DW - .11);                 // pivot of the lever
new Build().ink('#f0c43a').box(.12, .12, .12, -.06, 0, 0).box(.10, .10, .5, -.12, 0, -.24).mesh(mat({ tint: '#ffd62a', glow: .5, env: .4 }), lever);
const LEVER_W = [WR + .03 - .12, 1.02, HZ + DW - .11 - .24];    // where the chin has to go

// ------------------------------------------------------------ people and bags
const marta = person({ moods: ['calm', 'focus', 'grit', 'smug', 'shock'], head: 1.2, style: 'short', hair: '#c8782a', skin: '#f0c8a0', top: '#2f8f87', topTex: KNIT, pants: '#3a3550', build: 1.15 }, scene);
const NB = 14;
const bags = [];
for (let i = 0; i < NB; i++) {
  const k = i % COLS.length, g = group(scene, 0, 0, 0), s = 1 + .12 * ((i * 7) % 4 - 1.5) / 1.5;
  new Build().ink(COLS[k]).box(.27 * s, .34 * s, .15, 0, -.35, 0).mesh(mat({ map: bagTex[k] }), g);
  new Build().ink('#2a2230').beam([-.06, -.18, 0], [0, 0, 0], .02, .02).beam([.06, -.18, 0], [0, 0, 0], .02, .02).mesh(mat({ tint: '#2a2230' }), g);
  bags.push(g);
}
// floor piles: 7 left, 7 right, two layers
const PILE = []; for (let i = 0; i < NB; i++) { const side = i % 2 ? 1 : -1, j = Math.floor(i / 2); PILE.push([side * (.62 + .13 * (j % 3)) - .15, .17 + .3 * (j > 3 ? 1 : 0) * 0 , (j % 4 - 1.5) * .24 + .1, .5 * ((i * 5) % 7 - 3) / 3]); }
const ATT = [[0, 0, 0], [.08, .02, .13], [-.06, .03, -.12], [.12, .14, .02], [-.12, .18, .1], [.07, .3, -.1], [-.03, .36, .12]];
const T_ATT = (i) => 1.5 + i * .08;      // when bag i leaves the floor
const air = new Sprites(300, scene);
const _w = new V3();
function reachTo(p, side, wx, wy, wz, pole = [0, -1, -.3]) { p.g.updateMatrixWorld(true); _w.set(wx, wy, wz); p.torso.worldToLocal(_w); p.reach(side, _w.x, _w.y, _w.z, pole); }

// ------------------------------------------------------------ HUD
$('stars').style.visibility = 'hidden';
const titleEl = makeTitle($('title'), SPEC.title); $('sub').textContent = SPEC.sub; $('sub').style.cssText += ';color:#fff;font-size:62px;background:rgba(10,8,30,.82);padding:14px 0;text-shadow:0 3px 0 #000;left:100px;width:880px'; fitText($('sub'), 840);
const hook = document.createElement('div'); hook.style.cssText = "left:0;width:1080px;top:120px;text-align:center;font:400 112px/1 'Archivo Black';color:#fff;-webkit-text-stroke:13px #12203a;paint-order:stroke fill;text-shadow:0 10px 0 #12203a";
hook.innerHTML = 'ONE TRIP.<div style="font-size:112px;color:#ffe23e;margin-top:10px">14 BAGS.</div>'; $('hud').append(hook);
const meter = document.createElement('div'); meter.style.cssText = "left:140px;width:800px;background:rgba(10,8,30,.62);border-radius:14px;padding:14px 20px 18px;text-align:center;top:520px";
meter.innerHTML = '<div id="mt" style="font:400 72px/1 \'Archivo Black\';color:#fff;-webkit-text-stroke:8px #12203a;paint-order:stroke fill;text-shadow:0 6px 0 #12203a"></div><div style="font:400 40px/1 \'Archivo Black\';color:#ffe23e;margin-top:12px;-webkit-text-stroke:6px #12203a;paint-order:stroke fill" id="gt"></div><div style="margin:12px auto 0;width:700px;height:30px;border:5px solid #fff;background:#12203a"><div id="mb" style="height:100%;background:#5adf70"></div></div>'; $('hud').append(meter);
const MT = meter.querySelector('#mt'), MB = meter.querySelector('#mb'), GT = meter.querySelector('#gt');
const pop = document.createElement('div'); pop.style.cssText = "left:0;width:1080px;top:1500px;text-align:center;font:400 96px/1 'Archivo Black';color:#ffe23e;-webkit-text-stroke:11px #12203a;paint-order:stroke fill;visibility:hidden"; $('hud').append(pop);
const POPS = [[1.5, 2.2, 'GRAB!', '#ffe23e'], [2.9, 3.6, 'HEAVY!', '#ff9a5a'], [3.9, 4.3, 'CHIN!', '#5adf70'], [4.3, 5.0, 'CLICK!', '#ffe23e']];

// ------------------------------------------------------------ timeline
const YAW = (s) => kf(s, [[0, 0], [2.55, 0], [3.05, PI / 2], [9, PI / 2]]);
const MX = (s) => kf(s, [[0, -.12], [2.95, -.12], [3.9, .66], [5.9, .66], [7.9, 2.3], [9, 2.3]]);
const MZ = (s) => kf(s, [[0, 0], [2.6, 0], [3.9, .4], [5.9, .4], [6.5, .05], [9, .05]]);
const HIP = (s) => kf(s, [[0, .92], [3.75, .92], [4.15, .84], [5.5, .84], [5.9, .92], [9, .92]]);
const PITCH = (s) => kf(s, [[3.7, .06], [4.15, 1.02], [5.5, 1.02], [5.9, .06]]);
const walking = (s) => (s > 3.05 && s < 3.9) || (s > 5.9 && s < 7.9);
const nOn = (s) => { let n = 0; for (let i = 0; i < NB; i++) if (s >= T_ATT(i) + .16) n++; return n; };
const look = new V3();
function camAt(s) {
  if (s < T0) { const p = s / T0; return [MX(s) + .02, 1.7, lerp(1.7, 1.45, p), MX(s), 1.66, 0, 33]; }
  if (s >= 4.4) { const q = smooth(4.4, 6, s); return [lerp(-1.1, -.9, q), 1.35, lerp(-1.75, -1.65, q), lerp(1.2, 1.5, q), 1.4, .15, lerp(58, 56, q)]; }
  const a = smooth(T0, 2.1, s), b = smooth(2.9, 3.6, s), c = smooth(3.6, 4.1, s);
  let P = [lerp(-.12, -.35, a), lerp(1.7, 1.25, a), lerp(1.45, 2.9, a)], L = [-.12, lerp(1.66, 1.05, a), 0], fov = lerp(33, 44, a);
  P = [lerp(P[0], .05, b), P[1], P[2]]; L = [lerp(L[0], .55, b), L[1], lerp(L[2], .2, b)];
  P = [lerp(P[0], .25, c), lerp(P[1], 1.95, c), lerp(P[2], 2.0, c)]; L = [lerp(L[0], 1.12, c), lerp(L[1], 1.08, c), lerp(L[2], .4, c)]; fov = lerp(fov, 34, c);
  return [...P, ...L, fov];
}
function pose(t) {
  const s = t >= TBACK ? 0 : t, [cx, cy, cz, tx, ty, tz, fov] = camAt(s), face = s < T0;
  for (let i = 0; i < ND; i++) flashLight(i, 0, -99, 0, 1, 0, 0, 0);
  for (let i = 0; i < NL; i++) G.uLC.value[i].set(0, 0, 0);
  const x = MX(s), z = MZ(s), yaw = YAW(s), hipY = HIP(s), n = nOn(s);
  marta.g.position.set(x, 0, z); marta.g.rotation.y = yaw; marta.hips.position.y = hipY;
  // ---- body
  const loading = s >= 1.4 && s < 2.65, moving = walking(s), squat = s >= 3.75 && s < 5.9;
  if (face) { POSE.idle(marta, s * 1.4, 1); marta.setMood(s < .9 ? 'grit' : 'smug'); marta.head.rotation.set(.04, .16 * Math.sin(s * 5), .03 * Math.sin(s * 9)); marta.torso.rotation.set(.05, 0, 0); }
  else if (moving) { POSE.walk(marta, (s - 3.05) * 3.2, 0, 1); marta.hips.position.y = hipY - .03 * Math.abs(Math.cos(s * 9)); marta.setMood('grit'); marta.torso.rotation.set(.1, 0, .05 * Math.sin(s * 9)); marta.head.rotation.set(0, 0, 0); }
  else { POSE.idle(marta, s * 2, 1);
    const bend = loading ? .35 * Math.abs(Math.sin((s - 1.4) * 19)) : 0;
    marta.torso.rotation.set(squat ? PITCH(s) : .06 + bend, 0, 0);
    marta.head.rotation.set(squat ? kf(s, [[3.7, 0], [4.15, .55], [5.5, .55], [5.9, 0]]) : 0, 0, 0);
    marta.setMood(squat ? (s < 4.4 ? 'grit' : 'smug') : loading ? 'focus' : s < 3.05 ? 'shock' : 'grit'); }
  // ---- hands: world targets beside her hips, sagging with the weight
  const sag = .012 * n, swing = moving ? .05 * Math.sin(s * 9) : .012 * Math.sin(s * 3.3);
  const hy = .86 - sag, cs = Math.cos(yaw), sn = Math.sin(yaw);
  const hand = (side) => { const lx = side * .36, lz = .1 + (n ? swing : 0); return [x + lx * cs + lz * sn, hy, z - lx * sn + lz * cs]; };
  const HL = hand(1), HR = hand(-1);
  if (face) { reachTo(marta, 'L', x + .3, 1.0, .1); reachTo(marta, 'R', x - .3, 1.0, .1); } else { reachTo(marta, 'L', ...HL); reachTo(marta, 'R', ...HR); }
  // ---- the bags
  for (let i = 0; i < NB; i++) {
    const g = bags[i], arm = i < 7 ? 1 : -1, hnd = arm > 0 ? HL : HR, o = ATT[i % 7], ta = T_ATT(i), k = clamp((s - ta) / .16);
    const [px, py, pz, ang] = PILE[i];
    // hanging spot, in world coordinates (offsets turn with her)
    const hx = hnd[0] + (o[0] * arm * cs + o[2] * sn), hyy = hnd[1] + o[1] + .34 * 0, hz = hnd[2] + (-o[0] * arm * sn + o[2] * cs);
    if (face || k <= 0) { g.position.set(px, py + .35, pz); g.rotation.set(0, ang, 0); }
    else if (k < 1) { const e = smooth(0, 1, k); g.position.set(lerp(px, hx, e), lerp(py + .35, hyy, e) + .45 * Math.sin(PI * e), lerp(pz, hz, e)); g.rotation.set(0, ang * (1 - e) + yaw * e, .9 * Math.sin(PI * e) * arm); }
    else { const sw = (moving ? .12 : .04) * Math.sin(s * (moving ? 9 : 4) + i * 1.3) + ring(s, 4.5, 9, 3) * .06 * (i % 2 ? 1 : -1); g.position.set(hx, hyy, hz); g.rotation.set(0, yaw, sw); }
    g.visible = true;
  }
  // ---- the door and the lever
  const press = smooth(4.2, 4.32, s) * (1 - smooth(4.6, 4.8, s));
  lever.rotation.x = -.42 * press;
  door.rotation.y = smooth(4.38, 5.0, s) * 1.55 + ring(s, 5.0, 8, 4) * .05;
  air.begin();
  if (!face && s > 4.35 && s < 4.9) { const a = 1 - (s - 4.35) / .55; for (let i = 0; i < 6; i++) air.put(3, LEVER_W[0], 1.1, LEVER_W[2], .1, 1, 1, .8, a, { add: 1, vel: [-.6, .5 + .1 * i, (i - 3) * .3] }); }
  if (!face && s > 3.1 && s < 3.9) for (let i = 0; i < 2; i++) air.put(0, x - .2 * i, .05, z - .3, .2, .9, .85, .8, .1, {});
  air.end();
  const C = stage.cam;
  C.position.set(cx + .008 * wob(s, 3, 5, 7), cy + .006 * wob(s, 4, 6, 9) + (s > 4.3 && s < 4.5 ? .015 * Math.sin(s * 80) : 0), cz);
  look.set(tx, ty, tz); C.up.set(0, 1, 0); C.lookAt(look); C.rotateZ(.006 * Math.sin(s * 1.3)); C.fov = fov; C.updateProjectionMatrix();
}
function hud(t) {
  $('radar').style.display = 'none'; $('prompt').style.visibility = 'hidden';
  const s = t >= TBACK ? 0 : t, face = s < T0, n = nOn(s);
  hook.style.visibility = face ? 'visible' : 'hidden';
  meter.style.visibility = (t >= TM && t < TBACK) ? 'hidden' : 'visible'; meter.style.top = face ? '400px' : '250px';
  const grip = Math.round(lerp(100, 8, n / NB)); MT.textContent = 'BAGS ' + n + '/' + NB; GT.textContent = 'GRIP ' + grip + '%'; MB.style.width = Math.max(2, grip) + '%'; MB.style.background = grip > 55 ? '#5adf70' : grip > 25 ? '#ffe23e' : '#ff6a5a';
  let shown = false; for (const [a, b, txt, col] of POPS) if (s >= a && s < b && !face) { pop.textContent = txt; pop.style.color = col; pop.style.transform = `rotate(${txt === 'HEAVY!' ? 3 : -4}deg) scale(${(1.4 - .4 * EASE.out(clamp((s - a) / .1))).toFixed(3)})`; shown = true; }
  pop.style.visibility = shown ? 'visible' : 'hidden';
  const T = $('title'), b = t - TM; T.style.visibility = b >= 0 && t < TBACK ? 'visible' : 'hidden'; const k = b < .20 ? lerp(1.12, .95, EASE.in(clamp(b / .14))) : 1 + .05 * Math.exp(-(b - .2) * 9) * Math.cos((b - .2) * 24); T.style.transform = `scale(${k.toFixed(4)})`; T.style.opacity = clamp(b / .08) * (1 - clamp((t - (TBACK - .2)) / .15));
  const S = $('sub'), d = t - TM - .1; S.style.visibility = d >= 0 && t < TBACK ? 'visible' : 'hidden'; S.style.opacity = clamp(d / .1) * (1 - clamp((t - (TBACK - .2)) / .15)); S.style.transform = `translateY(${(18 * Math.exp(-Math.max(0, d) * 14)).toFixed(1)}px)`;
}
function renderAt(t) { stage.look.exposure = 1.2; stage.render(t, pose, { ghost: .10, back: 1 / 45 }); hud(t); }
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
