// SCENE: "Hold the elevator". Leo (27) in an office lobby, the doors are closing. 0-1.3 face close-up + hook · 1.3-2.8 socket 1 is TAKEN (orange cable) · 2.8-4.1 socket 2 has a sign
// 4.1-4.7 runs to socket 3 · 4.75 PLUG IN · 4.9-5.6 charge to 100% · 5.7 the screen goes black anyway · 6.3 MISSION PASSED · 8.9 back to the same face (loop).
const stage = new Stage($('c')), scene = stage.scene;
mood({ sky: [.92, .86, .78], ground: [.58, .52, .46], key: [1.0, .90, .76], keyDir: [-.3, .8, .6], fog: [.86, .80, .74], fogRange: [40, 140], fill: [.5, .5, .56] });

const T0 = 1.3, TM = 5.8, TBACK = 8.2, PI = Math.PI;
const MZ = -1.55, WZ = -2.6;                   // Mia's lane, wall plane
const quadN = (a, b, c, d, nu, nv, uv) => new Build().quad(a, b, c, d, nu, nv, uv);

// ------------------------------------------------------------ textures
const floorT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#c9b392'); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) rect(g, i * 64, j * 64, 64, 64, '#a89070'); speckle(g, 0, 0, 256, 256, 2500, .1, .1, 2); grime(g, 0, 0, 256, 256, 30, .12); }, { aniso: 8 });
const wallT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#ecd6b6'); rect(g, 0, 150, 256, 106, '#5f8f8c'); rect(g, 0, 146, 256, 8, '#f4ead8'); speckle(g, 0, 0, 256, 256, 600, .06, .06, 2); });
const winT = tex(256, 256, (g) => { const z = g.createLinearGradient(0, 0, 0, 256); z.addColorStop(0, '#5aa8ee'); z.addColorStop(1, '#d8ecff'); g.fillStyle = z; g.fillRect(0, 0, 256, 256); rect(g, 126, 0, 6, 256, '#f4ead8'); rect(g, 0, 124, 256, 6, '#f4ead8'); rect(g, 0, 0, 256, 8, '#f4ead8'); rect(g, 0, 248, 256, 8, '#f4ead8'); rect(g, 0, 0, 8, 256, '#f4ead8'); rect(g, 248, 0, 8, 256, '#f4ead8'); });
const signT = tex(128, 64, (g) => { rect(g, 0, 0, 128, 64, '#f6f0e0'); rect(g, 0, 0, 128, 6, '#d8d0b8'); words(g, 'OUT OF', 64, 26, 20, '#c82a2a', { max: 110 }); words(g, 'ORDER', 64, 50, 20, '#c82a2a', { max: 110 }); });
const woodT = tex(32, 32, (g) => { rect(g, 0, 0, 32, 32, '#8a5a30'); rect(g, 0, 8, 32, 2, '#6a4222'); rect(g, 0, 20, 32, 2, '#6a4222'); });

// ------------------------------------------------------------ the cafe
quadN([-14, 0, 12], [14, 0, 12], [14, 0, WZ], [-14, 0, WZ], 28, 14, [0, 0, 14, 7]).mesh(mat({ map: floorT }), scene);
quadN([-14, 0, WZ], [14, 0, WZ], [14, 5, WZ], [-14, 5, WZ], 28, 5, [0, 0, 7, 2.5]).mesh(mat({ map: wallT }), scene);
quadN([-14, 0, 12], [-14, 0, WZ], [-14, 5, WZ], [-14, 5, 12], 1, 1).mesh(mat({ map: wallT }), scene);
quadN([-2.6, 2.1, WZ + .03], [.6, 2.1, WZ + .03], [.6, 4.0, WZ + .03], [-2.6, 4.0, WZ + .03], 1, 1).mesh(mat({ map: winT, glow: .8 }), scene);
quadN([1.6, 2.1, WZ + .03], [4.4, 2.1, WZ + .03], [4.4, 4.0, WZ + .03], [1.6, 4.0, WZ + .03], 1, 1).mesh(mat({ map: winT, glow: .8 }), scene);
// elevator cabin sticking out of the wall at x=1.6
const EX = 1.6, EZ = -1.9;
new Build().ink('#3a3a44').box(.1, 2.5, .8, EX - .7, 1.25, EZ - .4).box(.1, 2.5, .8, EX + .7, 1.25, EZ - .4).box(1.5, .2, .8, EX, 2.6, EZ - .4).mesh(mat({ tint: '#3a3a44' }), scene);
new Build().ink('#caa86a').box(1.3, 2.5, .05, EX, 1.25, WZ + .08).mesh(mat({ tint: '#caa86a', glow: .5 }), scene);
new Build().ink('#d8c8a0').box(1.3, .02, .8, EX, .02, EZ - .4).mesh(mat({ tint: '#d8c8a0', glow: .3 }), scene);
const doorL = new Build().ink('#c8ccd4').box(.6, 2.4, .06, 0, 1.2, 0).mesh(mat({ tint: '#c8ccd4', env: .5 }), scene);
const doorR = new Build().ink('#c8ccd4').box(.6, 2.4, .06, 0, 1.2, 0).mesh(mat({ tint: '#c8ccd4', env: .5 }), scene);
const gap = (t) => kf(t, [[0, .22], [1.3, .22, 'l'], [2.6, .0, 'l'], [2.75, .1], [3.0, .1], [3.5, 1.0], [4.05, 1.0], [4.55, 0], [5.0, 0], [5.45, 1.0], [8.0, 1.0], [8.2, .22]]);
// a stern lady in the lift, plants, a bench
new Build().ink('#5a8a5a').box(.4, .5, .4, -3.6, .25, -2.3).mesh(mat({ tint: '#7a5a3a' }), scene);
new Build().ink('#3a9a4a').ball(.4, .55, .4).mesh(mat({ tint: '#3a9a4a' }), scene).position.set(-3.6, .9, -2.3);

// ------------------------------------------------------------ people
const leo = person({ moods: ['calm', 'focus', 'grit', 'shock', 'smug'], head: 1.2, style: 'short', hair: '#3a2410', skin: '#d8a47c', top: '#e6e8f2', pants: '#2a2c40', build: 1.05 }, scene);
const lady = person({ moods: ['calm', 'grit', 'shock', 'smug'], head: 1.2, style: 'short', hair: '#2a1a2a', skin: '#e6b896', top: '#2e8a6a', topTex: KNIT, pants: '#2a2a2a', build: .95 }, scene);
lady.g.position.set(EX - .3, 0, EZ - .6); lady.g.rotation.y = 0;
const air = new Sprites(300, scene);
const _w = new V3();
function reachTo(p, side, wx, wy, wz, pole = [0, -1, -.3]) { p.g.updateMatrixWorld(true); _w.set(wx, wy, wz); p.torso.worldToLocal(_w); p.reach(side, _w.x, _w.y, _w.z, pole); }

// ------------------------------------------------------------ HUD
const stars = makeStars($('stars'), 3); $('stars').style.top = '250px'; $('stars').style.left = '600px';
const titleEl = makeTitle($('title'), SPEC.title); $('sub').textContent = SPEC.sub; $('sub').style.cssText += ';color:#fff;font-size:62px;background:rgba(10,8,30,.82);padding:14px 0;text-shadow:0 3px 0 #000;left:100px;width:880px'; fitText($('sub'), 840);
const obj = document.createElement('div'); obj.style.cssText = 'left:110px;top:250px;padding:20px 28px 22px;background:rgba(10,8,30,.72);border:4px solid rgba(255,226,62,.9);border-radius:10px';
obj.innerHTML = '<div style="font:400 34px/1 \'Archivo Black\';color:#ffe23e;letter-spacing:2px;margin-bottom:12px;text-shadow:0 3px 0 #000">MISSION</div><div class="serif" style="font-size:56px;color:#fff6e4;position:static">Make the lift</div>'; $('hud').append(obj);
const hook = document.createElement('div'); hook.style.cssText = "left:0;width:1080px;top:130px;text-align:center;font:400 108px/1 'Archivo Black';color:#fff;-webkit-text-stroke:13px #12203a;paint-order:stroke fill;text-shadow:0 10px 0 #12203a";
hook.innerHTML = 'DOORS CLOSING<div style="font-size:92px;color:#ffe23e;margin-top:14px">HOLD THE LIFT</div>'; $('hud').append(hook);
const meter = document.createElement('div'); meter.style.cssText = "left:100px;top:1470px;width:620px;font:400 34px/1 'Archivo Black';color:#fff6e4;letter-spacing:2px;text-shadow:0 3px 0 #000";
meter.innerHTML = '<span id="sl">DOORS 22%</span><div style="margin-top:12px;height:36px;border:4px solid #fff6e4;background:rgba(10,8,30,.75);padding:3px;box-sizing:border-box"><div id="nf" style="height:100%;width:22%;background:#8fd0ff"></div></div>'; $('hud').append(meter);
const nf = meter.querySelector('#nf'), sl = meter.querySelector('#sl');
const fl = document.createElement('div'); fl.style.cssText = "left:800px;top:640px;width:170px;height:120px;border:9px solid #12203a;border-radius:18px;background:#101830;text-align:center;font:400 64px/120px 'Archivo Black';color:#ffb02e;box-shadow:0 6px 0 #000"; $('hud').append(fl);
const pop = document.createElement('div'); pop.style.cssText = "left:0;width:1080px;top:330px;text-align:center;font:400 96px/1 'Archivo Black';color:#ffe23e;-webkit-text-stroke:11px #12203a;paint-order:stroke fill;visibility:hidden"; $('hud').append(pop);
const POPS = [[1.9, 2.5, 'RUN!', '#ffe23e'], [2.65, 3.2, 'HOLD IT!', '#ff6a5a'], [5.0, 5.6, 'FLOOR 2!', '#5adf70']];

// ------------------------------------------------------------ one frame, from t alone
const look = new V3();
const faceShot = (t) => t < T0 || t >= TBACK;
const mX = (t) => kf(t, [[1.4, -2.6, 'l'], [2.55, .9, 'l'], [3.3, .9], [3.9, 1.95], [8.0, 1.95]]);
const mZ = (t) => kf(t, [[3.3, MZ], [3.8, EZ - .5], [8.0, EZ - .5]]);
const faceY = (t) => kf(t, [[T0, 0], [1.5, PI / 2], [2.5, PI / 2], [3.3, PI / 2], [3.5, PI], [3.85, PI], [4.1, 0]]);
const running = (t) => t > 1.45 && t < 2.55;
function camAt(t) {
  if (faceShot(t)) { const q = t < T0 ? t : 0; return [-2.6 + .02, 1.66, kf(q, [[0, .5], [T0, .0]]), -2.6, 1.6, MZ, 34]; }
  const x = Math.min(mX(t), 1.6), p = smooth(4.4, 5.0, t), e = smooth(5.3, 5.8, t);
  return [lerp(x * .8 + .5, 1.6, p), lerp(1.5, 1.4, p), lerp(lerp(6.6, 4.9, p), 3.9, e), lerp(x, 1.7, p), lerp(1.15, 1.2, e), MZ, lerp(48, 44, p)];
}
function pose(t) {
  const [cx, cy, cz, tx, ty, tz, fov] = camAt(t), face = faceShot(t);
  for (let i = 0; i < ND; i++) flashLight(i, 0, -99, 0, 1, 0, 0, 0);
  for (let i = 0; i < NL; i++) G.uLC.value[i].set(0, 0, 0);
  const x = face ? -2.6 : mX(t), z = face ? MZ : mZ(t), q = t < T0 ? t : 0;
  leo.g.position.set(x, 0, z); leo.hips.position.y = .92;
  const g = gap(t); doorL.position.set(EX - .3 - g * .5, 0, EZ); doorR.position.set(EX + .3 + g * .5, 0, EZ);
  const dive = smooth(2.3, 2.6, t) - smooth(3.0, 3.3, t);
  if (face) { leo.g.rotation.y = 0; POSE.idle(leo, q * .8, 1); leo.setMood(q < .6 ? 'focus' : 'shock'); leo.head.rotation.set(.1, kf(q, [[0, 0], [.5, .6], [.9, -.4], [1.1, 0]]), .04 * Math.sin(q * 5)); leo.torso.rotation.set(.04, 0, 0); reachTo(leo, 'R', x + .1, 1.0, MZ + .3); reachTo(leo, 'L', x - .2, 1.0, MZ + .1); }
  else {
    leo.g.rotation.y = faceY(t);
    if (running(t)) { POSE.walk(leo, (t - 1.45) * 3.6, 0, 1.0); leo.hips.position.y = .92 - .04 * Math.abs(Math.cos(t * 10)); leo.setMood('grit'); leo.torso.rotation.set(.18, 0, 0); leo.head.rotation.set(0, 0, 0); }
    else if (t > 3.3 && t < 3.85) { POSE.walk(leo, (t - 3.3) * 2.6, 0, .8); leo.setMood('smug'); leo.torso.rotation.set(.05, 0, 0); leo.head.rotation.set(0, 0, 0); }
    else { POSE.idle(leo, t * 2, 1); leo.hips.position.y = .92 - .08 * dive; leo.torso.rotation.set(.5 * dive, 0, 0); leo.head.rotation.set(-.15 * dive, 0, 0);
      leo.setMood(t < 1.45 ? 'focus' : t < 2.55 ? 'grit' : t < 3.3 ? 'shock' : t < 4.9 ? 'smug' : 'shock'); }
    if (t > 2.3 && t < 3.3) reachTo(leo, 'R', EX - .3 - g * .5 + .35, 1.2, EZ + .05); else reachTo(leo, 'R', x + .1 * Math.sin(t * 11) * (running(t) ? 1 : 0), .95, z + .05);
    reachTo(leo, 'L', x - .1 * Math.sin(t * 11) * (running(t) ? 1 : 0), .95, z + .05);
  }
  lady.setMood(t < 3.3 ? 'calm' : t < 5.0 ? 'grit' : 'grit'); POSE.idle(lady, t * 1.5, 1); lady.head.rotation.set(0, t > 3.1 ? -.35 * smooth(3.1, 3.5, t) : 0, 0);
  air.begin();
  if (!face) {
    if (running(t)) for (let i = 0; i < 2; i++) air.put(0, x - .3 - .15 * i, .08, MZ + .05, .25 + .1 * i, .85, .8, .7, .3, {});
    if (t > 3.0 && t < 3.5) { const a = 1 - (t - 3.0) / .5; for (let i = 0; i < 5; i++) air.put(1, EX + (i - 2) * .12, 2.45, EZ + .1, .12, 1, .85, .3, a, { add: 1 }); }
    if (t > 4.95 && t < 5.4) { const a = 1 - (t - 4.95) / .45; for (let i = 0; i < 5; i++) air.put(1, EX + (i - 2) * .12, 2.45, EZ + .1, .14, .5, 1, .6, a, { add: 1 }); }
  }
  air.end();
  const C = stage.cam;
  C.position.set(cx + .01 * wob(t, 3, 5, 7), cy + .008 * wob(t, 4, 6, 9), cz);
  look.set(tx, ty, tz); C.up.set(0, 1, 0); C.lookAt(look); C.rotateZ(.008 * Math.sin(t * 1.3)); C.fov = fov; C.updateProjectionMatrix();
}
function hud(t) {
  $('radar').style.display = 'none'; $('prompt').style.visibility = 'hidden';
  const face = faceShot(t);
  obj.style.visibility = (!face && t < T0 + .6) ? 'visible' : 'hidden';
  hook.style.visibility = face ? 'visible' : 'hidden';
  meter.style.visibility = face ? 'hidden' : 'visible'; fl.style.visibility = face ? 'hidden' : 'visible';
  fl.textContent = (t < 4.95 ? '▲ 1' : '▲ 2'); fl.style.color = t < 4.95 ? '#ffb02e' : '#5adf70';
  let shown = false; for (const [a, b, txt, col] of POPS) if (t >= a && t < b && !face) { pop.textContent = txt; pop.style.color = col; pop.style.transform = `rotate(${txt === 'RUN!' ? 3 : -4}deg) scale(${(1.4 - .4 * EASE.out(clamp((t - a) / .1))).toFixed(3)})`; shown = true; }
  pop.style.visibility = shown ? 'visible' : 'hidden';
  const dp = Math.round(100 * Math.min(1, gap(t))); nf.style.width = Math.max(2, dp) + '%'; nf.style.background = dp > 50 ? '#8fd0ff' : dp > 15 ? '#ffd23a' : '#ff5a4a'; sl.textContent = 'DOORS OPEN ' + dp + '%';
  const nStars = t >= TM ? 3 : 0; stars.forEach((s, i) => { s.s.style.opacity = i < nStars ? 1 : 0; }); $('stars').style.visibility = 'hidden';
  const T = $('title'), b = t - TM; T.style.visibility = b >= 0 ? 'visible' : 'hidden'; const k = b < .20 ? lerp(1.12, .95, EASE.in(clamp(b / .14))) : 1 + .05 * Math.exp(-(b - .2) * 9) * Math.cos((b - .2) * 24); T.style.transform = `scale(${k.toFixed(4)})`; T.style.opacity = clamp(b / .08) * (1 - clamp((t - (TBACK - .2)) / .15));
  const S = $('sub'), d = t - TM - .1; S.style.visibility = d >= 0 ? 'visible' : 'hidden'; S.style.opacity = clamp(d / .1) * (1 - clamp((t - (TBACK - .2)) / .15)); S.style.transform = `translateY(${(18 * Math.exp(-Math.max(0, d) * 14)).toFixed(1)}px)`;
}
function renderAt(t) { stage.look.exposure = 1.2; stage.render(t, pose, { ghost: .10, back: 1 / 45 }); hud(t); }
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
