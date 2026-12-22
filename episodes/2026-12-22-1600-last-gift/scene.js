// SCENE: "Last gift". Ruben (30s) in a toy shop, shop closes in 2 minutes. 0-1.3 face close-up + hook · 1.45-2.75 sprint · 2.8-3.5 grabs the giant bear (last one)
// 3.6-4.3 sprint to the pay window, shutter lowering · 4.3-4.6 slides bear onto the sill · 4.7 shutter crushes the bear and jams · 4.7-5.8 he tugs · 5.9 MISSION FAILED · 8.5 same face (loop).
const stage = new Stage($('c')), scene = stage.scene;
mood({ sky: [.92, .86, .78], ground: [.58, .52, .46], key: [1.0, .90, .76], keyDir: [-.3, .8, .6], fog: [.86, .80, .74], fogRange: [40, 140], fill: [.5, .5, .56] });

const T0 = 1.3, TM = 5.9, TBACK = 8.5, PI = Math.PI;
const MZ = -.4, WZ = -3.4, SZ = -1.5;            // Ruben's lane, back wall, shutter plane
const quadN = (a, b, c, d, nu, nv, uv) => new Build().quad(a, b, c, d, nu, nv, uv);

// ------------------------------------------------------------ textures
const floorT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#d8c6a4'); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) rect(g, i * 64, j * 64, 64, 64, '#7fb6a8'); speckle(g, 0, 0, 256, 256, 2500, .1, .1, 2); grime(g, 0, 0, 256, 256, 30, .12); }, { aniso: 8 });
const wallT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#f0d8a8'); rect(g, 0, 150, 256, 106, '#c8504a'); rect(g, 0, 146, 256, 8, '#f4ead8'); speckle(g, 0, 0, 256, 256, 600, .06, .06, 2); });
const shutT = tex(128, 128, (g) => { rect(g, 0, 0, 128, 128, '#9aa4ae'); for (let i = 0; i < 16; i++) { rect(g, 0, i * 8, 128, 6, '#b9c2cb'); rect(g, 0, i * 8 + 6, 128, 2, '#5c6670'); } speckle(g, 0, 0, 128, 128, 300, .1, .1, 1); });
const signT = tex(128, 64, (g) => { rect(g, 0, 0, 128, 64, '#f6f0e0'); rect(g, 0, 0, 128, 6, '#c82a2a'); words(g, 'CLOSED', 64, 40, 30, '#c82a2a', { max: 116 }); });
const sillT = tex(32, 32, (g) => { rect(g, 0, 0, 32, 32, '#a06a3a'); rect(g, 0, 8, 32, 2, '#7a4a28'); rect(g, 0, 20, 32, 2, '#7a4a28'); });
const furT = tex(32, 32, (g) => { rect(g, 0, 0, 32, 32, '#a8683a'); speckle(g, 0, 0, 32, 32, 90, .15, .15, 1); });
const clockT = tex(128, 128, (g) => { rect(g, 0, 0, 128, 128, '#f6f0e0'); rect(g, 6, 6, 116, 116, '#f6f0e0'); for (let i = 0; i < 12; i++) { const a = i * PI / 6; rect(g, 64 + 48 * Math.sin(a) - 3, 64 - 48 * Math.cos(a) - 3, 6, 6, '#222'); } rect(g, 62, 20, 4, 46, '#c82a2a'); rect(g, 62, 62, 34, 4, '#222'); });

// ------------------------------------------------------------ the toy shop
quadN([-14, 0, 12], [14, 0, 12], [14, 0, WZ], [-14, 0, WZ], 28, 14, [0, 0, 14, 7]).mesh(mat({ map: floorT }), scene);
quadN([-14, 0, WZ], [14, 0, WZ], [14, 8, WZ], [-14, 8, WZ], 28, 8, [0, 0, 7, 4]).mesh(mat({ map: wallT }), scene);
quadN([-14, 0, 12], [-14, 0, WZ], [-14, 8, WZ], [-14, 8, 12], 1, 1).mesh(mat({ map: wallT }), scene);
quadN([-.9, 2.5, WZ + .03], [.9, 2.5, WZ + .03], [.9, 4.3, WZ + .03], [-.9, 4.3, WZ + .03], 1, 1).mesh(mat({ map: clockT, glow: .5 }), scene);
// shelves with toy boxes along the back wall
const COL = ['#e8504a', '#4aa0e8', '#f0c43a', '#5ac878', '#b878e0', '#f08a3a'];
for (let r = 0; r < 3; r++) { new Build().ink('#8a5a30').box(15, .08, .5, 0, .55 + r * 1.0, WZ + .3).mesh(mat({ map: sillT }), scene);
  for (let i = 0; i < 22; i++) { const x = -9.5 + i * .95 + (r % 2) * .3, h = .3 + hash(i, r) * .3, c = COL[(i + r * 2) % 6]; if (Math.abs(x) < 1.3 && r === 2) continue; new Build().ink(c).box(.6, h, .38, x, .59 + r * 1.0 + h / 2, WZ + .3).mesh(mat({ tint: c }), scene); } }
// a Christmas tree with lights
new Build().ink('#2f8f4e').tube(1.0, .12, 1.2, 8, .5).tube(.8, .08, 1.0, 8, 1.3).tube(.6, .05, .9, 8, 2.1).mesh(mat({ tint: '#2f8f4e' }), group(scene, -3.8, 0, -2.4));
for (let i = 0; i < 9; i++) { const a = i * 2.4, h = .7 + i * .22, r = .85 - i * .08, c = COL[i % 6]; new Build().ink(c).box(.1, .1, .1, -3.8 + r * Math.cos(a), h, -2.4 + r * Math.sin(a)).mesh(mat({ tint: c, glow: 1 }), scene); }
// pay window: sill + counter, bear pedestal
new Build().ink('#a06a3a').box(2.9, 1.0, .9, 3.9, .5, -1.5).mesh(mat({ map: sillT }), scene);
new Build().ink('#a06a3a').box(.5, .9, .9, 6.0, .45, -1.5).mesh(mat({ map: sillT }), scene);
new Build().ink('#d8d0b8').box(.9, .5, .9, .9, .25, -1.25).mesh(mat({ tint: '#d8d0b8' }), scene);
// the shutter (bottom edge at group y), a hanging sign
const shutter = group(scene, 0, 3.2, SZ);
quadN([2.3, 0, 0], [5.4, 0, 0], [5.4, 2.6, 0], [2.3, 2.6, 0], 1, 1, [0, 0, 3, 3]).mesh(mat({ map: shutT, env: .1 }), shutter);
new Build().ink('#f0c020').box(3.1, .28, .2, 3.85, .02, .06).mesh(mat({ tint: '#f0c020', glow: .3 }), shutter);
for (let i = 0; i < 8; i++) new Build().ink('#222').box(.18, .29, .21, 2.55 + i * .4, .02, .06).mesh(mat({ tint: '#222' }), shutter);
const sign = group(shutter, 4.1, -.14, .14); sign.scale.set(1.3, 1.3, 1.3);
quadN([-.35, -.4, 0], [.35, -.4, 0], [.35, 0, 0], [-.35, 0, 0], 1, 1).mesh(mat({ map: signT }), sign); sign.visible = false;
// the bear (feet at group origin), about 1.4 m tall
const bear = group(scene, .9, .5, -1.25);
const bearTint = '#a8683a';
new Build().ink(bearTint).at(0, .55, 0).ball(.42, .5, .34).at(0, 1.13, .02).ball(.3, .27, .27).at(-.24, 1.37, 0).ball(.1, .1, .06).at(.24, 1.37, 0).ball(.1, .1, .06)
  .at(-.38, .7, .14).ball(.12, .24, .12).at(.38, .7, .14).ball(.12, .24, .12).at(-.2, .1, .1).ball(.15, .15, .17).at(.2, .1, .1).ball(.15, .15, .17).mesh(mat({ map: furT, tint: '#f0d0a8' }), bear);
new Build().ink('#f0d8b8').at(0, 1.07, .27).ball(.13, .1, .09).at(0, .5, .3).ball(.26, .3, .1).mesh(mat({ tint: '#f0d8b8' }), bear);
new Build().ink('#222').at(0, 1.1, .35).ball(.05, .035, .03).at(-.1, 1.2, .26).ball(.03, .03, .02).at(.1, 1.2, .26).ball(.03, .03, .02).mesh(mat({ tint: '#222' }), bear);
new Build().ink('#d82a3a').box(.5, .12, .1, 0, .93, .22).mesh(mat({ tint: '#d82a3a' }), bear);
const bearS = group(scene, 0, 0, 0); // unused spare

// ------------------------------------------------------------ people
const ruben = person({ moods: ['calm', 'focus', 'grit', 'shock', 'smug'], head: 1.2, style: 'short', hair: '#2a1a10', skin: '#d8a070', top: '#2f8f4e', topTex: KNIT, pants: '#44464e', build: 1.08 }, scene);
const clerk = person({ moods: ['calm', 'shock'], head: 1.2, style: 'short', hair: '#1a1a24', skin: '#b87a52', top: '#c23a3a', pants: '#2a2a40' }, scene);
const air = new Sprites(300, scene);
const _w = new V3();
function reachTo(p, side, wx, wy, wz, pole = [0, -1, -.3]) { p.g.updateMatrixWorld(true); _w.set(wx, wy, wz); p.torso.worldToLocal(_w); p.reach(side, _w.x, _w.y, _w.z, pole); }

// ------------------------------------------------------------ HUD
$('stars').style.visibility = 'hidden';
const titleEl = makeTitle($('title'), SPEC.title); $('sub').textContent = SPEC.sub; $('sub').style.cssText += ';color:#fff;font-size:62px;background:rgba(10,8,30,.82);padding:14px 0;text-shadow:0 3px 0 #000;left:100px;width:880px'; fitText($('sub'), 840);
const obj = document.createElement('div'); obj.style.cssText = 'left:110px;top:250px;padding:20px 28px 22px;background:rgba(10,8,30,.72);border:4px solid rgba(255,226,62,.9);border-radius:10px';
obj.innerHTML = '<div style="font:400 34px/1 \'Archivo Black\';color:#ffe23e;letter-spacing:2px;margin-bottom:12px;text-shadow:0 3px 0 #000">MISSION</div><div class="serif" style="font-size:56px;color:#fff6e4;position:static">Buy a gift</div>'; $('hud').append(obj);
const hook = document.createElement('div'); hook.style.cssText = "left:0;width:1080px;top:130px;text-align:center;font:400 108px/1 'Archivo Black';color:#fff;-webkit-text-stroke:13px #12203a;paint-order:stroke fill;text-shadow:0 10px 0 #12203a";
hook.innerHTML = 'BUY ONE GIFT<div style="font-size:92px;color:#ffe23e;margin-top:14px">BEFORE CLOSING</div>'; $('hud').append(hook);
const gift = document.createElement('div'); gift.style.cssText = "left:100px;top:1330px;width:880px;font:400 40px/1 'Archivo Black';color:#fff6e4;letter-spacing:2px;text-shadow:0 3px 0 #000;background:rgba(10,8,30,.7);padding:14px 20px;border:4px solid #fff6e4"; $('hud').append(gift);
const cd = document.createElement('div'); cd.style.cssText = "left:140px;width:800px;background:rgba(10,8,30,.55);border-radius:14px;padding:10px 0;top:560px;text-align:center;font:400 96px/1 'Archivo Black';color:#fff;-webkit-text-stroke:10px #12203a;paint-order:stroke fill;text-shadow:0 8px 0 #12203a"; $('hud').append(cd);
const pop = document.createElement('div'); pop.style.cssText = "left:0;width:1080px;top:330px;text-align:center;font:400 96px/1 'Archivo Black';color:#ffe23e;-webkit-text-stroke:11px #12203a;paint-order:stroke fill;visibility:hidden"; $('hud').append(pop);
const POPS = [[1.9, 2.5, 'RUN!', '#ffe23e'], [3.0, 3.6, 'LAST ONE!', '#5adf70'], [4.35, 4.9, 'PAY NOW!', '#ffe23e'], [5.0, 5.7, 'STUCK!', '#ff6a5a']];
const secs = (t) => t < T0 || t >= TBACK ? 120 : kf(t, [[T0, 120, 'l'], [4.3, 3, 'l'], [4.75, 0, 'l']]);
const fmt = (s) => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

// ------------------------------------------------------------ one frame, from t alone
const look = new V3();
const faceShot = (t) => t < T0 || t >= TBACK;
const mX = (t) => kf(t, [[1.4, -1.2, 'l'], [2.75, .9, 'l'], [3.55, .9, 'l'], [4.3, 3.2, 'l'], [6.5, 3.2, 'l']]);
const mZ = (t) => lerp(MZ, -.8, smooth(3.9, 4.3, t));
const faceY = (t) => kf(t, [[T0, 0], [1.5, PI / 2], [2.7, PI / 2], [2.85, .3], [3.4, .3], [3.6, PI / 2], [4.25, PI / 2], [4.4, PI * .72], [5.8, PI * .72], [6.05, .25]]);
const running = (t) => (t > 1.45 && t < 2.75) || (t > 3.55 && t < 4.3);
const yB = (t) => kf(t, [[T0, 3.2], [3.2, 2.9, 'l'], [4.3, 2.4, 'l'], [4.7, 1.62, 'in'], [4.85, 1.6]]) + (t > 4.75 && t < 5.9 ? .012 * Math.sin(t * 90) : 0);
const tX = (t) => kf(t, [[1.4, -1.2], [2.75, .9, 'l'], [3.2, 1.2], [4.3, 3.2, 'l'], [4.7, 4.4], [7, 4.4]]);
function camAt(t) {
  if (faceShot(t)) { const q = t < T0 ? t : 0; return [-1.2 + .02, 1.66, kf(q, [[0, 1.8], [T0, 1.3]]), -1.2, 1.6, MZ, 34]; }
  const x = tX(t), p = smooth(3.8, 4.6, t), e = smooth(5.4, 5.9, t);
  return [lerp(x * .8 + .3, x - .2, p), lerp(1.5, 1.45, p), lerp(lerp(7.2, 5.6, p), 6.2, e), x, lerp(1.15, 1.3, p), lerp(MZ, -1.3, p), lerp(48, 50, p)];
}
function pose(t) {
  const [cx, cy, cz, tx, ty, tz, fov] = camAt(t), face = faceShot(t);
  for (let i = 0; i < ND; i++) flashLight(i, 0, -99, 0, 1, 0, 0, 0);
  for (let i = 0; i < NL; i++) G.uLC.value[i].set(0, 0, 0);
  const x = face ? -1.2 : mX(t), z = face ? MZ : mZ(t), q = t < T0 ? t : 0;
  ruben.g.position.set(x, 0, z); ruben.hips.position.y = .92;
  const lunge = smooth(4.2, 4.5, t) - smooth(4.7, 4.9, t);
  // the bear
  let bx = .9, by = .5, bz = -1.25, sx = 1, sy = 1;
  const carry = [x + .45, .5, z + .05];
  const g1 = smooth(2.95, 3.4, t), g2 = smooth(4.3, 4.6, t);
  if (t >= 2.95) { bx = lerp(.9, carry[0], g1); by = lerp(.5, carry[1], g1); bz = lerp(-1.25, carry[2], g1); }
  if (t >= 4.3) { bx = lerp(carry[0], 3.95, g2); by = lerp(.5, 1.0, g2); bz = lerp(carry[2], -1.3, g2); }
  if (t >= 4.6) { const cr = smooth(4.62, 4.78, t); const rb = ring(t, 4.78, 14, 6) * .06; sy = lerp(1, .42, cr) + rb; sx = lerp(1, 1.5, cr) - rb * .5; by = 1.0 + (sy - 1) * 0; }
  if (t >= 4.8) { const tug = Math.sin((t - 4.8) * 13) * .05 * smooth(4.8, 4.95, t) * (1 - smooth(5.6, 5.85, t)); bx += tug; sx *= 1 + .06 * Math.abs(Math.sin((t - 4.8) * 13)); }
  if (face) { bx = .9; by = .5; bz = -1.25; sx = sy = 1; }
  bear.position.set(bx, by, bz); bear.scale.set(sx, sy, 1);
  // the shutter
  shutter.position.y = face ? 3.2 : yB(t); sign.visible = !face && t > 4.9; sign.rotation.x = t > 4.9 ? .5 * Math.exp(-(t - 4.9) * 4) * Math.cos((t - 4.9) * 14) : 0;
  const aim = 0;
  if (face) { ruben.g.rotation.y = 0; POSE.idle(ruben, q * .8, 1); ruben.setMood(q < .7 ? 'focus' : 'shock'); ruben.head.rotation.set(.1, kf(q, [[0, 0], [.5, .5], [.9, -.5], [1.1, 0]]), .04 * Math.sin(q * 5)); ruben.torso.rotation.set(.04, 0, 0); reachTo(ruben, 'R', x + .1, 1.0, MZ + .3); reachTo(ruben, 'L', x - .2, 1.0, MZ + .1); }
  else {
    ruben.g.rotation.y = faceY(t);
    if (running(t)) { POSE.walk(ruben, (t - 1.45) * 3.4, 0, 1.0); ruben.hips.position.y = .92 - .04 * Math.abs(Math.cos(t * 10)); ruben.setMood('grit'); ruben.torso.rotation.set(.18, 0, 0); ruben.head.rotation.set(0, 0, 0); }
    else { POSE.idle(ruben, t * 2, 1); ruben.hips.position.y = .92 - .06 * lunge; ruben.torso.rotation.set(.3 * lunge + (t > 4.8 && t < 5.9 ? .25 + .08 * Math.sin((t - 4.8) * 13) : 0), 0, 0); ruben.head.rotation.set(-.1 * lunge, 0, 0);
      ruben.setMood(t < 1.45 ? 'focus' : t < 3.0 ? 'grit' : t < 4.4 ? 'smug' : t < 4.7 ? 'focus' : 'shock'); }
    if (t < 2.85) { reachTo(ruben, 'R', x + .15, 1.0, z + .25); reachTo(ruben, 'L', x + .1 * Math.sin(t * 11) * (running(t) ? 1 : 0), .95, z + .05); }
    else if (t < 4.7) { reachTo(ruben, 'R', bx - .1, by + .55, bz + .3); reachTo(ruben, 'L', bx - .1, by + .55, bz - .3); }
    else { reachTo(ruben, 'R', bx - .5 * sx, 1.28, bz + .2); reachTo(ruben, 'L', bx - .5 * sx, 1.28, bz - .15); }
  }
  // the clerk next to the window
  clerk.g.position.set(5.6, 0, -1.5); clerk.hips.position.y = .92; clerk.g.rotation.y = face ? 0 : kf(t, [[T0, -.2], [4.5, -.35], [4.8, .1]]);
  if (!face && t > 4.7) { POSE.panic(clerk, t, 1); clerk.setMood('shock'); } else { POSE.idle(clerk, t * 1.5, 1); clerk.setMood('calm'); }
  air.begin();
  if (!face) {
    if (running(t)) for (let i = 0; i < 2; i++) air.put(0, x - .3 - .15 * i, .08, z + .05, .25 + .1 * i, .85, .8, .7, .3, {});
    if (t > 4.62 && t < 5.05) { const a = 1 - (t - 4.62) / .43; for (let i = 0; i < 14; i++) air.put(3, 3.0 + .15 * i, 1.65 + .1 * (i % 3), -1.2, .2, 1, .85, .4, a, { add: 1, vel: [(i % 2 ? 1 : -1) * 1.2, 1.5, .4] }); }
    if (t > 4.8 && t < 5.9) for (let i = 0; i < 2; i++) air.put(0, 3.2 + .7 * i, 1.8 + .05 * ((t * 20 + i) % 3), -1.2, .22, .8, .8, .85, .25, {});
  }
  air.end();
  const C = stage.cam;
  C.position.set(cx + .01 * wob(t, 3, 5, 7), cy + .008 * wob(t, 4, 6, 9) + (t > 4.65 && t < 4.95 ? .03 * Math.sin(t * 80) : 0), cz);
  look.set(tx, ty, tz); C.up.set(0, 1, 0); C.lookAt(look); C.rotateZ(.008 * Math.sin(t * 1.3)); C.fov = fov; C.updateProjectionMatrix();
}
function hud(t) {
  $('radar').style.display = 'none'; $('prompt').style.visibility = 'hidden';
  const face = faceShot(t);
  obj.style.visibility = (!face && t < T0 + 1.0) ? 'visible' : 'hidden';
  hook.style.visibility = face ? 'visible' : 'hidden';
  gift.style.visibility = face ? 'hidden' : 'visible'; cd.style.visibility = (t >= TM && t < TBACK) ? 'hidden' : 'visible';
  gift.textContent = t < 3.1 ? 'GIFT: NONE' : t < 4.7 ? 'GIFT: GIANT BEAR' : 'GIFT: STUCK';
  const s = secs(t); cd.textContent = face ? 'CLOSING 2:00' : 'CLOSING ' + fmt(s); cd.style.top = face ? '470px' : '560px'; cd.style.color = s <= 20 && !face ? '#ff6a5a' : '#ffffff';
  let shown = false; for (const [a, b, txt, col] of POPS) if (t >= a && t < b && !face) { pop.textContent = txt; pop.style.color = col; pop.style.transform = `rotate(${txt === 'PAY NOW!' ? 3 : -4}deg) scale(${(1.4 - .4 * EASE.out(clamp((t - a) / .1))).toFixed(3)})`; shown = true; }
  pop.style.visibility = shown ? 'visible' : 'hidden';
  const T = $('title'), b = t - TM; T.style.visibility = b >= 0 ? 'visible' : 'hidden'; const k = b < .20 ? lerp(1.12, .95, EASE.in(clamp(b / .14))) : 1 + .05 * Math.exp(-(b - .2) * 9) * Math.cos((b - .2) * 24); T.style.transform = `scale(${k.toFixed(4)})`; T.style.opacity = clamp(b / .08) * (1 - clamp((t - (TBACK - .2)) / .15));
  const S = $('sub'), d = t - TM - .1; S.style.visibility = d >= 0 ? 'visible' : 'hidden'; S.style.opacity = clamp(d / .1) * (1 - clamp((t - (TBACK - .2)) / .15)); S.style.transform = `translateY(${(18 * Math.exp(-Math.max(0, d) * 14)).toFixed(1)}px)`;
}
function renderAt(t) { stage.look.exposure = 1.2; stage.render(t, pose, { ghost: .10, back: 1 / 45 }); hud(t); }
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
