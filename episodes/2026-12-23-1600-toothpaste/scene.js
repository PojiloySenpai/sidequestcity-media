// SCENE: "Last squeeze". Nina (late 20s), night bathroom, toothpaste tube at 2%. Camera = her mirror.
// 0-1.3 face close-up + hook · 1.3-2.1 squeezes (nothing) · 2.1-3.0 drops + stomps the tube · 3.0-3.9 steps to the sink, bangs the tube on it
// 3.95-4.45 tube inflates like a balloon · 4.45 ONE DOT lands on the brush (0%) · 4.9-5.4 opens the mirror cabinet · 5.3-5.9 six spare tubes tumble out · 6.0 MISSION PASSED · 8.5 same face (loop).
const stage = new Stage($('c')), scene = stage.scene;
mood({ sky: [.86, .90, .96], ground: [.58, .58, .62], key: [1.0, .95, .85], keyDir: [-.3, .8, .6], fog: [.78, .84, .90], fogRange: [40, 140], fill: [.52, .54, .60] });

const T0 = 1.3, TM = 6.0, TBACK = 8.5, PI = Math.PI;
const WZ = -1.2, SX = -1.38;            // back wall z, sink centre x
const quadN = (a, b, c, d, nu, nv, uv) => new Build().quad(a, b, c, d, nu, nv, uv);

// ------------------------------------------------------------ textures
const floorT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#e8eef0'); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) rect(g, i * 64, j * 64, 64, 64, '#7fb0c8'); speckle(g, 0, 0, 256, 256, 2000, .08, .08, 2); grime(g, 0, 0, 256, 256, 24, .1); }, { aniso: 8 });
const wallT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#5fb0c0'); for (let i = 0; i < 8; i++) { rect(g, i * 32, 0, 2, 256, '#d8eef2'); rect(g, 0, i * 32, 256, 2, '#d8eef2'); } rect(g, 0, 120, 256, 10, '#f4f6f6'); speckle(g, 0, 0, 256, 256, 500, .05, .05, 2); });
const whiteT = tex(64, 64, (g) => { rect(g, 0, 0, 64, 64, '#f6f8f8'); speckle(g, 0, 0, 64, 64, 120, .05, .05, 1); });
const tubeT = tex(64, 128, (g) => { rect(g, 0, 0, 64, 128, '#f4f6f6'); rect(g, 0, 40, 64, 30, '#2a7ad8'); rect(g, 0, 70, 64, 8, '#e8503a'); words(g, 'FRESH', 32, 58, 16, '#ffffff', { max: 58 }); });
const rugT = tex(64, 64, (g) => { rect(g, 0, 0, 64, 64, '#e86a8a'); rect(g, 6, 6, 52, 52, '#f4a8bc'); speckle(g, 0, 0, 64, 64, 200, .1, .1, 1); });
const towelT = tex(64, 64, (g) => { rect(g, 0, 0, 64, 64, '#f2c23e'); for (let i = 0; i < 4; i++) rect(g, 0, 8 + i * 16, 64, 4, '#e0902a'); });
const glassT = tex(32, 32, (g) => { rect(g, 0, 0, 32, 32, '#a8d8e8'); });

// ------------------------------------------------------------ the bathroom
quadN([-8, 0, 8], [8, 0, 8], [8, 0, WZ], [-8, 0, WZ], 16, 10, [0, 0, 8, 5]).mesh(mat({ map: floorT }), scene);
quadN([-8, 0, WZ], [8, 0, WZ], [8, 6, WZ], [-8, 6, WZ], 16, 8, [0, 0, 6, 3]).mesh(mat({ map: wallT }), scene);
quadN([-2.5, 0, 8], [-2.5, 0, WZ], [-2.5, 6, WZ], [-2.5, 6, 8], 1, 1, [0, 0, 6, 3]).mesh(mat({ map: wallT }), scene);
new Build().ink('#f4a8bc').box(1.3, .03, .9, .5, .02, 1.3).mesh(mat({ map: rugT }), scene);
// pedestal sink under the cabinet
new Build().ink('#f6f8f8').box(.28, .8, .26, SX, .4, WZ + .3).mesh(mat({ map: whiteT }), scene);
new Build().ink('#f6f8f8').box(.95, .14, .55, SX, .87, WZ + .32).mesh(mat({ map: whiteT }), scene);
new Build().ink('#cfe4ea').box(.6, .02, .34, SX, .945, WZ + .33).mesh(mat({ tint: '#cfe4ea' }), scene);
new Build().ink('#c8ccd4').box(.06, .16, .06, SX, 1.02, WZ + .12).box(.05, .05, .14, SX, 1.1, WZ + .18).mesh(mat({ tint: '#c8ccd4', env: .3 }), scene);
// cup with the toothbrush
const CUPX = SX + .22, CUPZ = WZ + .36;
new Build().ink('#a8d8e8').tube(.07, .06, .14, 10, .0).mesh(mat({ map: glassT }), group(scene, CUPX, .96, CUPZ));
new Build().ink('#2a7ad8').at(0, .1, 0, 0, 0, .12).box(.03, .3, .03, 0, 0, 0).mesh(mat({ tint: '#2a7ad8' }), group(scene, CUPX, 1.04, CUPZ));
new Build().ink('#f6f8f8').at(0, 0, 0, 0, 0, .12).box(.05, .08, .05, -.018, .2, 0).mesh(mat({ tint: '#f6f8f8' }), group(scene, CUPX, 1.04, CUPZ));
// towel on the wall
new Build().ink('#c8ccd4').box(.9, .04, .06, .3, 1.5, WZ + .06).mesh(mat({ tint: '#c8ccd4', env: .3 }), scene);
new Build().ink('#f2c23e').box(.6, .9, .05, .3, 1.02, WZ + .1).mesh(mat({ map: towelT }), scene);
// mirror cabinet: open box, shelf, six spare tubes, hinged door
const CABN = { x0: SX - .5, x1: SX + .5, y0: 1.4, y1: 2.3, d: .26 };
const cabC = [(CABN.x0 + CABN.x1) / 2, (CABN.y0 + CABN.y1) / 2];
quadN([CABN.x0, CABN.y0, WZ + .01], [CABN.x1, CABN.y0, WZ + .01], [CABN.x1, CABN.y1, WZ + .01], [CABN.x0, CABN.y1, WZ + .01], 1, 1).mesh(mat({ tint: '#2a3a52' }), scene);
new Build().ink('#f0c43a').box(.04, .9, .26, CABN.x0, cabC[1], WZ + .13).box(.04, .9, .26, CABN.x1, cabC[1], WZ + .13).box(1.04, .04, .26, SX, CABN.y1, WZ + .13).box(1.04, .04, .26, SX, CABN.y0, WZ + .13).box(1.0, .03, .26, SX, 1.78, WZ + .13).mesh(mat({ tint: '#f0c43a' }), scene);
const TUBES = [];
function makeTube(parent) {
  const g = group(parent, 0, 0, 0), body = group(g, 0, 0, 0);
  new Build().ink('#f4f6f6').box(.14, .30, .03, 0, 0, 0).mesh(mat({ map: tubeT }), body);
  new Build().ink('#e8503a').box(.06, .07, .05, 0, .185, 0).mesh(mat({ tint: '#e8503a' }), body);
  new Build().ink('#2a7ad8').box(.14, .03, .035, 0, -.165, 0).mesh(mat({ tint: '#2a7ad8' }), body);
  return { g, body };
}
const spares = []; for (let i = 0; i < 6; i++) { const t = makeTube(scene); spares.push(t); }
const spareX = (i) => CABN.x0 + .12 + i * .15;
const door = group(scene, CABN.x0, 0, WZ + .27);
quadN([0, CABN.y0, 0], [1.04, CABN.y0, 0], [1.04, CABN.y1, 0], [0, CABN.y1, 0], 1, 1).mesh(mat({ tint: '#6a7a98', env: .6 }), door);
new Build().ink('#f0c43a').box(.05, .9, .04, .02, cabC[1], 0).box(.05, .9, .04, 1.02, cabC[1], 0).mesh(mat({ tint: '#f0c43a' }), door);
new Build().ink('#c8ccd4').box(.05, .16, .05, .96, cabC[1] - .1, .04).mesh(mat({ tint: '#c8ccd4', env: .4 }), door);

// the hero tube and the dot
const hero = makeTube(scene);
const dot = new Build().ink('#ffffff').ball(.09, .09, .09, 8, 6).mesh(mat({ tint: '#ffffff', glow: .8 }), scene);

// ------------------------------------------------------------ people
const nina = person({ moods: ['calm', 'focus', 'grit', 'shock', 'smug'], head: 1.2, style: 'bun', hair: '#3a2418', skin: '#e0b090', top: '#7a56c8', topTex: KNIT, pants: '#3a4660', build: 1.0 }, scene);
const air = new Sprites(300, scene);
const _w = new V3();
function reachTo(p, side, wx, wy, wz, pole = [0, -1, -.3]) { p.g.updateMatrixWorld(true); _w.set(wx, wy, wz); p.torso.worldToLocal(_w); p.reach(side, _w.x, _w.y, _w.z, pole); }

// ------------------------------------------------------------ HUD
$('stars').style.visibility = 'hidden';
const titleEl = makeTitle($('title'), SPEC.title); $('sub').textContent = SPEC.sub; $('sub').style.cssText += ';color:#fff;font-size:62px;background:rgba(10,8,30,.82);padding:14px 0;text-shadow:0 3px 0 #000;left:100px;width:880px'; fitText($('sub'), 840);
const obj = document.createElement('div'); obj.style.cssText = 'zoom:1.4;left:70px;top:1000px;padding:20px 28px 22px;background:rgba(10,8,30,.72);border:4px solid rgba(255,226,62,.9);border-radius:10px';
obj.innerHTML = '<div style="font:400 34px/1 \'Archivo Black\';color:#ffe23e;letter-spacing:2px;margin-bottom:12px;text-shadow:0 3px 0 #000">MISSION</div><div class="serif" style="font-size:56px;color:#fff6e4;position:static">Brush teeth</div>'; $('hud').append(obj);
const hook = document.createElement('div'); hook.style.cssText = "left:0;width:1080px;top:210px;text-align:center;font:400 108px/1 'Archivo Black';color:#fff;-webkit-text-stroke:13px #12203a;paint-order:stroke fill;text-shadow:0 10px 0 #12203a";
hook.innerHTML = 'LAST SQUEEZE<div style="font-size:92px;color:#ffe23e;margin-top:14px">MAKE IT COUNT</div>'; $('hud').append(hook);
const meter = document.createElement('div'); meter.style.cssText = "left:140px;width:800px;background:rgba(10,8,30,.62);border-radius:14px;padding:14px 20px 18px;text-align:center;top:560px";
meter.innerHTML = '<div id="mt" style="font:400 72px/1 \'Archivo Black\';color:#fff;-webkit-text-stroke:8px #12203a;paint-order:stroke fill;text-shadow:0 6px 0 #12203a"></div><div style="margin:14px auto 0;width:700px;height:34px;border:5px solid #fff;background:#12203a"><div id="mb" style="height:100%;background:#5adf70"></div></div>'; $('hud').append(meter);
const MT = meter.querySelector('#mt'), MB = meter.querySelector('#mb');
const pop = document.createElement('div'); pop.style.cssText = "left:0;width:1080px;top:1500px;text-align:center;font:400 96px/1 'Archivo Black';color:#ffe23e;-webkit-text-stroke:11px #12203a;paint-order:stroke fill;visibility:hidden"; $('hud').append(pop);
const POPS = [[1.4, 2.0, 'SQUEEZE!', '#ffe23e'], [2.4, 3.0, 'STOMP!', '#ff9a5a'], [4.5, 5.1, 'ONE DOT!', '#5adf70'], [5.4, 5.95, 'WAIT...', '#ffe23e']];

// ------------------------------------------------------------ timeline
const NX = (s) => kf(s, [[0, -.78], [2.95, -.78], [3.35, -.66], [9, -.66]]);
const NZ = (s) => kf(s, [[0, -.2], [2.95, -.2], [3.35, -.42], [4.8, -.42], [5.1, -.6], [9, -.6]]);
const walking = (s) => s > 2.95 && s < 3.35;
const stomping = (s) => s > 2.4 && s < 3.0;
const look = new V3();
const flat = [.14, .30, .03];
function camAt(s) {
  if (s < T0) { return [NX(s), 1.64, kf(s, [[0, 1.9], [T0, 1.4]]), NX(s) - .01, 1.58, NZ(s), 34]; }
  const p = smooth(3.7, 4.2, s) - smooth(4.9, 5.3, s);
  return [lerp(-.95, -.9, p), lerp(1.35, 1.45, p), lerp(3.5, 2.7, p), lerp(-.95, -.9, p), lerp(1.2, 1.3, p), lerp(-.5, -.7, p), lerp(46, 38, p)];
}
const dotAt = (s) => s < 4.45 ? null : s < 4.62 ? [lerp(CUPX - .02 - .06 * 0, CUPX - .02, 1), lerp(1.45, 1.3, (s - 4.45) / .17), lerp(CUPZ, CUPZ, 1)] : [CUPX - .02, 1.3 + .004 * Math.sin(s * 8), CUPZ];
function pose(t) {
  const s = t >= TBACK ? 0 : t, [cx, cy, cz, tx, ty, tz, fov] = camAt(s), face = s < T0;
  for (let i = 0; i < ND; i++) flashLight(i, 0, -99, 0, 1, 0, 0, 0);
  for (let i = 0; i < NL; i++) G.uLC.value[i].set(0, 0, 0);
  const x = NX(s), z = NZ(s);
  nina.g.position.set(x, 0, z); nina.hips.position.y = .92;
  // yaw: faces the camera, glances at the cabinet while reaching
  const yaw = kf(s, [[0, 0], [4.85, 0], [5.1, -.7], [5.45, -.7], [5.7, 0]]);
  nina.g.rotation.y = yaw;
  // ---- the hero tube
  let P = [x, 1.2, z + .38], rz = .3, sx = 1, sy = 1, sz = 1, grab = 'both', vis = true;
  const sq = s < 2.1 ? .5 + .5 * Math.sin(s * 22) : 0;
  if (s < 2.1) { P = [x - .02 + .012 * Math.sin(s * 37), 1.24 + .03 * Math.sin(s * 9), z + .4]; rz = .25 + .05 * Math.sin(s * 22); sy = 1 - .06 * sq; sx = 1 + .05 * sq; grab = 'both'; }
  else if (s < 2.4) { const k = (s - 2.1) / .3; P = [lerp(x, x + .03, k), lerp(1.2, .05, k * k), lerp(z + .4, z + .28, k)]; rz = lerp(.3, 1.5, k); grab = 'none'; }
  else if (s < 3.0) { const hit = ring(s, 2.55, 14, 5); const st = Math.max(0, Math.sin((s - 2.4) * 30)); P = [x + .03, .03, z + .28]; rz = 1.6; sz = 1; sy = 1; sx = 1 - .3 * st; grab = 'none'; }
  else if (s < 3.35) { const k = smooth(3.0, 3.35, s); P = [lerp(x + .03, x - .1, k), lerp(.05, 1.0, k), lerp(z + .28, z + .28 - .1, k)]; rz = lerp(1.6, .3, k); grab = 'R'; }
  else if (s < 3.95) { const u = (s - 3.5) / .15, b = Math.abs(Math.sin(PI * Math.max(0, u))); P = [SX + .33, .99 + .28 * b, WZ + .46]; rz = 1.0 - .2 * b; sy = 1 - .15 * (1 - b); grab = 'R'; }
  else if (s < 4.6) { const k = clamp((s - 3.95) / .5), inf = s < 4.45 ? 1 + 1.6 * EASE.in(k) : lerp(2.6, 1, smooth(4.45, 4.6, s)); P = [CUPX - .02 + .02 * Math.sin(s * 50) * k, 1.4, CUPZ + .02]; rz = PI + .08 * Math.sin(s * 40) * k; sx = inf; sz = inf * 1.3; sy = 1 + (inf - 1) * .35; grab = 'R'; }
  else if (s < 4.9) { P = [x - .35, .85, z + .08]; rz = PI - .2; sx = 1; grab = 'R'; }
  else { const k = clamp((s - 4.9) / .45); P = [x - .35 + .3 * k * 0, lerp(.85, .05, k * k), z + .2 + .2 * k]; rz = lerp(PI - .2, PI * .6, k); grab = 'none'; }
  hero.g.position.set(...P); hero.g.rotation.set(0, 0, rz); const hs = face ? 1 : 1.3; hero.body.scale.set(sx * hs, sy * hs, sz * hs);
  // ---- hands and body
  const moving = walking(s);
  if (face || s < 2.1) { POSE.idle(nina, s * 1.4, 1); nina.setMood(s < 1.9 ? 'grit' : 'focus'); nina.head.rotation.set(.05, 0, .04 * Math.sin(s * 22)); nina.torso.rotation.set(.04, 0, 0); }
  else if (stomping(s)) { POSE.walk(nina, (s - 2.4) * 5.2, 0, 1); nina.hips.position.y = .92 + .07 * Math.abs(Math.sin((s - 2.4) * 10)); nina.setMood('grit'); nina.torso.rotation.set(.12, 0, 0); nina.head.rotation.set(.1, 0, 0); }
  else if (moving) { POSE.walk(nina, (s - 2.95) * 3.4, 0, 1); nina.hips.position.y = .92 - .03 * Math.abs(Math.cos(s * 10)); nina.setMood('focus'); nina.torso.rotation.set(.1, 0, 0); nina.head.rotation.set(0, 0, 0); }
  else {
    POSE.idle(nina, s * 2, 1);
    const bend = s >= 2.9 && s < 3.4 ? .5 * Math.sin(smooth(2.9, 3.1, s) * PI / 2) * (1 - smooth(3.2, 3.4, s)) : 0;
    nina.torso.rotation.set(.08 + bend, 0, 0); nina.head.rotation.set(0, 0, 0);
    nina.setMood(s < 3.95 ? 'grit' : s < 4.5 ? 'shock' : s < 4.9 ? 'smug' : s < 5.4 ? 'focus' : 'shock');
    if (s >= 4.5 && s < 4.9) nina.head.rotation.set(.1, .15 * Math.sin(s * 4), 0);
    if (s >= 5.55) nina.head.rotation.set(-.05, 0, 0);
  }
  if (grab === 'both') { reachTo(nina, 'R', P[0] - .1, P[1] - .02, P[2]); reachTo(nina, 'L', P[0] + .1, P[1] + .02, P[2]); }
  else if (grab === 'R') { reachTo(nina, 'R', P[0] + (s >= 3.35 && s < 3.95 ? -.02 : -.02), P[1] - (s >= 3.95 && s < 4.6 ? -.15 : 0), P[2]); }
  if (s >= 5.0 && s < 5.7) { const o = smooth(5.1, 5.4, s); reachTo(nina, 'L', lerp(x + .1, CABN.x1 - .1, 1) , lerp(1.0, 1.72, o), lerp(z + .1, WZ + .5, o)); }
  // ---- door and spares
  const open = smooth(5.15, 5.45, s) * -1.75;
  door.rotation.y = open;
  for (let i = 0; i < 6; i++) {
    const r = spares[i], t0 = 5.3 + i * .07, tt = s - t0, sh = i < 3, yl = sh ? 1.0 : .06;
    const x0 = spareX(i), y0 = 1.9 - (i % 2) * .0, vx = sh ? .18 * (i - 1) : .55 + .25 * (i - 3), z0 = WZ + .2, vz = sh ? .25 : .55 + .08 * (i - 3);
    if (tt < 0) { r.g.position.set(x0, 1.55, z0); r.g.rotation.set(0, 0, 0); r.body.scale.set(1.25, 1.25, 1.25); r.g.visible = !face; continue; }
    r.g.visible = true; r.body.scale.set(1.25, 1.25, 1.25);
    const h0 = 1.55 - yl, tf = Math.sqrt(2 * Math.max(.01, h0) / 9.8), bt = Math.max(0, tt - tf);
    const yy = tt < tf ? 1.55 - 4.9 * tt * tt : yl + Math.max(0, 2.3 * bt - 4.9 * bt * bt) * .5 * Math.exp(-bt * 2);
    r.g.position.set(x0 + vx * Math.min(tt, tf + .5), yy, z0 + vz * Math.min(tt, tf + .5)); r.g.rotation.set(0, 0, .5 * (i % 2 ? 1 : -1) * Math.min(tt, tf) * 4 + (i % 3) * .3);
    if (tt > tf) r.g.rotation.set(0, 0, Math.PI / 2 + (i % 3) * .4 * (sh ? 0 : 1));
  }
  for (const r of spares) if (face) r.g.visible = false;
  // dot
  const d = dotAt(s); dot.visible = !!d && !face; if (d) dot.position.set(...d);
  air.begin();
  if (!face) {
    if (s >= 2.4 && s < 3.0) for (let i = 0; i < 2; i++) air.put(0, x + .2 + .1 * i, .06, z + .4, .22 + .08 * i, .9, .9, .95, .22 * (1 - ((s - 2.4) / .6)), {});
    if (s > 4.44 && s < 4.8) { const a = 1 - (s - 4.44) / .36; for (let i = 0; i < 10; i++) air.put(3, CUPX - .02, 1.3, CUPZ, .12, 1, 1, .8, a, { add: 1, vel: [(i % 2 ? 1 : -1) * .8 * (1 + i % 3 * .3), .8 + .1 * i, .3] }); }
    if (s > 5.3 && s < 6.0) for (let i = 0; i < 3; i++) air.put(0, -1.0 + .5 * i, .06, WZ + .8, .3, .9, .9, .95, .15, {});
  }
  air.end();
  const C = stage.cam;
  C.position.set(cx + .008 * wob(s, 3, 5, 7), cy + .006 * wob(s, 4, 6, 9) + (s > 4.4 && s < 4.6 ? .02 * Math.sin(s * 80) : 0), cz);
  look.set(tx, ty, tz); C.up.set(0, 1, 0); C.lookAt(look); C.rotateZ(.006 * Math.sin(s * 1.3)); C.fov = fov; C.updateProjectionMatrix();
}
function hud(t) {
  $('radar').style.display = 'none'; $('prompt').style.visibility = 'hidden';
  const s = t >= TBACK ? 0 : t, face = s < T0;
  obj.style.visibility = 'hidden';
  hook.style.visibility = face ? 'visible' : 'hidden';
  meter.style.visibility = (t >= TM && t < TBACK) ? 'hidden' : 'visible'; meter.style.top = face ? '470px' : '250px';
  const pc = s < 4.45 ? 2 : 0; MT.textContent = 'TOOTHPASTE ' + pc + '%'; MB.style.width = (pc ? 4 : 0) + '%'; MB.style.background = pc ? '#ff6a5a' : '#5adf70';
  let shown = false; for (const [a, b, txt, col] of POPS) if (s >= a && s < b && !face) { pop.textContent = txt; pop.style.color = col; pop.style.transform = `rotate(${txt === 'STOMP!' ? 3 : -4}deg) scale(${(1.4 - .4 * EASE.out(clamp((s - a) / .1))).toFixed(3)})`; shown = true; }
  pop.style.visibility = shown ? 'visible' : 'hidden';
  const T = $('title'), b = t - TM; T.style.visibility = b >= 0 ? 'visible' : 'hidden'; const k = b < .20 ? lerp(1.12, .95, EASE.in(clamp(b / .14))) : 1 + .05 * Math.exp(-(b - .2) * 9) * Math.cos((b - .2) * 24); T.style.transform = `scale(${k.toFixed(4)})`; T.style.opacity = clamp(b / .08) * (1 - clamp((t - (TBACK - .2)) / .15));
  const S = $('sub'), d = t - TM - .1; S.style.visibility = d >= 0 ? 'visible' : 'hidden'; S.style.opacity = clamp(d / .1) * (1 - clamp((t - (TBACK - .2)) / .15)); S.style.transform = `translateY(${(18 * Math.exp(-Math.max(0, d) * 14)).toFixed(1)}px)`;
}
function renderAt(t) { stage.look.exposure = 1.2; stage.render(t, pose, { ghost: .10, back: 1 / 45 }); hud(t); }
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
