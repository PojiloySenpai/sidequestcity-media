// SCENE: "Sock count". Barnaby, laundry nook. 47 loose socks, 1 pair to find. He holds sock A in his fist the whole time; its identical twin hangs right beside it.
// 0-1.3 face close-up + hook · 1.3-2.0 pull back, dig · 1.9-2.45 compare #1 blue, NOPE, toss · 2.7-2.9 compare #2 green, cat leaps and steals it
// 3.6-4.0 compare #3 yellow, NOPE, toss · 4.05-4.4 scratches head with the sock hand · 4.35 he finally looks at the fist: BOTH in his hand · 5.0 PAIRS 1/1 · 5.6 MISSION FAILED · 8.0 same face (loop).
const stage = new Stage($('c')), scene = stage.scene;
mood({ sky: [.86, .90, .96], ground: [.60, .58, .56], key: [1.0, .95, .85], keyDir: [-.3, .8, .6], fog: [.80, .84, .88], fogRange: [40, 140], fill: [.55, .54, .58] });

const T0 = 1.3, TM = 5.6, TBACK = 8.0, PI = Math.PI;
const WZ = -1.2, BZ = .35, BY = .88;
const quadN = (a, b, c, d, nu, nv, uv) => new Build().quad(a, b, c, d, nu, nv, uv);
const mix = (A, B, k) => A.map((v, i) => lerp(v, B[i], k));

// ------------------------------------------------------------ textures
const floorT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#b88a58'); for (let i = 0; i < 8; i++) { rect(g, 0, i * 32, 256, 2, '#6a4a2a'); rect(g, (i * 71) % 256, i * 32, 2, 32, '#6a4a2a'); } speckle(g, 0, 0, 256, 256, 1500, .08, .08, 2); grime(g, 0, 0, 256, 256, 20, .1); }, { aniso: 8 });
const wallT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#f2d98a'); for (let i = 0; i < 8; i++) rect(g, i * 32, 0, 14, 256, '#ecc968'); rect(g, 0, 236, 256, 20, '#b48a52'); speckle(g, 0, 0, 256, 256, 500, .05, .05, 2); });
const whiteT = tex(64, 64, (g) => { rect(g, 0, 0, 64, 64, '#f2f5f6'); speckle(g, 0, 0, 64, 64, 120, .05, .05, 1); });
const benchT = tex(64, 64, (g) => { rect(g, 0, 0, 64, 64, '#a8743e'); for (let i = 0; i < 4; i++) rect(g, 0, i * 16, 64, 2, '#6e4a26'); speckle(g, 0, 0, 64, 64, 200, .08, .08, 1); });
const DESIGNS = [['#e8402a', '#fff6e4', 5], ['#2a7ad8', '#f0c43a', 8], ['#2fb86a', '#ffffff', 4], ['#f0c43a', '#f0c43a', 32], ['#8a4ad0', '#f48ab8', 6], ['#222a3a', '#8a93a8', 8], ['#ff8a2a', '#ffffff', 16], ['#34c8c8', '#1f3a8a', 5]];
const sockMats = DESIGNS.map(([a, b, sz]) => mat({ map: tex(32, 32, (g) => { rect(g, 0, 0, 32, 32, a); for (let y = 0; y < 32; y += sz * 2) rect(g, 0, y, 32, sz, b); }) }));
function makeSock(parent, d, sc = 1) { const g = group(parent, 0, 0, 0), k = group(g, 0, 0, 0); new Build().ink('#ffffff').box(.06, .22, .06, 0, -.11, 0).box(.06, .075, .27, 0, -.215, .105).mesh(sockMats[d], k); k.scale.setScalar(sc); k.rotation.y = -.9; return { g, k }; }

// ------------------------------------------------------------ the laundry nook
quadN([-8, 0, 8], [8, 0, 8], [8, 0, WZ], [-8, 0, WZ], 16, 10, [0, 0, 8, 5]).mesh(mat({ map: floorT }), scene);
quadN([-8, 0, WZ], [8, 0, WZ], [8, 6, WZ], [-8, 6, WZ], 16, 8, [0, 0, 6, 3]).mesh(mat({ map: wallT }), scene);
// window
quadN([-.55, 1.45, WZ + .01], [.15, 1.45, WZ + .01], [.15, 2.25, WZ + .01], [-.55, 2.25, WZ + .01], 1, 1).mesh(mat({ tint: '#d4ecff', unlit: 1 }), scene);
new Build().ink('#f6f8f8').box(.76, .05, .06, -.2, 1.45, WZ + .04).box(.76, .05, .06, -.2, 2.25, WZ + .04).box(.05, .85, .06, -.57, 1.85, WZ + .04).box(.05, .85, .06, .17, 1.85, WZ + .04).box(.04, .85, .05, -.2, 1.85, WZ + .04).mesh(mat({ map: whiteT }), scene);
// washing machine
new Build().ink('#f2f5f6').box(.62, .86, .6, -.62, .43, -.85).mesh(mat({ map: whiteT }), scene);
new Build().ink('#7ab0d8').at(-.62, .5, -.54, PI / 2, 0, 0).tube(.2, .2, .03, 16).mesh(mat({ tint: '#7ab0d8', env: .5 }), scene);
new Build().ink('#2a3a52').at(-.62, .5, -.53, PI / 2, 0, 0).tube(.13, .13, .03, 16).mesh(mat({ tint: '#2a3a52' }), scene);
// drying rack with hanging socks
const RX = .55, RZ = -.8;
new Build().ink('#c8ccd4').box(.04, 1.1, .04, RX - .3, .55, RZ).box(.04, 1.1, .04, RX + .3, .55, RZ).box(.64, .03, .03, RX, 1.1, RZ).box(.64, .03, .03, RX, .85, RZ).box(.64, .03, .03, RX, .6, RZ).mesh(mat({ tint: '#c8ccd4', env: .3 }), scene);
for (let i = 0; i < 9; i++) { const p = group(scene, RX - .26 + (i % 5) * .13, [1.1, .85, .6][Math.floor(i / 5) % 3 + (i > 4 ? 0 : 0)] || 1.1, RZ + .03); makeSock(p, 1 + (i % 7), .9); }
// the bench
new Build().ink('#a8743e').box(1.3, .06, .5, 0, BY - .03, BZ).box(.06, .85, .06, -.6, .43, BZ - .2).box(.06, .85, .06, .6, .43, BZ - .2).box(.06, .85, .06, -.6, .43, BZ + .2).box(.06, .85, .06, .6, .43, BZ + .2).mesh(mat({ map: benchT }), scene);
// the pile: 38 odd socks, no red-and-white one among them
for (let i = 0; i < 38; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * .3; const p = group(scene, -.12 + Math.cos(a) * r * 1.1, BY + .03 + .13 * (1 - r / .3) + rnd() * .03, BZ - .02 + Math.sin(a) * r * .7); p.rotation.order = 'YXZ'; p.rotation.set(PI / 2 + rr(-.5, .5), rnd() * 6.28, rr(-.5, .5)); makeSock(p, 1 + Math.floor(rnd() * 7), 1); }
// candidates and the pair
const C = [makeSock(scene, 1, 1.3), makeSock(scene, 2, 1.3), makeSock(scene, 3, 1.3)];
const A = makeSock(scene, 0, 1.05), A2 = makeSock(scene, 0, 1.05); A.k.rotation.y = A2.k.rotation.y = -1.5;
// the cat
const cat = group(scene, 0, 0, 0), tail = group(cat, 0, .11, -.2);
new Build().ink('#e8923a').at(0, .11, 0).ball(.11, .10, .19, 10, 7).at(0, .21, .17).ball(.085, .075, .075, 10, 7).at(-.05, .3, .17, 0, 0, .3).box(.035, .05, .015, 0, 0, 0).at(.05, .3, .17, 0, 0, -.3).box(.035, .05, .015, 0, 0, 0).mesh(mat({ tint: '#e8923a' }), cat);
new Build().ink('#fff1dc').at(0, .1, .13).ball(.07, .07, .09, 8, 6).mesh(mat({ tint: '#fff1dc' }), cat);
new Build().ink('#d8f040').at(-.035, .235, .24).ball(.016, .02, .01, 6, 4).at(.035, .235, .24).ball(.016, .02, .01, 6, 4).mesh(mat({ tint: '#d8f040', glow: .6 }), cat);
new Build().ink('#c8762a').beam([0, 0, 0], [0, .08, -.12], .04).beam([0, .08, -.12], [0, .22, -.14], .035).mesh(mat({ tint: '#c8762a' }), tail);

// ------------------------------------------------------------ people
const bob = person({ moods: ['calm', 'focus', 'grit', 'smug', 'shock'], head: 1.2, style: 'short', hair: '#2a1c14', skin: '#e6b08c', glasses: true, frames: '#2a2a2a', top: '#3f9a8a', topTex: KNIT, pants: '#4a5470', build: 1.05 }, scene);
bob.g.position.set(0, 0, .05);
const air = new Sprites(60, scene);
const _w = new V3();
function reachTo(p, side, wx, wy, wz, pole = [0, -1, -.3]) { p.g.updateMatrixWorld(true); _w.set(wx, wy, wz); p.torso.worldToLocal(_w); p.reach(side, _w.x, _w.y, _w.z, pole); }

// ------------------------------------------------------------ HUD
$('stars').style.visibility = 'hidden';
const titleEl = makeTitle($('title'), SPEC.title); $('sub').textContent = SPEC.sub; $('sub').style.cssText += ';color:#fff;font-size:62px;background:rgba(10,8,30,.82);padding:14px 0;text-shadow:0 3px 0 #000;left:100px;width:880px'; fitText($('sub'), 840);
const hook = document.createElement('div'); hook.style.cssText = "left:0;width:1080px;top:290px;text-align:center;font:400 112px/1 'Archivo Black';color:#fff;-webkit-text-stroke:13px #12203a;paint-order:stroke fill;text-shadow:0 10px 0 #12203a";
hook.innerHTML = '47 SOCKS.<div style="font-size:92px;color:#ffe23e;margin-top:14px">FIND THE PAIR</div>'; $('hud').append(hook);
const meter = document.createElement('div'); meter.style.cssText = "left:140px;width:800px;background:rgba(10,8,30,.62);border-radius:14px;padding:14px 20px 18px;text-align:center;top:250px";
meter.innerHTML = '<div id="mt" style="font:400 72px/1 \'Archivo Black\';color:#fff;-webkit-text-stroke:8px #12203a;paint-order:stroke fill;text-shadow:0 6px 0 #12203a"></div><div id="m2" style="margin-top:12px;font:400 52px/1 \'Archivo Black\';color:#ffe23e;-webkit-text-stroke:7px #12203a;paint-order:stroke fill"></div>'; $('hud').append(meter);
const MT = meter.querySelector('#mt'), M2 = meter.querySelector('#m2');
const pop = document.createElement('div'); pop.style.cssText = "left:0;width:1080px;top:1340px;text-align:center;font:400 96px/1 'Archivo Black';color:#ffe23e;-webkit-text-stroke:11px #12203a;paint-order:stroke fill;visibility:hidden"; $('hud').append(pop);
const POPS = [[2.15, 2.7, 'NOPE!', '#ff9a5a'], [2.95, 3.5, 'CAT!', '#ffe23e'], [3.95, 4.45, 'NOPE!', '#ff9a5a'], [4.6, 5.2, 'WAIT...', '#ffe23e']];

// ------------------------------------------------------------ timeline
const CLOSE = [0, 1.58, 1.6, 0, 1.58, -.1, 36], MED = [0, 1.5, 2.6, 0, 1.25, 0, 42], PUSH = [.1, 1.6, 1.75, .1, 1.52, .15, 38];
function camAt(s) {
  if (s < T0) return mix([0, 1.58, 1.75, 0, 1.58, -.1, 36], CLOSE, s / T0);
  let c = mix(CLOSE, MED, smooth(1.3, 2.0, s)); c = mix(c, PUSH, smooth(3.9, 4.7, s)); return mix(c, CLOSE, smooth(4.9, 5.7, s));
}
const dig = (s) => (s > 1.3 && s < 1.9) || (s > 2.5 && s < 2.75) || (s > 3.3 && s < 3.6);
function rhPos(s) {
  const j = dig(s) ? .03 * Math.sin(s * 30) : 0;
  return [kf(s, [[0, -.25], [1.3, -.25], [1.6, -.15], [1.85, -.1], [1.98, -.03], [2.4, -.03], [2.55, -.1], [2.7, -.1], [2.82, -.03], [3.2, -.03], [3.4, -.12], [3.62, -.03], [4.0, -.03], [4.15, -.25], [9, -.25]]) + j,
    kf(s, [[0, 1.0], [1.3, 1.0], [1.6, 1.0], [1.85, 1.0], [1.98, 1.42], [2.4, 1.42], [2.55, 1.02], [2.7, 1.0], [2.82, 1.42], [3.2, 1.42], [3.4, 1.02], [3.62, 1.42], [4.0, 1.42], [4.15, 1.15], [9, 1.15]]) + j,
    kf(s, [[0, .25], [1.3, .25], [1.85, .3], [1.98, .32], [4.0, .32], [4.15, .2], [9, .2]])];
}
function lhPos(s) {
  return [kf(s, [[0, .09], [1.3, .09], [1.6, .13], [4.05, .13], [4.35, .1], [4.75, .09], [9, .09]]),
    kf(s, [[0, 1.6], [1.3, 1.6], [1.7, 1.34], [4.05, 1.34], [4.35, 1.78], [4.75, 1.6], [9, 1.6]]),
    kf(s, [[0, .34], [1.7, .3], [4.05, .3], [4.35, .18], [4.75, .36], [9, .34]])];
}
const flyP = (p0, v, s, t0) => { const u = Math.max(0, s - t0); return [p0[0] + v[0] * u, p0[1] + v[1] * u - 4.9 * u * u, p0[2] + v[2] * u]; };
const catX = (s) => kf(s, [[0, .45], [2.65, .45], [3.0, -.1], [3.2, -.4], [3.5, -1.1], [9, -1.1]]);
const catY = (s) => { let y = BY; if (s > 2.65 && s < 3.05) y += .42 * Math.sin(PI * (s - 2.65) / .4); if (s > 3.33) y -= 6 * (s - 3.33) * (s - 3.33); return y; };
const look = new V3();
function pose(t) {
  const s = t >= TBACK ? 0 : t, [cx, cy, cz, tx, ty, tz, fov] = camAt(s), face = s < T0;
  for (let i = 0; i < ND; i++) flashLight(i, 0, -99, 0, 1, 0, 0, 0);
  for (let i = 0; i < NL; i++) G.uLC.value[i].set(0, 0, 0);
  // ---- hands
  const R = rhPos(s), L = lhPos(s), sw = ring(s, 4.35, 12, 4);
  const Rh = [R[0], R[1], R[2]], Lh = [L[0], L[1], L[2]];
  reachTo(bob, 'R', Rh[0], Rh[1], Rh[2]); reachTo(bob, 'L', Lh[0], Lh[1], Lh[2]);
  // sock A in the left fist, its identical twin hangs right beside it from frame one: the audience sees it, he does not
  const pu = 1 + .3 * Math.exp(-Math.max(0, s - 4.5) * 7) * Math.abs(Math.sin((s - 4.5) * 18)) * (s > 4.5 && s < 5.4 ? 1 : 0); A.g.scale.setScalar(pu); A2.g.scale.setScalar(pu);
  A.g.position.set(Lh[0] - .04, Lh[1] - .03, Lh[2] + .03); A.g.rotation.set(0, 0, .05 * Math.sin(s * 3) + .18 * sw);
  
  A2.g.position.set(Lh[0] + .06, Lh[1] - .03, Lh[2] + .03); A2.g.rotation.set(0, 0, -.05 * Math.sin(s * 3) - .18 * sw);
  air.begin();
  if (!face && s > 4.5 && s < 5.5) { const a = (1 - (s - 4.5)) * .9; for (let i = 0; i < 8; i++) { const an = i * .785 + s * 3; air.put(1, Lh[0] + .01 + .22 * Math.cos(an), Lh[1] - .12 + .22 * Math.sin(an), Lh[2] + .12, .16, 1, .9, .3, a, { add: 1 }); } air.put(1, Lh[0] + .01, Lh[1] - .12, Lh[2] + .1, .6, 1, .95, .5, a * .5, { add: 1 }); }
  air.end();
  // candidates
  const hold = (c, t0, t1, fly, v) => { const on = s >= t0 && s < fly; c.g.visible = on || (s >= fly && s < fly + .6); if (!c.g.visible) return; if (s < fly) { c.g.position.set(Rh[0], Rh[1] + .02, Rh[2] + .02); c.g.rotation.set(0, 0, .1 * Math.sin(s * 14)); } else { c.g.position.set(...flyP([Rh[0], 1.42, Rh[2]], v, s, fly)); c.g.rotation.set(0, 0, (s - fly) * 9); } };
  hold(C[0], 1.9, 2.45, 2.45, [1.8, 2.2, -.6]);
  hold(C[2], 3.6, 4.0, 4.0, [1.8, 2.4, -.5]);
  // C2 is stolen at 2.88
  const stolen = s >= 2.88; C[1].g.visible = s >= 2.72 && s < 3.6 && !face;
  if (C[1].g.visible) { if (!stolen) { C[1].g.position.set(Rh[0], Rh[1] + .02, Rh[2] + .02); C[1].g.rotation.set(0, 0, .1 * Math.sin(s * 14)); } else { C[1].g.position.set(catX(s) - .01, catY(s) + .2, .35 + .26); C[1].g.rotation.set(0, PI / 2, .3); } }
  if (face) for (const c of C) c.g.visible = false;
  // ---- cat
  const cy0 = catY(s); cat.position.set(catX(s), cy0, BZ + .02); cat.visible = !(s > 3.6) || face;
  cat.rotation.set(0, s < 2.65 ? -.9 : -1.57, 0); tail.rotation.set(0, .5 * Math.sin(s * 5), 0);
  if (face) { cat.position.set(.45, BY, BZ + .02); cat.rotation.set(0, -.9, 0); cat.visible = true; }
  // ---- body
  bob.hips.position.y = .92;
  POSE.idle(bob, s * 1.4, 1);
  const lean = dig(s) ? .3 : .08; bob.torso.rotation.set(lean, 0, 0);
  bob.head.rotation.set(kf(s, [[0, .1], [1.3, .1], [1.6, .3], [1.95, .22], [2.5, .3], [3.0, .1], [3.4, .3], [3.9, .25], [4.4, .1], [4.7, -.25], [5.0, -.1], [5.2, 0], [9, 0]]), kf(s, [[0, 0], [2.8, 0], [3.05, -.7], [3.6, -.5], [3.95, .0], [4.5, .0], [4.7, .45], [5.0, .45], [5.2, 0], [9, 0]]), .04 * Math.sin(s * 3));
  bob.setMood(s < 1.9 ? 'focus' : s < 2.5 ? 'grit' : s < 2.9 ? 'focus' : s < 3.5 ? 'shock' : s < 4.0 ? 'grit' : s < 4.3 ? 'focus' : s < 5.0 ? 'shock' : 'calm');
  // legs stay planted
  const C2 = stage.cam;
  C2.position.set(cx + .008 * wob(s, 3, 5, 7), cy + .006 * wob(s, 4, 6, 9), cz);
  look.set(tx, ty, tz); C2.up.set(0, 1, 0); C2.lookAt(look); C2.rotateZ(.006 * Math.sin(s * 1.3)); C2.fov = fov; C2.updateProjectionMatrix();
}
function hud(t) {
  $('radar').style.display = 'none'; $('prompt').style.visibility = 'hidden';
  const s = t >= TBACK ? 0 : t, face = s < T0;
  hook.style.visibility = face ? 'visible' : 'hidden';
  meter.style.visibility = (t >= TM && t < TBACK) ? 'hidden' : 'visible'; meter.style.top = face ? '1180px' : '250px';
  const found = false, left = 47 - (s >= 2.45 ? 1 : 0) - (s >= 2.9 ? 1 : 0) - (s >= 4.0 ? 1 : 0);
  MT.textContent = 'PAIRS ' + (found ? 1 : 0) + '/1'; MT.style.color = found ? '#5adf70' : '#fff'; M2.textContent = 'SOCKS LEFT ' + left;
  let shown = false; for (const [a, b, txt, col] of POPS) if (s >= a && s < b && !face) { pop.textContent = txt; pop.style.color = col; pop.style.transform = `rotate(${txt === 'CAT!' ? 3 : -4}deg) scale(${(1.4 - .4 * EASE.out(clamp((s - a) / .1))).toFixed(3)})`; shown = true; }
  pop.style.visibility = shown ? 'visible' : 'hidden';
  const T = $('title'), b = t - TM; T.style.visibility = b >= 0 ? 'visible' : 'hidden'; const k = b < .20 ? lerp(1.12, .95, EASE.in(clamp(b / .14))) : 1 + .05 * Math.exp(-(b - .2) * 9) * Math.cos((b - .2) * 24); T.style.transform = `scale(${k.toFixed(4)})`; T.style.opacity = clamp(b / .08) * (1 - clamp((t - (TBACK - .2)) / .15));
  const S = $('sub'), d = t - TM - .1; S.style.visibility = d >= 0 ? 'visible' : 'hidden'; S.style.opacity = clamp(d / .1) * (1 - clamp((t - (TBACK - .2)) / .15)); S.style.transform = `translateY(${(18 * Math.exp(-Math.max(0, d) * 14)).toFixed(1)}px)`;
}
function renderAt(t) { stage.look.exposure = 1.2; stage.render(t, pose, { ghost: .10, back: 1 / 45 }); hud(t); }
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
