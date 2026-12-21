// Can You Outsmart It? #2 — "How the pharaohs tried to stop tomb robbers": escalation cutaway with a real twist.
import { W, H, clamp, seg, eo, eio, back, boot, rr, text, makeSubs, expose } from '../_kit/kit.js';
const { g, lines, dur } = await boot(['400 80px "Lilita One"', '600 40px "Fredoka"']);
const F = 'Lilita One', FR = 'Fredoka';
const VO = { p1: .3, p2: 5.5, p3: 11.1, p4: 14.6, p5: 20.2, p6: 25.3, p7: 31.6, p8: 35.2, p9: 42.2, p10: 51.7, p11: 54.8 };
const DUR = 57.3, SUBS = makeSubs(lines, dur, VO, true);
const C = { sky0: '#f3b562', sky1: '#fde9c0', sand: '#e2b56b', sandD: '#b8874a', rock0: '#c98f55', rock1: '#6e4527', lime: '#ead3a0', limeD: '#c9ad74', pass: '#3a2617', granite: '#b5555a', quartz: '#d9b25e', gold: '#ffcf4a', red: '#e2453c', green: '#43d17a', pink: '#ff5d8f', ink: '#fff', navy: '#2a1a0e', robber: '#5b4a8a' };
const GY = 1250; let T = 0;
const at = (a, b) => eio(seg(T, a, b));
const lerp = (a, b, k) => a + (b - a) * k;
const along = (pts, k) => { // point at fraction k along a polyline
  const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
  let r = clamp(k) * tot; for (let i = 0; i < L.length; i++) { if (r <= L[i]) { const f = r / L[i]; return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]; } r -= L[i]; } return pts[pts.length - 1]; };
function path(pts, w, col, k = 1) { if (k <= 0) return; g.save(); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(...pts[0]);
  const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
  let r = clamp(k) * tot; for (let i = 0; i < L.length && r > 0; i++) { const f = Math.min(1, r / L[i]); g.lineTo(lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)); r -= L[i]; } g.stroke(); g.restore(); }

// ---------- camera ----------
const CAM = [[0, 520, 1060, 1.15], [14.6, 520, 1060, 1.15], [15.4, 565, 1380, 1.5], [25.0, 565, 1380, 1.5], [26.0, 780, 1440, 2.0], [34.6, 780, 1440, 2.0], [35.4, 560, 1200, 1.2], [99, 560, 1200, 1.2]];
function cam(t) { let i = 0; while (i < CAM.length - 2 && t > CAM[i + 1][0]) i++; const [t0, x0, y0, s0] = CAM[i], [t1, x1, y1, s1] = CAM[i + 1]; const k = eio(seg(t, t0, t1)); return [lerp(x0, x1, k), lerp(y0, y1, k), lerp(s0, s1, k)]; }

// ---------- actors / props ----------
function robber(x, y, s = 1, walk = 0, torch = true) {
  g.save(); g.translate(x, y); g.scale(s, s); g.lineCap = 'round';
  const a = Math.sin(walk) * 10; g.strokeStyle = '#2a1d14'; g.lineWidth = 9; g.beginPath(); g.moveTo(-6, -36); g.lineTo(-6 - a, 0); g.moveTo(6, -36); g.lineTo(6 + a, 0); g.stroke();
  rr(g, -18, -80, 36, 48, 14); g.fillStyle = C.robber; g.fill();
  g.beginPath(); g.arc(0, -96, 16, 0, Math.PI * 2); g.fillStyle = '#c68a5a'; g.fill();
  g.fillStyle = '#222'; g.fillRect(-16, -104, 32, 8); // mask band
  if (torch) { g.strokeStyle = '#6b4220'; g.lineWidth = 6; g.beginPath(); g.moveTo(16, -66); g.lineTo(34, -96); g.stroke(); g.beginPath(); g.arc(36, -104, 9 + Math.sin(walk * 3) * 2, 0, 7); g.fillStyle = '#ffb02e'; g.fill(); }
  g.restore();
}
function stamp(x, y, label, k, col = C.red, rot = -.18) { if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `400 70px "${F}"`; const w = g.measureText(label).width + 50; g.lineWidth = 8; g.strokeStyle = col; rr(g, -w / 2, -50, w, 100, 16); g.stroke(); text(g, label, 0, 6, 70, col, F); g.restore(); }
function tag(x, y, label, k, col = C.gold, size = 44) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.font = `400 ${size}px "${F}"`; const w = g.measureText(label).width + 40; rr(g, -w / 2, -size * .7, w, size * 1.4, size * .7); g.fillStyle = C.navy; g.fill(); text(g, label, 0, 3, size, col, F); g.restore(); }
function gold(x, y, n, k = 1) { if (k <= 0) return; g.save(); g.globalAlpha = k; for (let i = 0; i < n; i++) { const xx = x + (i % 4) * 18 - 27, yy = y - Math.floor(i / 4) * 12; g.beginPath(); g.ellipse(xx, yy, 10, 6, 0, 0, 7); g.fillStyle = C.gold; g.fill(); } g.restore(); }

// ---------- scenery ----------
function desert() {
  const sk = g.createLinearGradient(0, -300, 0, GY); sk.addColorStop(0, C.sky0); sk.addColorStop(1, C.sky1); g.fillStyle = sk; g.fillRect(-900, -700, 2900, GY + 700);
  g.beginPath(); g.arc(880, 640, 70, 0, 7); g.fillStyle = '#fff3c4'; g.fill();
  const dg = g.createLinearGradient(0, GY, 0, 2000); dg.addColorStop(0, C.rock0); dg.addColorStop(1, C.rock1); g.fillStyle = dg; g.fillRect(-900, GY, 2900, 1300);
  g.fillStyle = C.sand; g.fillRect(-900, GY - 8, 2900, 24);
}
const AP = [540, 560], BL = [0, GY], BR = [1080, GY];
function pyramidBody() {
  g.save(); g.beginPath(); g.moveTo(...BL); g.lineTo(...AP); g.lineTo(...BR); g.closePath(); g.fillStyle = C.lime; g.fill(); g.clip();
  g.strokeStyle = C.limeD; g.lineWidth = 3; for (let y = GY, r = 0; y > 540; y -= 40, r++) { g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); for (let x = (r % 2) * 40; x < 1080; x += 80) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 40); g.stroke(); } }
  g.restore();
}
// Great Pyramid section (schematic)
const E = [227, 960], D1 = [650, 1450], J = [lerp(227, 650, .35), lerp(960, 1450, .35)], A1 = [560, 960];
const ROB_TUN = [[78, 1150], [330, 1150], [350, 1080], [455, 1045]];
function giza(t) {
  pyramidBody();
  path([E, D1], 34, C.pass); g.fillStyle = C.pass; rr(g, 610, 1420, 120, 70, 10); g.fill(); // descending passage + pit chamber
  path([J, A1, [560, 900]], 30, C.pass); g.fillStyle = C.granite; g.fillRect(560, 880, 160, 80); g.fillStyle = C.pass; g.fillRect(570, 892, 140, 56); // ascending + king's chamber
  gold(640, 940, 8, t < 10.8 ? 1 : 1);
  // granite plugs slide down 8.8–10.4
  const slide = at(8.8, 10.4); for (let i = 0; i < 3; i++) { const f = lerp(.62 + i * .1, .06 + i * .1, slide), [x, y] = along([J, A1], f); g.save(); g.translate(x, y); g.rotate(Math.atan2(A1[1] - J[1], A1[0] - J[0])); g.fillStyle = C.granite; g.fillRect(-22, -15, 44, 30); g.strokeStyle = '#7d3438'; g.lineWidth = 3; g.strokeRect(-22, -15, 44, 30); g.restore(); }
  // disguise patch over the junction 7.6–8.3
  const hide = at(7.6, 8.3); if (hide > 0) { g.save(); g.globalAlpha = hide; const [x, y] = along([J, A1], .03); g.fillStyle = C.lime; g.beginPath(); g.arc(x, y, 24, 0, 7); g.fill(); g.strokeStyle = C.limeD; g.lineWidth = 3; g.stroke(); g.restore(); }
  if (t > 7.2 && t < 8.8) { const k = back(seg(t, 7.2, 7.5)); g.save(); g.globalAlpha = .5 + .5 * Math.sin(t * 10); path([J, A1], 30, C.gold); g.restore(); tag(620, 1060, 'SECRET PASSAGE', k * (t < 8.6 ? 1 : 0), C.gold, 36); }
  // robber tunnel 11.1–14.0
  const dig = at(11.2, 13.9); if (dig > 0) { path(ROB_TUN, 30, '#24170c', dig); const [x, y] = along(ROB_TUN, dig); robber(x - 10, y + 14, .55, t * 10); }
  // walking robbers 5.5–7.2 to the pit, then shrug
  if (t > 5.4 && t < 11.0) for (let i = 0; i < 2; i++) { const k = at(5.5 + i * .25, 7.0 + i * .25); let x, y; if (k < .3) { x = lerp(-120, E[0], k / .3); y = lerp(GY, E[1], k / .3); } else [x, y] = along([E, D1], (k - .3) / .7); robber(x - i * 30, y + 16, .55, t * 9); }
  if (t > 7.0 && t < 8.6) text(g, '?', 690, 1360, 70 * back(seg(t, 7.0, 7.3)) + .1, C.ink, F, { stroke: 10, strokeCol: C.navy });
}
// Hawara section (schematic of the documented tricks)
const ST = [[160, GY], [300, 1370]], B = [[300, 1370], [470, 1370]], UP = [[455, 1330], [470, 1300], [640, 1300]], FAKE = [[640, 1300], [1000, 1300]], REAL = [[640, 1300], [640, 1420], [700, 1460]];
const SH1 = 540, SH2 = 590, CH = [700, 1420, 160, 100];
function hawara(t) {
  pyramidBody();
  const m = at(15.2, 17.0);
  path(ST, 34, C.pass, Math.min(1, m * 3)); path(B, 34, C.pass, clamp(m * 3 - 1));
  if (m > .66 && t < 25.3) { tag(410, 1440, 'DEAD END', back(seg(t, 16.4, 16.7)), C.red, 30); }
  // blind shafts packed with stone 17.5–19.5
  const sh = at(17.5, 18.6); for (const x of [SH1, SH2]) { if (sh <= 0) continue; const h = 130 * sh; g.fillStyle = C.pass; g.fillRect(x - 18, 1380, 36, h); const fill = at(18.6, 19.6); g.fillStyle = '#9a8460'; for (let y = 1380 + h - 18; y > 1380 + h - h * fill; y -= 20) { g.fillRect(x - 15, y, 30, 17); } }
  if (sh > .9 && t < 25.3) tag(565, 1560, 'FAKE SHAFTS', back(seg(t, 18.6, 18.9)), C.red, 30);
  // the real way: ceiling passage behind a sliding 20-ton block (reveal 21.8–23.0)
  const slideK = at(21.8, 23.0); if (t > 20.2) { path(UP, 30, C.pass, slideK); path(FAKE, 30, C.pass, slideK); path(REAL, 30, C.pass, at(23.0, 24.2)); }
  g.fillStyle = '#d6b36b'; g.fillRect(432 + 60 * slideK, 1328, 52, 30); g.strokeStyle = '#8f7340'; g.lineWidth = 3; g.strokeRect(432 + 60 * slideK, 1328, 52, 30);
  if (t > 20.2 && t < 25.3) { if (t < 21.8) { g.save(); g.globalAlpha = .5 + .5 * Math.sin(t * 10); g.strokeStyle = C.gold; g.lineWidth = 6; g.strokeRect(430, 1326, 56, 34); g.restore(); } tag(460, 1240, '20 TONS', back(seg(t, 21.0, 21.3)), C.gold, 40); }
  if (t > 24.2 && t < 25.3) tag(850, 1250, 'DEAD END', back(seg(t, 24.2, 24.5)), C.red, 30);
  // burial chamber: one block of quartzite; 45-ton slab lowers 28.5–29.8
  const chk = at(23.8, 24.6); if (chk > 0) { const [x, y, w, h] = CH; g.save(); g.globalAlpha = chk; g.fillStyle = C.quartz; g.fillRect(x - 14, y - 14, w + 28, h + 28); g.fillStyle = '#4a321b'; g.fillRect(x, y, w, h);
      g.fillStyle = '#c99a4a'; rr(g, x + 20, y + 40, 120, 50, 10); g.fill(); const robbed = at(32.8, 33.4); gold(x + 80, y + 36, 10, 1 - robbed); g.restore();
      const sl = at(28.5, 29.8); g.fillStyle = '#c8a050'; g.fillRect(x - 14, y - 14 - 110 * (1 - sl) - 30, w + 28, 30); g.strokeStyle = '#8f7340'; g.strokeRect(x - 14, y - 14 - 110 * (1 - sl) - 30, w + 28, 30);
      if (t > 26.3 && t < 31.5) tag(x + w / 2, y - 120, 'ONE SOLID BLOCK', back(seg(t, 26.3, 26.6)) * (t < 28.4 ? 1 : 0), C.gold, 28);
      if (t > 28.4 && t < 31.5) tag(x + w / 2, y - 120, '≈45 TONS', back(seg(t, 29.8, 30.1)), C.gold, 34); }
  // robbers wander the maze 15.5–20, then dig through the chamber 31.6–33
  if (t > 15.5 && t < 20.2) { const k = at(15.6, 17.4), k2 = at(17.6, 19.6); let [x, y] = k < 1 ? along([...ST, B[1]], k) : [lerp(470, 560, k2), 1370]; robber(x, y + 14, .5, t * 9); if (k >= 1) text(g, '?', x + 30, y - 50, 44, C.ink, F, { stroke: 8, strokeCol: C.navy }); }
  if (t > 31.6 && t < 35.2) { const k = at(31.6, 32.8); robber(lerp(640, 690, k), lerp(1460, 1505, k), .5, t * 12); if (t > 32.6) for (let i = 0; i < 6; i++) { g.strokeStyle = '#2a170b'; g.lineWidth = 3; g.beginPath(); g.moveTo(700, 1470); g.lineTo(700 + Math.cos(i) * 40, 1470 + Math.sin(i * 2) * 30); g.stroke(); } stamp(780, 1380, 'ROBBED!', back(seg(t, 33.0, 33.35))); }
}
// Valley of the Kings: hidden rock-cut tombs
const TOMBS = [[[90, 1170], [330, 1400]], [[420, 1190], [640, 1450]], [[700, 1210], [880, 1500]]];
function valley(t) {
  const sk = g.createLinearGradient(0, -300, 0, GY); sk.addColorStop(0, C.sky0); sk.addColorStop(1, C.sky1); g.fillStyle = sk; g.fillRect(-900, -700, 2900, GY + 700);
  // cliffs with a natural pyramid-shaped peak
  g.beginPath(); g.moveTo(-100, 1200); g.lineTo(-100, 900); g.lineTo(200, 820); g.lineTo(380, 860); g.lineTo(540, 640); g.lineTo(700, 860); g.lineTo(900, 800); g.lineTo(1200, 900); g.lineTo(1200, 1200); g.closePath();
  const cg = g.createLinearGradient(0, 640, 0, 1300); cg.addColorStop(0, '#d99a5b'); cg.addColorStop(1, '#a7683a'); g.fillStyle = cg; g.fill();
  const dg = g.createLinearGradient(0, 1150, 0, 2000); dg.addColorStop(0, C.rock0); dg.addColorStop(1, C.rock1); g.fillStyle = dg; g.fillRect(-900, 1170, 2900, 1300);
  TOMBS.forEach(([a, b], i) => { const k = at(36.2 + i * .9, 37.6 + i * .9); path([a, b], 26, C.pass, k); if (k >= 1) { g.fillStyle = C.pass; rr(g, b[0] - 50, b[1] - 30, 100, 64, 10); g.fill();
      const robbed = i < 2 ? at(43.4 + i * .8, 43.9 + i * .8) : 0; gold(b[0], b[1] + 18, i === 2 ? 14 : 10, 1 - robbed); }
    // hidden entrance: rubble pile
    if (at(38.8, 39.6) > 0) { g.save(); g.globalAlpha = at(38.8, 39.6); g.fillStyle = '#b07a48'; for (let r = 0; r < 7; r++) { g.beginPath(); g.arc(a[0] - 30 + r * 12, a[1] - 6 - (r % 3) * 6, 14, 0, 7); g.fill(); } g.restore(); } });
  if (t > 38.9 && t < 42.0) tag(540, 1080, 'ENTRANCES HIDDEN', back(seg(t, 39.2, 39.5)), C.gold, 36);
  if (t > 42.2) { for (let i = 0; i < 2; i++) { const [a, b] = TOMBS[i]; const k = at(42.4 + i * .8, 43.4 + i * .8); const [x, y] = along([a, b], k); robber(x, y + 12, .5, t * 9); stamp(b[0], b[1] - 90, 'ROBBED', back(seg(t, 43.9 + i * .8, 44.2 + i * .8)), C.red, -.15); } }
  if (t > 45.3) { const [a, b] = TOMBS[2]; const k = back(seg(t, 45.4, 45.8)); g.save(); g.globalAlpha = .35 + .25 * Math.sin(t * 6); g.beginPath(); g.arc(b[0], b[1], 110, 0, 7); g.fillStyle = C.gold; g.fill(); g.restore();
  }
}

function pill(x, y, label, val, col, k) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.font = `400 54px "${F}"`; const w = g.measureText(label + val).width + 80;
  rr(g, -w / 2, -46, w, 92, 46); g.fillStyle = C.navy; g.fill(); g.lineWidth = 6; g.strokeStyle = col; g.stroke();
  const lw = g.measureText(label).width; text(g, label, -w / 2 + 40, 4, 54, col, F, { align: 'left' }); text(g, val, -w / 2 + 40 + lw, 4, 54, C.ink, F, { align: 'left' }); g.restore(); }
const STAGES = [[5.5, 7.2, 'WALK IN', 'SECRET PASSAGE'], [11.1, 14.6, 'DIG AROUND IT', 'BUILD A MAZE'], [20.2, 21.8, 'FIND THE WAY', '20-TON DOOR'], [25.3, 28.5, 'REACH THE KING', '45-TON SEAL'], [35.2, 36.0, 'KEEP ROBBING', 'HIDE THE TOMB']];
function captions(t) {
  const s = SUBS.find(s => t >= s.t0 && t < s.t1); if (!s) return; const words = s.text.split(' '), cols = [C.gold, C.green, C.pink], ci = SUBS.indexOf(s) % 3;
  g.font = `400 76px "${F}"`; let x = 540 - g.measureText(s.text).width / 2;
  words.forEach((w, i) => { const ww = g.measureText(w + ' ').width; text(g, w, x, 1724, 76, i === words.length - 1 && words.length > 1 ? cols[ci] : C.ink, F, { align: 'left', stroke: 14, strokeCol: '#000' }); x += ww; });
}

function render(t) {
  T = t; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const [cx, cy, s] = cam(t); g.save(); g.translate(540, 960); g.scale(s, s); g.translate(-cx, -cy);
  if (t < 35.2) { desert(); if (t < 14.6) giza(t); else { hawara(t); if (t < 15.2) { g.globalAlpha = 1 - seg(t, 14.6, 15.2); giza(t); g.globalAlpha = 1; } } }
  else { valley(t); if (t < 35.8) { g.globalAlpha = 1 - seg(t, 35.2, 35.8); desert(); hawara(t); g.globalAlpha = 1; } }
  g.restore();
  // HUD
  rr(g, 260, 66, 560, 70, 35); g.fillStyle = 'rgba(42,26,14,.85)'; g.fill(); text(g, 'CAN YOU OUTSMART IT?  #2', 540, 103, 38, C.gold, F);
  if (t < 5.4) { const k = back(seg(t, .2, .55)); g.save(); g.translate(540, 250); g.scale(k, k); text(g, 'PROTECT THE', 0, 0, 90, C.ink, F, { stroke: 14, strokeCol: C.navy }); text(g, "PHARAOH'S GOLD", 0, 105, 110, C.gold, F, { stroke: 16, strokeCol: C.navy }); g.restore(); }
  const st = STAGES.filter(x => t >= x[0] && t < 42.2).pop();
  if (st && !(t >= 31.6 && t < 35.2)) { pill(540, 210, 'THEY: ', st[2], C.red, back(seg(t, st[0], st[0] + .3))); pill(540, 318, 'YOU: ', st[3], C.green, back(seg(t, st[1], st[1] + .3))); }
  if (t >= 31.6 && t < 35.2) { const k = back(seg(t, 31.7, 32.0)); g.save(); g.translate(540, 260); g.scale(k, k); text(g, 'THEY STILL', 0, 0, 90, C.ink, F, { stroke: 14, strokeCol: C.navy }); text(g, 'GOT IN.', 0, 105, 120, C.red, F, { stroke: 16, strokeCol: C.navy }); g.restore(); }
  const loc = t < 14.6 ? ['GREAT PYRAMID OF GIZA', 5.5] : t < 35.2 ? ['HAWARA PYRAMID', 14.8] : ['VALLEY OF THE KINGS', 35.4];
  if (t > loc[1] && t < 45.3 && !(t >= 31.6 && t < 35.2)) tag(540, 420, loc[0], back(seg(t, loc[1], loc[1] + .3)), C.gold, 36);
  if (t >= 42.2 && t < 51.6) { const k = back(seg(t, 45.4, 45.7)); g.save(); g.translate(540, 250); g.scale(k, k); text(g, 'EXCEPT', 0, 0, 90, C.ink, F, { stroke: 14, strokeCol: C.navy }); text(g, 'ONE.', 0, 105, 130, C.gold, F, { stroke: 16, strokeCol: C.navy }); g.restore();
    tag(540, 470, 'TUTANKHAMUN · FOUND 1922', back(seg(t, 46.9, 47.2)), C.gold, 44); tag(540, 570, '5,000+ OBJECTS INSIDE', back(seg(t, 48.6, 48.9)), C.green, 44); }
  if (t >= 51.6 && t < 54.7) { const k = back(seg(t, 51.7, 52.05)); g.save(); g.translate(540, 300); g.scale(k, k); rr(g, -450, -140, 900, 280, 40); g.fillStyle = C.navy; g.fill(); text(g, 'WHICH TRICK', 0, -70, 72, C.ink, F); text(g, 'WOULD STOP YOU?', 0, 10, 72, C.gold, F); text(g, 'Plugs · Maze · 20-ton door · Hidden valley', 0, 85, 34, C.ink, FR, { weight: 600 }); g.restore(); }
  if (t >= 54.7) { const k = back(seg(t, 54.8, 55.15)); g.save(); g.translate(540, 300); g.scale(k, k); rr(g, -330, -75, 660, 150, 75); g.fillStyle = C.gold; g.fill(); text(g, 'FOLLOW FOR MORE', 0, 6, 72, C.navy, F); g.restore(); }
  captions(t);
}
const EV = Object.entries(VO).map(([id, t]) => ({ type: 'vo', id, t }));
for (const [t, type] of [[.2, 'horn'], [5.5, 'pop'], [7.0, 'pop'], [7.2, 'shimmer'], [8.8, 'slide'], [10.3, 'thud'], [11.1, 'pop'], [11.2, 'dig'], [14.6, 'whoosh'], [15.2, 'pop'], [16.4, 'pop'], [17.5, 'pop'], [18.6, 'rocks'], [20.2, 'pop'], [21.8, 'slide'], [23.0, 'thud'], [24.2, 'pop'], [25.3, 'pop'], [26.3, 'pop'], [28.5, 'slide'], [29.8, 'boom'], [31.6, 'dig'], [33.0, 'crash'], [35.2, 'whoosh'], [36.2, 'dig'], [38.8, 'rocks'], [42.4, 'pop'], [43.9, 'crash'], [44.7, 'crash'], [45.4, 'shimmer'], [46.9, 'pop'], [48.6, 'cash'], [51.7, 'pop'], [54.8, 'pop']]) EV.push({ type, t });
expose({ render, DUR, EV, SUBS, box: [40, 1660, 1040, 1790] });
