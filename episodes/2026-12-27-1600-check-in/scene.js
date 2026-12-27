// SCENE: "Check-in 23.0 kg". Jonas at an airport bag-drop, suitcase 23.6 kg, limit 23.0, clerk watching.
// 0-1.2 face close-up + hook · 1.2-3.3 pulls shoe, book, snacks out and stuffs them in his pockets (23.4, 23.2, 23.1) · 3.3-4.2 still over, idea
// 4.2-4.8 six puffy jackets, scarf and beanie fly onto him, scale 22.9 green tick · 5.0 MISSION PASSED · 8.0 same face (loop)
const stage = new Stage($('c')), scene = stage.scene;
mood({ sky: [.62, .70, .80], ground: [.62, .64, .70], key: [1.0, .94, .82], keyDir: [-.35, .75, .55], fog: [.66, .72, .82], fogRange: [30, 100], fill: [.78, .78, .86] });

const TM = 5.0, TBACK = 8.0, T0 = 1.2, PI = Math.PI;
const MX = -.05, MZ = -.2;               // Jonas
const CX = .6, CZ = -.2, PH = .78;       // suitcase centre, platform top
const quadN = (a, b, c, d, nu, nv, uv) => new Build().quad(a, b, c, d, nu, nv, uv);

// ------------------------------------------------------------ textures
const floorT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#c4c8d2'); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2 === 0) rect(g, i * 64, j * 64, 64, 64, '#b4bac8'); rect(g, 0, 0, 256, 3, '#9aa0b0'); rect(g, 0, 0, 3, 256, '#9aa0b0'); speckle(g, 0, 0, 256, 256, 1200, .06, .06, 2); grime(g, 0, 0, 256, 256, 18, .1); }, { aniso: 8 });
const wallT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#dfe6ef'); for (let i = 0; i < 4; i++) rect(g, i * 64 + 30, 0, 4, 256, '#c4cedc'); rect(g, 0, 214, 256, 42, '#8aa0c4'); rect(g, 0, 210, 256, 5, '#f4f6fa'); speckle(g, 0, 0, 256, 256, 400, .04, .04, 2); });
const signT = tex(512, 128, (g) => { rect(g, 0, 0, 512, 128, '#14307a'); rect(g, 6, 6, 500, 116, '#1c46a0'); words(g, 'CHECK-IN 12', 256, 64, 52, '#ffffff', { max: 440 }); });
const padT = tex(128, 64, (g) => { rect(g, 0, 0, 128, 64, '#1a2a4a'); words(g, 'KG', 64, 32, 24, '#8ac8ff', { max: 100 }); });
const dispT = (txt, col) => tex(160, 80, (g) => { rect(g, 0, 0, 160, 80, '#05080c'); rect(g, 4, 4, 152, 72, '#0c1a14'); words(g, txt, 70, 40, 40, col, { max: 120 }); words(g, 'KG', 138, 52, 16, col, { max: 30 }); });
const DISP = { a: dispT('23.6', '#ff5a4a'), b: dispT('23.4', '#ff5a4a'), c: dispT('23.2', '#ff5a4a'), d: dispT('23.1', '#ff9a3a'), e: dispT('22.9', '#5adf70') };
const caseT = tex(128, 128, (g) => { rect(g, 0, 0, 128, 128, '#2a8a9a'); for (let i = 0; i < 8; i++) rect(g, i * 16 + 6, 0, 3, 128, '#2a7a8a'); rect(g, 0, 60, 128, 8, '#1a5a68'); speckle(g, 0, 0, 128, 128, 200, .05, .05, 1); });

// ------------------------------------------------------------ the hall
quadN([-5, 0, 9], [6, 0, 9], [6, 0, -2.8], [-5, 0, -2.8], 8, 8, [0, 0, 9, 9]).mesh(mat({ map: floorT }), scene);
quadN([-5, 0, -2.8], [6, 0, -2.8], [6, 6, -2.8], [-5, 6, -2.8], 6, 4, [0, 0, 5, 3]).mesh(mat({ map: wallT }), scene);
quadN([-.4, 3.1, -2.74], [1.6, 3.1, -2.74], [1.6, 3.6, -2.74], [-.4, 3.6, -2.74], 1, 1).mesh(mat({ map: signT, glow: .1 }), scene);
// the desk behind the scale, and the clerk's screen
new Build().ink('#e8ecf4').box(2.4, 1.0, .5, 1.2, .5, -1.7).mesh(mat({ tint: '#e8ecf4' }), scene);
new Build().ink('#1c46a0').box(2.5, .05, .6, 1.2, 1.02, -1.7).mesh(mat({ tint: '#1c46a0', env: .2 }), scene);
new Build().ink('#2a2a34').box(.4, .26, .04, 1.9, 1.3, -1.8).mesh(mat({ tint: '#2a2a34' }), scene);
// conveyor scale platform with yellow edge
new Build().ink('#3a4050').box(1.1, PH, .8, CX, PH / 2, CZ).mesh(mat({ tint: '#4a5266' }), scene);
new Build().ink('#ffd23a').box(1.12, .035, .82, CX, PH + .005, CZ).mesh(mat({ tint: '#ffd23a' }), scene);
new Build().ink('#2a303c').box(1.04, .03, .74, CX, PH + .03, CZ).mesh(mat({ tint: '#2a303c' }), scene);
new Build().ink('#ffd23a').box(1.1, .06, .02, CX, PH * .6, CZ + .405).mesh(mat({ tint: '#ffd23a' }), scene);
// scale display on a pole
new Build().ink('#3a4050').box(.08, .9, .08, 1.6, .45, -.35).mesh(mat({ tint: '#4a5266' }), scene);
new Build().ink('#14181e').box(.5, .3, .07, 1.6, 1.05, -.35).mesh(mat({ tint: '#20242c', env: .2 }), scene);
const DSP = {}; for (const k in DISP) DSP[k] = new Build().quad([1.36, .93, -.31], [1.84, .93, -.31], [1.84, 1.17, -.31], [1.36, 1.17, -.31], 1, 1).mesh(mat({ map: DISP[k], glow: 1.1 }), scene);
// queue posts with a belt
for (const x of [-2.3, -1.2]) new Build().ink('#8a90a0').tube(.04, .03, .92).mesh(mat({ tint: '#8a90a0', env: .5 }), group(scene, x, 0, 1.0));
new Build().ink('#c8302a').box(1.1, .05, .02, -1.75, .88, 1.0).mesh(mat({ tint: '#c8302a' }), scene);

// ------------------------------------------------------------ the suitcase (lying open on the scale)
const caseG = group(scene, CX, PH + .045, CZ);
new Build().ink('#1a5a68').box(.86, .26, .58, 0, .13, 0).mesh(mat({ map: caseT }), caseG);
new Build().ink('#d8dce8').box(.78, .04, .5, 0, .255, 0).mesh(mat({ tint: '#d8dce8' }), caseG);   // inner lining rim
const lidG = group(caseG, 0, .26, -.29); lidG.rotation.x = -1.78;
new Build().ink('#1a5a68').box(.86, .05, .58, 0, .02, .29).mesh(mat({ map: caseT }), lidG);
new Build().ink('#d8dce8').box(.78, .02, .5, 0, -.01, .29).mesh(mat({ tint: '#d8dce8' }), lidG);
const stuff = group(caseG, 0, .12, 0);
const LUMPS = ['#d8404a', '#f2c030', '#58b858', '#4a86d8', '#a860d0', '#f08ab0'];
LUMPS.forEach((c, i) => new Build().ink(c).box(.26, .2, .2 + .08 * (i % 2), -.28 + (i % 3) * .28, .1, i < 3 ? -.12 : .13).mesh(mat({ map: CLOTH, tint: c }), stuff));
// items that come out
const mkItem = (parts) => { const g = group(scene, 0, -9, 0); parts(new Build()).mesh(mat({ tint: '#ffffff' }), g); return g; };
const shoe = group(scene, 0, -9, 0); new Build().ink('#7a4a2a').box(.12, .08, .28, 0, 0, 0).mesh(mat({ map: CLOTH, tint: '#8a5230' }), shoe); new Build().ink('#f4f0e8').box(.125, .03, .29, 0, -.05, 0).mesh(mat({ tint: '#f4f0e8' }), shoe);
const book = group(scene, 0, -9, 0); new Build().ink('#c8302a').box(.2, .05, .28, 0, 0, 0).mesh(mat({ tint: '#c8302a' }), book); new Build().ink('#f4ecd8').box(.18, .04, .27, .01, 0, 0).mesh(mat({ tint: '#f4ecd8' }), book);
const snack = group(scene, 0, -9, 0); new Build().ink('#f2c030').box(.14, .2, .05, 0, 0, 0).mesh(mat({ tint: '#f2c030' }), snack); new Build().ink('#d8404a').box(.1, .06, .055, 0, .02, 0).mesh(mat({ tint: '#d8404a' }), snack);
const ITEMS = [shoe, book, snack];

// ------------------------------------------------------------ people
const jonas = person({ moods: ['calm', 'focus', 'grit', 'smug', 'shock'], head: 1.15, style: 'short', hair: '#3a2618', skin: '#e0a880', top: '#ff8a2a', topTex: CLOTH, pants: '#2a3a6a', shoes: '#f4f0e8', build: 1.2 }, scene);
const clerk = person({ moods: ['calm', 'shock'], head: 1.1, style: 'short', hair: '#1c1814', skin: '#c89070', top: '#1c46a0', topTex: CLOTH, pants: '#1c2038', shoes: '#14141c', badge: true, build: 1.1 }, scene);
clerk.g.position.set(1.3, .0, -1.05); clerk.hips.position.y = .92;
// puffy jackets, scarf, beanie, sleeves (all appear from nothing at the payoff)
const BAND = ['#d8404a', '#f2c030', '#58b858', '#4a86d8', '#a860d0', '#f08ab0'];
const bands = BAND.map((c, i) => { const g = group(scene, 0, -9, 0); new Build().ink(c).box(.62, .12, .46, 0, 0, 0).mesh(mat({ map: CLOTH, tint: c }), g); return g; });
const puff = group(jonas.head, 0, 0, 0); const H = .235 * 1.15; puff.scale.setScalar(0.001);
new Build().ink('#d8404a').at(0, .70 * H, -.05 * H).tube(.5 * H, .54 * H, .14 * H, 12).at(0, .84 * H, -.05 * H).tube(.54 * H, .40 * H, .12 * H, 12).at(0, 1.02 * H, -.05 * H).ball(.15 * H, .15 * H, .15 * H, 8, 5).mesh(mat({ map: CLOTH, tint: '#d8404a' }), puff);
const scarf = group(jonas.torso, 0, .5, 0); scarf.scale.setScalar(0.001);
new Build().ink('#8a3ad8').tube(.13, .14, .08, 10, 0).tube(.12, .12, .08, 10, .07).mesh(mat({ map: CLOTH, tint: '#8a3ad8' }), scarf);
new Build().ink('#8a3ad8').box(.1, .26, .05, .06, -.12, .15).mesh(mat({ tint: '#8a3ad8' }), scarf);
const sleeves = []; for (const k of ['L', 'R']) { const a = jonas.arm[k]; const s1 = group(a.sh, 0, 0, 0), s2 = group(a.el, 0, 0, 0); s1.scale.setScalar(.001); s2.scale.setScalar(.001);
  new Build().ink('#f2c030').box(.15, .24, .15, 0, -.14, 0).mesh(mat({ map: CLOTH, tint: '#f2c030' }), s1); new Build().ink('#58b858').box(.14, .22, .14, 0, -.13, 0).mesh(mat({ map: CLOTH, tint: '#58b858' }), s2); sleeves.push(s1, s2); }
const fx = new Sprites(300, scene);
const _w = new V3(), qaa = new THREE.Quaternion(), qbb = new THREE.Quaternion(), pvv = new V3();
function reachTo(p, side, wx, wy, wz, pole = [0, -1, -.3]) { p.g.updateMatrixWorld(true); _w.set(wx, wy, wz); p.torso.worldToLocal(_w); p.reach(side, _w.x, _w.y, _w.z, pole); }
const pop3 = (x) => x < 0 ? 0 : x > 1 ? 1 : EASE.back ? 1 : 1;

// ------------------------------------------------------------ HUD
$('stars').style.visibility = 'hidden';
makeTitle($('title'), SPEC.title); $('sub').textContent = SPEC.sub; $('sub').style.cssText += ';color:#fff;font:400 74px/1 \'Archivo Black\';background:rgba(10,8,30,.88);padding:16px 0;left:60px;width:960px'; fitText($('sub'), 900);
const hook = document.createElement('div'); hook.style.cssText = "left:0;width:1080px;top:110px;text-align:center;font:400 128px/1 'Archivo Black';color:#ffe23e;-webkit-text-stroke:13px #12203a;paint-order:stroke fill;text-shadow:0 10px 0 #12203a";
hook.innerHTML = '23.6 KG<div style="font-size:104px;color:#fff;margin-top:8px">LIMIT 23.0</div><div style="font-size:70px;color:#fff;margin-top:16px;-webkit-text-stroke:12px #b01428;paint-order:stroke fill;text-shadow:0 8px 0 #b01428">CLERK IS WATCHING</div>'; $('hud').append(hook);
const meter = document.createElement('div'); meter.style.cssText = "left:64px;width:470px;background:rgba(10,8,30,.74);border-radius:14px;padding:14px 20px 18px;text-align:center;top:250px";
meter.innerHTML = '<div style="font:400 40px/1 \'Archivo Black\';color:#fff;-webkit-text-stroke:6px #12203a;paint-order:stroke fill">BAG WEIGHT</div><div id="kg" style="font:400 92px/1.05 \'Archivo Black\';color:#ff6a5a;-webkit-text-stroke:10px #12203a;paint-order:stroke fill;margin-top:6px">23.6 KG</div><div style="margin:8px 0 8px;height:34px;background:#fff;padding:5px;border-radius:6px;position:relative"><div id="fill" style="height:100%;width:60%;background:#ff6a5a"></div><div style="position:absolute;left:50%;top:-6px;width:5px;height:46px;background:#12203a"></div></div><div id="need" style="font:400 40px/1 \'Archivo Black\';color:#ffe23e;-webkit-text-stroke:6px #12203a;paint-order:stroke fill">-0.6 KG NEEDED</div>'; $('hud').append(meter);
const KG = meter.querySelector('#kg'), FILL = meter.querySelector('#fill'), NEED = meter.querySelector('#need');
const pop = document.createElement('div'); pop.style.cssText = "left:0;width:1080px;top:1290px;text-align:center;font:400 104px/1 'Archivo Black';color:#ffe23e;-webkit-text-stroke:11px #12203a;paint-order:stroke fill;visibility:hidden"; $('hud').append(pop);
const drop = document.createElement('div'); drop.style.cssText = "left:560px;top:300px;font:400 110px/1 'Archivo Black';color:#5adf70;-webkit-text-stroke:11px #12203a;paint-order:stroke fill;visibility:hidden"; $('hud').append(drop);
const DROPS = [[1.9, '-0.2'], [2.6, '-0.2'], [3.3, '-0.1'], [4.75, '-0.2']];
const flash = document.createElement('div'); flash.style.cssText = "left:0;top:0;width:1080px;height:1920px;background:#fff;opacity:0;pointer-events:none"; $('hud').append(flash);
const POPS = [[1.3, 1.9, 'SHOE!', '#ffe23e'], [2.0, 2.6, 'BOOK!', '#8ac8ff'], [2.7, 3.3, 'SNACKS!', '#ff9a5a'], [3.45, 4.15, 'STILL 23.1...', '#fff'], [4.2, 4.8, 'WEAR IT ALL!', '#c8ff5a']];
const KGV = (s) => s < 1.9 ? 23.6 : s < 2.6 ? 23.4 : s < 3.3 ? 23.2 : s < 4.75 ? 23.1 : 22.9;
const DK = (s) => s < 1.9 ? 'a' : s < 2.6 ? 'b' : s < 3.3 ? 'c' : s < 4.75 ? 'd' : 'e';

// ------------------------------------------------------------ timeline (everything is a function of s)
function pose(t) {
  const s = t >= TBACK ? 0 : t, face = s < T0;
  for (let i = 0; i < ND; i++) flashLight(i, 0, -99, 0, 1, 0, 0, 0);
  for (let i = 0; i < NL; i++) G.uLC.value[i].set(0, 0, 0);
  const done = s >= 4.75;
  // suitcase lid & stuffing shrink
  stuff.scale.set(1, kf(s, [[0, 1], [1.3, 1], [2.0, .86], [2.7, .72], [3.4, .6], [4.2, .55], [4.6, .02]]), 1); stuff.visible = s < 4.62;
  // jonas
  const stepY = jonas.g.position;
  jonas.g.position.set(MX + (done ? kf(s, [[4.75, 0], [5.3, -.35]]) : 0), 0, MZ);
  const yaw = kf(s, [[0, .25], [T0, 1.25], [3.3, 1.25], [3.6, .7], [4.2, 1.1], [4.7, 1.0], [5.3, .12]]);
  jonas.g.rotation.y = yaw;
  const bulge = 1 + .1 * ((s > 1.9) + (s > 2.6) + (s > 3.3));
  jonas.setMood(face ? (s < .75 ? 'shock' : 'grit') : s < 3.3 ? 'grit' : s < 4.2 ? 'focus' : s < 4.75 ? 'grit' : 'smug');
  const cheer = s >= 4.75 && s < 5.25;
  if (cheer) { POSE.cheer(jonas, (s - 4.75) * 1.0, 0); jonas.torso.rotation.set(-.08, 0, 0); jonas.head.rotation.set(-.12, 0, 0); }
  else { POSE.idle(jonas, s * 2, 1); jonas.hips.position.y = .92 - (s > 1.2 && s < 4.7 ? .04 : 0); jonas.torso.rotation.set(face ? .04 : .3 + .05 * Math.sin(s * 5), 0, 0); jonas.head.rotation.set(face ? 0 : -.2, face ? (s < .7 ? 0 : -.5 * smooth(.7, 1.15, s)) : (s > 3.4 && s < 4.2 ? .3 : -.1), 0); }
  jonas.torso.scale.set(bulge, 1, bulge);
  // arms
  jonas.g.updateMatrixWorld(true);
  const rest = (i) => [CX - .28 + .28 * i, PH + .045 + .27, CZ + .02];
  const chest = [MX + .22, 1.02, MZ + .3];
  let carry = -1;
  if (face) { for (const k of ['L', 'R']) { jonas.arm[k].sh.rotation.set(-.15, 0, jonas.arm[k].s * .2); jonas.arm[k].el.rotation.set(-1.3, 0, 0); } }
  else if (s < 3.3) {
    const i = Math.min(2, Math.floor((s - T0) / .7)), u = (s - T0 - .7 * i) / .7, r = rest(i);
    const k = smooth(.35, .8, u); const px = lerp(r[0], chest[0], k), py = lerp(r[1], chest[1], k) + .12 * Math.sin(PI * k), pz = lerp(r[2], chest[2], k);
    reachTo(jonas, 'R', px, py, pz, [.3, -1, .2]); reachTo(jonas, 'L', MX + .2, 1.05, MZ + .3, [-.3, -1, .2]);
    if (u < .85) { ITEMS[i].position.set(px, py + .14 * Math.sin(PI * k), pz); ITEMS[i].rotation.set(0, .5, 0); ITEMS[i].scale.setScalar(1.8); carry = i; }
    else ITEMS[i].position.set(0, -9, 0);
  } else if (s < 4.2) { const u = (s - 3.3) / .9; reachTo(jonas, 'R', MX + .16, 1.46, MZ + .26, [.3, -1, .4]); reachTo(jonas, 'L', MX + .2, 1.0, MZ + .3, [-.3, -1, .2]); }
  else if (s < 4.75) { const u = smooth(4.2, 4.5, s); reachTo(jonas, 'R', lerp(MX + .16, CX - .2, u), lerp(1.46, 1.0, u), lerp(MZ + .26, CZ, u), [.3, -1, .3]); reachTo(jonas, 'L', lerp(MX + .2, CX - .2, u), lerp(1.0, 1.0, u), lerp(MZ + .3, CZ + .1, u), [-.3, -1, .3]); }
  else if (s >= 5.25) { jonas.hips.position.y = .92 + .012 * Math.sin(s * 5); jonas.torso.rotation.set(-.05, 0, 0); jonas.head.rotation.set(-.08, .05 * Math.sin(s * 2), 0); reachTo(jonas, 'R', MX - .35 + .5, 1.5, MZ + .35, [.3, -.4, .3]); jonas.arm.L.sh.rotation.set(0, 0, jonas.arm.L.s * 1.15); jonas.arm.L.el.rotation.set(-.15, 0, 0); }
  ITEMS.forEach((o, i) => { if (carry !== i) { o.scale.setScalar(1); if (s < T0 + .7 * i + .28) { const r = rest(i); o.position.set(r[0], r[1], r[2]); o.rotation.set(0, .3 * i, 0); } else if (!(s < 3.3 && Math.floor((s - T0) / .7) === i)) o.position.set(0, -9, 0); } });
  // jackets fly in, then clothes pop
  jonas.g.updateMatrixWorld(true);
  bands.forEach((b, i) => { const a = 4.2 + .06 * i, k = smooth(a, a + .34, s);
    if (s < a || s >= 5.0 + 9) { b.position.set(0, -9, 0); return; }
    if (k >= 1 || s >= 4.8) { pvv.set(0, -.05 + i * .1, 0); jonas.torso.localToWorld(pvv); b.position.copy(pvv); jonas.torso.getWorldQuaternion(qaa); b.quaternion.copy(qaa); b.scale.setScalar(1); if (s < 4.8) b.scale.setScalar(1 + .12 * Math.sin((s - a - .34) * 25) * Math.exp(-(s - a - .34) * 8)); return; }
    pvv.set(0, -.05 + i * .1, 0); jonas.torso.localToWorld(pvv); const sx = CX - .2 + .08 * i, sy = PH + .4, sz = CZ;
    b.position.set(lerp(sx, pvv.x, k), lerp(sy, pvv.y, k) + .6 * Math.sin(PI * k), lerp(sz, pvv.z, k)); qaa.setFromEuler(new THREE.Euler(3 * (1 - k) + i, 2 * (1 - k), 4 * (1 - k))); jonas.torso.getWorldQuaternion(qbb); b.quaternion.copy(qaa).slerp(qbb, k); b.scale.setScalar(.45 + .55 * k); });
  const pp = (a, b) => { const k = clamp((s - a) / b); return k < .001 ? .001 : k < 1 ? 1 + .35 * Math.sin(PI * k) * (1 - k) + (k - 1) * 0 : 1; };
  puff.scale.setScalar(s >= 4.6 && s < 5 + 9 ? Math.max(.001, smooth(4.6, 4.75, s) * (1 + .2 * Math.sin(clamp((s - 4.6) / .3) * PI))) : .001);
  scarf.scale.setScalar(s >= 4.5 ? Math.max(.001, smooth(4.5, 4.65, s) * (1 + .2 * Math.sin(clamp((s - 4.5) / .3) * PI))) : .001);
  sleeves.forEach((o, i) => o.scale.setScalar(s >= 4.55 ? Math.max(.001, smooth(4.55, 4.75, s)) : .001));
  // clerk watches
  clerk.g.rotation.y = -.55 + .12 * Math.sin(s * 1.2); POSE.idle(clerk, s * 1.5, 2); clerk.head.rotation.set(.05, -.2 + .05 * Math.sin(s * 2), 0); clerk.setMood(s > 4.75 ? 'shock' : 'calm');
  clerk.arm.R.sh.rotation.set(-.4, 0, -.2); clerk.arm.R.el.rotation.set(-.2, 0, 0);
  if (s > 4.75) { clerk.hips.position.y = .92 + .1 * Math.abs(Math.sin((s - 4.75) * 9)); for (const k of ['L', 'R']) { clerk.arm[k].sh.rotation.set(-.2, 0, clerk.arm[k].s * 2.4); clerk.arm[k].el.rotation.set(-.3, 0, 0); } clerk.head.rotation.set(-.15, -.2, 0); }
  // fx
  fx.begin();
  if (s < 3.4 && !face || s < T0) { for (let i = 0; i < 3; i++) { const ph = (s * 1.4 + i * .37) % 1; fx.put(0, MX + .18 + (i - 1) * .05, 1.7 - ph * .3, MZ + .2, .04 + .012 * i, .6, .8, 1, 1 * (1 - ph) * (s < 3.3 ? 1 : 0), { vel: [0, -.5, 0] }); } }
  if (s > 3.85 && s < 4.2) { const a = 1 - (s - 3.85) / .35; for (let i = 0; i < 6; i++) { const ang = i * 1.05; fx.put(3, MX + .1 + Math.cos(ang) * .25, 1.9 + Math.sin(ang) * .2 + (s - 3.85) * .3, MZ + .1, .05, 1, .95, .4, a, { add: 1, vel: [Math.cos(ang) * .3, .3, 0] }); } }
  if (s > 4.7 && s < 5.4) { const a = 1 - (s - 4.7) / .7; for (let i = 0; i < 12; i++) { const ang = i * 2.4 + .5, r = .5 + (s - 4.7) * 1.4 + (i % 3) * .12; fx.put(3, MX + Math.cos(ang) * r * .9, 1.2 + Math.sin(ang * .7) * r * .8, MZ + .3, .06, i % 2 ? 1 : .4, 1, i % 3 ? .5 : 1, a, { add: 1, vel: [Math.cos(ang) * .8, .5, 0] }); } }
  fx.end();
  for (const k in DSP) DSP[k].visible = (k === DK(s));
  // camera: close on face, wide, then push to the puffy hero
  const C = stage.cam; let P, L, fov;
  if (face) { const p = s / T0; P = [MX + .55, 1.64, MZ + lerp(1.55, 1.3, p)]; L = [MX + .08, 1.56, MZ]; fov = 36; }
  else { const a = smooth(T0, 1.75, s), u = smooth(4.5, 5.2, s);
    P = [lerp(MX + .55, .75, a), lerp(1.64, 1.6, a), lerp(MZ + 1.3, 4.7, a)]; L = [lerp(MX + .08, .75, a), lerp(1.56, 1.0, a), lerp(MZ, -.3, a)]; fov = lerp(36, 48, a);
    P = [lerp(P[0], MX - .15, u), lerp(P[1], 1.35, u), lerp(P[2], 3.8, u)]; L = [lerp(L[0], MX - .3, u), lerp(L[1], 1.5, u), lerp(L[2], MZ, u)]; fov = lerp(fov, 44, u); }
  C.position.set(P[0] + .008 * wob(s, 3, 5, 7) + (s > 4.7 && s < 4.9 ? .03 * Math.sin(s * 80) : 0), P[1] + .006 * wob(s, 4, 6, 9), P[2]);
  _w.set(...L); C.up.set(0, 1, 0); C.lookAt(_w); C.rotateZ(.006 * Math.sin(s * 1.3)); C.fov = fov; C.updateProjectionMatrix();
}
function hud(t) {
  $('radar').style.display = 'none'; $('prompt').style.visibility = 'hidden';
  const s = t >= TBACK ? 0 : t, face = s < T0;
  hook.style.visibility = face ? 'visible' : 'hidden';
  meter.style.visibility = (face || t >= TM) ? 'hidden' : 'visible';
  const w = KGV(s), ok = w <= 23.0; KG.textContent = w.toFixed(1) + ' KG'; KG.style.color = ok ? '#5adf70' : w < 23.2 ? '#ff9a3a' : '#ff6a5a';
  FILL.style.width = (clamp((w - 21) / 4) * 100).toFixed(1) + '%'; FILL.style.background = ok ? '#5adf70' : '#ff6a5a';
  NEED.textContent = ok ? 'OK \u2713' : '-' + (w - 23.0).toFixed(1) + ' KG NEEDED'; NEED.style.color = ok ? '#5adf70' : '#ffe23e';
  let shown = false; for (const [a, b, txt, col] of POPS) if (s >= a && s < b && !face) { pop.textContent = txt; pop.style.color = col; fitText(pop, 960); pop.style.transform = `rotate(${txt === 'WEAR IT ALL!' ? 4 : -3}deg) scale(${(1.4 - .4 * EASE.out(clamp((s - a) / .1))).toFixed(3)})`; shown = true; }
  pop.style.visibility = shown ? 'visible' : 'hidden';
  let dv = false; for (const [a, txt] of DROPS) if (s >= a && s < a + .6 && !face) { drop.textContent = txt; drop.style.transform = `translateY(${(-70 * EASE.out(clamp((s - a) / .6))).toFixed(1)}px)`; drop.style.opacity = (1 - clamp((s - a - .35) / .25)).toFixed(2); dv = true; } drop.style.visibility = dv && t < TM ? 'visible' : 'hidden';
  flash.style.opacity = s >= 4.72 && s < 4.82 ? (.8 * (1 - (s - 4.72) / .1)).toFixed(3) : 0;
  const T = $('title'), b = t - TM; T.style.visibility = b >= 0 && t < TBACK ? 'visible' : 'hidden'; const k = b < .20 ? lerp(1.12, .95, EASE.in(clamp(b / .14))) : 1 + .05 * Math.exp(-(b - .2) * 9) * Math.cos((b - .2) * 24); T.style.transform = `scale(${k.toFixed(4)})`; T.style.opacity = clamp(b / .08) * (1 - clamp((t - (TBACK - .2)) / .15));
  const S = $('sub'), d = t - TM - .1; S.style.visibility = d >= 0 && t < TBACK ? 'visible' : 'hidden'; S.style.opacity = clamp(d / .1) * (1 - clamp((t - (TBACK - .2)) / .15)); S.style.transform = `translateY(${(18 * Math.exp(-Math.max(0, d) * 14)).toFixed(1)}px)`;
}
function renderAt(t) { stage.look.exposure = 1.2; stage.render(t, pose, { ghost: .10, back: 1 / 45 }); hud(t); }
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
