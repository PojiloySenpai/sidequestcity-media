

// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
// ██  SCENE: "Steal the last cake". Dad, 2 am, dark kitchen. 0-1.3 face at the fridge (shh) · 1.3-3.25 tiptoe, plate    ██
// ██  on head · 3.25 rubber duck squeaks · 3.45 salad dome pops off · 3.7 lights ON, Mom in the doorway · 4.15 clang    ██
// ██  4.4 MISSION FAILED · 8.4 lights off, back to the same face (loop). Kitchen runs along x, back wall at z=-2.5.     ██
// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
const stage = new Stage($('c')), scene = stage.scene;
mood({ sky: [.05, .06, .13], ground: [.06, .05, .10], key: [.05, .06, .14], fog: [.04, .04, .09], fogRange: [20, 80], fill: [.30, .29, .38] });

const TSQ = 3.25, TPOP = 3.45, TON = 3.7, TCLANG = 4.15, TM = 4.4, TBACK = 8.4, DEND = 9.5;
const DAD0 = [-2.4, -.9], MOMX = 2.9, DUCKX = 1.1, BASKX = -.9;
const dadX = (t) => kf(t, [[1.3, DAD0[0], 'l'], [TSQ, DUCKX, 'l']]);
const dadZ = (t) => kf(t, [[1.3, DAD0[1]], [1.9, .3]]);

// ------------------------------------------------------------ textures
const floorT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#8a5a38'); for (let i = 0; i < 8; i++) { rect(g, 0, i * 32, 256, 3, 'rgba(30,14,6,.75)'); const o = (i % 2) * 90; rect(g, o + 30, i * 32, 3, 32, 'rgba(30,14,6,.7)'); rect(g, (o + 150) % 256, i * 32, 3, 32, 'rgba(30,14,6,.7)'); } speckle(g, 0, 0, 256, 256, 2500, .18, .14, 2); grime(g, 0, 0, 256, 256, 30, .25); }, { aniso: 8 });
const wallT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#b4c8b0'); for (let x = 0; x < 256; x += 32) rect(g, x, 0, 14, 256, 'rgba(255,255,255,.14)'); speckle(g, 0, 0, 256, 256, 1500, .12, .08, 2); grime(g, 0, 0, 256, 256, 40, .22); rect(g, 0, 214, 256, 42, '#6a8a8a'); rect(g, 0, 210, 256, 5, '#e8e4d8'); });
const ceilT = tex(64, 64, (g) => { rect(g, 0, 0, 64, 64, '#d8d0bc'); speckle(g, 0, 0, 64, 64, 200, .1, .08, 1); });
const cabT = tex(128, 128, (g) => { rect(g, 0, 0, 128, 128, '#9a6a44'); for (let i = 0; i < 3; i++) { rect(g, 6 + i * 40, 10, 34, 108, '#b07c52'); rect(g, 10 + i * 40, 14, 26, 100, '#a06e48'); rect(g, 24 + i * 40, 56, 6, 14, '#e8d8a0'); } speckle(g, 0, 0, 128, 128, 500, .15, .1, 1); });
const topT = tex(64, 64, (g) => { rect(g, 0, 0, 64, 64, '#e8e2d2'); speckle(g, 0, 0, 64, 64, 300, .1, .1, 1); });
const fridgeIn = tex(128, 256, (g) => { rect(g, 0, 0, 128, 256, '#e8f4ff'); for (let i = 1; i < 5; i++) rect(g, 0, i * 48, 128, 5, '#9ab0c8'); rect(g, 12, 18, 22, 28, '#f4f4f4'); rect(g, 12, 14, 22, 8, '#3a68d8'); rect(g, 50, 24, 16, 22, '#c8a040'); rect(g, 84, 22, 24, 24, '#d85a50'); rect(g, 16, 70, 40, 28, '#f0e4c0'); rect(g, 80, 74, 30, 22, '#7ab860'); rect(g, 16, 120, 28, 24, '#e0e0e8'); rect(g, 60, 124, 50, 20, '#d8b890'); rect(g, 20, 172, 90, 24, '#fff8e0'); rect(g, 24, 216, 34, 30, '#58a850'); rect(g, 70, 218, 36, 26, '#e8d048'); });
const winT = tex(128, 128, (g) => { const z = g.createLinearGradient(0, 0, 0, 128); z.addColorStop(0, '#16224a'); z.addColorStop(1, '#2c3c78'); g.fillStyle = z; g.fillRect(0, 0, 128, 128); blot(g, 92, 34, 16, 0xe8eeff, .9); for (let i = 0; i < 24; i++) rect(g, rnd() * 128, rnd() * 70, 2, 2, '#c8d4ff'); rect(g, 0, 0, 128, 7, '#d8d0c0'); rect(g, 0, 121, 128, 7, '#d8d0c0'); rect(g, 0, 0, 7, 128, '#d8d0c0'); rect(g, 121, 0, 7, 128, '#d8d0c0'); rect(g, 60, 0, 8, 128, '#d8d0c0'); rect(g, 0, 60, 128, 8, '#d8d0c0'); });
const clockT = tex(128, 64, (g) => { rect(g, 0, 0, 128, 64, '#1a0a0a'); rect(g, 3, 3, 122, 58, '#2a0c0c'); words(g, '2:03', 64, 34, 40, '#ff3a2a'); });
const hallT = tex(64, 64, (g) => { rect(g, 0, 0, 64, 64, '#e8cfa0'); speckle(g, 0, 0, 64, 64, 300, .1, .1, 1); rect(g, 0, 50, 64, 14, '#8a6a4a'); });
const rugT = tex(64, 64, (g) => { rect(g, 0, 0, 64, 64, '#8a2a3a'); rect(g, 4, 4, 56, 56, '#c8a060'); rect(g, 8, 8, 48, 48, '#8a2a3a'); });

// ------------------------------------------------------------ the room (nothing baked: lights move with time)
const quadN = (a, b, c, d, nu, nv, uv) => new Build().quad(a, b, c, d, nu, nv, uv);
const FL = quadN([-5.2, 0, 6], [6, 0, 6], [6, 0, -2.5], [-5.2, 0, -2.5], 14, 10, [0, 0, 5, 4]).mesh(mat({ map: floorT }), scene);
quadN([-5.2, 3.0, -2.5], [6, 3.0, -2.5], [6, 3.0, 6], [-5.2, 3.0, 6], 6, 6).mesh(mat({ map: ceilT }), scene);
const WALLS = [wallT]; const wm = mat({ map: wallT });
quadN([-5.2, 0, -2.5], [2.35, 0, -2.5], [2.35, 3, -2.5], [-5.2, 3, -2.5], 16, 6, [0, 0, 4, 1.5]).mesh(wm, scene);
quadN([3.45, 0, -2.5], [6, 0, -2.5], [6, 3, -2.5], [3.45, 3, -2.5], 5, 6, [0, 0, 1.1, 1.5]).mesh(wm, scene);
quadN([2.35, 2.2, -2.5], [3.45, 2.2, -2.5], [3.45, 3, -2.5], [2.35, 3, -2.5], 3, 2, [0, 0, .5, .4]).mesh(wm, scene);
quadN([-5.2, 0, 6], [-5.2, 0, -2.5], [-5.2, 3, -2.5], [-5.2, 3, 6], 10, 6, [0, 0, 4, 1.5]).mesh(wm, scene);
quadN([6, 0, -2.5], [6, 0, 6], [6, 3, 6], [6, 3, -2.5], 10, 6, [0, 0, 4, 1.5]).mesh(wm, scene);
// the hallway behind the doorway
const hallM = mat({ map: hallT, unlit: true, glow: .05 });
quadN([2.35, 0, -4.6], [3.45, 0, -4.6], [3.45, 3, -4.6], [2.35, 3, -4.6], 3, 3).mesh(hallM, scene);
quadN([2.35, 0, -2.5], [2.35, 0, -4.6], [2.35, 3, -4.6], [2.35, 3, -2.5], 3, 3).mesh(hallM, scene);
quadN([3.45, 0, -4.6], [3.45, 0, -2.5], [3.45, 3, -2.5], [3.45, 3, -4.6], 3, 3).mesh(hallM, scene);
quadN([2.35, 0, -2.5], [3.45, 0, -2.5], [3.45, 0, -4.6], [2.35, 0, -4.6], 3, 3).mesh(mat({ map: floorT }), scene);
// counter, window, clock, rug
new Build().ink('#ffffff').box(3.2, .94, .7, -.1, .47, -2.15).mesh(mat({ map: cabT }), scene);
new Build().ink('#ffffff').box(3.3, .06, .78, -.1, .97, -2.12).mesh(mat({ map: topT }), scene);
const winM = mat({ map: winT, unlit: true, glow: .55 }); quadN([-.85, 1.35, -2.48], [.65, 1.35, -2.48], [.65, 2.5, -2.48], [-.85, 2.5, -2.48], 2, 2).mesh(winM, scene);
const clkM = mat({ map: clockT, unlit: true, glow: 1.0 }); quadN([1.55, 1.8, -2.48], [2.3, 1.8, -2.48], [2.3, 2.15, -2.48], [1.55, 2.15, -2.48], 1, 1).mesh(clkM, scene);
quadN([-.4, .012, -.3], [2.2, .012, -.3], [2.2, .012, 1.4], [-.4, .012, 1.4], 4, 3, [0, 0, 1, 1]).mesh(mat({ map: rugT }), scene);
// fridge, standing open (light spills out)
new Build().ink('#d4d8e0').box(1.0, 1.9, .8, -3.4, .95, -2.1).mesh(mat({ map: CLOTH }), scene);
const frM = mat({ map: fridgeIn, unlit: true, glow: 1.15 }); quadN([-3.84, .12, -1.69], [-2.96, .12, -1.69], [-2.96, 1.82, -1.69], [-3.84, 1.82, -1.69], 2, 4).mesh(frM, scene);
new Build().ink('#c4c8d4').box(.07, 1.84, .86, -4.0, .95, -1.42).mesh(mat({ map: CLOTH }), scene);
// laundry basket, rubber duck, chair
const bask = new Build(); bask.ink('#c8a060').box(.62, .4, .46, BASKX, .2, .3).ink('#e0e0f0').at(BASKX - .1, .44, .3).ball(.2, .1, .16, 7, 4).ink('#d86060').at(BASKX + .12, .44, .26).ball(.18, .1, .15, 7, 4).ink('#6088d8').at(BASKX, .5, .4).ball(.14, .09, .12, 7, 4); bask.mesh(mat({ map: CLOTH }), scene);
const duck = group(scene, DUCKX, 0, .3);
new Build().ink('#ffd23a').at(0, .1, 0).ball(.13, .1, .15, 8, 5).at(0, .22, .09).ball(.08, .08, .08, 8, 5).ink('#ff8a24').at(0, .21, .18).box(.07, .025, .06).ink('#141414').at(-.035, .245, .15).ball(.015, .015, .015, 4, 3).at(.035, .245, .15).ball(.015, .015, .015, 4, 3).mesh(mat({ map: CLOTH, glow: .3 }), duck);

// ------------------------------------------------------------ people
const dad = person({ style: 'short', hair: '#2a1c14', skin: '#e0a888', top: '#6a3c8c', topTex: KNIT, pants: '#d4cfc0', shoes: '#6a4a3a', head: 1.2, build: 1.25, moods: ['focus', 'grit', 'shock', 'smug'] }, scene);
const mom = person({ style: 'bun', hair: '#5a3020', skin: '#e8b898', top: '#e07aa8', topTex: KNIT, pants: '#7a6ab0', shoes: '#c8a0b0', head: 1.2, build: 1.1, moods: ['grit', 'calm'] }, scene);
// plate on his head: salad hides under a silver dome
const plateG = group(dad.head, 0, .30, 0);
new Build().ink('#f4f4f8').at(0, 0, 0).tube(.22, .2, .03, 12).mesh(mat({ map: CLOTH, glow: .1 }), plateG);
new Build().ink('#5ab43a').at(-.08, .05, .02).ball(.1, .05, .09, 7, 4).ink('#78cc48').at(.07, .06, -.03).ball(.09, .05, .08, 7, 4).ink('#48a038').at(0, .07, .06).ball(.08, .045, .07, 7, 4).ink('#e03a2a').at(.02, .1, 0).ball(.05, .05, .05, 7, 4).ink('#f0e8a0').at(-.1, .08, -.05).ball(.045, .015, .045, 6, 3).mesh(mat({ map: CLOTH, glow: .25 }), plateG);
const dome = group(scene);
new Build().ink('#f4f6fc').at(0, 0, 0).ball(.21, .17, .21, 12, 6).at(0, .17, 0).ball(.03, .03, .03, 6, 4).mesh(mat({ map: CLOTH, env: 1.0, glow: .5 }), dome);

// ------------------------------------------------------------ sprites
const air = new Sprites(2400, scene);
const clangSparks = []; for (let j = 0; j < 24; j++) clangSparks.push({ v: [rr(-2.4, 2.4), rr(.6, 3), rr(-1.6, 1.6)], l: rr(.25, .6) });

// ------------------------------------------------------------ HUD
const stars = makeStars($('stars'), 3); $('stars').style.top = '240px'; $('stars').style.left = '560px';
const titleEl = makeTitle($('title'), SPEC.title); $('sub').textContent = SPEC.sub; $('sub').style.cssText += ';color:#fff;font-size:62px;background:rgba(10,8,30,.82);padding:14px 0;text-shadow:0 3px 0 #000;left:100px;width:880px'; fitText($('sub'), 840);
const obj = document.createElement('div'); obj.style.cssText = 'left:100px;top:240px;padding:22px 32px 26px;background:rgba(10,8,30,.7);border:4px solid rgba(255,226,62,.9);border-radius:10px';
obj.innerHTML = '<div style="font:400 34px/1 \'Archivo Black\';color:#ffe23e;letter-spacing:2px;margin-bottom:12px;text-shadow:0 3px 0 #000">MISSION</div><div class="serif" style="font-size:54px;color:#fff6e4;position:static">Steal the last cake &#127856;</div><div style="font:400 40px/1 \'Archivo Black\';color:#ff6a5a;margin-top:14px;text-shadow:0 3px 0 #000;letter-spacing:1px">2:03 AM</div>'; $('hud').append(obj);
const meter = document.createElement('div'); meter.style.cssText = 'left:100px;top:1320px;width:520px;font:400 34px/1 \'Archivo Black\';color:#fff6e4;letter-spacing:2px;text-shadow:0 3px 0 #000';
meter.innerHTML = 'NOISE<div style="margin-top:12px;height:36px;border:4px solid #fff6e4;background:rgba(10,8,30,.75);padding:3px;box-sizing:border-box"><div id="nf" style="height:100%;width:10%;background:#5ae05a"></div></div>'; $('hud').append(meter);
const mkPop = (txt, top, col) => { const d = document.createElement('div'); d.style.cssText = `left:0;width:1080px;top:${top}px;text-align:center;font:400 170px/1 'Archivo Black';color:${col};-webkit-text-stroke:14px #2a0a10;paint-order:stroke fill;visibility:hidden;text-shadow:0 10px 0 #2a0a10`; d.textContent = txt; $('hud').append(d); return d; };
const squeak = mkPop('SQUEAK!', 800, '#fff6a0'), clang = mkPop('CLANG!', 800, '#e8f0ff');
const nf = meter.querySelector('#nf');
const shh = mkPop('SHHH!', 1090, '#ffffff'); shh.style.fontSize = '120px'; shh.style.textAlign = 'right'; shh.style.width = '960px'; shh.style.webkitTextStroke = '12px #12081e';

// ------------------------------------------------------------ one frame, from t alone
const look = new V3();
const onK = (t) => smooth(TON - .02, TON + .03, t) * (t < TBACK ? 1 : 0);   // ceiling light
const faceShot = (t) => t < 1.3 || t >= TBACK;
function camAt(t) {
  if (faceShot(t)) { const q = t < 1.3 ? t : 0; return [-2.34, 1.69, kf(q, [[0, .22], [1.3, .02]]), DAD0[0], 1.63, DAD0[1], 34]; }
  const dx = dadX(t);
  if (t < 3.2) return [dx + .3, kf(t, [[1.3, .8], [3.2, .95]]), kf(t, [[1.3, 2.7], [3.2, 3.2]]), dx + .45, 1.12, -.5, 56];
  const k = (a, b) => kf(t, [[3.2, a], [3.8, b]]);
  const dr = smooth(3.8, 8.4, t);
  return [k(DUCKX + .3, 2.05) + .1 * dr, k(.95, 1.2), k(3.2, 4.7) - .4 * dr, k(DUCKX + .45, 2.05), k(1.12, 1.25), -.8, k(60, 54)];
}
function pose(t) {
  const [cx, cy, cz, tx, ty, tz, fov] = camAt(t), F = [], on = onK(t), face = faceShot(t);
  const flash = t > TON ? 2.2 * Math.exp(-(t - TON) * 6) : 0;
  // lights
  F.push({ p: [-3.4, 1.3, -1.1], r: 7.5, c: [.75, .95, 1.1], w: 3000 });
  F.push({ p: [-.1, 2.0, -1.6], r: 8, c: [.3, .42, .9], w: 900 });
  if (on > 0) { F.push({ p: [1.6, 2.7, 1.2], r: 17, c: [1.25 * on * (1 + flash), 1.05 * on * (1 + flash), .72 * on * (1 + flash)], w: 9000 * on }); F.push({ p: [2.9, 1.8, -3.5], r: 5, c: [1.2 * on, .95 * on, .6 * on], w: 3000 * on }); }
  if (face) F.push({ p: [-2.1, 1.7, .5], r: 4, c: [.35, .42, .55], w: 800 });
  F.sort((a, b) => b.w - a.w);
  for (let i = 0; i < ND; i++) { const l = F[i]; l ? flashLight(i, ...l.p, l.r, ...l.c) : flashLight(i, 0, -99, 0, 1, 0, 0, 0); }
  for (let i = 0; i < NL; i++) { const l = F[ND + i]; if (l) { G.uLP.value[i].set(...l.p, l.r); G.uLC.value[i].set(...l.c); } else G.uLC.value[i].set(0, 0, 0); }
  hallM.uniforms.uGlow.value = .04 + 1.3 * on; winM.uniforms.uGlow.value = .55; clkM.uniforms.uGlow.value = 1.0;

  // --- Dad
  const walking = !face && t < TSQ, x = face ? DAD0[0] : dadX(t), z = face ? DAD0[1] : dadZ(t);
  dad.g.position.set(x, 0, z);
  dad.g.rotation.y = face ? 0 : t < TSQ ? 1.25 : kf(t, [[TSQ, 1.25], [TSQ + .3, .9], [TON + .25, .9], [TON + .6, 1.3]]);
  if (face) {
    const q = t < 1.3 ? t : 0; POSE.idle(dad, q * .8, 1); dad.setMood('focus');
    dad.head.rotation.set(.03, .12 * Math.sin(q * 3.5), .03 * Math.sin(q * 5));
    dad.g.updateMatrixWorld(true);
    for (const s of ['L', 'R']) { dad.arm[s].sh.rotation.set(.1, 0, dad.arm[s].s * .2); dad.arm[s].el.rotation.set(-.3, 0, 0); }
    plateG.visible = false; dome.visible = false;
  } else {
    plateG.visible = true;
    if (t < TSQ) {
      const tw = (t - 1.3) * .55, hop = clamp((t - 1.95) / .4), hp = Math.sin(Math.PI * hop) * (hop > 0 && hop < 1 ? 1 : 0);
      POSE.walk(dad, tw * 2.6, 0, .55); dad.hips.position.y = .9 - .02 * Math.abs(Math.cos(tw * 16)) + .3 * hp;
      for (const s of ['L', 'R']) { dad.arm[s].sh.rotation.set(0, 0, dad.arm[s].s * (1.3 + .1 * Math.sin(t * 7 + dad.arm[s].s))); dad.arm[s].el.rotation.set(-.15, 0, 0); if (hp > 0) { dad.leg[s].hp.rotation.x = -.8 * hp; dad.leg[s].kn.rotation.x = 1.1 * hp; } }
      dad.torso.rotation.set(.1, 0, .06 * Math.sin(t * 7)); dad.head.rotation.set(0, -.5 + .08 * Math.sin(t * 5), 0); dad.setMood(t < 3.0 ? 'focus' : 'grit');
      plateG.rotation.set(.1 * Math.sin(t * 6), 0, .12 * Math.sin(t * 7.3)); plateG.position.y = .30;
    } else {
      const a = t - TSQ, jmp = Math.max(0, 3.2 * a - 7 * a * a); POSE.idle(dad, 0, 0);
      dad.hips.position.y = .92 + jmp; dad.setMood('shock');
      const ar = a < .2 ? 1.9 : 2.6 + .05 * Math.sin(t * 20); for (const s of ['L', 'R']) { dad.arm[s].sh.rotation.set(0, 0, dad.arm[s].s * ar); dad.arm[s].el.rotation.set(a < .2 ? -.15 : -1.2, 0, 0); dad.leg[s].hp.rotation.set(-.3 * (jmp > 0 ? 1 : 0), 0, dad.leg[s].s * .12); dad.leg[s].kn.rotation.set(.5 * (jmp > 0 ? 1 : 0), 0, 0); }
      dad.torso.rotation.set(-.05, 0, 0); dad.head.rotation.set(-.05, kf(t, [[TSQ, -.5], [TON + .05, -.5], [TON + .4, -1.3]]), 0.02 * Math.sin(t * 25));
      const wob = a < 1.2 ? Math.exp(-a * 4) : 0; plateG.rotation.set(.4 * wob * Math.sin(a * 22), 0, .5 * wob * Math.cos(a * 19)); plateG.position.y = .30 + (a < .3 ? .05 : 0);
    }
  }
  // --- dome: sits on the plate until the pop, then flies off (parabola, bounce)
  { const a = t - TPOP; dome.visible = !face && t >= 1.3;
    if (a < 0 && !face) { dad.g.updateMatrixWorld(true); _v.set(0, .03, 0); plateG.localToWorld(_v); dome.position.copy(_v); dome.rotation.set(plateG.rotation.x, 0, plateG.rotation.z); }
    else if (!face) { const px = x + .15, py = 1.95, g = 14, vy = 3.0, vx = 1.1, yy = py + vy * a - .5 * g * a * a, ground = .17;
      let X = px + vx * Math.min(a, 1.4), Y = yy;
      if (yy < ground) { const ta = (vy + Math.sqrt(vy * vy + 2 * g * (py - ground))) / g, b = a - ta; X = px + vx * ta + .5 * Math.max(0, b) * Math.exp(-Math.max(0, b) * 3); Y = ground + (b > 0 ? .5 * Math.abs(Math.sin(b * 9)) * Math.exp(-b * 6) : 0); }
      dome.position.set(X, Y, z + .1); dome.rotation.set(a * 6 * Math.exp(-Math.max(0, a - .6) * 5), 0, a * 9 * Math.exp(-Math.max(0, a - .6) * 5)); } }
  // --- duck squeaks flat
  { const a = t - TSQ, sq = a > 0 && a < .3 ? .45 + .55 * smooth(0, .3, a) : 1, up = a > 0 ? 1 : 1; duck.scale.set(a > 0 ? 1.3 : 1, sq, a > 0 ? 1.3 : 1); }
  // --- Mom
  mom.g.visible = t >= TON && t < TBACK; mom.g.position.set(MOMX, 0, -2.2); mom.g.rotation.y = 0; mom.g.scale.setScalar(1.25);
  if (mom.g.visible) { POSE.idle(mom, 0, 2); mom.setMood('grit'); mom.head.rotation.set(.1, 0, .0); mom.g.updateMatrixWorld(true); mom.reach('L', -.2, .3, .26, [0, -1, 0]); mom.reach('R', .2, .26, .24, [0, -1, 0]);
    const tap = t > 5.2 ? .18 * Math.max(0, Math.sin((t - 5.2) * 9)) : 0; mom.leg.L.hp.rotation.x = -tap; }

  // --- sprites
  air.begin();
  air.put(1, -3.4, 1.0, -1.3, 5, .7, .9, 1, .35, { add: 1 });
  if (t >= TON && t < TBACK) air.put(1, 1.6, 2.7, 1.2, 4.5, 1, .9, .6, .4, { add: 1 });
  const ca = t - TCLANG; if (ca > 0 && ca < .12) air.put(1, dome.position.x, .3, dome.position.z, 1.8 * (1 - ca * 6), 1, .96, .8, 1.3, { add: 1 });
  for (const f of clangSparks) { const aa = t - TCLANG; if (aa < 0 || aa > f.l) continue; const y = .25 + f.v[1] * aa - 5 * aa * aa; if (y < .05) continue; const b = 1 - aa / f.l; air.put(1, 3.0 + f.v[0] * aa * .3 + dome.position.x - 3.0, y, dome.position.z + f.v[2] * aa * .4, .05, 1, .9, .6, 1.3 * b, { add: 1, vel: [f.v[0] * .02, (f.v[1] - 10 * aa) * .02, f.v[2] * .02] }); }
  for (let i = 0; i < 260; i++) { const W = 8, D = 8, Hh = 3, x0 = hash(i, 1) * W, z0 = hash(i, 2) * D, y0 = hash(i, 3) * Hh; const xx = -4 + mod(x0 + .1 * t + .1 * Math.sin(t * .9 + i), W), zz = -2 + mod(z0 + .05 * t, D), yy = mod(y0 - .05 * t, Hh); air.put(1, xx, yy, zz, .03 + .02 * hash(i, 5), .9, .93, 1, .4, {}); }
  air.end();

  // --- camera
  const sq = t - TSQ, cl = t - TCLANG, shake = (sq > 0 ? 1.6 * Math.exp(-sq * 8) : 0) + (cl > 0 ? 2.0 * Math.exp(-cl * 9) : 0), C = stage.cam;
  C.position.set(cx + .03 * shake * wob(t, 53, 71, 97) + .012 * wob(t, 3, 5, 7), cy + .03 * shake * wob(t, 61, 83, 101) + .008 * wob(t, 4, 6, 9), cz + .03 * shake * wob(t, 47, 67, 89));
  look.set(tx, ty + .025 * shake * wob(t, 67, 89, 113), tz); C.up.set(0, 1, 0); C.lookAt(look); C.rotateZ(.012 * Math.sin(t * 1.3) + .01 * shake * wob(t, 49, 73, 91) + (t >= 1.3 && t < TSQ ? .05 : 0)); C.fov = fov; C.updateProjectionMatrix();
}
function hud(t) {
  $('radar').style.display = 'none'; $('prompt').style.visibility = 'hidden';
  const cardOn = t < 1.4 || t >= TBACK; obj.style.opacity = cardOn ? clamp(1) : clamp(1 - (t - 1.4) * 6); obj.style.transform = 'scale(1.25)'; obj.style.transformOrigin = '0 0'; obj.style.visibility = (t < 1.6 || t >= TBACK) ? 'visible' : 'hidden';
  const nz = t >= TBACK ? .1 : t < TSQ ? .1 + .3 * clamp(t / 3.2) + .05 * Math.abs(Math.sin(t * 7)) * clamp((t - 1.3) / .5) : t < TSQ + .15 ? lerp(.45, 1, (t - TSQ) / .15) : 1; nf.style.width = (nz * 100).toFixed(1) + '%'; nf.style.background = nz > .75 ? '#ff4a3a' : nz > .4 ? '#ffd23a' : '#5ae05a';
  stars.forEach((s, i) => { const q = clamp((t - (TSQ + .1 + i * .13)) / .1); s.s.style.opacity = t >= TBACK ? 0 : q; $('stars').style.visibility = (t >= TSQ && t < TBACK) ? 'visible' : 'hidden'; if (s.g) { const k = 1 + .5 * Math.exp(-Math.max(0, t - (TSQ + .1 + i * .13)) * 10) * (q > 0 ? 1 : 0); } });
  { const q = t < 1.3 ? t : t >= TBACK ? 0 : -1; shh.style.visibility = q >= 0 || (t >= TBACK) ? 'visible' : 'hidden'; shh.style.transform = `rotate(-5deg) scale(${(1 + .06 * Math.sin(t * 9)).toFixed(3)})`; }
  { const q = t - TSQ; squeak.style.visibility = q >= 0 && q < .4 ? 'visible' : 'hidden'; squeak.style.transform = `rotate(-6deg) scale(${(1.5 - .5 * EASE.out(clamp(q / .1))).toFixed(3)})`; }
  { const q = t - TCLANG; clang.style.visibility = q >= 0 && q < .4 ? 'visible' : 'hidden'; clang.style.transform = `rotate(6deg) scale(${(1.5 - .5 * EASE.out(clamp(q / .1))).toFixed(3)})`; }
  const T = $('title'), b = t - TM; T.style.visibility = b >= 0 ? 'visible' : 'hidden'; const k = b < .20 ? lerp(1.12, .95, EASE.in(clamp(b / .14))) : 1 + .05 * Math.exp(-(b - .2) * 9) * Math.cos((b - .2) * 24); T.style.transform = `scale(${k.toFixed(4)})`; T.style.opacity = clamp(b / .08) * (1 - clamp((t - 8.2) / .15)); T.style.filter = b > .13 && b < .22 ? 'brightness(1.9)' : 'none';
  const S = $('sub'), d = t - TM - .1; S.style.visibility = d >= 0 ? 'visible' : 'hidden'; S.style.opacity = clamp(d / .1) * (1 - clamp((t - 8.2) / .15)); S.style.transform = `translateY(${(18 * Math.exp(-Math.max(0, d) * 14)).toFixed(1)}px)`;
}
function renderAt(t) { stage.look.exposure = 1.25 + (t > TON && t < TBACK ? .5 * Math.exp(-(t - TON) * 7) : 0); stage.render(t, pose, { ghost: .2, back: 1 / 45 }); hud(t); }
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
