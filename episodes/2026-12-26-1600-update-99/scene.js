// SCENE: "Update 99%". A man in a hotel bathrobe, laptop stuck at 99% for 40 minutes, meeting in 5 seconds. Hotel room at night.
// 0-1.2 face close-up + hook · 1.2-2.0 strokes the lid · 2.0-3.0 fans it with a menu card · 3.0-3.9 bows, hands pressed · 3.95 100%! cheer
// 4.5 RESTARTING, bar drops to 1% · 5.0 MISSION FAILED "RESTARTED AT 1%" · 8.0 same face (loop)
const stage = new Stage($('c')), scene = stage.scene;
mood({ sky: [.30, .24, .34], ground: [.34, .28, .30], key: [1.0, .82, .60], keyDir: [-.35, .75, .55], fog: [.20, .15, .24], fogRange: [30, 100], fill: [.62, .56, .64] });

const TM = 5.0, TBACK = 8.0, T0 = 1.2, PI = Math.PI;
const MX = -.85, MZ = -1.2;                                 // man's spot, left of the desk
const DX0 = -.55, DX1 = 1.35, DZ0 = -2.05, DZ1 = -1.2, DH = .76;   // desk
const LX = .35, LZ = -1.62;                                  // laptop base centre
const quadN = (a, b, c, d, nu, nv, uv) => new Build().quad(a, b, c, d, nu, nv, uv);

// ------------------------------------------------------------ textures
const carpetT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#3a4a5a'); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2 === 0) rect(g, i * 32 + 6, j * 32 + 6, 20, 20, '#4a5c6e'); speckle(g, 0, 0, 256, 256, 1600, .08, .08, 2); grime(g, 0, 0, 256, 256, 24, .12); }, { aniso: 8 });
const wallT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#a8606a'); for (let i = 0; i < 8; i++) { rect(g, i * 32, 0, 14, 256, '#b8707a'); rect(g, i * 32 + 14, 0, 2, 256, '#8a4854'); } rect(g, 0, 226, 256, 30, '#6a3a40'); rect(g, 0, 222, 256, 5, '#e8d8b8'); speckle(g, 0, 0, 256, 256, 500, .05, .05, 2); });
const woodT = tex(128, 128, (g) => { rect(g, 0, 0, 128, 128, '#7a5030'); for (let i = 0; i < 9; i++) rect(g, 0, i * 14 + 3, 128, 2, '#664226'); speckle(g, 0, 0, 128, 128, 300, .06, .06, 1); });
const quiltT = tex(128, 128, (g) => { rect(g, 0, 0, 128, 128, '#f2ece0'); for (let i = 0; i < 4; i++) rect(g, 0, i * 32 + 14, 128, 5, '#c8b890'); speckle(g, 0, 0, 128, 128, 200, .06, .06, 1); });
const cityT = tex(128, 128, (g) => { rect(g, 0, 0, 128, 128, '#10162e'); for (let i = 0; i < 9; i++) { const w = 10 + (i * 7) % 12, h = 30 + (i * 29) % 70, x = i * 14; rect(g, x, 128 - h, w, h, '#1a2040'); for (let k = 0; k < 14; k++) { const wx = x + 2 + (k * 5) % (w - 3), wy = 128 - h + 4 + (k * 11) % (h - 6); rect(g, wx, wy, 2, 2, k % 3 ? '#ffd870' : '#8ac0ff'); } } });
const progT = (kind) => tex(160, 110, (g) => {
  const bad = kind === 'one', rst = kind === 'rst', done = kind === 'done';
  rect(g, 0, 0, 160, 110, rst ? '#05060c' : done ? '#103a28' : '#0c3a8a');
  if (rst) { words(g, 'RESTARTING', 80, 52, 17, '#ffffff', { max: 140 }); for (let i = 0; i < 5; i++) g.fillStyle = i % 2 ? '#8ab0ff' : '#ffffff', g.fillRect(52 + i * 14, 74, 8, 8); return; }
  words(g, done ? 'ALL DONE' : 'UPDATING', 80, 26, 16, '#ffffff', { max: 140 });
  rect(g, 18, 52, 124, 18, '#ffffff'); rect(g, 21, 55, 118, 12, '#0a2a66');
  const pc = done ? 100 : bad ? 1 : 99; rect(g, 21, 55, Math.max(3, 118 * pc / 100), 12, done ? '#5adf70' : bad ? '#ff6a5a' : '#8ac8ff');
  words(g, pc + '%', 80, 90, 16, '#ffffff', { max: 120 });
});
const scr = { upd: progT('upd'), done: progT('done'), rst: progT('rst'), one: progT('one') };

// ------------------------------------------------------------ the room
quadN([-3.4, 0, 8], [3.6, 0, 8], [3.6, 0, -2.2], [-3.4, 0, -2.2], 10, 10, [0, 0, 3, 3]).mesh(mat({ map: carpetT }), scene);
quadN([-3.4, 0, -2.2], [3.6, 0, -2.2], [3.6, 9, -2.2], [-3.4, 9, -2.2], 6, 4, [0, 0, 4, 2.6]).mesh(mat({ map: wallT }), scene);
quadN([-3.4, 0, 8], [-3.4, 0, -2.2], [-3.4, 9, -2.2], [-3.4, 9, 8], 10, 4, [0, 0, 6, 2.6]).mesh(mat({ map: wallT }), scene);
// window with the night city
new Build().ink('#10162e').box(1.5, 1.2, .04, 2.3, 1.9, -2.17).mesh(mat({ map: cityT, glow: .8 }), scene);
new Build().ink('#f4ecd8').box(1.62, .07, .08, 2.3, 2.54, -2.15).box(1.62, .07, .08, 2.3, 1.26, -2.15).box(.07, 1.3, .08, 1.52, 1.9, -2.15).box(.07, 1.3, .08, 3.08, 1.9, -2.15).box(.05, 1.2, .06, 2.3, 1.9, -2.15).mesh(mat({ tint: '#f4ecd8' }), scene);
// bed, left
new Build().ink('#6a4a2a').box(1.7, .3, 2.2, -2.5, .2, -1.0).mesh(mat({ map: woodT }), scene);
new Build().ink('#f2ece0').box(1.62, .24, 2.1, -2.5, .46, -1.0).mesh(mat({ map: quiltT }), scene);
new Build().ink('#ffffff').box(.7, .16, .4, -2.9, .66, -1.85).box(.7, .16, .4, -2.1, .66, -1.85).mesh(mat({ tint: '#ffffff' }), scene);
// the desk, chair, lamp
const dcx = (DX0 + DX1) / 2, dcz = (DZ0 + DZ1) / 2;
new Build().ink('#7a5030').box(DX1 - DX0, .05, DZ1 - DZ0, dcx, DH, dcz).mesh(mat({ map: woodT }), scene);
for (const [lx, lz] of [[DX0 + .05, DZ1 - .05], [DX1 - .05, DZ1 - .05], [DX0 + .05, DZ0 + .05], [DX1 - .05, DZ0 + .05]]) new Build().ink('#5a3a22').box(.06, DH, .06, lx, DH / 2, lz).mesh(mat({ tint: '#6a4628' }), scene);
new Build().ink('#d8a040').tube(.07, .05, .02).mesh(mat({ tint: '#d8a040', env: .3 }), group(scene, 1.15, DH + .03, -1.8));
new Build().ink('#d8a040').box(.02, .32, .02, 1.15, DH + .2, -1.8).mesh(mat({ tint: '#d8a040' }), scene);
new Build().ink('#fff0c0').tube(.07, .14, .16).mesh(mat({ tint: '#fff0c0', glow: 1.2 }), group(scene, 1.15, DH + .42, -1.8));
// a tiny kettle and a mug (hotel desk clutter)
new Build().ink('#c8ccd8').tube(.08, .06, .18).mesh(mat({ tint: '#c8ccd8', env: .4 }), group(scene, .0, DH + .13, -1.85));
new Build().ink('#e8e0d0').tube(.04, .04, .09).mesh(mat({ tint: '#e8e0d0' }), group(scene, 1.0, DH + .08, -1.4));
// the laptop: base, lid, screens
const lap = group(scene, LX, DH + .035, LZ); lap.scale.setScalar(1.5);
new Build().ink('#2a2a34').box(.52, .03, .36, 0, 0, 0).mesh(mat({ tint: '#2a2a34' }), lap);
const lid = group(lap, 0, .015, -.17); lid.rotation.x = -.22;
new Build().ink('#c8ccd8').box(.5, .33, .02, 0, .165, -.012).mesh(mat({ tint: '#c8ccd8', env: .3 }), lid);
const SC = {}; for (const k of ['upd', 'done', 'rst', 'one']) SC[k] = new Build().quad([-.225, .02, .0], [.225, .02, .0], [.225, .31, .0], [-.225, .31, .0], 1, 1).mesh(mat({ map: scr[k], glow: 1.0 }), lid);
// the chair behind the desk
new Build().ink('#2a4a6a').box(.5, .06, .5, 2.1, .46, -1.2).box(.06, .6, .5, 2.33, .78, -1.2).mesh(mat({ tint: '#2a4a6a' }), scene);
for (const [lx, lz] of [[-.2, -.2], [.2, -.2], [-.2, .2], [.2, .2]]) new Build().ink('#202030').box(.05, .44, .05, 2.1 + lx, .22, -1.2 + lz).mesh(mat({ tint: '#202030' }), scene);

// ------------------------------------------------------------ the man and the menu card
const man = person({ moods: ['calm', 'focus', 'grit', 'smug', 'shock'], head: 1.15, style: 'short', hair: '#2a1c14', skin: '#d8a078', stubble: true, top: '#9cc0e4', topTex: CLOTH, pants: '#9cc0e4', shoes: '#d8a878', build: 1.25 }, scene);
new Build().ink('#2a3a6a').box(.37, .06, .27, 0, .13, 0).mesh(mat({ tint: '#2a3a6a' }), man.torso);
new Build().ink('#2a3a6a').box(.05, .34, .02, -.06, .36, .12).box(.05, .34, .02, .06, .36, .12).mesh(mat({ tint: '#e8f0fa' }), man.torso);
const card = group(scene, 0, -9, 0); card.scale.setScalar(1.8);
new Build().ink('#c8302a').box(.2, .28, .012, 0, 0, 0).mesh(mat({ tint: '#c8302a' }), card);
new Build().ink('#f4ecd8').box(.15, .02, .014, 0, .06, 0).box(.15, .02, .014, 0, 0, 0).box(.15, .02, .014, 0, -.06, 0).mesh(mat({ tint: '#f4ecd8' }), card);
const fx = new Sprites(300, scene);
const _w = new V3();
function reachTo(p, side, wx, wy, wz, pole = [0, -1, -.3]) { p.g.updateMatrixWorld(true); _w.set(wx, wy, wz); p.torso.worldToLocal(_w); p.reach(side, _w.x, _w.y, _w.z, pole); }

// ------------------------------------------------------------ HUD
$('stars').style.visibility = 'hidden';
makeTitle($('title'), SPEC.title); $('sub').textContent = SPEC.sub; $('sub').style.cssText += ';color:#fff;font:400 74px/1 \'Archivo Black\';background:rgba(10,8,30,.88);padding:16px 0;left:60px;width:960px'; fitText($('sub'), 900);
const hook = document.createElement('div'); hook.style.cssText = "left:0;width:1080px;top:110px;text-align:center;font:400 118px/1 'Archivo Black';color:#fff;-webkit-text-stroke:13px #12203a;paint-order:stroke fill;text-shadow:0 10px 0 #12203a";
hook.innerHTML = '99% FOR<div style="font-size:118px;color:#ffe23e;margin-top:8px">40 MINUTES</div><div style="font-size:86px;color:#fff;margin-top:16px;-webkit-text-stroke:13px #b01428;paint-order:stroke fill;text-shadow:0 8px 0 #b01428">MEETING IN 0:05</div>'; $('hud').append(hook);
const meter = document.createElement('div'); meter.style.cssText = "left:30px;width:520px;background:rgba(10,8,30,.72);border-radius:14px;padding:14px 20px 18px;text-align:center;top:260px";
meter.innerHTML = '<div style="font:400 44px/1 \'Archivo Black\';color:#fff;-webkit-text-stroke:6px #12203a;paint-order:stroke fill">SYSTEM UPDATE</div><div style="margin:14px 0 8px;height:46px;background:#fff;padding:5px;border-radius:6px"><div id="fill" style="height:100%;width:99%;background:#ffe23e"></div></div><div style="display:flex;justify-content:space-between;align-items:center"><div id="pc" style="font:400 56px/1 \'Archivo Black\';color:#ffe23e;-webkit-text-stroke:7px #12203a;paint-order:stroke fill">99%</div><div id="mt" style="font:400 40px/1 \'Archivo Black\';color:#fff;-webkit-text-stroke:6px #12203a;paint-order:stroke fill">MEETING 0:05</div></div>'; $('hud').append(meter);
const FILL = meter.querySelector('#fill'), PC = meter.querySelector('#pc'), MT = meter.querySelector('#mt');
const pop = document.createElement('div'); pop.style.cssText = "left:0;width:1080px;top:1500px;text-align:center;font:400 96px/1 'Archivo Black';color:#ffe23e;-webkit-text-stroke:11px #12203a;paint-order:stroke fill;visibility:hidden"; $('hud').append(pop);
const flash = document.createElement('div'); flash.style.cssText = "left:0;top:0;width:1080px;height:1920px;background:#fff;opacity:0;pointer-events:none"; $('hud').append(flash);
const POPS = [[1.3, 1.95, 'PLEASE...', '#ffe23e'], [2.05, 3.0, 'FAN IT!', '#8ac8ff'], [3.05, 3.85, 'PRETTY PLEASE?!', '#ff9a5a'], [3.95, 4.5, '100%!!!', '#c8ff5a'], [4.5, 5.0, 'RESTARTING...', '#fff']];

// ------------------------------------------------------------ timeline (everything is a function of s)
const pct = (s) => s < 3.95 ? 99 : s < 4.5 ? 100 : 1;
const scrAt = (s) => s < 3.95 ? 'upd' : s < 4.5 ? 'done' : s < 5.0 ? 'rst' : 'one';
function pose(t) {
  const s = t >= TBACK ? 0 : t, face = s < T0;
  for (let i = 0; i < ND; i++) flashLight(i, 0, -99, 0, 1, 0, 0, 0);
  for (let i = 0; i < NL; i++) G.uLC.value[i].set(0, 0, 0);
  // man
  const sh = (s > 4.5 && s < 4.7) ? .02 * Math.sin(s * 90) : 0;
  const stepIn = kf(s, [[0, 0], [1.2, 0], [1.6, .28], [3.0, .28], [3.3, 0], [3.95, 0], [4.2, 0]]);       // leans toward desk
  man.g.position.set(MX + stepIn + sh, 0, MZ);
  const yaw = kf(s, [[0, .2], [T0, 1.1], [3.9, 1.15], [4.5, .75], [4.8, .4]]);
  man.g.rotation.y = yaw;
  const moodN = s < .9 ? 'grit' : s < 3.95 ? 'focus' : s < 4.5 ? 'smug' : 'shock';
  man.setMood(face ? (s < .8 ? 'grit' : 'focus') : moodN);
  let cheer = s > 3.95 && s < 4.5, bow = kf(s, [[0, 0], [3.0, 0], [3.2, .95], [3.4, .15], [3.62, 1.0], [3.85, .0]]);
  if (cheer) { POSE.cheer(man, (s - 3.95) * 1.0, 0); man.torso.rotation.set(-.1, 0, 0); }
  else { POSE.idle(man, s * 2, 1); man.hips.position.y = .92; man.torso.rotation.set(.18 + .08 * Math.sin(s * 3) + .95 * bow + (s > 1.2 && s < 3.0 ? .12 : 0), face ? 0 : 0, 0); man.head.rotation.set(face ? -.04 : -.25 + .15 * bow, face ? (s < .7 ? 0 : -.5 * smooth(.7, 1.15, s)) : -.35, 0); }
  if (s > 4.5) { man.torso.rotation.set(.35 * smooth(4.5, 4.9, s), 0, 0); man.head.rotation.set(.3 * smooth(4.5, 4.9, s), 0, 0); for (const k of ['L', 'R']) { man.arm[k].sh.rotation.set(.1, 0, man.arm[k].s * .15); man.arm[k].el.rotation.set(-.3, 0, 0); } }
  const lidTop = DH + .035 + (.015 + .33) * 1.5;
  if (!cheer && s <= 4.5) {
    if (s < 1.2) { for (const k of ['L', 'R']) { man.arm[k].sh.rotation.set(-.15, 0, man.arm[k].s * .2); man.arm[k].el.rotation.set(-1.3, 0, 0); } }   // face: hands bunched at chest
    else if (s < 2.0) { const k = (s - 1.3) / .7, sx = LX + .22 * Math.sin(k * 9); reachTo(man, 'R', sx, lidTop + .02, LZ - .12 + .06 * Math.sin(k * 9)); reachTo(man, 'L', LX - .32, DH + .12, LZ + .12); }
    else if (s < 3.0) { const k = s - 2.0, sx = LX - .12 + .22 * Math.sin(k * 24); reachTo(man, 'R', sx, DH + .5, LZ + .34, [0, -1, .4]); reachTo(man, 'L', LX - .32, DH + .12, LZ + .12);
      card.position.set(sx, DH + .5, LZ + .34); card.rotation.set(-.4, 0, .6 * Math.sin(k * 24)); }
    else if (s < 3.95) { const cy = 1.15 - .22 * bow; reachTo(man, 'R', MX + .35 + stepIn * .0 + .05, cy, MZ + .45, [.3, -1, .3]); reachTo(man, 'L', MX + .5, cy, MZ + .45, [-.3, -1, .3]); }
  }
  if (!(s >= 2.0 && s < 3.0)) card.position.set(0, -9, 0);
  // fx
  fx.begin();
  if (s > 2.1 && s < 3.0) { for (let i = 0; i < 4; i++) { const ph = (s * 6 + i * .31) % 1; fx.put(0, LX - .15 + ph * .5, DH + .45 - i * .06, LZ + .2, .12 + .08 * ph, .95, .95, 1, .35 * (1 - ph), { vel: [.8, .2, -.2] }); } }
  if (s > 3.95 && s < 4.5) { const a = 1 - (s - 3.95) / .55; for (let i = 0; i < 9; i++) { const ang = i * 2.4 + .5, r = .6 + (s - 3.95) * 1.2 + (i % 3) * .12; fx.put(3, MX + .4 + Math.cos(ang) * r * .8, 1.4 + Math.sin(ang * .7) * r * .7 + (s - 3.95) * .5, MZ + .2, .06, i % 2 ? 1 : .4, 1, i % 3 ? .5 : 1, a, { add: 1, vel: [Math.cos(ang) * .8, .5, 0] }); } }
  if (s > 4.5 && s < 5.0) { const a = 1 - (s - 4.5) / .5; for (let i = 0; i < 8; i++) fx.put(0, LX + (i - 4) * .07, DH + .5, LZ + .05, .12, .8, .85, 1, .35 * a, { vel: [(i - 4) * .3, .5, .3] }); }
  fx.end();
  for (const k in SC) SC[k].visible = (k === scrAt(s));
  // camera: close on face, wide, then push to the laptop
  const C = stage.cam; let P, L, fov;
  if (face) { const p = s / T0; P = [MX + .5, 1.64, MZ + lerp(1.6, 1.35, p)]; L = [MX + .1, 1.58, MZ]; fov = 36; }
  else { const a = smooth(T0, 1.75, s), u = smooth(4.2, 4.75, s);
    P = [lerp(MX + .5, -.2, a), lerp(1.64, 1.55, a), lerp(MZ + 1.35, 3.0, a)]; L = [lerp(MX + .1, -.2, a), lerp(1.58, 1.15, a), lerp(MZ, -1.5, a)]; fov = lerp(36, 46, a);
    P = [lerp(P[0], -.25, u), lerp(P[1], 1.45, u), lerp(P[2], 2.8, u)]; L = [lerp(L[0], -.27, u), lerp(L[1], 1.2, u), lerp(L[2], -1.5, u)]; fov = lerp(fov, 46, u); }
  C.position.set(P[0] + .008 * wob(s, 3, 5, 7) + (s > 4.5 && s < 4.7 ? .03 * Math.sin(s * 80) : 0), P[1] + .006 * wob(s, 4, 6, 9), P[2]);
  _w.set(...L); C.up.set(0, 1, 0); C.lookAt(_w); C.rotateZ(.006 * Math.sin(s * 1.3)); C.fov = fov; C.updateProjectionMatrix();
}
function hud(t) {
  $('radar').style.display = 'none'; $('prompt').style.visibility = 'hidden';
  const s = t >= TBACK ? 0 : t, face = s < T0;
  hook.style.visibility = face ? 'visible' : 'hidden';
  meter.style.visibility = (face || t >= TM) ? 'hidden' : 'visible';
  const p = pct(s); FILL.style.width = p + '%'; FILL.style.background = p === 100 ? '#5adf70' : p === 1 ? '#ff6a5a' : '#ffe23e'; PC.textContent = p + '%'; PC.style.color = p === 100 ? '#5adf70' : p === 1 ? '#ff6a5a' : '#ffe23e';
  const n = Math.max(0, Math.ceil(4.5 - s)); MT.textContent = n === 0 ? 'MEETING NOW!' : 'MEETING 0:0' + n; MT.style.color = n <= 1 ? '#ff6a5a' : '#fff';
  let shown = false; for (const [a, b, txt, col] of POPS) if (s >= a && s < b && !face) { pop.textContent = txt; pop.style.color = col; fitText(pop, 960); pop.style.transform = `rotate(${txt === '100%!!!' ? 4 : -3}deg) scale(${(1.4 - .4 * EASE.out(clamp((s - a) / .1))).toFixed(3)})`; shown = true; }
  pop.style.visibility = shown ? 'visible' : 'hidden';
  flash.style.opacity = s >= 4.5 && s < 4.6 ? (.85 * (1 - (s - 4.5) / .1)).toFixed(3) : 0;
  const T = $('title'), b = t - TM; T.style.visibility = b >= 0 && t < TBACK ? 'visible' : 'hidden'; const k = b < .20 ? lerp(1.12, .95, EASE.in(clamp(b / .14))) : 1 + .05 * Math.exp(-(b - .2) * 9) * Math.cos((b - .2) * 24); T.style.transform = `scale(${k.toFixed(4)})`; T.style.opacity = clamp(b / .08) * (1 - clamp((t - (TBACK - .2)) / .15));
  const S = $('sub'), d = t - TM - .1; S.style.visibility = d >= 0 && t < TBACK ? 'visible' : 'hidden'; S.style.opacity = clamp(d / .1) * (1 - clamp((t - (TBACK - .2)) / .15)); S.style.transform = `translateY(${(18 * Math.exp(-Math.max(0, d) * 14)).toFixed(1)}px)`;
}
function renderAt(t) { stage.look.exposure = 1.25; stage.render(t, pose, { ghost: .10, back: 1 / 45 }); hud(t); }
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
