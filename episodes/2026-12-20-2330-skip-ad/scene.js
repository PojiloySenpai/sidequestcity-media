// SCENE: "Skip Ad". Omar (24) in his living room, the ad ends in 5. 0-1.3 face close-up + hook · 1.3-2.8 socket 1 is TAKEN (orange cable) · 2.8-4.1 socket 2 has a sign
// 4.1-4.7 runs to socket 3 · 4.75 PLUG IN · 4.9-5.6 charge to 100% · 5.7 the screen goes black anyway · 6.3 MISSION PASSED · 8.9 back to the same face (loop).
const stage = new Stage($('c')), scene = stage.scene;
mood({ sky: [.92, .86, .78], ground: [.58, .52, .46], key: [1.0, .90, .76], keyDir: [-.3, .8, .6], fog: [.86, .80, .74], fogRange: [40, 140], fill: [.5, .5, .56] });

const T0 = 1.3, TM = 5.9, TBACK = 8.5, PI = Math.PI;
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
// sofa, TV on the wall, shelf with the remote
new Build().ink('#7a4a8a').box(2.2, .45, .9, -2.4, .23, -2.05).mesh(mat({ tint: '#7a4a8a', env: .1 }), scene);
new Build().ink('#7a4a8a').box(2.2, .6, .28, -2.4, .7, -2.42).mesh(mat({ tint: '#7a4a8a' }), scene);
new Build().ink('#7a4a8a').box(.25, .5, .9, -3.4, .5, -2.05).box(.25, .5, .9, -1.4, .5, -2.05).mesh(mat({ tint: '#6a3a7a' }), scene);
new Build().ink('#15151a').box(1.9, 1.15, .08, -2.4, 2.35, WZ + .05).mesh(mat({ tint: '#15151a' }), scene);
new Build().ink('#bde0ff').box(1.7, .95, .02, -2.4, 2.35, WZ + .1).mesh(mat({ tint: '#bde0ff', glow: .9 }), scene);
new Build().ink('#ffffff').box(1.0, .8, .5, 2.9, .4, WZ + .35).mesh(mat({ map: woodT }), scene);
const remote = group(scene, 2.9, .85, WZ + .35);
new Build().ink('#222').box(.05, .2, .03, 0, 0, 0).mesh(mat({ tint: '#222' }), remote);
new Build().ink('#ff3a3a').box(.03, .03, .035, 0, .06, 0).mesh(mat({ tint: '#ff3a3a', glow: .8 }), remote);

// ------------------------------------------------------------ people
const omar = person({ moods: ['calm', 'focus', 'grit', 'shock', 'smug'], head: 1.2, style: 'short', hair: '#1a1410', skin: '#a8704a', top: '#3a7ac8', topTex: KNIT, pants: '#44464e', build: 1.08 }, scene);
const air = new Sprites(300, scene);
const _w = new V3();
function reachTo(p, side, wx, wy, wz, pole = [0, -1, -.3]) { p.g.updateMatrixWorld(true); _w.set(wx, wy, wz); p.torso.worldToLocal(_w); p.reach(side, _w.x, _w.y, _w.z, pole); }

// ------------------------------------------------------------ HUD
const stars = makeStars($('stars'), 3); $('stars').style.top = '250px'; $('stars').style.left = '600px';
const titleEl = makeTitle($('title'), SPEC.title); $('sub').textContent = SPEC.sub; $('sub').style.cssText += ';color:#fff;font-size:62px;background:rgba(10,8,30,.82);padding:14px 0;text-shadow:0 3px 0 #000;left:100px;width:880px'; fitText($('sub'), 840);
const obj = document.createElement('div'); obj.style.cssText = 'left:110px;top:250px;padding:20px 28px 22px;background:rgba(10,8,30,.72);border:4px solid rgba(255,226,62,.9);border-radius:10px';
obj.innerHTML = '<div style="font:400 34px/1 \'Archivo Black\';color:#ffe23e;letter-spacing:2px;margin-bottom:12px;text-shadow:0 3px 0 #000">MISSION</div><div class="serif" style="font-size:56px;color:#fff6e4;position:static">Skip the ad</div>'; $('hud').append(obj);
const hook = document.createElement('div'); hook.style.cssText = "left:0;width:1080px;top:130px;text-align:center;font:400 108px/1 'Archivo Black';color:#fff;-webkit-text-stroke:13px #12203a;paint-order:stroke fill;text-shadow:0 10px 0 #12203a";
hook.innerHTML = 'AD ENDS IN 5<div style="font-size:92px;color:#ffe23e;margin-top:14px">GET THE REMOTE</div>'; $('hud').append(hook);
const meter = document.createElement('div'); meter.style.cssText = "left:100px;top:1470px;width:620px;font:400 34px/1 'Archivo Black';color:#fff6e4;letter-spacing:2px;text-shadow:0 3px 0 #000";
meter.innerHTML = '<span id="sl">PATIENCE 100%</span><div style="margin-top:12px;height:36px;border:4px solid #fff6e4;background:rgba(10,8,30,.75);padding:3px;box-sizing:border-box"><div id="nf" style="height:100%;width:100%;background:#8fd0ff"></div></div>'; $('hud').append(meter);
const nf = meter.querySelector('#nf'), sl = meter.querySelector('#sl');
const cd = document.createElement('div'); cd.style.cssText = "left:0;width:1080px;top:560px;text-align:center;font:400 84px/1 'Archivo Black';color:#fff;-webkit-text-stroke:10px #12203a;paint-order:stroke fill;text-shadow:0 8px 0 #12203a"; $('hud').append(cd);
const pop = document.createElement('div'); pop.style.cssText = "left:0;width:1080px;top:330px;text-align:center;font:400 96px/1 'Archivo Black';color:#ffe23e;-webkit-text-stroke:11px #12203a;paint-order:stroke fill;visibility:hidden"; $('hud').append(pop);
const POPS = [[2.0, 2.6, 'TOO FAR!', '#ff6a5a'], [3.55, 4.15, 'DIVE!', '#ffe23e'], [4.95, 5.55, 'SKIPPED!', '#5adf70']];
const CT = [1.3, 2.05, 2.8, 3.55, 4.3];   // 5 4 3 2 1
const cnt = (t) => t < T0 || t >= TBACK ? 5 : t >= 5.25 ? 5 : Math.max(1, 5 - CT.filter((c) => t >= c).length + 1);

// ------------------------------------------------------------ one frame, from t alone
const look = new V3();
const faceShot = (t) => t < T0 || t >= TBACK;
const mX = (t) => kf(t, [[1.4, -1.2, 'l'], [3.55, 2.0, 'l'], [4.4, 2.3, 'l'], [4.9, 2.3, 'l'], [6.5, 2.3, 'l']]);
const faceY = (t) => kf(t, [[T0, 0], [1.5, PI / 2], [3.5, PI / 2], [3.7, PI / 2], [4.5, -PI / 2], [5.8, 0]]);
const running = (t) => t > 1.45 && t < 3.55;
function camAt(t) {
  if (faceShot(t)) { const q = t < T0 ? t : 0; return [-1.2 + .02, 1.66, kf(q, [[0, .6], [T0, .1]]), -1.2, 1.6, MZ, 34]; }
  const x = mX(t), p = smooth(3.8, 4.5, t), e = smooth(5.4, 5.9, t);
  return [lerp(x * .8 + .3, x, p), lerp(1.5, 1.4, p), lerp(lerp(6.4, 4.8, p), 3.8, e), x, lerp(1.15, 1.2, e), MZ, lerp(48, 44, p)];
}
function pose(t) {
  const [cx, cy, cz, tx, ty, tz, fov] = camAt(t), face = faceShot(t);
  for (let i = 0; i < ND; i++) flashLight(i, 0, -99, 0, 1, 0, 0, 0);
  for (let i = 0; i < NL; i++) G.uLC.value[i].set(0, 0, 0);
  const x = face ? -1.2 : mX(t), q = t < T0 ? t : 0;
  omar.g.position.set(x, 0, MZ); omar.hips.position.y = .92;
  const lunge = smooth(3.6, 4.1, t) - smooth(4.6, 4.9, t);
  const aim = smooth(4.5, 4.75, t) - smooth(5.5, 5.8, t);
  let rx = 2.9, ry = .88, rz = WZ + .35;
  if (t >= 4.35) { rx = x - .3; ry = lerp(1.2, 1.55, aim); rz = MZ - .1; }
  if (face) { omar.g.rotation.y = 0; POSE.idle(omar, q * .8, 1); omar.setMood(q < .7 ? 'focus' : 'shock'); omar.head.rotation.set(.1, kf(q, [[0, 0], [.5, .5], [.9, -.5], [1.1, 0]]), .04 * Math.sin(q * 5)); omar.torso.rotation.set(.04, 0, 0); reachTo(omar, 'R', x + .1, 1.0, MZ + .3); reachTo(omar, 'L', x - .2, 1.0, MZ + .1); rx = 2.9; }
  else {
    omar.g.rotation.y = faceY(t);
    if (running(t)) { POSE.walk(omar, (t - 1.45) * 3.4, 0, 1.0); omar.hips.position.y = .92 - .04 * Math.abs(Math.cos(t * 10)); omar.setMood('grit'); omar.torso.rotation.set(.18, 0, 0); omar.head.rotation.set(0, 0, 0); }
    else { POSE.idle(omar, t * 2, 1); omar.hips.position.y = .92 - .08 * lunge; omar.torso.rotation.set(.55 * lunge, 0, 0); omar.head.rotation.set(-.2 * lunge, 0, 0);
      omar.setMood(t < 1.45 ? 'focus' : t < 3.55 ? 'grit' : t < 4.9 ? 'focus' : t < 5.25 ? 'smug' : 'shock'); }
    if (t < 4.35) reachTo(omar, 'R', lerp(x + .15, 2.8, lunge), lerp(1.0, .9, lunge), lerp(MZ + .25, WZ + .4, lunge)); else reachTo(omar, 'R', rx, ry, rz);
    reachTo(omar, 'L', x + .1 * Math.sin(t * 11) * (running(t) ? 1 : 0), .95, MZ + .05);
  }
  remote.position.set(rx, ry, rz); remote.rotation.set(0, 0, 0); if (t >= 4.5 && t < 5.8) remote.rotation.set(-1.3, 0, 0);
  air.begin();
  if (!face) {
    if (running(t)) for (let i = 0; i < 2; i++) air.put(0, x - .3 - .15 * i, .08, MZ + .05, .25 + .1 * i, .85, .8, .7, .3, {});
    if (t > 4.9 && t < 5.3) { const a = 1 - (t - 4.9) / .4; for (let i = 0; i < 6; i++) air.put(1, x - .9 - .5 * (1 - a) * (i % 3), 1.45 + .1 * i * (1 - a), MZ - .1, .14, .6, .9, 1, a, { add: 1 }); }
    if (t > 5.3 && t < 5.7) air.put(1, -2.4, 2.35, WZ + .2, 1.6, 1, 1, 1, 1 - (t - 5.3) / .4, { add: 1 });
  }
  air.end();
  const C = stage.cam;
  C.position.set(cx + .01 * wob(t, 3, 5, 7), cy + .008 * wob(t, 4, 6, 9), cz);
  look.set(tx, ty, tz); C.up.set(0, 1, 0); C.lookAt(look); C.rotateZ(.008 * Math.sin(t * 1.3)); C.fov = fov; C.updateProjectionMatrix();
}
function hud(t) {
  $('radar').style.display = 'none'; $('prompt').style.visibility = 'hidden';
  const face = faceShot(t);
  obj.style.visibility = (!face && t < T0 + 1.0) ? 'visible' : 'hidden';
  hook.style.visibility = face ? 'visible' : 'hidden';
  meter.style.visibility = face ? 'hidden' : 'visible'; cd.style.visibility = face ? 'hidden' : 'visible';
  const n = cnt(t); cd.textContent = 'AD ENDS IN ' + n; cd.style.color = n <= 2 && t < 5.25 ? '#ff6a5a' : '#ffffff';
  let shown = false; for (const [a, b, txt, col] of POPS) if (t >= a && t < b && !face) { pop.textContent = txt; pop.style.color = col; pop.style.transform = `rotate(${txt === 'DIVE!' ? 3 : -4}deg) scale(${(1.4 - .4 * EASE.out(clamp((t - a) / .1))).toFixed(3)})`; shown = true; }
  pop.style.visibility = shown ? 'visible' : 'hidden';
  const pat = t < 5.25 ? clamp(1 - (t - T0) / 3.95) : 1; nf.style.width = (100 * pat).toFixed(1) + '%'; nf.style.background = pat > .5 ? '#8fd0ff' : pat > .25 ? '#ffd23a' : '#ff5a4a'; sl.textContent = 'PATIENCE ' + Math.round(100 * pat) + '%';
  const nStars = t >= TM ? 3 : 0; stars.forEach((s, i) => { s.s.style.opacity = i < nStars ? 1 : 0; }); $('stars').style.visibility = 'hidden';
  const T = $('title'), b = t - TM; T.style.visibility = b >= 0 ? 'visible' : 'hidden'; const k = b < .20 ? lerp(1.12, .95, EASE.in(clamp(b / .14))) : 1 + .05 * Math.exp(-(b - .2) * 9) * Math.cos((b - .2) * 24); T.style.transform = `scale(${k.toFixed(4)})`; T.style.opacity = clamp(b / .08) * (1 - clamp((t - (TBACK - .2)) / .15));
  const S = $('sub'), d = t - TM - .1; S.style.visibility = d >= 0 ? 'visible' : 'hidden'; S.style.opacity = clamp(d / .1) * (1 - clamp((t - (TBACK - .2)) / .15)); S.style.transform = `translateY(${(18 * Math.exp(-Math.max(0, d) * 14)).toFixed(1)}px)`;
}
function renderAt(t) { stage.look.exposure = 1.2; stage.render(t, pose, { ghost: .10, back: 1 / 45 }); hud(t); }
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
