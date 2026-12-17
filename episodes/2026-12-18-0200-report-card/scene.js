// SCENE: "Hide the Report Card". Max (14) must hide a report card with three D's before Dad gets home.
// 0-1.3 face close-up + hook text · 1.3-3.2 couch (no), plant (no), bookshelf: slides it into a fat red book · 3.0 keys, door opens
// 3.2-4.5 Dad walks in, picks THAT exact book, beams · 4.9 MISSION PASSED · 8.4 back to the same face (loop).
const stage = new Stage($('c')), scene = stage.scene;
mood({ sky: [.86, .80, .74], ground: [.58, .52, .50], key: [.80, .72, .60], keyDir: [-.3, .7, .6], fog: [.80, .76, .74], fogRange: [40, 120], fill: [.40, .38, .40] });

const T0 = 1.3, TM = 4.9, TBACK = 8.4;
const MX0 = -2.0, MZ = -1.3;
const STAR_T = [1.5, 2.2, 3.0, 3.5, 4.1];
const DOOR_T = 3.0;
const BOOK = [1.9, 1.22, -2.78];
const quadN = (a, b, c, d, nu, nv, uv) => new Build().quad(a, b, c, d, nu, nv, uv);

// ------------------------------------------------------------ textures
const floorT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#b8855a'); for (let i = 0; i < 256; i += 32) { rect(g, 0, i, 256, 2, 'rgba(50,25,10,.45)'); } for (let i = 0; i < 8; i++) rect(g, ((i * 97) % 256), i * 32, 2, 32, 'rgba(50,25,10,.35)'); speckle(g, 0, 0, 256, 256, 1500, .1, .1, 2); }, { aniso: 8 });
const wallT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#e9d8a8'); for (let x = 0; x < 256; x += 32) rect(g, x, 0, 14, 190, 'rgba(210,170,110,.45)'); rect(g, 0, 190, 256, 66, '#8a5a3a'); rect(g, 0, 186, 256, 6, '#5a3a22'); speckle(g, 0, 0, 256, 256, 600, .05, .05, 2); });
const couchT = tex(64, 64, (g) => { rect(g, 0, 0, 64, 64, '#3a7a8a'); speckle(g, 0, 0, 64, 64, 200, .12, .12, 1); });
const woodT = tex(64, 64, (g) => { rect(g, 0, 0, 64, 64, '#8a5a34'); for (let i = 0; i < 64; i += 8) rect(g, 0, i, 64, 1, 'rgba(40,20,5,.4)'); });
const doorT = tex(64, 128, (g) => { rect(g, 0, 0, 64, 128, '#7a4a2a'); rect(g, 8, 10, 48, 44, '#6a3c20'); rect(g, 8, 66, 48, 52, '#6a3c20'); });
const rugT = tex(64, 64, (g) => { rect(g, 0, 0, 64, 64, '#a8403a'); rect(g, 6, 6, 52, 52, '#e8c878'); rect(g, 12, 12, 40, 40, '#a8403a'); });
const cardT = tex(128, 96, (g) => { rect(g, 0, 0, 128, 96, '#fffaf0'); rect(g, 0, 0, 128, 18, '#2a4ea8'); words(g, 'REPORT', 8, 14, 11, '#ffffff'); for (let i = 0; i < 3; i++) { rect(g, 8, 28 + i * 20, 58, 6, '#b0b0b8'); words(g, 'D', 84, 42 + i * 20, 22, '#e02a2a'); } });
const bookT = tex(64, 64, (g) => { rect(g, 0, 0, 64, 64, '#b02a2a'); rect(g, 0, 8, 64, 6, '#e8c04a'); rect(g, 0, 50, 64, 6, '#e8c04a'); words(g, 'MATH', 8, 40, 15, '#f6e6a0'); });
const potT = tex(32, 32, (g) => { rect(g, 0, 0, 32, 32, '#c0643a'); rect(g, 0, 0, 32, 6, '#a04a28'); });
const leafT = tex(32, 32, (g) => { rect(g, 0, 0, 32, 32, '#3f9a4a'); speckle(g, 0, 0, 32, 32, 40, .15, .15, 1); });

// ------------------------------------------------------------ the room
quadN([-30, 0, 30], [30, 0, 30], [30, 0, -30], [-30, 0, -30], 30, 30, [0, 0, 24, 24]).mesh(mat({ map: floorT }), scene);
const WZ = -3.0, DX0 = 3.9, DX1 = 5.0, WH = 16;
quadN([-30, 0, WZ], [DX0, 0, WZ], [DX0, WH, WZ], [-30, WH, WZ], 20, 8, [0, 0, 8, 4]).mesh(mat({ map: wallT }), scene);
quadN([DX1, 0, WZ], [30, 0, WZ], [30, WH, WZ], [DX1, WH, WZ], 20, 8, [0, 0, 8, 4]).mesh(mat({ map: wallT }), scene);
quadN([DX0, 2.1, WZ], [DX1, 2.1, WZ], [DX1, WH, WZ], [DX0, WH, WZ], 2, 6, [0, .3, 1, 4]).mesh(mat({ map: wallT }), scene);
quadN([DX0 - 1, 0, WZ - .8], [DX1 + 1, 0, WZ - .8], [DX1 + 1, 3, WZ - .8], [DX0 - 1, 3, WZ - .8], 1, 1).mesh(mat({ tint: '#1a1624', unlit: true }), scene);
quadN([DX0, 0, WZ - .8], [DX1, 0, WZ - .8], [DX1, 0, WZ], [DX0, 0, WZ], 1, 1).mesh(mat({ tint: '#2a2030', unlit: true }), scene);
// rug
quadN([-4.2, .01, -.4], [.8, .01, -.4], [.8, .01, -2.4], [-4.2, .01, -2.4], 4, 2, [0, 0, 2, 1]).mesh(mat({ map: rugT }), scene);
// couch (against the wall, left)
const couchM = mat({ map: couchT });
new Build().ink('#ffffff').box(2.4, .42, .95, -3.0, .24, -2.4).box(2.4, .55, .24, -3.0, .72, -2.86).box(.22, .35, .95, -4.1, .55, -2.4).box(.22, .35, .95, -1.9, .55, -2.4).mesh(couchM, scene);
new Build().ink('#ffe08a').box(.5, .45, .14, -2.45, .66, -2.62).mesh(couchM, scene);
// plant
new Build().ink('#ffffff').tube(.20, .27, .46, 8, 0).mesh(mat({ map: potT }), scene).position.set(-.5, 0, -2.5);
const plant = group(scene, -.5, .5, -2.5);
new Build().ink('#ffffff').ball(.42, .34, .42, 8, 5).mesh(mat({ map: leafT }), plant).position.set(0, .35, 0);
new Build().ink('#ffffff').ball(.28, .32, .28, 8, 5).mesh(mat({ map: leafT }), plant).position.set(.2, .78, .05);
new Build().ink('#ffffff').ball(.26, .28, .26, 8, 5).mesh(mat({ map: leafT }), plant).position.set(-.2, .68, -.03);
// bookshelf
const SX = 1.6, shelfM = mat({ map: woodT });
new Build().ink('#ffffff').box(.08, 2.1, .4, SX - 1.1, 1.05, -2.78).box(.08, 2.1, .4, SX + 1.1, 1.05, -2.78).box(2.28, 2.1, .04, SX, 1.05, -2.96).mesh(shelfM, scene);
for (const y of [.04, .62, 1.05, 1.5, 2.08]) new Build().ink('#ffffff').box(2.2, .05, .4, SX, y, -2.78).mesh(shelfM, scene);
const bookCols = ['#3a6ad8', '#e0a02a', '#4a9a5a', '#8a4ab0', '#d85a2a', '#2a8a9a', '#c8c8d0'];
for (const [y, h0] of [[.065, .38], [.65, .3], [1.075, .3], [1.525, .3]]) { let x = SX - 1.05; let i = 0; while (x < SX + 1.0) { const w = .07 + .035 * ((i * 7) % 3), h = h0 * (.7 + .1 * ((i * 5) % 4)); if (!(y === 1.075 && x > BOOK[0] - .34 && x < BOOK[0] + .3)) new Build().ink(bookCols[(i * 3 + (y * 7 | 0)) % bookCols.length]).box(w, h, .26, x + w / 2, y + h / 2 + .01, -2.8).mesh(mat({}), scene); x += w + .01; i++; } }
const book = group(scene, ...BOOK);
new Build().ink('#ffffff').box(.30, .34, .24, 0, 0, 0).mesh(mat({ map: bookT }), book);
const edge = group(book, .04, .22, .0); quadN([-.07, -.06, .13], [.07, -.06, .13], [.07, .06, .13], [-.07, .06, .13], 1, 1).mesh(mat({ map: cardT, unlit: true, glow: .5 }), edge);
// a framed picture and a rug-side lamp for colour
new Build().ink('#ffffff').box(.9, .6, .04, -2.8, 2.3, -2.97).mesh(mat({ tint: '#5a8ac8' }), scene);
new Build().ink('#ffffff').box(1.0, .7, .02, -2.8, 2.3, -2.96).mesh(mat({ tint: '#3a2418' }), scene);
// door
const door = group(scene, DX1, 0, WZ + .04);
new Build().ink('#ffffff').box(DX1 - DX0, 2.1, .08, -(DX1 - DX0) / 2, 1.05, 0).mesh(mat({ map: doorT }), door);
new Build().ink('#e8c04a').ball(.05, .05, .05, 6, 4).mesh(mat({ glow: .3 }), door).position.set(-.95, 1.0, .07);

// ------------------------------------------------------------ people
const mk = (o) => person({ moods: ['calm', 'focus', 'grit', 'shock', 'smug'], head: 1.2, ...o }, scene);
const max = mk({ style: 'short', hair: '#4a2a16', skin: '#e0a47c', top: '#e0883a', topTex: KNIT, pants: '#34508a', build: 1.0 });
const dad = mk({ style: 'short', hair: '#2a1c14', skin: '#d29a76', top: '#4a6a9a', shirt: '#c83a3a', pants: '#2a2a3a', build: 1.25, moustache: true });
const card = group(scene, 0, 0, 0);
quadN([-.5, -.36, 0], [.5, -.36, 0], [.5, .36, 0], [-.5, .36, 0], 1, 1).mesh(mat({ map: cardT, unlit: true, glow: .5 }), card);
const air = new Sprites(300, scene);
const _w = new V3(), _h = new V3();
function reachTo(p, side, wx, wy, wz, pole = [0, -1, -.3]) { p.g.updateMatrixWorld(true); _w.set(wx, wy, wz); p.torso.worldToLocal(_w); p.reach(side, _w.x, _w.y, _w.z, pole); }
function handPos(p, side) { p.g.updateMatrixWorld(true); p.arm[side].hand.getWorldPosition(_h); return _h; }

// ------------------------------------------------------------ HUD
const stars = makeStars($('stars'), 5); $('stars').style.top = '250px'; $('stars').style.left = '600px';
const titleEl = makeTitle($('title'), SPEC.title); $('sub').textContent = SPEC.sub; $('sub').style.cssText += ';color:#fff;font-size:62px;background:rgba(10,8,30,.82);padding:14px 0;text-shadow:0 3px 0 #000;left:100px;width:880px'; fitText($('sub'), 840);
const obj = document.createElement('div'); obj.style.cssText = 'left:110px;top:250px;padding:20px 28px 22px;background:rgba(10,8,30,.72);border:4px solid rgba(255,226,62,.9);border-radius:10px';
obj.innerHTML = '<div style="font:400 34px/1 \'Archivo Black\';color:#ffe23e;letter-spacing:2px;margin-bottom:12px;text-shadow:0 3px 0 #000">MISSION</div><div class="serif" style="font-size:62px;color:#fff6e4;position:static">Hide the report card</div>'; $('hud').append(obj);
const hook = document.createElement('div'); hook.style.cssText = "left:0;width:1080px;top:1300px;text-align:center;font:400 100px/1 'Archivo Black';color:#fff;-webkit-text-stroke:13px #12203a;paint-order:stroke fill;text-shadow:0 10px 0 #12203a";
hook.innerHTML = 'REPORT CARD<div style="font-size:78px;color:#ff5a4a;margin-top:10px">DAD HOME IN 10</div>'; $('hud').append(hook);
const meter = document.createElement('div'); meter.style.cssText = "left:100px;top:1620px;width:560px;font:400 34px/1 'Archivo Black';color:#fff6e4;letter-spacing:2px;text-shadow:0 3px 0 #000";
meter.innerHTML = '<span id="sl">DAD HOME 0:10</span><div style="margin-top:12px;height:36px;border:4px solid #fff6e4;background:rgba(10,8,30,.75);padding:3px;box-sizing:border-box"><div id="nf" style="height:100%;width:100%;background:#8fd0ff"></div></div>'; $('hud').append(meter);
const nf = meter.querySelector('#nf'), sl = meter.querySelector('#sl');
const pop = document.createElement('div'); pop.style.cssText = "left:0;width:1080px;top:420px;text-align:center;font:400 112px/1 'Archivo Black';color:#ffe23e;-webkit-text-stroke:12px #12203a;paint-order:stroke fill;visibility:hidden"; $('hud').append(pop);
const bub = document.createElement('div'); bub.textContent = 'STUDYING?!'; bub.style.cssText = "left:0;top:0;font:400 60px/1 'Archivo Black';color:#12203a;background:#fff;border:6px solid #12203a;border-radius:20px;padding:14px 22px;visibility:hidden;white-space:nowrap"; $('hud').append(bub);
const POPS = [[1.5, 1.95, 'TOO OBVIOUS!', '#ff6a5a'], [2.2, 2.65, 'TOO WEIRD!', '#ff6a5a'], [2.75, 3.0, 'PERFECT?', '#ffe23e'], [3.0, 3.5, "DAD'S HOME!", '#ff6a5a']];

// ------------------------------------------------------------ one frame, from t alone
const look = new V3(), pv = new V3();
const faceShot = (t) => t < T0 || t >= TBACK;
const MAXX = [[T0, MX0], [1.45, -2.2], [1.75, -2.2], [2.15, -.5], [2.4, -.5], [2.95, 1.75], [3.25, 1.75], [3.6, 1.15]];
const maxX = (t) => kf(t, MAXX), maxVx = (t) => (maxX(t + .02) - maxX(t - .02)) / .04;
function camAt(t) {
  if (faceShot(t)) { const q = t < T0 ? t : 0; return [MX0 + .02, 1.56, MZ + kf(q, [[0, 2.45], [T0, 2.0]]), MX0, 1.46, MZ, 34]; }
  if (t < 3.3) { const cx = kf(t, [[T0, -1.9], [1.6, -2.3], [2.2, -.7], [3.0, 1.4], [3.3, 1.9]]); return [cx, 1.55, 4.7, cx + .3, 1.1, -2.0, 46]; }
  return [kf(t, [[3.3, 1.9], [3.8, 2.4], [4.8, 1.95], [8.4, 1.85]]), kf(t, [[3.3, 1.6], [4.6, 1.5]]), kf(t, [[3.3, 4.7], [4.8, 4.0], [8.4, 3.7]]), kf(t, [[3.3, 2.2], [4.8, 1.9]]), 1.3, -2.2, kf(t, [[3.3, 52], [4.8, 48]])];
}
function pose(t) {
  const [cx, cy, cz, tx, ty, tz, fov] = camAt(t), face = faceShot(t);
  for (let i = 0; i < ND; i++) flashLight(i, 0, -99, 0, 1, 0, 0, 0);
  for (let i = 0; i < NL; i++) G.uLC.value[i].set(0, 0, 0);

  // --- Max
  max.g.visible = true; let cp = null;
  if (face) {
    const q = t < T0 ? t : 0; max.g.position.set(MX0, 0, MZ); max.g.rotation.y = 0; POSE.idle(max, q * .8, 1); max.hips.position.y = .92; max.setMood('shock');
    max.head.rotation.set(.04 + .03 * Math.sin(q * 6), .1 * Math.sin(q * 3.5), .05 * Math.sin(q * 5)); max.torso.rotation.set(.04, 0, 0);
    reachTo(max, 'L', MX0 + .16, 1.4, MZ + .36, [0, -1, -.2]); reachTo(max, 'R', MX0 - .2, 1.0, MZ + .3);
    cp = new V3(MX0 + .15, 1.41, MZ + .40);
  } else {
    const x = maxX(t), vx = maxVx(t), running = Math.abs(vx) > 1.2, atSpot = !running && t < 3.2;
    max.g.position.set(x, 0, MZ); max.hips.position.y = .92;
    if (running) { max.g.rotation.y = Math.sign(vx) * 1.3; POSE.walk(max, (t - T0) * 2.6, 0, 1.8); max.setMood('grit'); max.torso.rotation.x = .25; reachTo(max, 'L', x + .1, 1.1, MZ + .45); }
    else if (atSpot) {
      const si = t < 2.0 ? 0 : t < 2.7 ? 1 : 2, tgt = [[-2.3, .62, -2.15], [-.5, .95, -2.3], [BOOK[0] - .1, 1.22, -2.55]][si];
      max.g.rotation.y = [-1.0, 1.0, 1.0][si]; POSE.idle(max, t * 3, 2); max.setMood(si === 2 ? 'focus' : 'shock');
      const dip = si === 0 ? .2 : 0; max.hips.position.y = .92 - dip; max.torso.rotation.set(.35 + dip, 0, 0); max.head.rotation.set(-.2, 0, 0);
      const e = clamp((t - [1.45, 2.15, 2.8][si]) / .15), sl = si === 2 ? clamp((t - 2.95) / .22) : 0;
      reachTo(max, 'L', lerp(x + .1, tgt[0], e * (si === 2 ? 1 : .8)), lerp(1.0, tgt[1], e), lerp(MZ + .45, tgt[2], e * (si === 2 ? 1 : .8)));
    } else { // innocent after the hide
      max.g.rotation.y = t < 3.6 ? -1.3 : .3; POSE.idle(max, t * 2, 3); max.hips.position.y = .92; max.setMood(t < 3.4 ? 'smug' : t < 4.8 ? 'shock' : 'smug');
      if (t < 3.6) { max.torso.rotation.x = .15; POSE.walk(max, t * 5, 0, 1.4); }
      reachTo(max, 'L', x + .15, .95, MZ - .05); reachTo(max, 'R', x - .15, .95, MZ - .05);
      if (t > 3.4 && t < 4.8) { max.head.rotation.set(0, -.3, 0); max.torso.rotation.z = .04 * Math.sin(t * 40); }
    }
    if (t < 3.15) cp = handPos(max, 'L');
  }
  if (cp) { card.visible = true; card.position.set(cp.x, cp.y + (face ? .09 : .12), cp.z + (face ? .06 : .3)); const s = face ? .2 : .5; card.scale.setScalar(s); card.rotation.set(0, 0, face ? .08 * Math.sin(t * 30) : 0); }
  else card.visible = false;

  edge.visible = !face && t >= 3.1;
  // --- the door and Dad
  const dOpen = kf(t, [[DOOR_T, 0], [DOOR_T + .25, 1.45]]); door.rotation.y = face ? 0 : dOpen;
  dad.g.visible = !face && t >= DOOR_T + .2;
  const dx = kf(t, [[DOOR_T + .2, 4.45, 'l'], [3.95, 2.35]]), dz = kf(t, [[DOOR_T + .2, -3.35, 'l'], [DOOR_T + .55, -2.55, 'l'], [3.95, -2.3]]);
  const walking = t < 3.95;
  dad.g.position.set(dx, 0, dz); dad.hips.position.y = .92;
  if (walking) { dad.g.rotation.y = -1.35; POSE.walk(dad, (t - DOOR_T) * 2.2, 0, 1.1); dad.setMood('calm'); }
  else {
    dad.g.rotation.y = kf(t, [[3.95, -1.35], [4.1, -2.45], [4.3, -2.45], [4.6, -.5]]); POSE.idle(dad, t * 2, 1); dad.setMood(t > 4.5 ? 'smug' : 'calm'); dad.torso.rotation.set(.12, 0, 0);
    const pick = clamp((t - 4.05) / .25), open = clamp((t - 4.3) / .25);
    const tgt = [lerp(BOOK[0] + .1, dx - .15, pick), lerp(BOOK[1], 1.15, pick), lerp(BOOK[2] + .2, dz + .45, pick)];
    reachTo(dad, 'L', tgt[0], tgt[1], tgt[2]); if (t > 4.6) reachTo(dad, 'R', dx + .2, 1.8 + .06 * Math.sin(t * 8), dz + .25, [0, 0, -1]); else reachTo(dad, 'R', dx + .1, 1.1, dz + .4);
    const hp = handPos(dad, 'L');
    if (pick > 0) { book.position.set(hp.x + .02, hp.y + .12, hp.z + .1); book.rotation.set(-.2 * open, .2 - .5 * open, 0); }
  }
  if (face || t < 4.05) { book.position.set(...BOOK); book.rotation.set(0, 0, 0); }
  if (!face && t >= 4.05 && t < 4.3) { /* picking */ }

  // --- dust puffs and sparkles
  air.begin();
  if (!face && t > T0 && t < 3.6) { const sx = maxX(t); if (Math.abs(maxVx(t)) > 1.2) air.put(0, sx - Math.sign(maxVx(t)) * .35, .12, MZ, .7 + .6 * ((t * 7) % 1), .85, .8, .7, .45 * (1 - (t * 7) % 1)); }
  if (!face && t > 4.3 && t < 5.4) for (let i = 0; i < 6; i++) { const a = i * 1.047 + t * 3, r = .5 + .25 * Math.sin(t * 9 + i); air.put(1, dx + Math.cos(a) * r, 1.3 + .45 * Math.sin(a * 1.3), dz + .3 + Math.sin(a) * .2, .5 + .2 * Math.sin(t * 12 + i), 1, .9, .4, .8, { add: 1 }); }
  air.end();

  const C = stage.cam;
  C.position.set(cx + .01 * wob(t, 3, 5, 7), cy + .008 * wob(t, 4, 6, 9), cz);
  look.set(tx, ty, tz); C.up.set(0, 1, 0); C.lookAt(look); C.rotateZ(.01 * Math.sin(t * 1.3) + (face ? 0 : .03 * Math.sin(t * 2.1))); C.fov = fov; C.updateProjectionMatrix();
}
function hud(t) {
  $('radar').style.display = 'none'; $('prompt').style.visibility = 'hidden';
  const face = faceShot(t);
  obj.style.visibility = face || t < T0 + .2 ? 'visible' : 'hidden';
  hook.style.visibility = face ? 'visible' : 'hidden';
  meter.style.visibility = face ? 'hidden' : 'visible';
  let shown = false; for (const [a, b, txt, col] of POPS) if (t >= a && t < b && !face) { pop.textContent = txt; pop.style.color = col; pop.style.transform = `rotate(${txt === 'PERFECT?' ? 3 : -4}deg) scale(${(1.4 - .4 * EASE.out(clamp((t - a) / .1))).toFixed(3)})`; shown = true; }
  pop.style.visibility = shown ? 'visible' : 'hidden';
  const p = clamp((t - T0) / (DOOR_T - T0)); nf.style.width = ((1 - p) * 100).toFixed(1) + '%'; nf.style.background = p < .6 ? '#8fd0ff' : '#ff6a5a'; sl.textContent = 'DAD HOME 0:' + String(Math.max(0, Math.ceil(10 * (1 - p)))).padStart(2, '0');
  const nStars = STAR_T.filter((s) => t >= s).length; stars.forEach((s, i) => { s.s.style.opacity = i < nStars ? 1 : 0; }); $('stars').style.visibility = (!face && t < TM + .3) ? 'visible' : 'hidden';
  const C = stage.cam; C.updateMatrixWorld(true);
  const bt = t - 4.6; bub.style.visibility = (!face && bt >= 0 && t < TM + 2.5) ? 'visible' : 'hidden';
  if (bt >= 0) { pv.set(dad.g.position.x - .1, 1.75, dad.g.position.z).project(C); const k = 1 + .15 * Math.exp(-bt * 8); bub.style.transform = `translate(${((pv.x * .5 + .5) * 1080 - 230).toFixed(0)}px,${((1 - (pv.y * .5 + .5)) * 1920 - 60).toFixed(0)}px) scale(${k.toFixed(3)})`; }
  const T = $('title'), b = t - TM; T.style.visibility = b >= 0 ? 'visible' : 'hidden'; const k = b < .20 ? lerp(1.12, .95, EASE.in(clamp(b / .14))) : 1 + .05 * Math.exp(-(b - .2) * 9) * Math.cos((b - .2) * 24); T.style.transform = `scale(${k.toFixed(4)})`; T.style.opacity = clamp(b / .08) * (1 - clamp((t - (TBACK - .2)) / .15)); T.style.filter = b > .13 && b < .22 ? 'brightness(1.9)' : 'none';
  const S = $('sub'), d = t - TM - .1; S.style.visibility = d >= 0 ? 'visible' : 'hidden'; S.style.opacity = clamp(d / .1) * (1 - clamp((t - (TBACK - .2)) / .15)); S.style.transform = `translateY(${(18 * Math.exp(-Math.max(0, d) * 14)).toFixed(1)}px)`;
}
function renderAt(t) { stage.look.exposure = 1.25; stage.render(t, pose, { ghost: .12, back: 1 / 45 }); hud(t); }
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
