// SCENE: "Reply All". Priya, open-plan office. 0-1.3 face close-up + hook text · 1.3-3.35 she sprints to the breaker lever, every colleague's monitor pings (stars up)
// 3.35 lever pulled: lights out · 3.5-4.6 phones light up one by one, "lol same" bubbles · 4.75 MISSION FAILED · 8.4 back to the same face (loop).
const stage = new Stage($('c')), scene = stage.scene;
mood({ sky: [.72, .76, .92], ground: [.55, .52, .64], key: [.72, .68, .62], keyDir: [-.3, .7, .6], fog: [.74, .76, .86], fogRange: [40, 120], fill: [.34, .34, .40] });

const T0 = 1.3, TOFF = 3.35, TM = 4.75, TBACK = 8.4;
const PING = [1.5, 1.8, 2.1, 2.4, 2.7, 3.0];
const DZ = -1.0, PZ = DZ - .75, DZ2 = -4.0;
const COL = [[-.6, DZ, '#3a8f6a', '#d8b08c', 'short', '#2a1a10'], [1.3, DZ, '#c8703a', '#8c5a3c', 'bun', '#1a1010'], [3.2, DZ, '#4a5ec8', '#e6b08c', 'short', '#8a5a2a'], [.3, DZ2, '#b04a8a', '#c88e6a', 'bun', '#3a2418'], [2.2, DZ2, '#6a6a78', '#e0b090', 'short', '#4a4a50']];
const PRI = { x: -2.6, z: PZ };
const LEV = [4.62, 1.35, 1.8];

// ------------------------------------------------------------ textures
const carpetT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#6c7090'); for (let i = 0; i < 256; i += 64) { rect(g, i, 0, 2, 256, 'rgba(20,20,50,.25)'); rect(g, 0, i, 256, 2, 'rgba(20,20,50,.25)'); } speckle(g, 0, 0, 256, 256, 3000, .1, .1, 2); }, { aniso: 8 });
const wallT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#d8d6e8'); rect(g, 0, 190, 256, 66, '#9a98b8'); speckle(g, 0, 0, 256, 256, 800, .06, .06, 2); for (let x = 20; x < 256; x += 90) rect(g, x, 30, 64, 120, '#9ec4e8'); });
const deskT = tex(64, 64, (g) => { rect(g, 0, 0, 64, 64, '#c8a070'); speckle(g, 0, 0, 64, 64, 120, .12, .1, 1); });
const screenT = tex(128, 96, (g) => { rect(g, 0, 0, 128, 96, '#f4f6ff'); rect(g, 0, 0, 128, 14, '#3a6ad8'); rect(g, 6, 22, 60, 6, '#9aa0b8'); rect(g, 6, 34, 100, 5, '#c4c8d8'); rect(g, 6, 44, 90, 5, '#c4c8d8'); rect(g, 6, 54, 96, 5, '#c4c8d8'); rect(g, 84, 74, 38, 14, '#e04a4a'); words(g, 'ALL', 90, 85, 11, '#ffffff'); });
const screenOffT = tex(16, 16, (g) => { rect(g, 0, 0, 16, 16, '#06060c'); });
const sentT = tex(128, 96, (g) => { rect(g, 0, 0, 128, 96, '#f4f6ff'); rect(g, 0, 0, 128, 14, '#3a6ad8'); words(g, 'lol same', 8, 46, 16, '#222'); rect(g, 66, 66, 56, 22, '#e04a4a'); words(g, 'SEND', 72, 83, 14, '#ffffff'); });
const pillarT = tex(64, 64, (g) => { rect(g, 0, 0, 64, 64, '#7a8090'); rect(g, 8, 8, 48, 14, '#ffd23a'); words(g, 'MAIN POWER', 10, 19, 8, '#111'); });
const quadN = (a, b, c, d, nu, nv, uv) => new Build().quad(a, b, c, d, nu, nv, uv);

// ------------------------------------------------------------ the office
quadN([-30, 0, 30], [30, 0, 30], [30, 0, -30], [-30, 0, -30], 30, 30, [0, 0, 20, 20]).mesh(mat({ map: carpetT }), scene);
quadN([-30, 0, -7], [30, 0, -7], [30, 16, -7], [-30, 16, -7], 20, 8, [0, 0, 8, 4]).mesh(mat({ map: wallT }), scene);
const deskM = mat({ map: deskT }), legM = mat({ tint: '#3a3a4a' });
const screenOn = mat({ map: screenT, unlit: true, glow: .9 }), screenOff = mat({ map: screenOffT, unlit: true });
const mons = [];
function desk(x, z, lit) {
  new Build().ink('#ffffff').box(1.5, .06, .9, x, .76, z).mesh(deskM, scene);
  new Build().ink('#3a3a4a').box(.05, .74, .8, x - .68, .37, z).box(.05, .74, .8, x + .68, .37, z).mesh(legM, scene);
  const m = group(scene, x + .85, .98, z + .05); m.rotation.y = -.5;
  new Build().ink('#222').box(.74, .5, .05, 0, 0, 0).box(.08, .22, .08, 0, -.3, 0).mesh(mat({}), m);
  const on = group(m), off = group(m); quadN([-.32, -.22, .03], [.32, -.22, .03], [.32, .22, .03], [-.32, .22, .03], 1, 1).mesh(lit || screenOn, on); quadN([-.32, -.22, .03], [.32, -.22, .03], [.32, .22, .03], [-.32, .22, .03], 1, 1).mesh(screenOff, off);
  mons.push({ m, on, off, x: x + .85, z: z + .05 }); return mons.length - 1;
}
const priMon = desk(PRI.x, DZ, mat({ map: sentT, unlit: true, glow: .9 }));
COL.forEach((c) => desk(c[0], c[1]));
// chairs
for (const [x, , , , , ] of [[PRI.x], ...COL]) { }
// breaker pillar on the right with a red lever
new Build().ink('#ffffff').box(.7, 1.9, .8, 5.0, .95, LEV[2]).mesh(mat({ map: pillarT }), scene);
const lever = group(scene, LEV[0], LEV[1], LEV[2]);
new Build().ink('#d82a2a').beam([0, 0, 0], [-.45, .45, 0], .1, .1).ink('#ff6a5a').ball(.16, .16, .16, 6, 4).mesh(mat({ glow: .3 }), lever);

// ------------------------------------------------------------ people
const mk = (o) => person({ moods: ['calm', 'focus', 'grit', 'shock', 'smug'], head: 1.2, build: 1.1, ...o }, scene);
const priya = mk({ style: 'bun', hair: '#2a1a3a', skin: '#b07a5a', top: '#6a5acd', topTex: KNIT, pants: '#303048', glasses: true });
const cols = COL.map((c) => mk({ style: c[4], hair: c[5], skin: c[3], top: c[2], pants: '#3a3a52', seated: true }));
const phones = COL.map((c) => { const g = group(scene, c[0], 1.05, c[1] - .45); new Build().ink('#101018').box(.12, .22, .02, 0, 0, 0).mesh(mat({}), g); const sc = group(g); quadN([-.05, -.09, .015], [.05, -.09, .015], [.05, .09, .015], [-.05, .09, .015], 1, 1).mesh(mat({ map: tex(8, 8, (gg) => rect(gg, 0, 0, 8, 8, '#c8f0ff')), unlit: true, glow: 1 }), sc); g.visible = false; return g; });
const air = new Sprites(300, scene);
const _w = new V3();
function reachTo(p, side, wx, wy, wz) { p.g.updateMatrixWorld(true); _w.set(wx, wy, wz); p.torso.worldToLocal(_w); p.reach(side, _w.x, _w.y, _w.z, [0, -1, -.3]); }

// ------------------------------------------------------------ HUD
const stars = makeStars($('stars'), 5); $('stars').style.top = '250px'; $('stars').style.left = '600px';
const titleEl = makeTitle($('title'), SPEC.title); $('sub').textContent = SPEC.sub; $('sub').style.cssText += ';color:#fff;font-size:62px;background:rgba(10,8,30,.82);padding:14px 0;text-shadow:0 3px 0 #000;left:100px;width:880px'; fitText($('sub'), 840);
const obj = document.createElement('div'); obj.style.cssText = 'left:70px;top:170px;padding:22px 30px 24px;background:rgba(10,8,30,.72);border:4px solid rgba(255,226,62,.9);border-radius:10px';
obj.innerHTML = '<div style="font:400 34px/1 \'Archivo Black\';color:#ffe23e;letter-spacing:2px;margin-bottom:12px;text-shadow:0 3px 0 #000">MISSION</div><div class="serif" style="font-size:66px;color:#fff6e4;position:static">Recall the email</div>'; $('hud').append(obj);
const hook = document.createElement('div'); hook.style.cssText = "left:0;width:1080px;top:1110px;text-align:center;font:400 150px/1 'Archivo Black';color:#fff;-webkit-text-stroke:14px #12203a;paint-order:stroke fill;text-shadow:0 10px 0 #12203a";
hook.innerHTML = 'REPLY ALL<div style="font-size:124px;color:#ff5a4a;margin-top:6px">214 PEOPLE</div>'; $('hud').append(hook);
const meter = document.createElement('div'); meter.style.cssText = "left:100px;top:1620px;width:560px;font:400 34px/1 'Archivo Black';color:#fff6e4;letter-spacing:2px;text-shadow:0 3px 0 #000";
meter.innerHTML = '<span id="sl">UNDO 0:05</span><div style="margin-top:12px;height:36px;border:4px solid #fff6e4;background:rgba(10,8,30,.75);padding:3px;box-sizing:border-box"><div id="nf" style="height:100%;width:100%;background:#8fd0ff"></div></div>'; $('hud').append(meter);
const nf = meter.querySelector('#nf'), sl = meter.querySelector('#sl');
const bubbles = COL.map(() => { const d = document.createElement('div'); d.textContent = 'lol same'; d.style.cssText = "left:0;top:0;font:400 44px/1 'Archivo Black';color:#12203a;background:#fff;border:5px solid #12203a;border-radius:18px;padding:10px 16px;visibility:hidden;white-space:nowrap"; $('hud').append(d); return d; });
const lightsPop = document.createElement('div'); lightsPop.textContent = 'POWER CUT!'; lightsPop.style.cssText = "left:0;width:1080px;top:760px;text-align:center;font:400 120px/1 'Archivo Black';color:#ff6a5a;-webkit-text-stroke:12px #12203a;paint-order:stroke fill;visibility:hidden"; $('hud').append(lightsPop);
const sendPop = document.createElement('div'); sendPop.textContent = 'SENT!'; sendPop.style.cssText = "left:0;width:1080px;top:700px;text-align:center;font:400 130px/1 'Archivo Black';color:#ffe23e;-webkit-text-stroke:12px #12203a;paint-order:stroke fill;visibility:hidden"; $('hud').append(sendPop);

// ------------------------------------------------------------ one frame, from t alone
const look = new V3(), pv = new V3();
const faceShot = (t) => t < T0 || t >= TBACK;
function camAt(t) {
  if (faceShot(t)) { const q = t < T0 ? t : 0; return [PRI.x + .02, 1.64, PZ + kf(q, [[0, 1.5], [T0, 1.25]]), PRI.x, 1.56, PZ, 34]; }
  if (t < TOFF) { const cx = kf(t, [[T0, -2.0], [TOFF, 3.7]]); return [cx, 1.7, 6.2, cx + .9, 1.3, 0, 58]; }
  return [kf(t, [[TOFF, 3.7], [TOFF + .6, 3.7], [4.7, 1.9]]), kf(t, [[TOFF, 1.7], [4.6, 2.0]]), kf(t, [[TOFF, 6.2], [TOFF + .6, 6.2], [4.7, 10.5]]), kf(t, [[TOFF, 4.6], [TOFF + .6, 4.6], [4.7, 1.7]]), 1.2, kf(t, [[TOFF, 0], [4.6, -1.5]]), 58];
}
const dark = (t) => t >= TOFF && t < TBACK;
function pose(t) {
  const [cx, cy, cz, tx, ty, tz, fov] = camAt(t), face = faceShot(t);
  for (let i = 0; i < ND; i++) flashLight(i, 0, -99, 0, 1, 0, 0, 0);
  for (let i = 0; i < NL; i++) G.uLC.value[i].set(0, 0, 0);
  const off = dark(t);
  mons.forEach((m) => { m.on.visible = !off; m.off.visible = off; });

  // --- Priya
  priya.g.visible = true;
  if (face) {
    const q = t < T0 ? t : 0; priya.g.position.set(PRI.x, 0, PZ); priya.g.rotation.y = 0; POSE.idle(priya, q * .8, 1); priya.hips.position.y = .92; priya.setMood('shock');
    priya.head.rotation.set(.04 + .03 * Math.sin(q * 6), .1 * Math.sin(q * 3.5), .05 * Math.sin(q * 5)); priya.torso.rotation.set(.04, 0, 0);
    reachTo(priya, 'R', PRI.x + .25, 1.0, PZ + .35); reachTo(priya, 'L', PRI.x - .25, 1.0, PZ + .35);
  } else if (t < TOFF) {
    const u = (t - T0) / (TOFF - T0), x = lerp(-2.2, 4.0, EASE.in ? Math.pow(u, .85) : u), tt = (t - T0);
    priya.g.position.set(x, 0, 2.0); priya.g.rotation.y = 1.25; POSE.walk(priya, tt * 2.4, 0, 1.8); priya.setMood('grit'); priya.torso.rotation.x = .25;
    for (const s of ['L', 'R']) priya.arm[s].sh.rotation.set(-.6 * Math.sin(tt * 15 * priya.arm[s].s), 0, priya.arm[s].s * .3);
  } else {
    const a = clamp((t - TOFF) / .15), pull = kf(t, [[TOFF - .25, 0], [TOFF, 1]]);
    priya.g.position.set(4.0, 0, 2.0); priya.g.rotation.y = 1.0; priya.hips.position.y = .92; POSE.idle(priya, t, 2); priya.setMood(t < TOFF + .25 ? 'grit' : 'shock'); priya.torso.rotation.set(.1, .3, 0);
    reachTo(priya, 'R', LEV[0] - .2 * pull - .02, LEV[1] + .3 - .5 * pull, LEV[2]); reachTo(priya, 'L', 4.2, 1.1, 2.1);
  }
  lever.rotation.z = face || t < TOFF - .25 ? 0 : kf(t, [[TOFF - .25, 0], [TOFF, 1.1]]);
  // lever handle visible via beam; rotates about its base

  // --- colleagues
  const phoneT = (i) => TOFF + .25 + i * .15;
  cols.forEach((p, i) => {
    const c = COL[i]; p.g.position.set(c[0], 0, c[1] - .75); p.hips.position.y = .58; { const b = Math.sin(t * 2.2 + i); p.torso.rotation.set(.02 * b, .05 * Math.sin(t * .9 + i), 0); for (const sd of ['L', 'R']) { p.arm[sd].sh.rotation.set(.05 * b, 0, p.arm[sd].s * .12); p.arm[sd].el.rotation.set(-.25, 0, 0); } }
    const pinged = PING.some((pt, k) => k % COL.length === i && t > pt && t < pt + .5);
    p.setMood(t >= phoneT(i) ? 'smug' : pinged ? 'shock' : 'calm');
    p.head.rotation.set(t >= phoneT(i) ? .35 : 0, t >= phoneT(i) ? 0 : -.5, 0);
    phones[i].visible = t >= phoneT(i) && !face; phones[i].position.set(c[0] + .05, 1.0 + .02 * Math.sin(t * 30 + i), c[1] - .5); phones[i].rotation.set(-.4, 0, .1 * Math.sin(t * 40 + i));
    if (t >= phoneT(i)) reachTo(p, 'R', c[0] + .05, 1.0, c[1] - .5); else if (!face) reachTo(p, 'R', c[0] + .1, .82, c[1] - .45);
  });

  // --- glow sprites: pings and phones
  air.begin();
  PING.forEach((pt, k) => { const m = mons[1 + (k % COL.length)], r = t - pt; if (r > 0 && r < .4 && !off && !face) air.put(1, m.x, 1.0, m.z + .2, 1.3 + 1.5 * r, 1, .9, .3, .9 * (1 - r / .4), { add: 1 }); });
  cols.forEach((p, i) => { const r = t - phoneT(i); if (r > 0 && !face) air.put(1, COL[i][0] + .05, 1.0, COL[i][1] - .35, 2.6 + .3 * Math.sin(t * 20 + i), .5, .85, 1, .95, { add: 1 }); });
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
  sendPop.style.visibility = (t >= T0 && t < T0 + .45) ? 'visible' : 'hidden'; sendPop.style.transform = `rotate(-4deg) scale(${(1.4 - .4 * EASE.out(clamp((t - T0) / .1))).toFixed(3)})`;
  lightsPop.style.visibility = (t >= TOFF - .05 && t < TOFF + .55) ? 'visible' : 'hidden'; lightsPop.style.transform = `rotate(3deg) scale(${(1.4 - .4 * EASE.out(clamp((t - TOFF) / .1))).toFixed(3)})`;
  meter.style.visibility = face ? 'hidden' : 'visible';
  if (t < TOFF) { const p = clamp((t - T0) / (TOFF - T0)); nf.style.width = ((1 - p) * 100).toFixed(1) + '%'; sl.textContent = 'UNDO 0:0' + Math.max(0, Math.ceil(5 * (1 - p))); nf.style.background = p < .6 ? '#8fd0ff' : '#ff6a5a'; }
  else { const n = Math.round(214 * clamp((t - TOFF - .2) / .9)); nf.style.width = '100%'; nf.style.background = '#ff6a5a'; sl.textContent = 'REPLIES ' + n; }
  const nStars = PING.filter((p) => t >= p).length; stars.forEach((s, i) => { s.s.style.opacity = i < nStars ? 1 : 0; }); $('stars').style.visibility = (!face && t < TM + .3) ? 'visible' : 'hidden';
  const C = stage.cam; C.updateMatrixWorld(true);
  bubbles.forEach((b, i) => { const r = t - (TOFF + .45 + i * .15); b.style.visibility = r >= 0 && !face && t < TM + 1 ? 'visible' : 'hidden'; if (r < 0) return; const k = 1 + .15 * Math.exp(-r * 8); b.style.transform = `translate(${(30 + i * 165)}px,${(900 + (i % 2) * 110 - 30 * Math.min(1, r * 3)).toFixed(0)}px) scale(${k.toFixed(3)})`; });
  const T = $('title'), b = t - TM; T.style.visibility = b >= 0 ? 'visible' : 'hidden'; const k = b < .20 ? lerp(1.12, .95, EASE.in(clamp(b / .14))) : 1 + .05 * Math.exp(-(b - .2) * 9) * Math.cos((b - .2) * 24); T.style.transform = `scale(${k.toFixed(4)})`; T.style.opacity = clamp(b / .08) * (1 - clamp((t - (TBACK - .2)) / .15)); T.style.filter = b > .13 && b < .22 ? 'brightness(1.9)' : 'none';
  const S = $('sub'), d = t - TM - .1; S.style.visibility = d >= 0 ? 'visible' : 'hidden'; S.style.opacity = clamp(d / .1) * (1 - clamp((t - (TBACK - .2)) / .15)); S.style.transform = `translateY(${(18 * Math.exp(-Math.max(0, d) * 14)).toFixed(1)}px)`;
}
function renderAt(t) { stage.look.exposure = dark(t) ? .55 : 1.25; stage.render(t, pose, { ghost: .12, back: 1 / 45 }); hud(t); }
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
