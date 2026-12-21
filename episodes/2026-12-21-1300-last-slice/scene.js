// SCENE: "Last slice". Sam and Kai (roommates) fight over the last pizza slice; Mom wins by the 5 second rule. 0-1.3 face close-up + hook · 1.3-2.8 socket 1 is TAKEN (orange cable) · 2.8-4.1 socket 2 has a sign
// 4.1-4.7 runs to socket 3 · 4.75 PLUG IN · 4.9-5.6 charge to 100% · 5.7 the screen goes black anyway · 6.3 MISSION PASSED · 8.9 back to the same face (loop).
const stage = new Stage($('c')), scene = stage.scene;
mood({ sky: [.92, .86, .78], ground: [.58, .52, .46], key: [1.0, .90, .76], keyDir: [-.3, .8, .6], fog: [.86, .80, .74], fogRange: [40, 140], fill: [.5, .5, .56] });

const T0 = 1.3, TM = 5.7, TBACK = 8.0, PI = Math.PI;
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
// table with the pizza box and the last slice
const TX = 0, TZ = -1.6;
new Build().ink('#ffffff').box(.7, .06, .9, TX, .8, TZ).mesh(mat({ map: woodT }), scene);
new Build().ink('#ffffff').box(.08, .8, .08, TX - .28, .4, TZ - .36).box(.08, .8, .08, TX + .28, .4, TZ - .36).box(.08, .8, .08, TX - .28, .4, TZ + .36).box(.08, .8, .08, TX + .28, .4, TZ + .36).mesh(mat({ map: woodT }), scene);
new Build().ink('#b8905a').box(.55, .04, .55, TX, .85, TZ).mesh(mat({ tint: '#b8905a' }), scene);
new Build().ink('#b8905a').box(.55, .3, .04, TX, 1.0, TZ - .29).mesh(mat({ tint: '#a07c48' }), scene);
const slice = group(scene, 0, .88, TZ);
new Build().ink('#f2c14e').box(.26, .025, .3, 0, 0, 0).mesh(mat({ tint: '#f2c14e' }), slice);
for (const [dx, dz] of [[-.05, -.06], [.06, -.02], [0, .07], [-.07, .05], [.05, .09]]) new Build().ink('#c8362a').box(.05, .03, .05, dx, .01, dz).mesh(mat({ tint: '#c8362a' }), slice);
// fridge and plant for the kitchen feel
new Build().ink('#e8f0f4').box(.9, 2.1, .7, -3.4, 1.05, -2.2).mesh(mat({ tint: '#e8f0f4', env: .25 }), scene);
new Build().ink('#3a9a4a').ball(.4, .55, .4).mesh(mat({ tint: '#3a9a4a' }), scene).position.set(3.8, .9, -2.2);

// ------------------------------------------------------------ people
const mk = (o) => person(Object.assign({ moods: ['calm', 'focus', 'grit', 'shock', 'smug'], head: 1.2, style: 'short' }, o), scene);
const sam = mk({ hair: '#5a3a1a', skin: '#e0b090', top: '#d8503a', topTex: KNIT, pants: '#2a3a5a', build: 1.0 });
const kai = mk({ hair: '#141010', skin: '#a8704a', top: '#3a8a5a', pants: '#3a3a3a', build: 1.05 });
const mom = mk({ hair: '#6a3a2a', skin: '#e6b896', top: '#8a4a9a', topTex: KNIT, pants: '#2a2a2a', build: .98 });
const air = new Sprites(300, scene);
const _w = new V3();
function reachTo(p, side, wx, wy, wz, pole = [0, -1, -.3]) { p.g.updateMatrixWorld(true); _w.set(wx, wy, wz); p.torso.worldToLocal(_w); p.reach(side, _w.x, _w.y, _w.z, pole); }

// ------------------------------------------------------------ HUD
const stars = makeStars($('stars'), 3); $('stars').style.top = '250px'; $('stars').style.left = '600px';
const titleEl = makeTitle($('title'), SPEC.title); $('sub').textContent = SPEC.sub; $('sub').style.cssText += ';color:#fff;font-size:62px;background:rgba(10,8,30,.82);padding:14px 0;text-shadow:0 3px 0 #000;left:100px;width:880px'; fitText($('sub'), 840);
const obj = document.createElement('div'); obj.style.cssText = 'left:110px;top:250px;padding:20px 28px 22px;background:rgba(10,8,30,.72);border:4px solid rgba(255,226,62,.9);border-radius:10px';
obj.innerHTML = '<div style="font:400 34px/1 \'Archivo Black\';color:#ffe23e;letter-spacing:2px;margin-bottom:12px;text-shadow:0 3px 0 #000">MISSION</div><div class="serif" style="font-size:56px;color:#fff6e4;position:static">Win the slice</div>'; $('hud').append(obj);
const hook = document.createElement('div'); hook.style.cssText = "left:0;width:1080px;top:130px;text-align:center;font:400 108px/1 'Archivo Black';color:#fff;-webkit-text-stroke:13px #12203a;paint-order:stroke fill;text-shadow:0 10px 0 #12203a";
hook.innerHTML = 'ONE SLICE LEFT<div style="font-size:92px;color:#ffe23e;margin-top:14px">WHO WANTS IT MORE?</div>'; $('hud').append(hook);
const meter = document.createElement('div'); meter.style.cssText = "left:100px;top:1470px;width:620px;font:400 34px/1 'Archivo Black';color:#fff6e4;letter-spacing:2px;text-shadow:0 3px 0 #000";
meter.innerHTML = '<span id="sl">HUNGER 100%</span><div style="margin-top:12px;height:36px;border:4px solid #fff6e4;background:rgba(10,8,30,.75);padding:3px;box-sizing:border-box"><div id="nf" style="height:100%;width:100%;background:#ff5a4a"></div></div>'; $('hud').append(meter);
const nf = meter.querySelector('#nf'), sl = meter.querySelector('#sl');
const fl = document.createElement('div'); fl.style.cssText = "left:690px;top:640px;width:300px;height:120px;border:9px solid #12203a;border-radius:18px;background:#101830;text-align:center;font:400 36px/120px 'Archivo Black';color:#ffb02e;box-shadow:0 6px 0 #000"; $('hud').append(fl);
const pop = document.createElement('div'); pop.style.cssText = "left:0;width:1080px;top:330px;text-align:center;font:400 96px/1 'Archivo Black';color:#ffe23e;-webkit-text-stroke:11px #12203a;paint-order:stroke fill;visibility:hidden"; $('hud').append(pop);
const POPS = [[2.5, 3.2, 'MINE!', '#ffe23e'], [3.5, 4.1, 'NOOO!', '#ff6a5a'], [4.85, 5.5, '5 SEC RULE', '#5adf70']];

// ------------------------------------------------------------ one frame, from t alone
const look = new V3();
const faceShot = (t) => t < T0 || t >= TBACK;
const SXp = -.8, KXp = .8;
const momX = (t) => kf(t, [[3.9, 3.6, 'l'], [4.7, .5, 'l'], [8.0, .5]]);
const bend = (t) => smooth(4.65, 4.9, t) - smooth(5.0, 5.25, t);
const lunge = (t) => smooth(2.35, 2.55, t) - smooth(3.45, 3.6, t);
const sliceAt = (t) => {
  if (t < 3.4 || t >= TBACK) { const j = (t > 2.55 && t < 3.4) ? .035 * Math.sin(t * 60) : 0; return [TX + j, .88 + (j ? .02 : 0), TZ, 0, 1]; }
  if (t < 3.95) { const q = (t - 3.4) / .55; return [lerp(0, .15, q), lerp(.88, .05, q) + .9 * q * (1 - q) * 4 * .5, lerp(TZ, -1.2, q), q * 11, 1]; }
  if (t < 4.85) return [.15, .05, -1.2, 11, 1];
  const e = smooth(4.85, 5.2, t), b = 1 - smooth(5.35, 5.55, t);
  return [lerp(.15, mom.g.position.x - .1, e), lerp(.05, 1.4, e), lerp(-1.2, -1.12, e), 11, b];
};
function camAt(t) {
  if (faceShot(t)) { const q = t < T0 ? t : 0; return [SXp + .05, 1.66, kf(q, [[0, .6], [T0, .1]]), SXp, 1.6, TZ + .4, 34]; }
  const p = smooth(4.4, 5.2, t), e = smooth(5.3, 5.7, t);
  return [lerp(.1, .35, p), lerp(1.45, 1.4, p), lerp(lerp(6.4, 5.2, p), 4.0, e), lerp(0, .3, p), lerp(1.1, 1.2, e), TZ, lerp(48, 44, p)];
}
function pose(t) {
  const [cx, cy, cz, tx, ty, tz, fov] = camAt(t), face = faceShot(t);
  for (let i = 0; i < ND; i++) flashLight(i, 0, -99, 0, 1, 0, 0, 0);
  for (let i = 0; i < NL; i++) G.uLC.value[i].set(0, 0, 0);
  const l = lunge(t), [sx, sy, sz, sr, sk] = sliceAt(t);
  slice.position.set(sx, sy, sz); slice.rotation.set(0, 0, sr); slice.scale.setScalar(sk);
  // Sam
  sam.g.position.set(SXp, 0, TZ); sam.hips.position.y = .92;
  if (face) { sam.g.position.set(SXp, 0, TZ + .4); sam.g.rotation.y = 0; const q = t < T0 ? t : 0; POSE.idle(sam, q * .8, 1); sam.setMood('focus'); sam.head.rotation.set(.15, kf(q, [[0, .9], [.4, .2], [.8, .9], [1.1, .5]]), 0); sam.torso.rotation.set(.1, 0, 0); reachTo(sam, 'R', SXp + .3, 1.0, TZ + .4); reachTo(sam, 'L', SXp - .1, .9, TZ + .4); }
  else {
    sam.g.rotation.y = PI / 2; POSE.idle(sam, t * 2, 1); sam.torso.rotation.set(.1 + .5 * l, 0, 0); sam.hips.position.y = .92 - .06 * l; sam.head.rotation.set(-.2 * l, 0, 0);
    sam.setMood(t < 2.4 ? 'grit' : t < 3.45 ? 'grit' : t < 4.7 ? 'shock' : 'shock');
    if (t > 3.9) sam.head.rotation.set(0, -.8 * smooth(4.1, 4.6, t), 0);
    const tgt = t < 3.45 ? [sx - .1, sy + .08, sz] : [SXp + .4, 1.1, TZ]; reachTo(sam, 'R', lerp(SXp + .4, tgt[0], l), lerp(1.1, tgt[1], l), lerp(TZ, tgt[2], l)); reachTo(sam, 'L', SXp - .1, .9, TZ + .05);
  }
  // Kai
  kai.g.position.set(KXp, 0, TZ); kai.hips.position.y = .92; kai.g.visible = !face;
  if (!face) {
    kai.g.rotation.y = -PI / 2; POSE.idle(kai, t * 2 + 1, 1); kai.torso.rotation.set(.1 + .5 * l, 0, 0); kai.hips.position.y = .92 - .06 * l; kai.head.rotation.set(-.2 * l, 0, 0);
    kai.setMood(t < 3.45 ? 'grit' : 'shock'); if (t > 3.9) kai.head.rotation.set(0, .8 * smooth(4.1, 4.6, t), 0);
    const tgt = t < 3.45 ? [sx + .1, sy + .08, sz] : [KXp - .4, 1.1, TZ]; reachTo(kai, 'R', lerp(KXp - .4, tgt[0], l), lerp(1.1, tgt[1], l), lerp(TZ, tgt[2], l)); reachTo(kai, 'L', KXp + .1, .9, TZ + .05);
  }
  // Mom
  const mx = momX(t); mom.g.visible = !face && t > 3.8; mom.g.position.set(mx, 0, -1.1);
  if (mom.g.visible) {
    const w = t > 3.9 && t < 4.7; mom.g.rotation.y = kf(t, [[4.6, -PI / 2], [4.95, -.35]]);
    if (w) { POSE.walk(mom, (t - 3.9) * 2.8, 0, .9); mom.torso.rotation.set(.05, 0, 0); } else { POSE.idle(mom, t * 2, 1); mom.torso.rotation.set(.7 * bend(t), 0, 0); mom.hips.position.y = .92 - .12 * bend(t); }
    mom.setMood(t < 4.7 ? 'calm' : 'smug'); mom.head.rotation.set(0, 0, 0);
    if (t >= 4.7) reachTo(mom, 'R', slice.position.x, slice.position.y, slice.position.z); else reachTo(mom, 'R', mx, .9, -1.1);
    reachTo(mom, 'L', mx + .1, .9, -1.1);
  }
  air.begin();
  if (!face) {
    if (t > 3.9 && t < 4.3) { const a = 1 - (t - 3.9) / .4; for (let i = 0; i < 4; i++) air.put(0, .15 + (i - 1.5) * .08, .1, -1.2, .2 + .2 * (1 - a), .85, .8, .7, .5 * a, {}); }
    if (t > 5.3 && t < 5.7) { const a = 1 - (t - 5.3) / .4; for (let i = 0; i < 4; i++) air.put(1, mom.g.position.x + (i - 1.5) * .1, 1.55, -1.1, .1, 1, .9, .3, a, { add: 1 }); }
  }
  air.end();
  const C = stage.cam;
  C.position.set(cx + .01 * wob(t, 3, 5, 7), cy + .008 * wob(t, 4, 6, 9), cz);
  look.set(tx, ty, tz); C.up.set(0, 1, 0); C.lookAt(look); C.rotateZ(.008 * Math.sin(t * 1.3)); C.fov = fov; C.updateProjectionMatrix();
}
function hud(t) {
  $('radar').style.display = 'none'; $('prompt').style.visibility = 'hidden';
  const face = faceShot(t);
  obj.style.visibility = (!face && t < T0 + .8) ? 'visible' : 'hidden';
  hook.style.visibility = face ? 'visible' : 'hidden';
  meter.style.visibility = face ? 'hidden' : 'visible'; fl.style.visibility = face ? 'hidden' : 'visible';
  const gone = t >= 5.35, thrown = t >= 3.4;
  fl.textContent = gone ? 'SLICES: 0' : 'SLICES: 1'; fl.style.color = gone ? '#ff5a4a' : '#ffb02e';
  let shown = false; for (const [a, b, txt, col] of POPS) if (t >= a && t < b && !face) { pop.textContent = txt; pop.style.color = col; pop.style.transform = `rotate(${txt === 'MINE!' ? 3 : -4}deg) scale(${(1.4 - .4 * EASE.out(clamp((t - a) / .1))).toFixed(3)})`; shown = true; }
  pop.style.visibility = shown ? 'visible' : 'hidden';
  const hg = gone ? 100 : thrown ? 100 : 100; nf.style.width = (t < 2.4 ? 100 : t < 5.35 ? 100 : 0) + '%'; sl.textContent = 'HUNGER ' + (gone ? 0 : 100) + '%'; nf.style.width = (gone ? 3 : 100) + '%';
  const nStars = t >= TM ? 3 : 0; stars.forEach((s, i) => { s.s.style.opacity = i < nStars ? 1 : 0; }); $('stars').style.visibility = 'hidden';
  const T = $('title'), b = t - TM; T.style.visibility = b >= 0 ? 'visible' : 'hidden'; const k = b < .20 ? lerp(1.12, .95, EASE.in(clamp(b / .14))) : 1 + .05 * Math.exp(-(b - .2) * 9) * Math.cos((b - .2) * 24); T.style.transform = `scale(${k.toFixed(4)})`; T.style.opacity = clamp(b / .08) * (1 - clamp((t - (TBACK - .2)) / .15));
  const S = $('sub'), d = t - TM - .1; S.style.visibility = d >= 0 ? 'visible' : 'hidden'; S.style.opacity = clamp(d / .1) * (1 - clamp((t - (TBACK - .2)) / .15)); S.style.transform = `translateY(${(18 * Math.exp(-Math.max(0, d) * 14)).toFixed(1)}px)`;
}
function renderAt(t) { stage.look.exposure = 1.2; stage.render(t, pose, { ghost: .10, back: 1 / 45 }); hud(t); }
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
