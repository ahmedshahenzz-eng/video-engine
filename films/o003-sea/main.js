// Can You Outsmart It? #3 — "How the Netherlands outsmarts the sea": side cutaway → top-down barrier; SEA vs HUMANS scoreboard.
import { W, H, clamp, seg, eo, eio, back, boot, rr, text, makeSubs, expose } from '../_kit/kit.js';
const { g, lines, dur } = await boot(['400 80px "Lilita One"', '600 40px "Fredoka"']);
const F = 'Lilita One', FR = 'Fredoka';
const VO = { n1: .3, n2: 6.3, n3: 10.95, n4: 17.6, n5: 24.9, n6: 30.6, n7: 34.65, n8: 44.05, n9: 49.75, n10: 52.9 };
const DUR = 55.4, SUBS = makeSubs(lines, dur, VO, true);
const C = { sky0: '#8fb8d8', sky1: '#dbe9f2', storm0: '#3b4658', storm1: '#77808f', sea0: '#2e7fa6', sea1: '#13405c', foam: '#e8f6ff', grass: '#6cbf4f', polder: '#4f9a3c', clay: '#8d6a45', dirt0: '#6b4a2e', dirt1: '#2f1f12', roof: '#e0673a', wall: '#f4ead8', steel: '#c8ced6', steelD: '#6d7783', ink: '#fff', navy: '#0e2233', teal: '#26c6b4', gold: '#ffcf4a', red: '#ff5d5d', wood: '#8a5a33' };
let T = 0; const at = (a, b) => eio(seg(T, a, b)); const lerp = (a, b, k) => a + (b - a) * k;
const GY = 1100, SL = 1020; // polder ground top, mean sea level line

// ---------- camera (side view only; the top-down scene has its own framing) ----------
const CAM = [[0, 640, 1060, 1.15], [17.4, 640, 1060, 1.15], [18.3, 1110, 1080, 1.3], [24.6, 1110, 1080, 1.3], [25.2, 640, 1060, 1.15], [30.4, 640, 1060, 1.15], [31.2, 520, 1040, 1.0], [99, 520, 1040, 1.0]];
function cam(t) { let i = 0; while (i < CAM.length - 2 && t > CAM[i + 1][0]) i++; const [t0, x0, y0, s0] = CAM[i], [t1, x1, y1, s1] = CAM[i + 1]; const k = eio(seg(t, t0, t1)); return [lerp(x0, x1, k), lerp(y0, y1, k), lerp(s0, s1, k)]; }

// ---------- side-view pieces ----------
function seaLevel(t) { // water surface height (y) over time
  let y = 1045 - 45 * at(6.4, 7.8);                       // tide pushes in
  y -= 70 * at(24.9, 26.0) * (1 - at(30.6, 32.0));         // 1953 storm surge, then held back
  return y + Math.sin(t * 2.2) * 6;
}
function sea(t, x1) {
  const y0 = seaLevel(t), storm = at(24.9, 25.8) * (1 - at(30.6, 32.0));
  const sg = g.createLinearGradient(0, y0, 0, 1500); sg.addColorStop(0, C.sea0); sg.addColorStop(1, C.sea1); g.fillStyle = sg;
  g.beginPath(); g.moveTo(-600, 2400); g.lineTo(-600, y0);
  for (let x = -600; x <= x1; x += 20) g.lineTo(x, y0 + Math.sin(x * .03 + t * 3) * (8 + 22 * storm));
  g.lineTo(x1, 2400); g.closePath(); g.fill();
  g.strokeStyle = C.foam; g.lineWidth = 5; g.globalAlpha = .7; g.beginPath();
  for (let x = -600; x <= x1; x += 20) { const yy = y0 + Math.sin(x * .03 + t * 3) * (8 + 22 * storm); x === -600 ? g.moveTo(x, yy) : g.lineTo(x, yy); } g.stroke(); g.globalAlpha = 1;
}
function house(x, s = 1) { g.save(); g.translate(x, GY); g.scale(s, s); g.fillStyle = C.wall; g.fillRect(-34, -60, 68, 60); g.fillStyle = C.roof; g.beginPath(); g.moveTo(-42, -58); g.lineTo(0, -100); g.lineTo(42, -58); g.closePath(); g.fill(); g.fillStyle = '#3d5a73'; g.fillRect(-10, -34, 20, 34); g.restore(); }
function windmill(x, y, s, spin) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = '#5b4636'; g.beginPath(); g.moveTo(-34, 0); g.lineTo(-20, -150); g.lineTo(20, -150); g.lineTo(34, 0); g.closePath(); g.fill();
  g.fillStyle = '#3a2d22'; g.beginPath(); g.moveTo(-26, -150); g.lineTo(0, -180); g.lineTo(26, -150); g.closePath(); g.fill();
  g.translate(0, -160); g.rotate(spin);
  for (let i = 0; i < 4; i++) { g.rotate(Math.PI / 2); g.fillStyle = '#e9e2d0'; g.fillRect(6, -9, 120, 18); g.strokeStyle = '#7d6a55'; g.lineWidth = 2; for (let k = 20; k < 120; k += 20) { g.beginPath(); g.moveTo(6 + k, -9); g.lineTo(6 + k, 9); g.stroke(); } }
  g.beginPath(); g.arc(0, 0, 9, 0, 7); g.fillStyle = '#2a2018'; g.fill(); g.restore();
}
function steamHouse(x, smoke) {
  g.save(); g.translate(x, GY);
  g.fillStyle = '#9b8a76'; g.fillRect(-70, -120, 140, 120); g.fillStyle = '#6f5f4e'; g.beginPath(); g.moveTo(-80, -118); g.lineTo(0, -160); g.lineTo(80, -118); g.closePath(); g.fill();
  g.fillStyle = '#5a4b3d'; g.fillRect(40, -230, 26, 120);
  for (let i = 0; i < 5; i++) { const k = ((smoke * .6 + i / 5) % 1); g.globalAlpha = (1 - k) * .7; g.beginPath(); g.arc(53 + k * 60, -240 - k * 160, 18 + k * 30, 0, 7); g.fillStyle = '#d9dde2'; g.fill(); } g.globalAlpha = 1;
  g.fillStyle = '#2f2721'; g.fillRect(-20, -60, 40, 60); g.restore();
}
const DK = [[380, GY], [470, 945], [540, 945], [630, GY]]; // dike polygon (base on ground)
function dike(k, breach) {
  if (k <= 0) return; const top = lerp(GY, 945, k);
  g.fillStyle = C.clay; g.beginPath(); g.moveTo(380, GY + 40); g.lineTo(lerp(380, 470, k), top); g.lineTo(lerp(630, 540, k), top); g.lineTo(630, GY + 40); g.closePath(); g.fill();
  g.fillStyle = C.grass; g.beginPath(); g.moveTo(lerp(380, 470, k), top); g.lineTo(lerp(630, 540, k), top); g.lineTo(lerp(630, 540, k) + 6, top + 14); g.lineTo(lerp(380, 470, k) - 6, top + 14); g.closePath(); g.fill();
  if (breach > 0) { g.fillStyle = C.sea0; g.beginPath(); g.moveTo(480, top - 2); g.lineTo(530, top - 2); g.lineTo(530 - 10 * (1 - breach), top + 120 * breach); g.lineTo(480 + 10 * (1 - breach), top + 120 * breach); g.closePath(); g.fill(); }
}
function rain(t, k) { if (k <= 0) return; g.save(); g.globalAlpha = .55 * k; g.strokeStyle = '#d6ecff'; g.lineWidth = 3; for (let i = 0; i < 70; i++) { const x = 600 + (i * 97) % 820, y = 600 + ((t * 700 + i * 131) % 480); g.beginPath(); g.moveTo(x, y); g.lineTo(x - 8, y + 26); g.stroke(); } g.restore(); }
function cloud(x, y, s, col) { g.fillStyle = col; for (const [dx, dy, r] of [[0, 0, 60], [55, 10, 48], [-55, 12, 46], [20, -30, 50]]) { g.beginPath(); g.arc(x + dx * s, y + dy * s, r * s, 0, 7); g.fill(); } }

function side(t) {
  const storm = at(24.9, 25.8) * (1 - at(30.6, 32.0));
  const sk = g.createLinearGradient(0, 300, 0, GY); sk.addColorStop(0, storm > .5 ? C.storm0 : C.sky0); sk.addColorStop(1, storm > .5 ? C.storm1 : C.sky1); g.fillStyle = sk; g.fillRect(-700, -500, 2600, 2200);
  if (storm > 0) { g.globalAlpha = storm; g.fillStyle = C.storm0; g.fillRect(-700, -500, 2600, 1700); g.globalAlpha = 1; }
  cloud(200 + t * 6, 520, 1, storm > .3 ? '#59616e' : '#f4f8fb'); cloud(900 - t * 4, 460, .8, storm > .3 ? '#4d5562' : '#eef4f8');
  // underground + polder (below sea level)
  const dg = g.createLinearGradient(0, GY, 0, 1700); dg.addColorStop(0, C.dirt0); dg.addColorStop(1, C.dirt1); g.fillStyle = dg; g.fillRect(380, GY, 1400, 1300); g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 4; for (const y of [1210, 1330, 1470]) { g.beginPath(); g.moveTo(380, y); for (let x = 380; x <= 1780; x += 40) g.lineTo(x, y + Math.sin(x * .02) * 10); g.stroke(); }
  g.fillStyle = C.polder; g.fillRect(380, GY - 8, 1400, 18);
  // lake (drained 19.6–23.4)
  const drain = at(19.6, 23.4); g.fillStyle = C.dirt0; g.beginPath(); g.ellipse(1240, GY + 6, 150, 70, 0, 0, Math.PI); g.fill();
  if (drain < 1) { g.fillStyle = C.sea0; g.beginPath(); g.ellipse(1240, GY + 6 + 60 * drain, 150 * (1 - .3 * drain), 70 * (1 - drain), 0, 0, Math.PI); g.fill(); g.fillRect(1090 + 45 * drain, GY - 2 + 60 * drain, 300 * (1 - .3 * drain), 8 * (1 - drain)); }
  if (drain > .7) { g.globalAlpha = (drain - .7) / .3; g.fillStyle = C.polder; g.beginPath(); g.ellipse(1240, GY + 4, 150, 14, 0, 0, Math.PI); g.fill(); g.globalAlpha = 1; }
  // houses + fields
  for (const [x, s] of [[730, .9], [860, 1], [990, .85]]) house(x, s);
  // rain puddles in the polder 11.0–14.4, pumped out 14.4–17.0
  const pud = at(11.2, 13.8) * (1 - at(14.4, 16.8)), flood = at(26.2, 27.6) * (1 - at(31.0, 33.0));
  if (pud > 0) { g.globalAlpha = .75; g.fillStyle = C.sea0; g.fillRect(630, GY - 26 * pud, 760, 26 * pud); g.globalAlpha = 1; }
  if (flood > 0) { g.globalAlpha = .82; g.fillStyle = C.sea0; g.fillRect(560, GY - 130 * flood, 900, 130 * flood); g.globalAlpha = 1; }
  // sea, natural dune then dike
  sea(t, 520);
  const dk = at(7.9, 9.6); if (dk < 1) { g.fillStyle = '#d8c48f'; g.beginPath(); g.ellipse(505, GY + 10, 140 * (1 - dk) + 1, 70 * (1 - dk) + 1, 0, Math.PI, 0); g.fill(); }
  dike(Math.max(dk, .0001) * (dk > 0 ? 1 : 0), at(25.9, 26.6) * (1 - at(30.8, 31.6)));
  if (t > 6.3 && t < 8.6) { g.save(); g.globalAlpha = .9; g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.moveTo(300, 1000); g.lineTo(420, 1000); g.stroke(); g.beginPath(); g.moveTo(400, 985); g.lineTo(425, 1000); g.lineTo(400, 1015); g.stroke(); g.restore(); }
  // sea-level line (shows the land is below it)
  if (t > 1.0 && t < 6.4) { const k = at(1.0, 1.6); g.save(); g.globalAlpha = k; g.setLineDash([18, 14]); g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.moveTo(-200, SL); g.lineTo(1500, SL); g.stroke(); g.setLineDash([]); text(g, 'SEA LEVEL', 760, SL - 30, 40, '#fff', F, { stroke: 8, strokeCol: C.navy }); g.restore();
    const k2 = back(seg(t, 2.6, 3.0)); if (k2 > 0) { g.save(); g.translate(900, 1060); g.scale(k2, k2); g.strokeStyle = C.gold; g.lineWidth = 6; g.beginPath(); g.moveTo(0, -36); g.lineTo(0, 36); g.stroke(); text(g, 'BELOW!', 10, 0, 40, C.gold, F, { align: 'left', stroke: 8, strokeCol: C.navy }); g.restore(); } }
  // windmills 12.9– (spin), with water lifted over the dike
  const wm = back(seg(T, 12.9, 13.4)); if (wm > 0 && t < 24.9) { windmill(690, GY, .9 * wm, t * 2.4); windmill(820, GY, .75 * wm, t * 2.4 + 1);
    if (t > 14.4 && t < 17.2) for (let i = 0; i < 6; i++) { const k = ((t * .9 + i / 6) % 1), x = lerp(660, 420, k), y = GY - 20 - Math.sin(k * Math.PI) * 190; g.beginPath(); g.arc(x, y, 10, 0, 7); g.fillStyle = '#7cc3ee'; g.fill(); } }
  // steam pumping station 19.2–24.8
  if (t > 18.8 && t < 24.9) { const k = back(seg(t, 18.9, 19.3)); g.save(); g.translate(1040, 0); g.scale(k, 1); g.translate(-1040, 0); steamHouse(1040, t); g.restore(); }
  // Delta Works: a giant sea barrier rises in the sea 31.3–33.0
  const dw = at(31.3, 33.0); if (dw > 0) { const top = lerp(1400, 960, dw); g.fillStyle = '#9aa3ad'; for (let i = 0; i < 4; i++) g.fillRect(40 + i * 90, top, 40, 1400 - top + 300); g.fillStyle = '#6f7a86'; for (let i = 0; i < 3; i++) g.fillRect(80 + i * 90, top + 20, 50, 1400 - top + 300); g.fillStyle = '#c3cad2'; g.fillRect(30, top - 18, 370, 22); if (dw > .9) tag(215, top - 70, 'DELTA WORKS', back(seg(T, 32.9, 33.2)), C.gold, 40); }
}

// ---------- top-down scene: Maeslant barrier ----------
const NH = [760, 700], SH = [760, 1300], L = 360;
function topdown(t) {
  g.fillStyle = '#5fa846'; g.fillRect(-100, -100, 1300, 2200);
  for (let i = 0; i < 14; i++) { g.fillStyle = i % 2 ? '#57a040' : '#66b04c'; g.fillRect(-100, 260 + i * 80, 1300, 40); }
  // channel (sea on the left, Rotterdam on the right)
  const rise = at(39.2, 41.0); const wc = g.createLinearGradient(0, 0, 1080, 0); wc.addColorStop(0, '#1d5f86'); wc.addColorStop(1, '#2f86b3'); g.fillStyle = wc; g.fillRect(-100, 820, 1300, 360);
  g.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 9; i++) { const x = ((t * 60 + i * 140) % 1300) - 100; g.fillRect(x, 850 + (i * 37) % 300, 70, 6); }
  // dry docks
  g.fillStyle = '#2f86b3'; g.fillRect(380, 640, 400, 180); g.fillRect(380, 1180, 400, 180);
  g.fillStyle = '#d7d2c6'; g.fillRect(372, 632, 416, 8); g.fillRect(372, 1352, 416, 8);
  text(g, 'NORTH SEA', 200, 1000, 46, 'rgba(255,255,255,.85)', F); text(g, 'ROTTERDAM →', 900, 1000, 40, 'rgba(255,255,255,.85)', F);
  // a ship passes while open
  if (t < 41.5) { const x = lerp(-200, 1250, seg(t, 34.6, 41.5)); g.save(); g.translate(x, 960); g.fillStyle = '#c0392b'; rr(g, -110, -30, 220, 60, 26); g.fill(); g.fillStyle = '#f4f4f4'; g.fillRect(-50, -20, 60, 40); g.restore(); }
  // doors swing 44.6–46.6, fill & sink 47.2–49.3
  const sw = at(44.6, 46.6), sink = at(47.4, 49.4);
  for (const [hn, a0, a1] of [[NH, Math.PI, 2.159], [SH, Math.PI, 4.124]]) {
    const a = lerp(a0, a1, sw), tx = hn[0] + L * Math.cos(a), ty = hn[1] + L * Math.sin(a);
    g.save(); g.globalAlpha = 1 - .55 * sink;
    g.strokeStyle = C.steelD; g.lineWidth = 6; for (const f of [.3, .6, .9]) { g.beginPath(); g.moveTo(...hn); g.lineTo(lerp(hn[0], tx, f) + 26 * Math.sin(a), lerp(hn[1], ty, f) - 26 * Math.cos(a)); g.stroke(); }
    g.strokeStyle = sink > 0 ? '#5b7c99' : C.steel; g.lineWidth = 30; g.lineCap = 'round'; g.beginPath(); g.moveTo(lerp(hn[0], tx, .35), lerp(hn[1], ty, .35)); g.lineTo(tx, ty); g.stroke();
    g.restore(); g.beginPath(); g.arc(hn[0], hn[1], 22, 0, 7); g.fillStyle = '#4a525c'; g.fill(); }
  // labels
  if (t > 35.6 && t < 41.2) tag(580, 560, 'HIDDEN ON THE SHORE', back(seg(t, 35.8, 36.1)), C.gold, 40);
  if (t > 44.6 && t < 47.6) tag(540, 520, '210 m EACH', back(seg(t, 45.6, 45.9)), C.gold, 52);
  if (t > 47.4 && t < 49.8) tag(540, 520, 'FILLS UP & SINKS', back(seg(t, 47.5, 47.8)), C.teal, 52);
  // gauge + computer (39–44.5)
  if (t > 38.6 && t < 44.6) { const k = back(seg(t, 38.7, 39.0)); g.save(); g.translate(930, 610); g.scale(k, k);
    rr(g, -60, -170, 120, 340, 24); g.fillStyle = C.navy; g.fill(); g.fillStyle = '#1e3a52'; g.fillRect(-30, -140, 60, 280); g.fillStyle = '#4fb3ff'; g.fillRect(-30, 140 - 280 * rise * .75, 60, 280 * rise * .75);
    g.strokeStyle = C.red; g.lineWidth = 5; g.beginPath(); g.moveTo(-40, 140 - 210); g.lineTo(40, 140 - 210); g.stroke(); text(g, '+3 m', 0, -158, 30, C.red, F); g.restore();
    if (t > 41.3) { const k2 = back(seg(t, 41.3, 41.6)); g.save(); g.translate(250, 520); g.scale(k2, k2); rr(g, -170, -80, 340, 160, 24); g.fillStyle = '#0b1622'; g.fill(); g.strokeStyle = C.teal; g.lineWidth = 6; g.stroke(); text(g, 'AUTO-CLOSE', 0, -18, 44, C.teal, F); text(g, 'no human needed', 0, 34, 30, '#bfe', FR, { weight: 600 }); g.restore(); } }
}
function tag(x, y, label, k, col = C.gold, size = 44) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.font = `400 ${size}px "${F}"`; const w = g.measureText(label).width + 44; rr(g, -w / 2, -size * .72, w, size * 1.44, size * .72); g.fillStyle = C.navy; g.fill(); text(g, label, 0, 3, size, col, F); g.restore(); }

// ---------- HUD ----------
const SCORE = [[9.4, 'H'], [15.6, 'H'], [23.0, 'H'], [26.4, 'S'], [32.9, 'H'], [48.9, 'H']];
const ROUNDS = [[6.3, 'ROUND 1', 'THE TIDE', 'DIKES'], [10.95, 'ROUND 2', 'RAIN', 'WINDMILLS'], [17.6, 'ROUND 3', 'A WHOLE LAKE', 'STEAM PUMPS'], [24.9, 'ROUND 4', 'THE 1953 STORM', ''], [30.6, 'ROUND 5', 'STORM SURGES', 'DELTA WORKS'], [34.65, 'FINAL ROUND', 'THE BIG PORT', 'A HIDDEN GATE']];
function hud(t) {
  rr(g, 250, 60, 580, 70, 35); g.fillStyle = 'rgba(14,34,51,.88)'; g.fill(); text(g, 'CAN YOU OUTSMART IT?  #3', 540, 97, 38, C.teal, F);
  if (t > .4) { const k = back(seg(t, .4, .75)), sea = SCORE.filter(s => t >= s[0] && s[1] === 'S').length, hum = SCORE.filter(s => t >= s[0] && s[1] === 'H').length;
    const last = SCORE.filter(s => t >= s[0]).pop(), pulse = last ? 1 + .25 * Math.max(0, 1 - (t - last[0]) / .4) : 1;
    g.save(); g.translate(540, 200); g.scale(k, k); rr(g, -400, -55, 800, 110, 30); g.fillStyle = C.navy; g.fill();
    text(g, 'SEA', -290, 4, 50, '#7cc3ee', F); text(g, 'HUMANS', 260, 4, 50, C.gold, F);
    g.save(); g.translate(-80, 4); if (last && last[1] === 'S') g.scale(pulse, pulse); text(g, String(sea), 0, 0, 74, '#7cc3ee', F); g.restore(); text(g, ':', 0, 0, 64, '#fff', F);
    g.save(); g.translate(80, 4); if (last && last[1] === 'H') g.scale(pulse, pulse); text(g, String(hum), 0, 0, 74, C.gold, F); g.restore(); g.restore(); }
  const r = ROUNDS.filter(x => t >= x[0] && t < 49.6).pop();
  if (r) { const k = back(seg(t, r[0], r[0] + .3)); g.save(); g.translate(540, 318); g.scale(k, k); g.font = `400 46px "${F}"`; const s = `${r[1]}: ${r[2]}` + (r[3] ? `  →  ${r[3]}` : ''); const w = g.measureText(s).width + 60;
    rr(g, -w / 2, -38, w, 76, 38); g.fillStyle = r[3] ? 'rgba(14,34,51,.85)' : 'rgba(120,20,20,.85)'; g.fill(); text(g, s, 0, 4, 46, '#fff', F); g.restore(); }
  if (t < 6.2) { const k = back(seg(t, 3.4, 3.8)); g.save(); g.translate(540, 450); g.scale(k, k); text(g, '26% BELOW SEA LEVEL', 0, 0, 72, C.gold, F, { stroke: 14, strokeCol: C.navy }); g.restore(); }
  if (t > 27.6 && t < 30.5) { const k = eo(seg(t, 27.7, 28.4)); g.save(); g.globalAlpha = k; rr(g, 200, 400, 680, 140, 26); g.fillStyle = 'rgba(0,0,0,.6)'; g.fill(); text(g, '1953 · 1,836 LIVES LOST', 540, 450, 50, '#fff', F); text(g, 'in the Netherlands', 540, 505, 34, '#ddd', FR, { weight: 600 }); g.restore(); }
  if (t > 49.6 && t < 52.8) { const k = back(seg(t, 49.8, 50.15)); g.save(); g.translate(540, 470); g.scale(k, k); rr(g, -440, -110, 880, 220, 40); g.fillStyle = C.navy; g.fill(); text(g, 'THE SEA IS RISING.', 0, -40, 66, '#7cc3ee', F); text(g, 'WHAT WOULD YOU BUILD?', 0, 45, 66, C.gold, F); g.restore(); }
  if (t > 52.8) { const k = back(seg(t, 52.9, 53.25)); g.save(); g.translate(540, 470); g.scale(k, k); rr(g, -330, -75, 660, 150, 75); g.fillStyle = C.teal; g.fill(); text(g, 'FOLLOW FOR MORE', 0, 6, 72, C.navy, F); g.restore(); }
}
function captions(t) { // white words, the key word sits on a teal highlight
  const s = SUBS.find(s => t >= s.t0 && t < s.t1); if (!s) return; const words = s.text.split(' ');
  g.font = `400 72px "${F}"`; let x = 540 - g.measureText(s.text).width / 2; const hi = words.length - 1;
  words.forEach((w, i) => { const ww = g.measureText(w).width, sp = g.measureText(' ').width;
    if (i === hi && words.length > 1) { rr(g, x - 10, 1676, ww + 20, 92, 18); g.fillStyle = C.teal; g.fill(); text(g, w, x, 1724, 72, C.navy, F, { align: 'left' }); }
    else text(g, w, x, 1724, 72, '#fff', F, { align: 'left', stroke: 14, strokeCol: '#000' }); x += ww + sp; });
}
function render(t) {
  T = t; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < 34.65) { const [cx, cy, s] = cam(t); g.save(); g.translate(540, 960); g.scale(s, s); g.translate(-cx, -cy); side(t); g.restore(); }
  else { const z = 1 + .06 * eo(seg(t, 44.6, 49.4)); g.save(); g.translate(540, 960); g.scale(z, z); g.translate(-560, -960); topdown(t); g.restore();
    if (t < 35.3) { g.fillStyle = `rgba(255,255,255,${1 - seg(t, 34.65, 35.3)})`; g.fillRect(0, 0, W, H); } }
  hud(t); captions(t);
}
const EV = Object.entries(VO).map(([id, t]) => ({ type: 'vo', id, t }));
for (const [t, type] of [[.3, 'waves'], [3.4, 'pop'], [6.3, 'pop'], [6.4, 'waves'], [7.9, 'dig'], [9.4, 'score'], [10.95, 'pop'], [11.0, 'rain'], [12.9, 'creak'], [15.6, 'score'], [17.6, 'pop'], [18.9, 'chug'], [23.0, 'score'], [24.9, 'thunder'], [25.9, 'crash'], [26.4, 'lose'], [30.6, 'pop'], [31.3, 'rumble'], [32.9, 'score'], [34.65, 'whoosh'], [35.8, 'pop'], [38.7, 'pop'], [41.3, 'beep'], [44.6, 'rumble'], [45.6, 'pop'], [47.4, 'gurgle'], [48.9, 'score'], [49.8, 'pop'], [52.9, 'pop']]) EV.push({ type, t });
expose({ render, DUR, EV, SUBS, box: [40, 1660, 1040, 1790] });
