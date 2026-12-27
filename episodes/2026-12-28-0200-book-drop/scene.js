// SCENE: "Book Drop". A man in a scarf must return a huge book before the box shuts at 12:00. Night, outside a small library.
// 0-1.0 face + hook · 1.0-1.7 sprint · 1.75 ram (too thick) · 2.1 ram two · 2.5-3.3 run-up + jump · 3.3 ker-chunk (11:59:59) · 3.5 clock 12:00:00 · 4.3 title · 8.0 loop
const stage = new Stage($('c')), scene = stage.scene, LAMPS = [];
mood({}); nightSky(scene);
const TM = 4.3, TBACK = 8.0, PI = Math.PI, TC = 3.3;
const BX = .9, BZ = -1.6, FZ = BZ + .4;                       // box centre, front face z = -1.2
const A0 = [-1.6, .9];                                          // start spot

streetLamp(scene, LAMPS, 3.6, -.6, PI / 2); streetLamp(scene, LAMPS, -3.9, -.6, -PI / 2);

// ---------------------------------------------------------------- textures
const brickW = wallTex('brick', '#6a3c44', '#a89a98');
const paving = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#7e7a98'); speckle(g, 0, 0, 256, 256, 5000, .22, .16, 2); for (let i = 0; i < 4; i++) { rect(g, i * 64, 0, 3, 256, 'rgba(20,14,34,.7)'); rect(g, 0, i * 64, 256, 3, 'rgba(20,14,34,.7)'); } });
const doorT = tex(128, 256, (g) => { rect(g, 0, 0, 128, 256, '#4a2c20'); rect(g, 14, 14, 100, 90, '#1c2a4a'); rect(g, 14, 120, 100, 120, '#5a3828'); words(g, 'CLOSED', 64, 160, 18, '#ffe9b0', { max: 90 }); speckle(g, 0, 0, 128, 256, 400, .08, .08, 1); });
const winT = tex(128, 128, (g) => { rect(g, 0, 0, 128, 128, '#14203c'); for (let i = 0; i < 4; i++) rect(g, 6 + i * 30, 6, 24, 116, '#1e3158'); rect(g, 0, 60, 128, 4, '#0c1224'); });
const bookT = tex(128, 128, (g) => { rect(g, 0, 0, 128, 128, '#b02a2a'); rect(g, 8, 8, 112, 112, '#c43a34'); rect(g, 12, 12, 104, 104, 'rgba(0,0,0,0)'); g.strokeStyle = '#ffd24a'; g.lineWidth = 4; g.strokeRect(10, 10, 108, 108); words(g, 'HUGE', 64, 44, 26, '#ffd24a', { max: 90 }); words(g, 'BOOK', 64, 82, 26, '#ffd24a', { max: 90 }); });
const signT = (sec, done) => tex(256, 96, (g) => { rect(g, 0, 0, 256, 96, done ? '#12301e' : '#1a0c0c'); words(g, done ? '11:59:59.8' : '11:59:' + sec, 128, 56, done ? 32 : 36, done ? '#7dff9a' : '#ff5a4a', { max: 230 }); words(g, done ? 'BOOK IN! 0.2s LEFT' : 'BOX SHUTS 12:00', 128, 18, 13, '#ffffff', { max: 220 }); });
const SIGNS = { 56: signT(56), 57: signT(57), 58: signT(58), 59: signT(59), 0: signT(0, true) };
const faceT = tex(256, 64, (g) => { rect(g, 0, 0, 256, 64, '#1c3f8a'); words(g, 'BOOK RETURNS', 128, 34, 24, '#ffffff', { max: 230 }); });
const lampT = (on) => tex(128, 48, (g) => { rect(g, 0, 0, 128, 48, on ? '#1a8a3c' : '#2a2a30'); words(g, 'RETURNED', 64, 26, 16, on ? '#eaffea' : '#555560', { max: 116 }); });

// ---------------------------------------------------------------- the street and the library
const flat = (b, x0, z0, x1, z1, y, s = 1.4) => b.quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], Math.ceil((x1 - x0) / s), Math.ceil((z1 - z0) / s));
const ground = flat(new Build(), -9, -2.5, 10, 9, 0).mesh(wetMat(stage, paving, { metres: 4, wet: .55 }), scene, { lamps: LAMPS, amb: .95 }); stage.dry.push(ground);
new Build().quad([-9, 0, -2.5], [10, 0, -2.5], [10, 6.5, -2.5], [-9, 6.5, -2.5], 10, 3, [0, 0, 7, 2.4]).mesh(mat({ map: brickW }), scene, { lamps: LAMPS });
new Build().ink('#2a2230').box(5, .3, .5, 1.0, 3.0, -2.35).mesh(mat({ tint: '#2a2230' }), scene, { lamps: LAMPS });   // ledge
new Build().quad([-2.8, 0, -2.45], [-1.6, 0, -2.45], [-1.6, 2.3, -2.45], [-2.8, 2.3, -2.45], 1, 1).mesh(mat({ map: doorT, glow: .1 }), scene, { lamps: LAMPS });
for (const x of [-4.8, 4.0]) new Build().quad([x - .9, 1.1, -2.45], [x + .9, 1.1, -2.45], [x + .9, 2.5, -2.45], [x - .9, 2.5, -2.45], 1, 1).mesh(mat({ map: winT, glow: .3 }), scene, { lamps: LAMPS });
new Build().ink('#5a3a28').box(8, .3, .6, 1, .15, -2.2).mesh(mat({ tint: '#5a3a28' }), scene, { lamps: LAMPS });  // step

// ---------------------------------------------------------------- the book box (moves a little when hit)
const bx = group(scene, BX, 0, BZ);
new Build().ink('#2a58b8').box(1.1, 1.4, .8, 0, .7, 0).mesh(mat({ tint: '#2a58b8' }), bx);
new Build().ink('#1a3c80').box(1.2, .1, .9, 0, 1.45, 0).box(1.2, .12, .9, 0, .06, 0).mesh(mat({ tint: '#1a3c80' }), bx);
new Build().quad([-.5, 1.2, .405], [.5, 1.2, .405], [.5, 1.38, .405], [-.5, 1.38, .405], 1, 1).mesh(mat({ map: faceT, glow: .5 }), bx);
new Build().ink('#05050a').box(.78, .12, .06, 0, .98, .4).mesh(mat({ tint: '#05050a' }), bx);                 // the slot
new Build().ink('#d8dce8').box(.86, .03, .08, 0, 1.06, .41).box(.86, .03, .08, 0, .90, .41).mesh(mat({ tint: '#d8dce8', env: .3 }), bx);
const LAMPOFF = new Build().quad([-.35, .52, .405], [.35, .52, .405], [.35, .74, .405], [-.35, .74, .405], 1, 1).mesh(mat({ map: lampT(0), glow: .3 }), bx);
const LAMPON = new Build().quad([-.35, .52, .408], [.35, .52, .408], [.35, .74, .408], [-.35, .74, .408], 1, 1).mesh(mat({ map: lampT(1), glow: 1.3 }), bx);
const sign = group(scene, BX, 2.15, -2.38);
new Build().ink('#101010').box(1.9, .74, .06, 0, 0, 0).mesh(mat({ tint: '#101010' }), sign);
const SG = {}; for (const k in SIGNS) SG[k] = new Build().quad([-.9, -.34, .04], [.9, -.34, .04], [.9, .34, .04], [-.9, .34, .04], 1, 1).mesh(mat({ map: SIGNS[k], glow: 1.1 }), sign);

// ---------------------------------------------------------------- the man, the scarf and the book
const man = person({ moods: ['calm', 'focus', 'grit', 'smug', 'shock'], head: 1.15, style: 'short', hair: '#2a1c14', skin: '#d8a078', stubble: true, top: '#6a4a38', topTex: CLOTH, pants: '#2a3048', shoes: '#1c1c24', build: 1.2 }, scene);
new Build().ink('#d8a078').tube(.07, .07, .16).mesh(mat({ tint: '#d8a078' }), group(man.torso, 0, .5, 0));
new Build().ink('#f2c230').box(.28, .08, .19, 0, .46, 0).mesh(mat({ tint: '#f2c230' }), man.torso);
new Build().ink('#f2c230').box(.07, .3, .03, .1, .34, .11).mesh(mat({ tint: '#f2c230' }), man.torso);
const book = group(scene, 0, -9, 0), bookIn = group(book);
new Build().ink('#a82828').box(.64, .3, .5, 0, 0, 0).mesh(mat({ tint: '#b02a2a' }), bookIn);
new Build().ink('#f0e6cc').box(.6, .25, .504, 0, 0, 0).mesh(mat({ tint: '#f0e6cc' }), bookIn);
new Build().quad([-.3, .152, -.24], [.3, .152, -.24], [.3, .152, .24], [-.3, .152, .24], 1, 1).mesh(mat({ map: bookT }), bookIn);
const fx = new Sprites(300, scene);
const _w = new V3();
function reachTo(p, side, wx, wy, wz, pole = [0, -1, -.3]) { p.g.updateMatrixWorld(true); _w.set(wx, wy, wz); p.torso.worldToLocal(_w); p.reach(side, _w.x, _w.y, _w.z, pole); }

// ---------------------------------------------------------------- HUD
$('stars').style.visibility = 'hidden';
makeTitle($('title'), SPEC.title); $('sub').textContent = SPEC.sub; $('sub').style.cssText += ';color:#fff;font:400 74px/1 \'Archivo Black\';background:rgba(10,8,30,.88);padding:16px 0;left:60px;width:960px'; fitText($('sub'), 900);
const hook = document.createElement('div'); hook.style.cssText = "left:0;width:1080px;top:150px;text-align:center;font:400 118px/1 'Archivo Black';color:#fff;-webkit-text-stroke:13px #12203a;paint-order:stroke fill;text-shadow:0 10px 0 #12203a";
hook.innerHTML = 'BOOK DUE<div style="font-size:118px;color:#ffe23e;margin-top:8px">TODAY</div><div style="font-size:78px;color:#fff;margin-top:16px;-webkit-text-stroke:13px #b01428;paint-order:stroke fill;text-shadow:0 8px 0 #b01428">BOX SHUTS AT 12:00</div>'; $('hud').append(hook);
const pop = document.createElement('div'); pop.style.cssText = "left:0;width:1080px;top:1500px;text-align:center;font:400 96px/1 'Archivo Black';color:#ffe23e;-webkit-text-stroke:11px #12203a;paint-order:stroke fill;visibility:hidden"; $('hud').append(pop);
const flash = document.createElement('div'); flash.style.cssText = "left:0;top:0;width:1080px;height:1920px;background:#fff;opacity:0;pointer-events:none"; $('hud').append(flash);
const POPS = [[1.05, 1.65, 'GO GO GO!', '#ffe23e'], [1.78, 2.4, 'TOO THICK!', '#ff9a5a'], [2.55, 3.25, 'TAKE A RUN-UP!', '#8ac8ff']];

// ---------------------------------------------------------------- timeline
const secAt = (s) => s < .5 ? 56 : s < 1.5 ? 57 : s < 2.5 ? 58 : s < TC ? 59 : 0;
const loc = (yaw, dx, dz) => [dx * Math.cos(yaw) + dz * Math.sin(yaw), -dx * Math.sin(yaw) + dz * Math.cos(yaw)];
function pose(t) {
  const s = t >= TBACK ? 0 : t, face = s < 1.0;
  for (let i = 0; i < ND; i++) flashLight(i, 0, -99, 0, 1, 0, 0, 0);
  for (let i = 0; i < NL; i++) G.uLC.value[i].set(0, 0, 0);
  const CZ = -.45;
  const mx = kf(s, [[0, A0[0]], [1.0, A0[0]], [1.7, BX, 'in'], [3.4, BX]]);
  let mz = kf(s, [[0, A0[1]], [1.0, A0[1]], [1.7, CZ, 'in'], [1.95, .08], [2.1, CZ, 'in'], [2.4, .25], [2.6, .55], [2.85, .55], [3.3, CZ, 'in'], [3.45, -.42], [3.8, -.25]]);
  const hop = s > 2.9 && s < 3.4 ? .5 * Math.sin(PI * clamp((s - 2.9) / .5)) : 0;
  const yaw = kf(s, [[0, .25], [.95, .25], [1.3, 2.5], [1.7, PI], [3.4, PI], [3.8, .35]]);
  man.g.position.set(mx, hop, mz); man.g.rotation.y = yaw; lampsNear(LAMPS, mx, mz);
  const cheer = s > 3.4 && s < TM + 1.0;
  const run = (s > 1.0 && s < 1.72) || (s > 2.62 && s < 2.95);
  man.setMood(face ? 'grit' : s < 3.4 ? (s < 1.7 ? 'grit' : s < 2.5 ? 'shock' : 'focus') : s < 4.0 ? 'shock' : 'smug');
  if (cheer) { POSE.cheer(man, (s - 3.4) * 1.0, 0); man.hips.position.y = .92 + (s < 4.4 ? .1 * Math.abs(Math.sin((s - 3.4) * 9)) : 0); man.torso.rotation.set(-.08, 0, 0); man.head.rotation.set(-.08, 0, 0); }
  else if (run) { POSE.walk(man, s * 1.3, 0, 1.8); man.torso.rotation.x = .3; }
  else { POSE.idle(man, s * 2, 1); man.hips.position.y = .92; man.torso.rotation.set(.18 + .08 * Math.sin(s * 3), 0, 0); man.head.rotation.set(-.1, face ? 0 : 0, 0); }
  // book: chest-up at the start, flat on the run, at the slot when ramming
  const inBox = s >= TC;
  const push = kf(s, [[1.6, 0], [1.7, .0], [1.78, .05], [1.95, 0], [2.08, .0], [2.12, .06], [2.35, 0], [3.2, 0], [TC, .0]]);
  const up = 1 - smooth(1.0, 1.35, s);                              // 1 = upright cover to the camera
  const by = lerp(1.02, 1.12, up) + (s > 2.6 && s < 3.0 ? .0 : 0), bzl = lerp(.62, .42, up) + push;
  const [bdx, bdz] = loc(yaw, 0, bzl);
  book.position.set(mx + bdx, by + hop, mz + bdz); book.rotation.set(0, yaw - PI, 0); bookIn.rotation.set(up * (PI / 2) * -1 + (up > 0 ? 0 : 0), 0, 0);
  bookIn.rotation.order = 'ZXY'; bookIn.rotation.x = up * -(PI / 2); bookIn.rotation.y = PI;
  book.visible = !cheer && !inBox || (s < TC) ;
  if (s >= TC) book.visible = false;
  if (!cheer) { const [lx, lz] = loc(yaw, -.34, bzl - .02), [rx, rz] = loc(yaw, .34, bzl - .02); reachTo(man, 'L', mx + lx, by + hop - .02, mz + lz, [-.5, -1, .2]); reachTo(man, 'R', mx + rx, by + hop - .02, mz + rz, [.5, -1, .2]); }
  // box
  const hit = (t0, a) => a * ring(s, t0, 18, 5) * (s < t0 ? 0 : 1);
  bx.position.set(BX + hit(1.72, .04) + hit(2.1, .05) + hit(TC, .07), 0, BZ + hit(TC, -.05));
  bx.rotation.z = hit(2.1, .02) + hit(TC, -.03);
  LAMPON.visible = s >= TC + .02; LAMPOFF.visible = !LAMPON.visible;
  for (const k in SG) SG[k].visible = (+k === secAt(s));
  // fx
  fx.begin();
  for (const t0 of [1.72, 2.1]) if (s > t0 && s < t0 + .4) { const a = 1 - (s - t0) / .4; for (let i = 0; i < 5; i++) fx.put(0, BX - .3 + i * .15, .15, FZ + .25, .22 + .3 * (s - t0), .8, .8, .9, .35 * a, { vel: [(i - 2) * .4, .4, .5] }); }
  if (s > TC && s < TC + .6) { const a = 1 - (s - TC) / .6; for (let i = 0; i < 14; i++) { const ang = i * 1.7, r = (s - TC) * 2.2; fx.put(3, BX + Math.cos(ang) * r * .8, 1.0 + Math.sin(ang) * r * .5, FZ + .15, .07, 1, .9, .4, a, { add: 1, vel: [Math.cos(ang) * 2, Math.sin(ang) * 1.5, .5] }); } }
  if (s > 3.4 && s < 4.0) { const a = 1 - (s - 3.5) / .6; for (let i = 0; i < 10; i++) { const ang = i * 2.3 + .4, r = .5 + (s - 3.5) * 1.5; fx.put(3, BX + Math.cos(ang) * r, 2.1 + Math.sin(ang) * r * .5, -2.2, .08, .5, 1, .6, a, { add: 1, vel: [Math.cos(ang), .6, 0] }); } }
  fx.end();
  // camera
  const C = stage.cam; let P, L, fov;
  const fcam = (u) => [[A0[0] + .5, 1.6, A0[1] + lerp(2.1, 1.8, u)], [A0[0] + .1, 1.5, A0[1]]];
  if (face) { [P, L] = fcam(s); fov = 36; }
  else {
    const a = smooth(1.0, 1.7, s), [fp, fl] = fcam(1);
    const c1 = [lerp(-1.4, -1.0, smooth(1.7, 3.0, s)), 1.45, lerp(3.6, 3.2, smooth(1.7, 3.0, s))];
    P = [lerp(fp[0], c1[0], a), lerp(fp[1], c1[1], a), lerp(fp[2], c1[2], a)]; L = [lerp(fl[0], .6, a), lerp(fl[1], 1.4, a), lerp(fl[2], -.9, a)]; fov = lerp(36, 48, a);
    const d = smooth(2.95, 3.35, s), e = smooth(3.45, 3.9, s);
    P = [lerp(P[0], -.6, d), lerp(P[1], 1.4, d), lerp(P[2], 3.0, d)]; L = [lerp(L[0], .75, d), lerp(L[1], 1.35, d), lerp(L[2], -1.1, d)]; fov = lerp(fov, 46, d);
    P = [lerp(P[0], .9, e), lerp(P[1], 1.95, e), lerp(P[2], 1.55, e)]; L = [lerp(L[0], .9, e), lerp(L[1], 2.0, e), lerp(L[2], -1.0, e)]; fov = lerp(fov, 42, e);
  }
  const sh = (s > TC && s < TC + .25) ? .03 * Math.sin(s * 90) : 0;
  C.position.set(P[0] + .008 * wob(s, 3, 5, 7) + sh, P[1] + .006 * wob(s, 4, 6, 9), P[2]);
  _w.set(...L); C.up.set(0, 1, 0); C.lookAt(_w); C.rotateZ(.006 * Math.sin(s * 1.3)); C.fov = fov; C.updateProjectionMatrix();
}
function hud(t) {
  $('radar').style.display = 'none'; $('prompt').style.visibility = 'hidden';
  const s = t >= TBACK ? 0 : t, face = s < 1.0;
  hook.style.visibility = face ? 'visible' : 'hidden';
  let shown = false; for (const [a, b, txt, col] of POPS) if (s >= a && s < b && !face) { pop.textContent = txt; pop.style.color = col; fitText(pop, 960); pop.style.transform = `rotate(${txt === 'RETURNED!' ? 4 : -3}deg) scale(${(1.4 - .4 * EASE.out(clamp((s - a) / .1))).toFixed(3)})`; shown = true; }
  pop.style.visibility = shown ? 'visible' : 'hidden';
  flash.style.opacity = s >= TC && s < TC + .08 ? (.5 * (1 - (s - TC) / .08)).toFixed(3) : 0;
  const T = $('title'), b = t - TM; T.style.visibility = b >= 0 && t < TBACK ? 'visible' : 'hidden'; const k = b < .20 ? lerp(1.12, .95, EASE.in(clamp(b / .14))) : 1 + .05 * Math.exp(-(b - .2) * 9) * Math.cos((b - .2) * 24); T.style.transform = `scale(${k.toFixed(4)})`; T.style.opacity = clamp(b / .08) * (1 - clamp((t - (TBACK - .2)) / .15));
  const S = $('sub'), d = t - TM - .1; S.style.visibility = d >= 0 && t < TBACK ? 'visible' : 'hidden'; S.style.opacity = clamp(d / .1) * (1 - clamp((t - (TBACK - .2)) / .15)); S.style.transform = `translateY(${(18 * Math.exp(-Math.max(0, d) * 14)).toFixed(1)}px)`;
}
function renderAt(t) { stage.look.exposure = 1.25; stage.render(t, pose, { ghost: .10, back: 1 / 45 }); hud(t); }
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
