// Can You Outsmart It? #1 — "How a castle stops every attack": escalation cutaway (they try X → you counter Y).
import { W, H, clamp, seg, eo, eio, back, boot, rr, text, makeSubs, expose } from '../_kit/kit.js';
const { g, lines, dur } = await boot(['400 80px "Lilita One"', '600 40px "Fredoka"']);
const F = 'Lilita One', FR = 'Fredoka';
const VO = { c1: .3, c2: 4.5, c3: 9.5, c4: 13.8, c5: 18.4, c6: 22.9, c7: 29.8, c8: 38.0, c9: 42.5, c10: 45.9 };
const DUR = 48.5, SUBS = makeSubs(lines, dur, VO, true);
const C = { sky0: '#7fc8f8', sky1: '#d6efff', grass: '#5fb548', dirt0: '#8a5a35', dirt1: '#4a2e1a', stone: '#a7a39a', stoneD: '#7d7a72', wood: '#9a6532', woodD: '#6b4220', water: '#3a8fd6', red: '#e2453c', blue: '#2f6fe0', gold: '#ffcf4a', green: '#43d17a', pink: '#ff5d8f', ink: '#fff', navy: '#14213d', iron: '#3b3f47' };
const GY = 1150, MX0 = 300, MX1 = 460, MB = 1290, WX0 = 460, WX1 = 530, GX1 = 690, IX0 = 780, IX1 = 880;
let T = 0;
const at = (a, b) => eio(seg(T, a, b));

// ---------- camera ----------
const CAM = [[0, 600, 1000, 1.3], [13.6, 600, 1000, 1.3], [14.6, 590, 1040, 2.0], [22.4, 590, 1040, 2.0], [23.3, 600, 960, 1.3], [29.6, 600, 960, 1.3], [30.4, 600, 1200, 1.3], [37.8, 600, 1200, 1.3], [38.6, 600, 1000, 1.3], [99, 600, 1000, 1.3]];
function cam(t) { let i = 0; while (i < CAM.length - 2 && t > CAM[i + 1][0]) i++; const [t0, x0, y0, s0] = CAM[i], [t1, x1, y1, s1] = CAM[i + 1]; const k = eio(seg(t, t0, t1)); return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, s0 + (s1 - s0) * k]; }

// ---------- pieces ----------
function person(x, y, col, s = 1, walk = 0, arm = 0) {
  g.save(); g.translate(x, y); g.scale(s, s); g.lineCap = 'round'; g.strokeStyle = '#2a1d14'; g.lineWidth = 9;
  const a = Math.sin(walk) * 12;
  g.beginPath(); g.moveTo(-6, -38); g.lineTo(-6 - a, 0); g.moveTo(6, -38); g.lineTo(6 + a, 0); g.stroke();
  rr(g, -18, -82, 36, 48, 14); g.fillStyle = col; g.fill();
  g.strokeStyle = col; g.lineWidth = 9; g.beginPath(); g.moveTo(14, -72); g.lineTo(30, -72 - arm); g.stroke();
  g.beginPath(); g.arc(0, -98, 16, 0, Math.PI * 2); g.fillStyle = '#f1c27d'; g.fill();
  g.beginPath(); g.arc(0, -104, 17, Math.PI, 0); g.fillStyle = col === C.red ? '#8f9399' : '#c9a227'; g.fill(); // helmet
  g.restore();
}
function stones(x0, y0, x1, y1, col, colD) {
  g.fillStyle = col; g.fillRect(x0, y0, x1 - x0, y1 - y0);
  g.strokeStyle = colD; g.lineWidth = 3;
  for (let y = y0, r = 0; y < y1; y += 34, r++) { g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); for (let x = x0 + (r % 2 ? 18 : 0); x < x1; x += 36) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, Math.min(y + 34, y1)); g.stroke(); } }
}
function crenels(x0, x1, top, k) { if (k <= 0) return; const w = 22; for (let x = x0; x < x1 - 2; x += w * 2) { g.fillStyle = C.stone; g.fillRect(x, top - 30 * k, Math.min(w, x1 - x), 30 * k); } }
function ladder(xb, yb, xt, yt) { g.strokeStyle = C.wood; g.lineWidth = 7; const dx = 14; g.beginPath(); g.moveTo(xb - dx, yb); g.lineTo(xt - dx, yt); g.moveTo(xb + dx, yb); g.lineTo(xt + dx, yt); g.stroke(); for (let i = 1; i < 10; i++) { const k = i / 10; g.beginPath(); g.moveTo(xb - dx + (xt - xb) * k, yb + (yt - yb) * k); g.lineTo(xb + dx + (xt - xb) * k, yb + (yt - yb) * k); g.stroke(); } }
function ram(x, y, shake) {
  g.save(); g.translate(x + shake, y);
  g.fillStyle = C.woodD; g.beginPath(); g.moveTo(-170, -40); g.lineTo(0, -120); g.lineTo(170, -40); g.closePath(); g.fill();
  g.fillStyle = '#5a3a1f'; g.fillRect(-160, -40, 330, 10);
  rr(g, -150, -38, 340, 34, 16); g.fillStyle = C.wood; g.fill(); g.fillStyle = C.iron; g.fillRect(170, -42, 26, 42);
  for (const wx of [-110, 110]) { g.beginPath(); g.arc(wx, -4, 26, 0, Math.PI * 2); g.fillStyle = C.woodD; g.fill(); }
  g.restore();
}
function tower(x, y, bridge) {
  g.save(); g.translate(x, y);
  g.fillStyle = C.wood; g.fillRect(-70, -520, 140, 500); g.strokeStyle = C.woodD; g.lineWidth = 5;
  for (let yy = -500; yy < -20; yy += 60) { g.beginPath(); g.moveTo(-70, yy); g.lineTo(70, yy + 60); g.moveTo(70, yy); g.lineTo(-70, yy + 60); g.stroke(); }
  g.fillStyle = '#7a4d27'; g.fillRect(-80, -540, 160, 24);
  for (const wx of [-45, 45]) { g.beginPath(); g.arc(wx, -10, 24, 0, Math.PI * 2); g.fillStyle = C.woodD; g.fill(); }
  g.save(); g.translate(70, -516); g.rotate(-Math.PI / 2 * (1 - bridge)); g.fillStyle = C.woodD; g.fillRect(0, -10, 110, 16); g.restore();
  g.restore();
}
function rock(x, y) { g.beginPath(); g.arc(x, y, 12, 0, Math.PI * 2); g.fillStyle = '#6d6a64'; g.fill(); }
function pill(x, y, label, val, col, k) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k);
  g.font = `400 58px "${F}"`; const w = g.measureText(label + val).width + 90;
  rr(g, -w / 2, -48, w, 96, 48); g.fillStyle = C.navy; g.fill(); g.lineWidth = 6; g.strokeStyle = col; g.stroke();
  const lw = g.measureText(label).width; text(g, label, -w / 2 + 45, 4, 58, col, F, { align: 'left' }); text(g, val, -w / 2 + 45 + lw, 4, 58, C.ink, F, { align: 'left' }); g.restore();
}
const STAGES = [[4.5, 5.9, 'LADDERS', 'HIGHER WALLS'], [9.5, 11.0, 'BATTERING RAM', 'MOAT + DRAWBRIDGE'], [13.8, 16.3, 'SMASH THE DOOR', 'PORTCULLIS'], [18.4, 18.5, 'GET INSIDE', 'MURDER HOLES'], [22.9, 24.8, 'SIEGE TOWER', 'A SECOND WALL'], [29.8, 31.7, 'TUNNEL', 'BOWL OF WATER']];

function scene(t) {
  // sky + hills
  const sk = g.createLinearGradient(0, -400, 0, GY); sk.addColorStop(0, C.sky0); sk.addColorStop(1, C.sky1); g.fillStyle = sk; g.fillRect(-800, -600, 2700, GY + 600);
  g.fillStyle = '#9fd38a'; g.beginPath(); g.ellipse(150, GY + 40, 520, 200, 0, Math.PI, 0); g.fill(); g.beginPath(); g.ellipse(1050, GY + 60, 600, 230, 0, Math.PI, 0); g.fill();
  // ground
  const dg = g.createLinearGradient(0, GY, 0, 2000); dg.addColorStop(0, C.dirt0); dg.addColorStop(1, C.dirt1); g.fillStyle = dg; g.fillRect(-800, GY, 2700, 1200);
  g.fillStyle = C.grass; g.fillRect(-800, GY - 6, 2700, 22);
  // moat: dug 11.0–12.0, filled with dirt 13.9–14.8
  const dig = at(11.0, 12.0), fill = at(13.9, 14.8);
  if (dig > 0) { const b = GY + (MB - GY) * dig; g.fillStyle = '#3b2414'; g.fillRect(MX0, GY - 6, MX1 - MX0, b - GY + 6); g.fillStyle = C.water; g.globalAlpha = .9; const wl = GY + 30 + (MB - GY - 30) * (1 - dig); g.fillRect(MX0, wl, MX1 - MX0, b - wl); g.globalAlpha = 1;
    if (fill > 0) { g.fillStyle = C.dirt0; const fy = MB - (MB - GY + 6) * fill; g.fillRect(MX0, fy, MX1 - MX0, MB - fy); for (let i = 0; i < 8; i++) { g.beginPath(); g.arc(MX0 + 20 + i * 20, fy + 10 * Math.sin(i), 9, 0, 7); g.fill(); } } }
  // tunnel (29.9–33.4 dig) and countermine (35.0–37.0)
  const tun = at(30.0, 33.2), cm = at(35.0, 37.0), TY = 1420;
  if (tun > 0) { const x = -60 + (720 + 60) * tun; g.fillStyle = '#2a170b'; rr(g, -60, TY - 50, x + 60, 80, 30); g.fill(); g.fillRect(-60, GY, 60, TY - GY); person(x - 30, TY + 25, C.red, .75, t * 9, 20 * Math.sin(t * 12)); }
  if (cm > 0) { const sh = Math.min(1, cm * 2), lat = clamp(cm * 2 - 1); g.fillStyle = '#2a170b'; g.fillRect(960, GY, 70, (TY + 30 - GY) * sh); if (lat > 0) { const x = 1030 - (1030 - 740) * lat; rr(g, x, TY - 50, 1030 - x, 80, 30); g.fill(); person(x + 30, TY + 25, C.blue, .75, t * 9, 20 * Math.sin(t * 12)); } }
  if (cm >= 1) { const k = back(seg(t, 37.0, 37.3)); text(g, '⚔', 735, TY - 70, 70 * k + .1, C.gold, FR); }

  // inner wall rises 24.8–27.2
  const iw = at(24.8, 27.2), ITOP = 560;
  if (iw > 0) { const top = GY - (GY - ITOP) * iw; stones(IX0, top, IX1, GY, '#b3afa6', C.stoneD); crenels(IX0, IX1, top, iw); }
  // outer wall: low (900) → high (660) 5.9–7.6; crenels 7.6–8.8
  const hi = at(5.9, 7.4), WTOP = 900 - 240 * hi;
  stones(WX0, WTOP, WX1, GY, C.stone, C.stoneD); crenels(WX0, WX1, WTOP, at(7.6, 8.6) * 1 + .0001);
  // gatehouse with passage
  stones(WX1, 880, GX1, GY, '#b9b5ac', C.stoneD); crenels(WX1, GX1, 880, 1);
  g.fillStyle = '#3a2c22'; g.fillRect(WX0, 1020, GX1 - WX0, GY - 1020); // passage through
  // murder holes (dark slots in the passage roof)
  const mh = at(18.4, 18.9); for (const hx of [580, 625, 665]) { g.fillStyle = mh > 0 ? '#111' : '#9d998f'; g.fillRect(hx - 10, 988, 20, 32); }
  // door (smashed at 15.6)
  const smash = seg(t, 15.5, 15.9);
  if (smash < 1) { g.save(); g.translate(WX0 + 4, GY); g.rotate(-smash * 1.3); g.fillStyle = C.wood; g.fillRect(0, -130, 22, 130); g.strokeStyle = C.iron; g.lineWidth = 4; for (const yy of [-110, -40]) { g.beginPath(); g.moveTo(0, yy); g.lineTo(22, yy); g.stroke(); } g.restore(); }
  // portcullis drops 16.4–16.8
  const pc = eo(seg(t, 16.4, 16.75)), py0 = 1020 - 130 + 130 * pc;
  g.save(); g.beginPath(); g.rect(WX1 + 2, 1020, 30, GY - 1020); g.clip(); g.strokeStyle = C.iron; g.lineWidth = 6;
  for (let x = WX1 + 6; x < WX1 + 32; x += 12) { g.beginPath(); g.moveTo(x, py0); g.lineTo(x, py0 + 130); g.stroke(); } for (let y = py0 + 10; y < py0 + 130; y += 26) { g.beginPath(); g.moveTo(WX1 + 2, y); g.lineTo(WX1 + 32, y); g.stroke(); } g.restore();
  // drawbridge: lies across the moat after it is dug, lifts 12.2–13.2, drops back when moat filled 13.9
  if (dig > 0 && t < 13.9) { const up = at(12.2, 13.1); g.save(); g.translate(WX0, GY - 4); g.rotate(-Math.PI + (Math.PI / 2) * up); g.fillStyle = C.woodD; g.fillRect(0, -12, 165, 18); g.restore(); g.strokeStyle = '#555'; g.lineWidth = 3; g.beginPath(); g.moveTo(WX0, 960); g.lineTo(WX0 - 165 * Math.cos(Math.PI / 2 * at(12.2, 13.1)), GY - 165 * Math.sin(Math.PI / 2 * at(12.2, 13.1))); g.stroke(); }

  // ---------- actors ----------
  // defenders on the outer wall top / courtyard
  if (t > 7.4 && t < 13.9) for (const dx of [10, 50]) person(WX0 + dx + 5, WTOP, C.blue, .8, 0, t > 7.8 && t < 9.3 ? 30 : 0);
  if (t > 22.9 && (t < 29.7 || t > 38.5)) person(IX0 + 40, GY - (GY - ITOP) * iw, C.blue, .8, 0, t > 27.4 && t < 29.6 ? 35 : 0);
  // ladders 4.5–9.3: approach, lean on the low wall; wall grows past them; they fall back
  if (t > 4.4 && t < 9.4) { const k = at(4.5, 5.8), back_ = at(8.6, 9.4); const xb = 330 - 600 * (1 - k) - 500 * back_; ladder(xb, GY, xb + 120, 900); for (const [i, o] of [[0, 0], [1, 80]]) person(xb - 60 - o, GY, C.red, .85, t * 8 * (k < 1 || back_ > 0), 0); if (hi > .3 && back_ < .2) text(g, 'TOO SHORT!', 400, 840, 52 * back(seg(t, 7.2, 7.5)) + .1, C.red, F, { stroke: 10, strokeCol: C.ink }); }
  // ram 9.5–: rolls to moat (stops), then crosses filled moat and hits the door 15.0–15.6, then into passage to portcullis
  if (t > 9.4 && t < 22.0) {
    let x; if (t < 14.8) x = -260 + (MX0 - 200 + 260) * at(9.5, 11.0); else x = MX0 - 200 + (WX0 - 200 - (MX0 - 200)) * at(14.8, 15.4) + 120 * at(15.9, 16.5) - 520 * at(19.6, 21.4);
    const shake = t > 15.2 && t < 15.7 ? Math.sin(t * 60) * 8 : 0; ram(x, GY, shake);
    for (const o of [60, -40, -140]) person(x + o, GY, C.red, .78, t * 9, 0);
  }
  // rocks from murder holes 18.9–21
  if (t > 18.9 && t < 21.4) for (let i = 0; i < 9; i++) { const t0 = 18.9 + i * .22, k = t - t0; if (k > 0 && k < .7) { const hx = [580, 625, 665][i % 3]; rock(hx, 1020 + 900 * k * k); } }
  if (t > 19.4 && t < 21.4) { const k = back(seg(t, 19.4, 19.7)); text(g, 'RETREAT!', 470, 940, 46 * k + .1, C.red, F, { stroke: 9, strokeCol: C.ink }); }
  // siege tower 22.9–: rolls in, drops bridge, men cross into the outer ward, trapped
  if (t > 22.9 && t < 30.0) { const x = -200 + (MX1 - 80 + 200) * at(22.9, 24.6); tower(x, GY, at(24.6, 25.1)); if (t > 25.1) for (let i = 0; i < 3; i++) { const k = clamp((t - 25.3 - i * .5) / 1.4); if (k <= 0) continue; const px = WX0 + 20 + (IX0 - 40 - WX0) * k, py = k < .3 ? WTOP : GY; person(px - i * 30, py, C.red, .8, t * 9, 0); }
    if (t > 27.6) { const k = back(seg(t, 27.6, 27.9)); text(g, 'TRAPPED!', 740, 760, 50 * k + .1, C.red, F, { stroke: 9, strokeCol: C.ink }); } }
  // courtyard: defender + bowl of water 31.7– (ripples 33.4–35)
  if (t > 31.6 && t < 38.0) { const k = back(seg(t, 31.7, 32.0)); g.save(); g.translate(950, GY - 2); g.scale(k, k); g.fillStyle = '#c9c4b8'; g.beginPath(); g.ellipse(0, 0, 50, 18, 0, 0, Math.PI); g.fill(); g.fillStyle = C.water; g.beginPath(); g.ellipse(0, -2, 44, 9, 0, 0, Math.PI * 2); g.fill();
      if (t > 33.4) { g.strokeStyle = '#d8f0ff'; g.lineWidth = 3; for (let i = 0; i < 3; i++) { const r = ((t * 1.6 + i / 3) % 1); g.globalAlpha = 1 - r; g.beginPath(); g.ellipse(0, -2, 40 * r, 8 * r, 0, 0, Math.PI * 2); g.stroke(); } g.globalAlpha = 1; } g.restore();
    person(895, GY, C.blue, .8, 0, 0);
    if (t > 33.4 && t < 35.2) { const k2 = back(seg(t, 33.4, 33.7)); text(g, 'RIPPLES!', 900, 1000, 50 * k2 + .1, C.blue, F, { stroke: 9, strokeCol: C.ink }); } }
}

function captions(t) {
  const s = SUBS.find(s => t >= s.t0 && t < s.t1); if (!s) return;
  const words = s.text.split(' '), cols = [C.gold, C.green, C.pink]; const ci = SUBS.indexOf(s) % 3;
  g.font = `400 76px "${F}"`; const full = g.measureText(s.text).width; let x = 540 - full / 2;
  words.forEach((w, i) => { const ww = g.measureText(w + ' ').width; text(g, w, x, 1724, 76, i === words.length - 1 && words.length > 1 ? cols[ci] : C.ink, F, { align: 'left', stroke: 14, strokeCol: '#000' }); x += ww; });
}

function render(t) {
  T = t; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const [cx, cy, s] = cam(t); g.save(); g.translate(540, 960); g.scale(s, s); g.translate(-cx, -cy); scene(t); g.restore();
  // HUD
  rr(g, 260, 66, 560, 70, 35); g.fillStyle = 'rgba(20,33,61,.85)'; g.fill(); text(g, 'CAN YOU OUTSMART IT?  #1', 540, 103, 38, C.gold, F);
  if (t < 4.4) { const k = back(seg(t, .2, .55)); g.save(); g.translate(540, 250); g.scale(k, k); text(g, 'DEFEND THE', 0, 0, 90, C.ink, F, { stroke: 14, strokeCol: C.navy }); text(g, 'CASTLE', 0, 105, 130, C.gold, F, { stroke: 16, strokeCol: C.navy }); g.restore(); }
  const st = STAGES.filter(x => t >= x[0] && t < 38.0).pop();
  if (st) { pill(540, 210, 'THEY: ', st[2], C.red, back(seg(t, st[0], st[0] + .3))); pill(540, 320, 'YOU: ', st[3], C.green, back(seg(t, st[1], st[1] + .3))); }
  if (t >= 38.0 && t < 45.8) { // Beaumaris + checklist
    const k = back(seg(t, 38.1, 38.45)); g.save(); g.translate(540, 230); g.scale(k, k); text(g, 'BEAUMARIS CASTLE', 0, 0, 80, C.ink, F, { stroke: 12, strokeCol: C.navy }); text(g, 'WALES · BEGUN 1295', 0, 80, 50, C.gold, F, { stroke: 10, strokeCol: C.navy }); g.restore();
    const items = ['Moat', 'Drawbridge', 'Portcullis', 'Murder holes', 'Two rings of walls'];
    if (t < 42.4) items.forEach((it, i) => { const kk = back(seg(t, 39.0 + i * .45, 39.3 + i * .45)); if (kk <= 0) return; g.save(); g.translate(150, 420 + i * 82); g.scale(kk, kk); rr(g, -10, -34, 520, 68, 20); g.fillStyle = 'rgba(20,33,61,.85)'; g.fill(); text(g, '✓ ' + it, 14, 2, 48, C.green, F, { align: 'left' }); g.restore(); });
    else { const kk = back(seg(t, 42.5, 42.85)); g.save(); g.translate(540, 520); g.scale(kk, kk); rr(g, -430, -90, 860, 180, 40); g.fillStyle = C.navy; g.fill(); text(g, 'WHICH DEFENSE', 0, -30, 72, C.ink, F); text(g, 'WOULD STOP YOU?', 0, 45, 72, C.gold, F); g.restore(); }
  }
  if (t >= 45.8) { const k = back(seg(t, 45.9, 46.25)); g.save(); g.translate(540, 300); g.scale(k, k); rr(g, -330, -75, 660, 150, 75); g.fillStyle = C.gold; g.fill(); text(g, 'FOLLOW FOR MORE', 0, 6, 72, C.navy, F); g.restore(); }
  captions(t);
}
const EV = Object.entries(VO).map(([id, t]) => ({ type: 'vo', id, t }));
for (const [t, type] of [[.2, 'horn'], [4.5, 'pop'], [5.9, 'rumble'], [7.2, 'pop'], [9.5, 'pop'], [9.6, 'roll'], [11.0, 'splash'], [12.2, 'chain'], [13.8, 'pop'], [13.9, 'thud'], [15.2, 'bang'], [15.45, 'bang'], [15.7, 'crash'], [16.4, 'clang'], [18.4, 'pop'], [18.9, 'rocks'], [19.4, 'pop'], [22.9, 'pop'], [22.9, 'roll'], [24.6, 'thud'], [24.8, 'rumble'], [27.6, 'pop'], [29.8, 'pop'], [30.0, 'dig'], [31.7, 'pop'], [33.4, 'drip'], [35.0, 'dig'], [37.0, 'clash'], [38.0, 'horn'], [42.5, 'pop'], [45.9, 'pop']]) EV.push({ type, t });
expose({ render, DUR, EV, SUBS, box: [40, 1660, 1040, 1790] });
