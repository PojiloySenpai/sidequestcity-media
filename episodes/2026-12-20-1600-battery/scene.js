// SCENE: "Battery 1%". Mia (19) in a cafe, phone at 1%. 0-1.3 face close-up + hook · 1.3-2.8 socket 1 is TAKEN (orange cable) · 2.8-4.1 socket 2 has a sign
// 4.1-4.7 runs to socket 3 · 4.75 PLUG IN · 4.9-5.6 charge to 100% · 5.7 the screen goes black anyway · 6.3 MISSION PASSED · 8.9 back to the same face (loop).
const stage = new Stage($('c')), scene = stage.scene;
mood({ sky: [.92, .86, .78], ground: [.58, .52, .46], key: [1.0, .90, .76], keyDir: [-.3, .8, .6], fog: [.86, .80, .74], fogRange: [40, 140], fill: [.5, .5, .56] });

const T0 = 1.3, TM = 6.3, TBACK = 8.9, PI = Math.PI;
const MZ = -1.55, WZ = -2.6;                   // Mia's lane, wall plane
const SK = [-.9, .7, 2.3], STX = [-1.1, .5, 2.1];   // socket x, where she stands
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
// a counter and a table for depth
new Build().ink('#ffffff').box(2.4, 1.0, .8, -4.2, .5, -2.1).mesh(mat({ map: woodT }), scene);
new Build().ink('#ffffff').box(1.1, .06, .8, 4.4, .75, -1.0).mesh(mat({ map: woodT }), scene);
new Build().ink('#ffffff').tube(.05, .06, .75, 8, 0).mesh(mat({ map: woodT }), scene).position.set(4.4, 0, -1.0);
// sockets
SK.forEach((x, i) => { new Build().ink('#f4f0e6').box(.2, .2, .04, x, .5, WZ + .03).mesh(mat({ tint: '#f4f0e6' }), scene); new Build().ink('#1a1a1a').box(.03, .06, .02, x - .04, .5, WZ + .06).box(.03, .06, .02, x + .04, .5, WZ + .06).mesh(mat({ tint: '#1a1a1a' }), scene); });
// socket 1: busy, an orange cable to a mini fridge
new Build().ink('#ff8a2a').box(.07, .1, .08, SK[0], .5, WZ + .1).mesh(mat({ tint: '#ff8a2a' }), scene);
new Build().ink('#ff8a2a').beam([SK[0], .46, WZ + .12], [SK[0] + .25, .12, WZ + .45], .035, .035).mesh(mat({ tint: '#ff8a2a' }), scene);
new Build().ink('#e8f0f4').box(.6, .8, .5, SK[0] + .5, .4, WZ + .32).mesh(mat({ tint: '#e8f0f4', env: .2 }), scene);
// socket 2: a sign taped on
quadN([SK[1] - .22, .38, WZ + .07], [SK[1] + .22, .38, WZ + .07], [SK[1] + .22, .68, WZ + .07], [SK[1] - .22, .68, WZ + .07], 1, 1).mesh(mat({ map: signT }), scene);
// socket 3: a tiny LED
const led = new Build().ink('#44ff66').box(.025, .025, .02, SK[2], .62, WZ + .06).mesh(mat({ tint: '#44ff66', glow: 1 }), scene);

// ------------------------------------------------------------ people and the phone
const mia = person({ moods: ['calm', 'focus', 'grit', 'shock', 'smug'], head: 1.2, style: 'short', hair: '#5a2a1a', skin: '#c88a64', top: '#e8605a', topTex: KNIT, pants: '#3a4a7a', build: .95 }, scene);
const phone = group(scene, 0, 0, 0);
new Build().ink('#222').box(.09, .17, .016, 0, 0, 0).mesh(mat({ tint: '#222' }), phone);
const screen = new Build().ink('#9fe8ff').box(.076, .15, .018, 0, 0, .001).mesh(mat({ tint: '#9fe8ff', glow: .9 }), phone);
const air = new Sprites(300, scene);
const _w = new V3();
function reachTo(p, side, wx, wy, wz, pole = [0, -1, -.3]) { p.g.updateMatrixWorld(true); _w.set(wx, wy, wz); p.torso.worldToLocal(_w); p.reach(side, _w.x, _w.y, _w.z, pole); }

// ------------------------------------------------------------ HUD
const stars = makeStars($('stars'), 3); $('stars').style.top = '250px'; $('stars').style.left = '600px';
const titleEl = makeTitle($('title'), SPEC.title); $('sub').textContent = SPEC.sub; $('sub').style.cssText += ';color:#fff;font-size:62px;background:rgba(10,8,30,.82);padding:14px 0;text-shadow:0 3px 0 #000;left:100px;width:880px'; fitText($('sub'), 840);
const obj = document.createElement('div'); obj.style.cssText = 'left:110px;top:250px;padding:20px 28px 22px;background:rgba(10,8,30,.72);border:4px solid rgba(255,226,62,.9);border-radius:10px';
obj.innerHTML = '<div style="font:400 34px/1 \'Archivo Black\';color:#ffe23e;letter-spacing:2px;margin-bottom:12px;text-shadow:0 3px 0 #000">MISSION</div><div class="serif" style="font-size:56px;color:#fff6e4;position:static">Find a socket</div>'; $('hud').append(obj);
const hook = document.createElement('div'); hook.style.cssText = "left:0;width:1080px;top:130px;text-align:center;font:400 108px/1 'Archivo Black';color:#fff;-webkit-text-stroke:13px #12203a;paint-order:stroke fill;text-shadow:0 10px 0 #12203a";
hook.innerHTML = 'BATTERY 1%<div style="font-size:92px;color:#ffe23e;margin-top:14px">FIND A SOCKET</div>'; $('hud').append(hook);
const meter = document.createElement('div'); meter.style.cssText = "left:100px;top:1470px;width:620px;font:400 34px/1 'Archivo Black';color:#fff6e4;letter-spacing:2px;text-shadow:0 3px 0 #000";
meter.innerHTML = '<span id="sl">BATTERY 1%</span><div style="margin-top:12px;height:36px;border:4px solid #fff6e4;background:rgba(10,8,30,.75);padding:3px;box-sizing:border-box"><div id="nf" style="height:100%;width:3%;background:#ff5a4a"></div></div>'; $('hud').append(meter);
const nf = meter.querySelector('#nf'), sl = meter.querySelector('#sl');
const pw = document.createElement('div'); pw.style.cssText = "left:800px;top:640px;width:170px;height:290px;border:9px solid #12203a;border-radius:28px;background:#101830;text-align:center;font:400 54px/290px 'Archivo Black';color:#ff5a4a;box-shadow:0 6px 0 #000"; pw.textContent = '1%'; $('hud').append(pw);
const pop = document.createElement('div'); pop.style.cssText = "left:0;width:1080px;top:330px;text-align:center;font:400 96px/1 'Archivo Black';color:#ffe23e;-webkit-text-stroke:11px #12203a;paint-order:stroke fill;visibility:hidden"; $('hud').append(pop);
const POPS = [[2.15, 2.8, 'TAKEN!', '#ff6a5a'], [3.45, 4.1, 'OUT OF ORDER', '#ff6a5a'], [4.75, 5.35, 'PLUG IN!', '#ffe23e'], [5.7, 6.25, '...?', '#ffffff']];

// ------------------------------------------------------------ one frame, from t alone
const look = new V3();
const faceShot = (t) => t < T0 || t >= TBACK;
const mX = (t) => kf(t, [[T0, -2.4, 'l'], [2.1, STX[0], 'l'], [2.8, STX[0], 'l'], [3.4, STX[1], 'l'], [4.1, STX[1], 'l'], [4.7, STX[2], 'l'], [6.5, STX[2], 'l']]);
const faceY = (t) => kf(t, [[T0, 0], [1.45, PI / 2], [2.0, PI / 2], [2.15, PI], [2.7, PI], [2.85, PI / 2], [3.3, PI / 2], [3.45, PI], [4.0, PI], [4.15, PI / 2], [4.6, PI / 2], [4.75, PI], [5.65, PI], [6.0, 0]]);
const running = (t) => (t > 1.3 && t < 2.1) || (t > 2.8 && t < 3.4) || (t > 4.1 && t < 4.7);
const wS = (t) => [smooth(2.05, 2.25, t) - smooth(2.65, 2.85, t), smooth(3.4, 3.6, t) - smooth(3.95, 4.15, t), smooth(4.65, 4.85, t) - smooth(5.6, 5.8, t)];
function camAt(t) {
  if (faceShot(t)) { const q = t < T0 ? t : 0; return [-2.4 + .02, 1.66, kf(q, [[0, 0.4], [T0, -.05]]), -2.4, 1.6, MZ, 34]; }
  const x = mX(t), p = smooth(4.6, 5.2, t), e = smooth(5.7, 6.3, t);
  return [lerp(x * .85 + .2, x, p), lerp(1.5, 1.4, p), lerp(lerp(6.4, 4.8, p), 3.6, e), lerp(x, x, 1), lerp(1.15, 1.2, e), MZ, lerp(48, 44, p)];
}
function pose(t) {
  const [cx, cy, cz, tx, ty, tz, fov] = camAt(t), face = faceShot(t);
  for (let i = 0; i < ND; i++) flashLight(i, 0, -99, 0, 1, 0, 0, 0);
  for (let i = 0; i < NL; i++) G.uLC.value[i].set(0, 0, 0);
  mia.g.visible = true;
  const x = face ? -2.4 : mX(t), q = t < T0 ? t : 0;
  mia.g.position.set(x, 0, MZ); mia.hips.position.y = .92;
  const w = face ? [0, 0, 0] : wS(t), wsum = w[0] + w[1] + w[2];
  // phone: held in front, raised to the socket at each stop
  let px = x + .12, py = 1.12, pz = MZ + .28;
  for (let i = 0; i < 3; i++) { px = lerp(px, SK[i], w[i]); py = lerp(py, .56, w[i]); pz = lerp(pz, WZ + .12, w[i]); }
  if (face) { mia.g.rotation.y = 0; POSE.idle(mia, q * .8, 1); mia.hips.position.y = .92;
    mia.setMood(q < .6 ? 'focus' : 'shock'); mia.head.rotation.set(.12, 0, .04 * Math.sin(q * 5)); mia.torso.rotation.set(.05, 0, 0);
    px = x + .02; py = 1.16; pz = MZ + .34; reachTo(mia, 'R', px, py, pz); reachTo(mia, 'L', x - .16, 1.0, MZ + .1);
  } else {
    mia.g.rotation.y = faceY(t);
    if (running(t)) { POSE.walk(mia, (t - 1.3) * 3.4, 0, 1.0); mia.hips.position.y = .92 - .04 * Math.abs(Math.cos(t * 10)); mia.setMood('grit'); mia.torso.rotation.set(.18, 0, 0); mia.head.rotation.set(0, 0, 0); }
    else { POSE.idle(mia, t * 2, 1); mia.hips.position.y = .92 - .06 * wsum; mia.torso.rotation.set(.45 * wsum, 0, 0); mia.head.rotation.set(-.2 * wsum, 0, 0);
      mia.setMood(t < 2.15 ? 'focus' : t < 2.9 ? 'shock' : t < 3.45 ? 'grit' : t < 4.15 ? 'shock' : t < 4.7 ? 'grit' : t < 5.1 ? 'focus' : t < 5.7 ? 'smug' : 'shock'); }
    reachTo(mia, 'R', px, py, pz); reachTo(mia, 'L', x - .1 + .04 * Math.sin(t * 11) * (running(t) ? 1 : 0), running(t) ? .95 : (wsum > .3 ? .6 : 1.0), MZ + (wsum > .3 ? -.3 : .08));
    if (t >= 5.6) { mia.g.position.x = x; mia.head.rotation.set(.18 * smooth(5.7, 5.9, t), 0, 0); }
  }
  phone.position.set(px, py, pz); phone.rotation.set(0, 0, 0); phone.rotation.x = -wsum * .5;
  screen.visible = face || t < 5.7 ? (Math.floor(t * 8) % 2 === 0 || (t > 4.9)) : false;
  air.begin();
  if (!face) {
    if (t > 4.7 && t < 5.1) { const a = 1 - (t - 4.7) / .4; for (let i = 0; i < 6; i++) air.put(1, SK[2] + Math.cos(i * 2.1) * (.1 + .3 * (1 - a)), .58 + .15 * Math.sin(i * 1.7 + t * 30), WZ + .15, .12 + .1 * a, 1, .9, .3, .9 * a, { add: 1 }); }
    if (t > 5.7 && t < 6.7) { const q2 = t - 5.7; for (let i = 0; i < 3; i++) air.put(0, SK[2] + .05 * i, .75 + .5 * q2 + .1 * i, WZ + .35, .12 + .25 * q2, .45, .45, .5, .55 * (1 - q2 / 1.0), {}); }
    if (running(t)) for (let i = 0; i < 2; i++) air.put(0, x - .3 - .15 * i, .08, MZ + .05, .25 + .1 * i, .85, .8, .7, .3, {});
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
  meter.style.visibility = face ? 'hidden' : 'visible'; pw.style.visibility = face ? 'hidden' : 'visible';
  let shown = false; for (const [a, b, txt, col] of POPS) if (t >= a && t < b && !face) { pop.textContent = txt; pop.style.color = col; pop.style.transform = `rotate(${txt === 'TAKEN!' ? 3 : -4}deg) scale(${(1.4 - .4 * EASE.out(clamp((t - a) / .1))).toFixed(3)})`; shown = true; }
  pop.style.visibility = shown ? 'visible' : 'hidden';
  const fill = clamp((t - 4.9) / .7), pct = t < 4.9 ? 1 : Math.round(1 + 99 * fill), blink = Math.floor(t * 6) % 2 === 0 || t > 4.9;
  nf.style.width = (t < 4.9 ? 3 : 3 + 97 * fill).toFixed(1) + '%'; nf.style.background = t < 4.9 ? (blink ? '#ff5a4a' : '#8a2a2a') : (pct > 60 ? '#5adf70' : '#ffd23a');
  sl.textContent = (t < 4.9 ? 'BATTERY ' : t < 5.6 ? 'CHARGING ' : 'BATTERY ') + pct + '%';
  pw.textContent = t >= 5.7 ? '' : pct + '%'; pw.style.background = t >= 5.7 ? '#000' : '#101830'; pw.style.color = t < 4.9 ? (blink ? '#ff5a4a' : '#7a2a22') : '#5adf70';
  const nStars = t >= TM ? 3 : 0; stars.forEach((s, i) => { s.s.style.opacity = i < nStars ? 1 : 0; }); $('stars').style.visibility = 'hidden';
  const T = $('title'), b = t - TM; T.style.visibility = b >= 0 ? 'visible' : 'hidden'; const k = b < .20 ? lerp(1.12, .95, EASE.in(clamp(b / .14))) : 1 + .05 * Math.exp(-(b - .2) * 9) * Math.cos((b - .2) * 24); T.style.transform = `scale(${k.toFixed(4)})`; T.style.opacity = clamp(b / .08) * (1 - clamp((t - (TBACK - .2)) / .15));
  const S = $('sub'), d = t - TM - .1; S.style.visibility = d >= 0 ? 'visible' : 'hidden'; S.style.opacity = clamp(d / .1) * (1 - clamp((t - (TBACK - .2)) / .15)); S.style.transform = `translateY(${(18 * Math.exp(-Math.max(0, d) * 14)).toFixed(1)}px)`;
}
function renderAt(t) { stage.look.exposure = 1.2; stage.render(t, pose, { ghost: .10, back: 1 / 45 }); hud(t); }
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
