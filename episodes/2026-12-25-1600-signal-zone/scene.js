// SCENE: "Signal zone". Dana (dressing gown) holds a laptop overhead, 1 Wi-Fi bar. Living room, wardrobe on the back wall.
// 0-1.2 face close-up + hook · 1.2-2.3 wide, shuffles around, bars flicker · 2.3-3.0 walks to the chair, steps up (3 bars)
// 3.45-4.1 jumps onto the wardrobe (4 bars) · 4.1-4.5 turns to camera on top, 5/5 BARS · 4.7 LOADING... · 5.0 MISSION FAILED "NO NEW EMAILS" · 8.0 same face (loop)
const stage = new Stage($('c')), scene = stage.scene;
mood({ sky: [.92, .88, .80], ground: [.60, .56, .52], key: [1.0, .93, .80], keyDir: [-.4, .8, .5], fog: [.86, .82, .74], fogRange: [40, 140], fill: [.56, .54, .54] });

const T0 = 1.2, TM = 5.0, TBACK = 8.0, PI = Math.PI;
const WH = 1.9, WX0 = 0, WX1 = 1.5, WZ = -2, WD = .6;          // wardrobe: height, x range, back wall z, depth
const CX = -.5, CZ = -1.7, CH = .46;                           // chair spot and seat height
const TOPX = .72;
const quadN = (a, b, c, d, nu, nv, uv) => new Build().quad(a, b, c, d, nu, nv, uv);

// ------------------------------------------------------------ textures
const floorT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#c49a68'); for (let i = 0; i < 8; i++) { rect(g, 0, i * 32, 256, 2, '#94683c'); rect(g, (i % 2) * 64 + 32, i * 32, 2, 32, '#94683c'); } speckle(g, 0, 0, 256, 256, 1500, .08, .08, 2); grime(g, 0, 0, 256, 256, 20, .1); }, { aniso: 8 });
const wallT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#a8d0c8'); for (let i = 0; i < 8; i++) rect(g, i * 32, 0, 3, 256, '#98c0b8'); rect(g, 0, 232, 256, 24, '#f4ecd8'); rect(g, 0, 228, 256, 5, '#d8cdb0'); speckle(g, 0, 0, 256, 256, 500, .05, .05, 2); });
const woodT = tex(128, 256, (g) => { rect(g, 0, 0, 128, 256, '#8a5a34'); for (let i = 0; i < 9; i++) rect(g, 0, i * 28 + 4, 128, 2, '#74482a'); speckle(g, 0, 0, 128, 256, 400, .06, .06, 1); });
const doorsT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#9a6a3e'); rect(g, 10, 10, 112, 236, '#8a5a34'); rect(g, 134, 10, 112, 236, '#8a5a34'); rect(g, 22, 22, 88, 100, '#9e6e42'); rect(g, 22, 136, 88, 98, '#9e6e42'); rect(g, 146, 22, 88, 100, '#9e6e42'); rect(g, 146, 136, 88, 98, '#9e6e42'); rect(g, 126, 0, 4, 256, '#5a3820'); speckle(g, 0, 0, 256, 256, 400, .05, .05, 1); });
const rugT = tex(64, 64, (g) => { rect(g, 0, 0, 64, 64, '#c8523a'); rect(g, 5, 5, 54, 54, '#e8d8a8'); rect(g, 11, 11, 42, 42, '#c8523a'); speckle(g, 0, 0, 64, 64, 200, .1, .1, 1); });
const screenT = (ok) => tex(128, 96, (g) => {
  rect(g, 0, 0, 128, 96, ok ? '#1d4a2a' : '#10203a');
  g.lineCap = 'round'; g.lineWidth = 7; g.strokeStyle = ok ? '#5adf70' : '#6aa0ff';
  for (let r = 1; r <= 3; r++) { g.beginPath(); g.arc(64, 70, r * 15, PI * 1.2, PI * 1.8); g.stroke(); }
  g.fillStyle = g.strokeStyle; g.beginPath(); g.arc(64, 70, 5, 0, PI * 2); g.fill();
  if (!ok) { g.strokeStyle = '#ff5a4a'; g.lineWidth = 8; g.beginPath(); g.moveTo(40, 20); g.lineTo(88, 74); g.moveTo(88, 20); g.lineTo(40, 74); g.stroke(); }
});
const scrBad = screenT(false), scrOk = screenT(true);

// ------------------------------------------------------------ the room
quadN([-3, 0, 8], [3.6, 0, 8], [3.6, 0, WZ], [-3, 0, WZ], 10, 10, [0, 0, 3, 3]).mesh(mat({ map: floorT }), scene);
quadN([-3, 0, WZ], [3.6, 0, WZ], [3.6, 9, WZ], [-3, 9, WZ], 6, 4, [0, 0, 4, 2.6]).mesh(mat({ map: wallT }), scene);
quadN([-3, 0, 8], [-3, 0, WZ], [-3, 9, WZ], [-3, 9, 8], 10, 4, [0, 0, 6, 2.6]).mesh(mat({ map: wallT }), scene);
new Build().ink('#c8523a').box(2.6, .02, 1.7, -.5, .012, -.2).mesh(mat({ map: rugT }), scene);
// window on the left wall, sofa, plant
new Build().ink('#fff4d8').box(.06, 1.3, 1.5, -2.97, 2.1, -.2).mesh(mat({ tint: '#fff4d8', glow: .9 }), scene);
new Build().ink('#f4ecd8').box(.08, .08, 1.62, -2.95, 2.78, -.2).box(.08, .08, 1.62, -2.95, 1.42, -.2).box(.08, 1.4, .08, -2.95, 2.1, -1.0).box(.08, 1.4, .08, -2.95, 2.1, .6).mesh(mat({ tint: '#f4ecd8' }), scene);
new Build().ink('#5a78c8').box(.9, .45, 1.9, -2.4, .25, 1.2).box(.3, .55, 1.9, -2.7, .6, 1.2).mesh(mat({ tint: '#5a78c8' }), scene);
new Build().ink('#a85a3a').tube(.18, .14, .36).mesh(mat({ tint: '#a85a3a' }), group(scene, 2.5, 0, -1.4));
new Build().ink('#3a9a4a').ball(.3, .34, .3, 8, 6).ball(.22, .3, .22, 8, 6).mesh(mat({ tint: '#3a9a4a' }), group(scene, 2.5, .72, -1.4));
// the wardrobe
const wcx = (WX0 + WX1) / 2, wcz = WZ + WD / 2;
new Build().ink('#8a5a34').box(WX1 - WX0, WH, WD, wcx, WH / 2, wcz).mesh(mat({ map: woodT }), scene);
quadN([WX0, 0, WZ + WD + .01], [WX1, 0, WZ + WD + .01], [WX1, WH, WZ + WD + .01], [WX0, WH, WZ + WD + .01], 1, 1).mesh(mat({ map: doorsT }), scene);
new Build().ink('#f0c43a').box(.04, .22, .05, wcx - .08, .95, WZ + WD + .04).box(.04, .22, .05, wcx + .08, .95, WZ + WD + .04).mesh(mat({ tint: '#ffd62a', env: .4, glow: .3 }), scene);
new Build().ink('#5a3820').box(WX1 - WX0 + .08, .06, WD + .08, wcx, WH + .03, wcz).mesh(mat({ tint: '#6a4226' }), scene);
// the chair
const chair = group(scene, CX, 0, CZ);
new Build().ink('#d8a850').box(.46, .05, .46, 0, CH - .03, 0).box(.46, .5, .05, 0, CH + .25, -.2).mesh(mat({ tint: '#d8a850' }), chair);
for (const [lx, lz] of [[-.2, -.2], [.2, -.2], [-.2, .2], [.2, .2]]) new Build().ink('#a87a30').box(.05, CH - .05, .05, lx, (CH - .05) / 2, lz).mesh(mat({ tint: '#a87a30' }), chair);

// ------------------------------------------------------------ Dana and the laptop
const dana = person({ moods: ['calm', 'focus', 'grit', 'smug', 'shock'], head: 1.2, style: 'bun', hair: '#5a3a2a', skin: '#e8b890', glasses: true, top: '#8a4ab0', topTex: KNIT, pants: '#6a3a8a', build: 1.1 }, scene);
const lap = group(scene, 0, 0, 0);
new Build().ink('#2a2a34').box(.56, .04, .34, 0, 0, 0).mesh(mat({ tint: '#2a2a34' }), lap);
new Build().ink('#c8ccd8').box(.5, .34, .025, 0, .19, -.15).mesh(mat({ tint: '#c8ccd8', env: .3 }), lap);
const scrA = new Build().quad([-.22, .03, -.136], [.22, .03, -.136], [.22, .33, -.136], [-.22, .33, -.136], 1, 1).mesh(mat({ map: scrBad, glow: .9 }), lap);
const scrB = new Build().quad([-.22, .03, -.136], [.22, .03, -.136], [.22, .33, -.136], [-.22, .33, -.136], 1, 1).mesh(mat({ map: scrOk, glow: .9 }), lap);
const air = new Sprites(300, scene);
const _w = new V3();
function reachTo(p, side, wx, wy, wz, pole = [0, -1, -.3]) { p.g.updateMatrixWorld(true); _w.set(wx, wy, wz); p.torso.worldToLocal(_w); p.reach(side, _w.x, _w.y, _w.z, pole); }

// ------------------------------------------------------------ HUD
$('stars').style.visibility = 'hidden';
const titleEl = makeTitle($('title'), SPEC.title); $('sub').textContent = SPEC.sub; $('sub').style.cssText += ';color:#fff;font:400 74px/1 \'Archivo Black\';background:rgba(10,8,30,.88);padding:16px 0;left:60px;width:960px'; fitText($('sub'), 900);
const hook = document.createElement('div'); hook.style.cssText = "left:0;width:1080px;top:120px;text-align:center;font:400 112px/1 'Archivo Black';color:#fff;-webkit-text-stroke:13px #12203a;paint-order:stroke fill;text-shadow:0 10px 0 #12203a";
hook.innerHTML = 'ONE BAR.<div style="font-size:112px;color:#ffe23e;margin-top:10px">FIND IT.</div>'; $('hud').append(hook);
const meter = document.createElement('div'); meter.style.cssText = "left:240px;width:600px;background:rgba(10,8,30,.7);border-radius:14px;padding:14px 20px 18px;text-align:center;top:520px";
meter.innerHTML = '<div style="font:400 50px/1 \'Archivo Black\';color:#fff;-webkit-text-stroke:6px #12203a;paint-order:stroke fill">WI-FI SIGNAL</div><div id="bars" style="display:flex;justify-content:center;align-items:flex-end;gap:14px;height:110px;margin-top:12px"></div><div id="st" style="font:400 44px/1 \'Archivo Black\';color:#ffe23e;margin-top:10px;-webkit-text-stroke:6px #12203a;paint-order:stroke fill"></div>'; $('hud').append(meter);
const BARS = []; for (let i = 0; i < 5; i++) { const b = document.createElement('div'); b.style.cssText = `width:56px;height:${28 + i * 20}px;background:#3a4258;border:4px solid #fff`; meter.querySelector('#bars').append(b); BARS.push(b); }
const ST = meter.querySelector('#st');
const pop = document.createElement('div'); pop.style.cssText = "left:0;width:1080px;top:1740px;text-align:center;font:400 96px/1 'Archivo Black';color:#ffe23e;-webkit-text-stroke:11px #12203a;paint-order:stroke fill;visibility:hidden"; $('hud').append(pop);
const POPS = [[1.3, 1.9, '1 BAR?!', '#ff9a5a'], [2.85, 3.4, 'CHAIR!', '#ffe23e'], [3.5, 4.1, 'BOING!', '#5adf70'], [4.25, 4.75, '5/5 BARS!', '#5adf70'], [4.75, 5.0, 'LOADING...', '#fff']];

// ------------------------------------------------------------ timeline
const sig = (s) => s < 1.6 ? 1 : s < 1.85 ? 2 : s < 2.15 ? 1 : s < 2.4 ? 2 : s < 2.75 ? 1 : s < 3.2 ? 3 : s < 3.4 ? 2 : s < 3.7 ? 3 : s < 4.25 ? 4 : 5;
const PX = (s) => kf(s, [[0, -.9], [T0, -.9], [1.6, -1.5], [2.0, -.6], [2.3, -1.3], [2.9, -.85]]);
const stepA = smooth(2.85, 3.15, 0);   // (unused guard)
function place(s) {
  // returns [x, y, z, yaw]
  let x, z, y = 0, yaw;
  if (s < 2.35) { x = kf(s, [[0, -.9], [T0, -.9], [1.55, -1.2], [1.95, -.5], [2.35, -1.0]]); z = .2; yaw = kf(s, [[0, 0], [2.0, 0], [2.35, 0]]); }
  else if (s < 3.15) { const k = smooth(2.35, 3.15, s); x = lerp(-1.0, CX, k); z = lerp(.2, CZ, k); yaw = lerp(0, 2.1, smooth(2.35, 2.7, s)); y = CH * smooth(2.9, 3.15, s); }
  else if (s < 3.45) { x = CX; z = CZ; yaw = kf(s, [[3.15, 2.1], [3.4, PI / 2]]); y = CH; }
  else { const k = smooth(3.45, 4.1, s); x = lerp(CX, TOPX, k); z = CZ; yaw = kf(s, [[3.45, PI / 2], [4.1, PI / 2], [4.5, 0]]); y = lerp(CH, WH, smooth(3.55, 4.1, s)) + .6 * Math.sin(PI * clamp((s - 3.45) / .65)); }
  return [x, y, z, yaw];
}
const HIP = (s) => kf(s, [[0, .92], [3.2, .92], [3.4, .72], [3.55, .92], [4.1, .92], [4.2, .74], [4.45, .92]]);
const walking = (s) => (s > 1.3 && s < 2.35) || (s > 2.35 && s < 2.9);
const look = new V3();
function camAt(s, px) {
  if (s < T0) { const p = s / T0; return [px + .02, 1.8, lerp(2.0, 1.75, p), px, 1.95, 0, 36]; }
  const a = smooth(T0, 2.1, s), u = smooth(3.0, 4.3, s);
  let P = [lerp(px + .02, -.1, a), lerp(1.8, 1.55, a), lerp(1.75, 4.0, a)], L = [lerp(px, -.2, a), lerp(1.95, 1.4, a), lerp(0, -1, a)], fov = lerp(36, 52, a);
  P = [lerp(P[0], .5, u), lerp(P[1], 3.3, u), lerp(P[2], 4.6, u)]; L = [lerp(L[0], .55, u), lerp(L[1], 3.4, u), lerp(L[2], -1.7, u)]; fov = lerp(fov, 58, u);
  return [...P, ...L, fov];
}
function pose(t) {
  const s = t >= TBACK ? 0 : t, face = s < T0;
  for (let i = 0; i < ND; i++) flashLight(i, 0, -99, 0, 1, 0, 0, 0);
  for (let i = 0; i < NL; i++) G.uLC.value[i].set(0, 0, 0);
  const [x, y, z, yaw] = place(s), hipY = HIP(s);
  dana.g.position.set(x, y, z); dana.g.rotation.y = yaw; dana.hips.position.y = hipY;
  const [cx, cy, cz, tx, ty, tz, fov] = camAt(s, x);
  const moving = walking(s), onTop = s > 4.45;
  if (face) { POSE.idle(dana, s * 1.4, 1); dana.setMood(s < .8 ? 'grit' : 'focus'); dana.head.rotation.set(-.06, .16 * Math.sin(s * 5), .03 * Math.sin(s * 9)); dana.torso.rotation.set(.0, 0, 0); }
  else if (moving) { POSE.walk(dana, (s - 1.3) * 3.4, 0, 1); dana.hips.position.y = hipY - .03 * Math.abs(Math.cos(s * 9)); dana.setMood(s < 2.3 ? 'grit' : 'focus'); dana.torso.rotation.set(-.04, 0, .05 * Math.sin(s * 9)); dana.head.rotation.set(-.2, 0, 0); }
  else { POSE.idle(dana, s * 2, 1); dana.torso.rotation.set(-.04, 0, 0); dana.head.rotation.set(s > 3.4 && s < 4.4 ? -.3 : -.15, 0, 0); dana.setMood(onTop ? (s < 5.0 ? 'shock' : 'calm') : s < 3.45 ? 'focus' : 'grit'); }
  // ---- laptop overhead, held by both hands
  const th = yaw * .35, lx = x, ly = y + 1.98, lz = z;
  lap.position.set(lx, ly, lz); lap.rotation.set(0, th, 0);
  const sg = sig(s); scrA.visible = sg < 5 || s < 4.7; scrB.visible = !scrA.visible; scrA.visible = !scrB.visible;
  const hl = [lx + .24 * Math.cos(th), ly - .02, lz - .24 * Math.sin(th)], hr = [lx - .24 * Math.cos(th), ly - .02, lz + .24 * Math.sin(th)];
  reachTo(dana, 'L', ...hl, [0, -1, -.2]); reachTo(dana, 'R', ...hr, [0, -1, -.2]);
  // ---- effects
  air.begin();
  if (!face && s > 4.1 && s < 4.7) { const a = 1 - (s - 4.1) / .6; for (let i = 0; i < 6; i++) air.put(0, x + (i - 3) * .12, WH + .05, z + .25, .3, .9, .88, .8, .35 * a, { vel: [(i - 3) * .3, .3, .2] }); }
  if (!face && s > 4.3 && s < 5.4) { const a = 1 - (s - 4.3) / 1.1; for (let i = 0; i < 8; i++) air.put(3, lx + (i - 4) * .12, ly + .25 + .1 * (i % 3), lz, .1, 1, .95, .5, a, { add: 1, vel: [(i - 4) * .5, .6, 0] }); }
  air.end();
  const C = stage.cam;
  C.position.set(cx + .008 * wob(s, 3, 5, 7), cy + .006 * wob(s, 4, 6, 9) + (s > 4.1 && s < 4.3 ? .02 * Math.sin(s * 80) : 0), cz);
  look.set(tx, ty, tz); C.up.set(0, 1, 0); C.lookAt(look); C.rotateZ(.006 * Math.sin(s * 1.3)); C.fov = fov; C.updateProjectionMatrix();
}
function hud(t) {
  $('radar').style.display = 'none'; $('prompt').style.visibility = 'hidden';
  const s = t >= TBACK ? 0 : t, face = s < T0, sg = sig(s);
  hook.style.visibility = face ? 'visible' : 'hidden';
  meter.style.visibility = face ? 'hidden' : 'visible'; meter.style.top = face ? '440px' : '90px'; meter.style.left = face ? '300px' : '30px'; meter.style.width = face ? '480px' : '420px'; meter.style.transform = face ? 'scale(.9)' : 'scale(.8)'; meter.style.transformOrigin = '0 0';
  for (let i = 0; i < 5; i++) BARS[i].style.background = i < sg ? (sg >= 4 ? '#5adf70' : sg >= 3 ? '#ffe23e' : '#ff6a5a') : '#3a4258';
  ST.textContent = 'BARS ' + sg + '/5';
  let shown = false; for (const [a, b, txt, col] of POPS) if (s >= a && s < b && !face) { pop.textContent = txt; pop.style.color = col; pop.style.transform = `rotate(${txt === 'BOING!' ? 4 : -4}deg) scale(${(1.4 - .4 * EASE.out(clamp((s - a) / .1))).toFixed(3)})`; shown = true; }
  pop.style.visibility = shown ? 'visible' : 'hidden';
  const T = $('title'), b = t - TM; T.style.visibility = b >= 0 && t < TBACK ? 'visible' : 'hidden'; const k = b < .20 ? lerp(1.12, .95, EASE.in(clamp(b / .14))) : 1 + .05 * Math.exp(-(b - .2) * 9) * Math.cos((b - .2) * 24); T.style.transform = `scale(${k.toFixed(4)})`; T.style.opacity = clamp(b / .08) * (1 - clamp((t - (TBACK - .2)) / .15));
  const S = $('sub'), d = t - TM - .1; S.style.visibility = d >= 0 && t < TBACK ? 'visible' : 'hidden'; S.style.opacity = clamp(d / .1) * (1 - clamp((t - (TBACK - .2)) / .15)); S.style.transform = `translateY(${(18 * Math.exp(-Math.max(0, d) * 14)).toFixed(1)}px)`;
}
function renderAt(t) { stage.look.exposure = 1.2; stage.render(t, pose, { ghost: .10, back: 1 / 45 }); hud(t); }
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
