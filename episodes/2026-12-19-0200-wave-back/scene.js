// SCENE: "Wave Back". Dev (20s) is waved at by a stranger. Waves back with his whole arm. The stranger was waving at the man BEHIND him.
// 0-1.3 face close-up + hook text · 1.3-2.1 Dev scans the street (SOCIAL RISK) · 2.1 big wave · 2.3 man walks past behind him
// 3.6 hug (not for Dev) · 4.4-6.4 casual cover-ups (stretch, scratch) · 6.4 nose in the hedge, MISSION FAILED · 9.6 back to the same face (loop).
const stage = new Stage($('c')), scene = stage.scene;
mood({ sky: [.80, .88, 1.0], ground: [.66, .62, .56], key: [1.0, .93, .80], keyDir: [-.4, .8, .5], fog: [.80, .88, .98], fogRange: [40, 140], fill: [.46, .46, .52] });

const T0 = 1.3, TM = 6.4, TBACK = 9.6;
const DX = -1.2, DZ = -.2, HZ = -1.85;      // Dev stands here; the hedge front is at HZ-.2
const SX0 = 1.55, MZ = -.95;
const STAR_T = [2.2, 3.0, 3.8, 4.6, 5.4];
const quadN = (a, b, c, d, nu, nv, uv) => new Build().quad(a, b, c, d, nu, nv, uv);

// ------------------------------------------------------------ textures
const skyT = tex(64, 256, (g) => { const z = g.createLinearGradient(0, 0, 0, 256); z.addColorStop(0, '#4aa0e8'); z.addColorStop(.7, '#a8d4f8'); z.addColorStop(1, '#e8f2ff'); g.fillStyle = z; g.fillRect(0, 0, 64, 256); });
const paveT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#b9b4a8'); for (let i = 0; i <= 256; i += 64) { rect(g, i, 0, 3, 256, 'rgba(70,64,56,.55)'); rect(g, 0, i, 256, 3, 'rgba(70,64,56,.55)'); } speckle(g, 0, 0, 256, 256, 2500, .12, .1, 2); grime(g, 0, 0, 256, 256, 30, .12); }, { aniso: 8 });
const roadT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#58585f'); speckle(g, 0, 0, 256, 256, 4000, .1, .1, 2); rect(g, 0, 120, 256, 12, '#e8d870'); });
const curbT = tex(32, 32, (g) => { rect(g, 0, 0, 32, 32, '#d8d4c8'); });
const hedgeT = tex(128, 64, (g) => { rect(g, 0, 0, 128, 64, '#2a7a34'); for (let i = 0; i < 70; i++) { const x = (i * 53) % 128, y = (i * 29) % 64; rect(g, x, y, 14, 9, i % 3 ? '#3a9a44' : '#206a2c'); } speckle(g, 0, 0, 128, 64, 500, .25, .25, 2); });
const leafT = tex(32, 32, (g) => { rect(g, 0, 0, 32, 32, '#3fa24a'); speckle(g, 0, 0, 32, 32, 60, .2, .2, 1); });
const barkT = tex(16, 16, (g) => { rect(g, 0, 0, 16, 16, '#6a4528'); rect(g, 3, 0, 2, 16, '#4a2e18'); });
const wallA = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#f0d8a0'); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = 20 + i * 62, y = 22 + j * 62; rect(g, x - 5, y - 5, 48, 54, '#c9a870'); rect(g, x, y, 38, 44, j === 1 && i === 2 ? '#ffe9a0' : '#5a86c0'); rect(g, x + 18, y, 3, 44, '#c9a870'); } speckle(g, 0, 0, 256, 256, 500, .05, .05, 2); });
const wallB = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#c86a5a'); for (let y = 0; y < 256; y += 8) for (let x = (y / 8 % 2) * 8; x < 256; x += 16) rect(g, x, y, 15, 7, `rgba(${90 + (x * 7 + y * 3) % 40},40,34,.35)`); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = 18 + i * 62, y = 24 + j * 62; rect(g, x - 5, y - 5, 48, 54, '#f2e6d0'); rect(g, x, y, 38, 44, '#3a5a90'); } });
const wallC = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#8fc0b8'); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = 20 + i * 62, y = 22 + j * 62; rect(g, x - 4, y - 4, 46, 52, '#eef6f2'); rect(g, x, y, 38, 44, '#4a78a8'); } speckle(g, 0, 0, 256, 256, 400, .05, .05, 2); });
const shopT = tex(256, 96, (g) => { rect(g, 0, 0, 256, 96, '#3a3a52'); rect(g, 0, 0, 256, 30, '#e8a02a'); words(g, 'CORNER CAFE', 128, 22, 20, '#3a2010', { max: 230 }); rect(g, 14, 38, 228, 50, '#8ad0e0'); rect(g, 126, 38, 4, 50, '#3a3a52'); });

// ------------------------------------------------------------ the street
quadN([-90, 0, -70], [90, 0, -70], [90, 70, -70], [-90, 70, -70], 1, 1).mesh(mat({ map: skyT, unlit: true }), scene);
const walk = quadN([-40, 0, 1.7], [40, 0, 1.7], [40, 0, -2.6], [-40, 0, -2.6], 60, 8, [0, 0, 32, 3]).mesh(mat({ map: paveT }), scene);
quadN([-40, 0, 14], [40, 0, 14], [40, 0, 1.7], [-40, 0, 1.7], 40, 20, [0, 0, 20, 8]).mesh(mat({ map: roadT }), scene);
new Build().ink('#ffffff').box(80, .16, .3, 0, .06, 1.85).mesh(mat({ map: curbT }), scene);
// buildings behind the hedge
const bl = (x, w, h, T) => { const z = -5.4; new Build().ink('#ffffff').box(w, h, 5, x, h / 2, z).mesh(mat({ map: T }), scene); };
quadN([-5.5, 0, -2.88], [-1.5, 0, -2.88], [-1.5, 6.6, -2.88], [-5.5, 6.6, -2.88], 4, 6, [0, 0, 2, 3]).mesh(mat({ map: wallB }), scene);
quadN([-1.5, 0, -2.88], [2.6, 0, -2.88], [2.6, 6.6, -2.88], [-1.5, 6.6, -2.88], 4, 6, [0, 0, 2, 3]).mesh(mat({ map: wallA }), scene);
quadN([2.6, 0, -2.88], [7.0, 0, -2.88], [7.0, 6.6, -2.88], [2.6, 6.6, -2.88], 4, 6, [0, 0, 2, 3]).mesh(mat({ map: wallC }), scene);
quadN([-1.5, 0.02, -2.86], [2.6, 0.02, -2.86], [2.6, 2.6, -2.86], [-1.5, 2.6, -2.86], 1, 1).mesh(mat({ map: shopT, unlit: false }), scene);
bl(-9, 7, 9, wallA); bl(10.5, 7, 8, wallB); bl(0, 40, 12, wallC); // far fill
// hedge (the face of it is at HZ-.2)
const hedge = group(scene, 0, 0, 0);
new Build().ink('#ffffff').box(9, 1.75, .9, -.2, .87, HZ - .65).mesh(mat({ map: hedgeT }), hedge);
new Build().ink('#ffffff').box(9, .12, 1.0, -.2, 1.78, HZ - .65).mesh(mat({ map: leafT }), hedge);
// a tree and a lamp post for depth
new Build().ink('#ffffff').tube(.12, .16, 2.4, 8, 0).mesh(mat({ map: barkT }), scene).position.set(4.6, 0, -1.9);
const crown = group(scene, 4.6, 2.7, -1.9);
new Build().ink('#ffffff').ball(.9, .8, .9, 10, 7).mesh(mat({ map: leafT }), crown);
new Build().ink('#ffffff').ball(.6, .55, .6, 8, 6).mesh(mat({ map: leafT }), crown).position.set(-.5, .5, .1);
new Build().ink('#5a5a68').tube(.05, .07, 3.6, 8, 0).mesh(mat({ tint: '#5a5a68' }), scene).position.set(-3.1, 0, 1.2);
new Build().ink('#ffffff').ball(.22, .16, .22, 8, 5).mesh(mat({ tint: '#fff2b8', glow: .6 }), scene).position.set(-3.1, 3.7, 1.2);

// ------------------------------------------------------------ people
const mk = (o) => person({ moods: ['calm', 'focus', 'grit', 'shock', 'smug'], head: 1.2, ...o }, scene);
const dev = mk({ style: 'short', hair: '#1c1410', skin: '#b97f58', top: '#3a9a78', topTex: KNIT, pants: '#34508a', build: 1.0 });
const mm = mk({ style: 'cap', cap: '#c83a3a', hair: '#3a2a1a', skin: '#d8a07c', top: '#6a4ab0', pants: '#4a4a52', build: 1.3, moustache: true });
const ss = mk({ style: 'short', hair: '#d8a03a', skin: '#e6b08c', top: '#e8902a', topTex: KNIT, pants: '#2a2a3a', build: .95, glasses: false });
const air = new Sprites(300, scene);
const _w = new V3(), _h = new V3();
function reachTo(p, side, wx, wy, wz, pole = [0, -1, -.3]) { p.g.updateMatrixWorld(true); _w.set(wx, wy, wz); p.torso.worldToLocal(_w); p.reach(side, _w.x, _w.y, _w.z, pole); }
function headPos(p) { p.g.updateMatrixWorld(true); p.head.getWorldPosition(_h); return _h; }

// ------------------------------------------------------------ HUD
const stars = makeStars($('stars'), 5); $('stars').style.top = '250px'; $('stars').style.left = '600px';
const titleEl = makeTitle($('title'), SPEC.title); $('sub').textContent = SPEC.sub; $('sub').style.cssText += ';color:#fff;font-size:62px;background:rgba(10,8,30,.82);padding:14px 0;text-shadow:0 3px 0 #000;left:100px;width:880px'; fitText($('sub'), 840);
const obj = document.createElement('div'); obj.style.cssText = 'left:110px;top:250px;padding:20px 28px 22px;background:rgba(10,8,30,.72);border:4px solid rgba(255,226,62,.9);border-radius:10px';
obj.innerHTML = '<div style="font:400 34px/1 \'Archivo Black\';color:#ffe23e;letter-spacing:2px;margin-bottom:12px;text-shadow:0 3px 0 #000">MISSION</div><div class="serif" style="font-size:62px;color:#fff6e4;position:static">Wave back</div>'; $('hud').append(obj);
const hook = document.createElement('div'); hook.style.cssText = "left:0;width:1080px;top:130px;text-align:center;font:400 100px/1 'Archivo Black';color:#fff;-webkit-text-stroke:13px #12203a;paint-order:stroke fill;text-shadow:0 10px 0 #12203a";
hook.innerHTML = 'SOMEONE WAVED<br>AT ME<div style="font-size:92px;color:#ffe23e;margin-top:14px">WAVE BACK?</div>'; $('hud').append(hook);
const meter = document.createElement('div'); meter.style.cssText = "left:100px;top:1470px;width:620px;font:400 34px/1 'Archivo Black';color:#fff6e4;letter-spacing:2px;text-shadow:0 3px 0 #000";
meter.innerHTML = '<span id="sl">SOCIAL RISK 0%</span><div style="margin-top:12px;height:36px;border:4px solid #fff6e4;background:rgba(10,8,30,.75);padding:3px;box-sizing:border-box"><div id="nf" style="height:100%;width:0%;background:#8fd0ff"></div></div>'; $('hud').append(meter);
const nf = meter.querySelector('#nf'), sl = meter.querySelector('#sl');
const pop = document.createElement('div'); pop.style.cssText = "left:0;width:1080px;top:330px;text-align:center;font:400 96px/1 'Archivo Black';color:#ffe23e;-webkit-text-stroke:11px #12203a;paint-order:stroke fill;visibility:hidden"; $('hud').append(pop);
const POPS = [[2.1, 2.7, 'WAVE!', '#ffe23e'], [3.55, 4.3, 'NOT FOR YOU?!', '#ff6a5a'], [4.45, 5.1, 'STRETCH...', '#ffe23e'], [5.15, 5.9, 'SO CASUAL', '#ffe23e']];

// ------------------------------------------------------------ one frame, from t alone
const look = new V3();
const faceShot = (t) => t < T0 || t >= TBACK;
const mX = (t) => kf(t, [[.8, -3.4, 'l'], [3.6, .75, 'l']]);
const sX = (t) => kf(t, [[0, SX0], [3.3, SX0], [3.65, 1.3]]);
const devWalkZ = (t) => kf(t, [[6.0, DZ, 'l'], [6.55, HZ, 'l']]);
function camAt(t) {
  if (faceShot(t)) { const q = t < T0 ? t : 0; return [.2, 1.66, kf(q, [[0, 1.95], [T0, 1.5]]), DX + .02, 1.74, DZ, 34]; }
  const a = smooth(4.1, 4.9, t), b = smooth(5.9, 6.5, t);
  const cx = lerp(lerp(.1 + .04 * (t - T0), -1.0, a), .5, b), cy = lerp(1.45, 1.5, a), cz = lerp(lerp(6.7, 4.6, a), 5.2, b);
  return [cx, cy, cz, lerp(lerp(.1, -1.1, a), -1.2, b), lerp(1.15, 1.2, a), lerp(0, lerp(0, -1.0, b), 1), lerp(48, 46, a)];
}
function wave(p, side, x, z, t, amp, dir = 1) { reachTo(p, side, x + dir * (.22 + amp * .30 * Math.sin(t * 17)), 1.82 + amp * .05 * Math.sin(t * 17), z + .38); }
function pose(t) {
  const [cx, cy, cz, tx, ty, tz, fov] = camAt(t), face = faceShot(t);
  for (let i = 0; i < ND; i++) flashLight(i, 0, -99, 0, 1, 0, 0, 0);
  for (let i = 0; i < NL; i++) G.uLC.value[i].set(0, 0, 0);
  dev.g.visible = true;
  mm.g.visible = ss.g.visible = !face;
  hedge.position.set(0, 0, 0); hedge.rotation.set(0, 0, 0);

  // --- Dev
  if (face) {
    const q = t < T0 ? t : 0; dev.g.position.set(DX, 0, DZ); dev.g.rotation.y = 1.15; POSE.idle(dev, q * .8, 1); dev.hips.position.y = .92;
    const gl = kf(q, [[0, 0], [.3, 0], [.5, -.9], [.9, -.9], [1.1, 0]]);
    dev.setMood(q < .3 ? 'calm' : q < 1.05 ? 'focus' : 'shock'); dev.head.rotation.set(.03, gl, .04 * Math.sin(q * 5)); dev.torso.rotation.set(.03, 0, 0);
    reachTo(dev, 'L', DX + .1, 1.0, DZ - .1); reachTo(dev, 'R', DX + .1, 1.0, DZ + .3);
  } else {
    const wz = devWalkZ(t), turn = kf(t, [[5.8, Math.PI / 2], [6.2, Math.PI]]);
    dev.g.position.set(DX, 0, wz); dev.g.rotation.y = turn; dev.hips.position.y = .92;
    const walking = t > 6.0 && t < 6.55;
    if (walking) POSE.walk(dev, (t - 6.0) * 2.4, 0, 1.0); else POSE.idle(dev, t * 2, 1);
    dev.hips.position.y = .92;
    // head scan 1.3-2.1
    const scan = kf(t, [[1.3, 0], [1.5, .8], [1.8, -.8], [2.05, 0]]);
    dev.head.rotation.set(0, t < 2.1 ? scan : 0, 0);
    dev.setMood(t < 1.9 ? 'calm' : t < 3.3 ? 'smug' : t < 4.4 ? 'shock' : t < 6.4 ? 'grit' : 'shock');
    const up = smooth(2.05, 2.3, t), swing = t < 3.0 ? 1 : .08, dir = 1;
    if (t < 4.4) { if (up < .01) { reachTo(dev, 'R', DX + .1, 1.0, DZ + .3); } else wave(dev, 'R', DX, DZ, t, swing * up, dir); if (t > 2.05) dev.torso.rotation.z = -.05 * up; reachTo(dev, 'L', DX - .1, .95, DZ - .2); }
    else if (t < 5.1) { const e = smooth(4.4, 4.7, t); dev.torso.rotation.set(-.25 * e, 0, 0); dev.head.rotation.set(-.35 * e, 0, 0); reachTo(dev, 'R', DX + .15, lerp(1.7, 2.2, e), DZ + .35); reachTo(dev, 'L', DX - .15, lerp(.95, 2.2, e), DZ - .35); }
    else { const hp = headPos(dev); dev.head.rotation.set(0, 0, .08); reachTo(dev, 'R', hp.x + .02, hp.y + .26 + .03 * Math.sin(t * 16), hp.z + .1); reachTo(dev, 'L', DX - .1 * Math.cos(turn), .9, wz); }
    if (t >= 6.55) { const sh = Math.sin(t * 38) * .02; dev.g.position.x += sh; hedge.position.x = sh * .5; hedge.rotation.z = .01 * Math.sin(t * 30); dev.torso.rotation.x = .5; dev.head.rotation.x = .2; }
  }

  // --- the man (walks in from behind Dev) and the stranger
  mm.g.position.set(mX(t), 0, MZ); mm.g.rotation.y = Math.PI / 2; mm.hips.position.y = .92;
  ss.g.position.set(sX(t), 0, MZ); ss.g.rotation.y = -Math.PI / 2; ss.hips.position.y = .92;
  const hugging = t >= 3.65, sway = hugging ? .05 * Math.sin((t - 3.65) * 6) : 0;
  if (t < 3.6) { POSE.walk(mm, (t - .8) * 2.0, 0, .9); mm.setMood('calm'); } else { POSE.idle(mm, t * 2, 3); mm.setMood('smug'); mm.torso.rotation.set(.1, sway, 0); }
  if (hugging) { POSE.idle(ss, t * 2, 5); ss.setMood('smug'); ss.torso.rotation.set(.1, -sway, 0); } else { POSE.idle(ss, t * 2, 5); ss.setMood('calm'); }
  const mx = mX(t), sx = sX(t);
  if (!face) {
    if (hugging) {
      reachTo(mm, 'L', sx + .1, 1.35, MZ - .28); reachTo(mm, 'R', sx + .1, 1.35, MZ + .28);
      reachTo(ss, 'L', mx - .1, 1.35, MZ + .28); reachTo(ss, 'R', mx - .1, 1.35, MZ - .28);
    } else {
      wave(ss, 'L', sx, MZ, t, 1, -1);
      reachTo(ss, 'R', sx - .1, .95, MZ - .1);
      reachTo(mm, 'R', mx + .1, 1.0, MZ + .3); reachTo(mm, 'L', mx - .1, 1.0, MZ - .3);
    }
  }

  // --- dust puffs, hug hearts, leaf burst
  air.begin();
  if (!face) {
    if (t > 6.05 && t < 6.55) air.put(0, DX - .1, .12, devWalkZ(t) + .3, .6, .85, .8, .7, .35);
    if (t > 3.7 && t < 5.2) for (let i = 0; i < 5; i++) { const a = i * 1.26 + t * 2.2, r = .5 + .2 * Math.sin(t * 3 + i), ph = (t * 1.1 + i * .2) % 1; air.put(1, (mx + sx) / 2 + Math.cos(a) * r * .8, 1.9 + ph * .9, MZ + Math.sin(a) * .2, .38 + .12 * Math.sin(t * 9 + i), 1, .45, .6, .9 * (1 - ph), { add: 1 }); }
    if (t > 6.5 && t < 7.1) for (let i = 0; i < 10; i++) { const ph = ((t - 6.5) * 1.4 + i * .05) % 1; air.put(3, DX + Math.cos(i * 2.1) * .5, 1.4 + ph * .8 * (1 + (i % 3) * .3), HZ + .2 + Math.sin(i * 1.7) * .3, .16, .35, .85, .3, .9 * (1 - ph)); }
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
  meter.style.visibility = face ? 'hidden' : 'visible';
  let shown = false; for (const [a, b, txt, col] of POPS) if (t >= a && t < b && !face) { pop.textContent = txt; pop.style.color = col; pop.style.transform = `rotate(${txt === 'WAVE!' ? 3 : -4}deg) scale(${(1.4 - .4 * EASE.out(clamp((t - a) / .1))).toFixed(3)})`; shown = true; }
  pop.style.visibility = shown ? 'visible' : 'hidden';
  const risk = kf(t, [[1.3, 0], [2.1, .42], [2.35, .62], [3.5, 1]]), cr = clamp((t - 3.6) / .5);
  const val = Math.round(100 * (t < 3.6 ? risk : 1));
  nf.style.width = (100 * (t < 3.6 ? risk : 1)).toFixed(1) + '%'; nf.style.background = val < 60 ? '#8fd0ff' : '#ff6a5a';
  sl.textContent = t < 3.6 ? 'SOCIAL RISK ' + val + '%' : 'CRINGE ' + Math.round(100 * cr) + '%';
  if (t >= 3.6) { nf.style.width = (100 * cr).toFixed(1) + '%'; nf.style.background = '#ff3a3a'; }
  const nStars = STAR_T.filter((s) => t >= s).length; stars.forEach((s, i) => { s.s.style.opacity = i < nStars ? 1 : 0; }); $('stars').style.visibility = 'hidden';
  const T = $('title'), b = t - TM; T.style.visibility = b >= 0 ? 'visible' : 'hidden'; const k = b < .20 ? lerp(1.12, .95, EASE.in(clamp(b / .14))) : 1 + .05 * Math.exp(-(b - .2) * 9) * Math.cos((b - .2) * 24); T.style.transform = `scale(${k.toFixed(4)})`; T.style.opacity = clamp(b / .08) * (1 - clamp((t - (TBACK - .2)) / .15)); T.style.filter = b > .13 && b < .22 ? 'brightness(1.9)' : 'none';
  const S = $('sub'), d = t - TM - .1; S.style.visibility = d >= 0 ? 'visible' : 'hidden'; S.style.opacity = clamp(d / .1) * (1 - clamp((t - (TBACK - .2)) / .15)); S.style.transform = `translateY(${(18 * Math.exp(-Math.max(0, d) * 14)).toFixed(1)}px)`;
}
function renderAt(t) { stage.look.exposure = 1.2; stage.render(t, pose, { ghost: .10, back: 1 / 45 }); hud(t); }
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
