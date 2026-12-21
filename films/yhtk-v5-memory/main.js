// Video 5: "One object disappeared" — working-memory capacity. Warm pastel cards, flat drawn objects.
import { W, H, seg, eo, eio, back, boot, rr, text, makeSubs, subAt, expose } from '../_kit/kit.js';
const { g, lines, dur } = await boot(['600 80px Fredoka', '700 80px Fredoka']);
const F = 'Fredoka';
const VO = { m1: .4, m2: 9.6, m3: 15.0, m4: 16.6, m5: 23.9, m6: 28.6, m7: 29.8, m8: 35.5, m9: 41.7 };
const DUR = 46.0, SUBS = makeSubs(lines, dur, VO, false);
const C = { bg0: '#ffe7d3', bg1: '#ffd0c2', ink: '#3d2c3e', card: '#fffaf3', back: '#ff8a7a', back2: '#ffb4a8', mint: '#5fd1b3', sun: '#ffc93c', sky: '#6cb6ff', berry: '#e5486b', plum: '#8b6cd9' };
const OUT = { l: C.ink, w: 7 };
function sh(path, fill) { g.fillStyle = fill; g.fill(path); g.lineWidth = OUT.w; g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = OUT.l; g.stroke(path); }
const Pth = f => { const p = new Path2D(); f(p); return p; };
// ——— the objects (drawn in a 200×200 box centred on 0,0) ———
const ICON = {
  apple: () => { sh(Pth(p => { p.moveTo(0, -40); p.bezierCurveTo(60, -80, 95, -10, 70, 40); p.bezierCurveTo(50, 85, 15, 80, 0, 70); p.bezierCurveTo(-15, 80, -50, 85, -70, 40); p.bezierCurveTo(-95, -10, -60, -80, 0, -40); }), C.berry); sh(Pth(p => { p.moveTo(2, -40); p.quadraticCurveTo(8, -70, 0, -82); }), 'none'); sh(Pth(p => { p.ellipse(28, -66, 22, 11, -.5, 0, 7); }), C.mint); },
  key: () => { sh(Pth(p => { p.arc(-45, 0, 38, 0, 7); p.moveTo(-45 + 16, 0); p.arc(-45, 0, 16, 0, 7, true); }), C.sun); sh(Pth(p => { p.rect(-8, -12, 92, 24); p.rect(52, 12, 14, 22); p.rect(72, 12, 12, 16); }), C.sun); },
  umbrella: () => { sh(Pth(p => { p.moveTo(-85, 10); p.quadraticCurveTo(-85, -80, 0, -80); p.quadraticCurveTo(85, -80, 85, 10); p.quadraticCurveTo(56, -8, 28, 10); p.quadraticCurveTo(0, -8, -28, 10); p.quadraticCurveTo(-56, -8, -85, 10); }), C.plum); sh(Pth(p => { p.moveTo(0, 0); p.lineTo(0, 70); p.quadraticCurveTo(0, 88, -18, 88); p.quadraticCurveTo(-30, 88, -30, 76); }), 'none'); },
  bulb: () => { sh(Pth(p => { p.moveTo(-30, 30); p.bezierCurveTo(-30, 0, -65, -20, -60, -55); p.bezierCurveTo(-52, -100, 52, -100, 60, -55); p.bezierCurveTo(65, -20, 30, 0, 30, 30); p.closePath(); }), C.sun); sh(Pth(p => { p.rect(-28, 30, 56, 40); }), '#c9c2cc'); sh(Pth(p => { p.moveTo(-28, 44); p.lineTo(28, 44); p.moveTo(-28, 57); p.lineTo(28, 57); }), 'none'); },
  mug: () => { sh(Pth(p => { p.arc(58, 0, 30, -1.2, 1.2); p.lineTo(58, 22); p.arc(58, 0, 14, 1.2, -1.2, true); }), C.sky); sh(Pth(p => { p.moveTo(-60, -55); p.lineTo(60, -55); p.lineTo(50, 70); p.quadraticCurveTo(0, 82, -50, 70); p.closePath(); }), C.sky); sh(Pth(p => { p.moveTo(-20, -75); p.quadraticCurveTo(-30, -90, -18, -105); p.moveTo(14, -75); p.quadraticCurveTo(4, -90, 16, -105); }), 'none'); },
  clock: () => { sh(Pth(p => p.arc(0, 0, 78, 0, 7)), C.card); sh(Pth(p => { p.moveTo(0, 0); p.lineTo(0, -48); p.moveTo(0, 0); p.lineTo(34, 18); }), 'none'); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; g.beginPath(); g.arc(Math.cos(a) * 62, Math.sin(a) * 62, 4, 0, 7); g.fillStyle = C.ink; g.fill(); } sh(Pth(p => p.arc(0, 0, 8, 0, 7)), C.berry); },
  glasses: () => { sh(Pth(p => { p.roundRect(-92, -30, 76, 60, 24); }), '#d6f1ff'); sh(Pth(p => { p.roundRect(16, -30, 76, 60, 24); }), '#d6f1ff'); sh(Pth(p => { p.moveTo(-16, -6); p.quadraticCurveTo(0, -20, 16, -6); }), 'none'); },
  crown: () => { sh(Pth(p => { p.moveTo(-80, 50); p.lineTo(-90, -45); p.lineTo(-40, 0); p.lineTo(0, -65); p.lineTo(40, 0); p.lineTo(90, -45); p.lineTo(80, 50); p.closePath(); }), C.sun); for (const x of [-45, 0, 45]) sh(Pth(p => p.arc(x, 25, 10, 0, 7)), C.berry); },
  bell: () => { sh(Pth(p => { p.moveTo(-70, 50); p.quadraticCurveTo(-55, 30, -55, -10); p.bezierCurveTo(-55, -80, 55, -80, 55, -10); p.quadraticCurveTo(55, 30, 70, 50); p.closePath(); }), C.sun); sh(Pth(p => p.arc(0, 62, 14, 0, 7)), C.berry); sh(Pth(p => p.arc(0, -72, 10, 0, 7)), C.sun); },
  fish: () => { sh(Pth(p => { p.moveTo(-70, 0); p.bezierCurveTo(-30, -60, 50, -50, 70, 0); p.bezierCurveTo(50, 50, -30, 60, -70, 0); p.moveTo(-60, 0); p.lineTo(-95, -35); p.lineTo(-95, 35); p.closePath(); }), C.sky); g.beginPath(); g.arc(38, -10, 8, 0, 7); g.fillStyle = C.ink; g.fill(); },
  star: () => { sh(Pth(p => { for (let i = 0; i < 10; i++) { const r = i % 2 ? 36 : 82, a = -Math.PI / 2 + i * Math.PI / 5; p[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r + 6); } p.closePath(); }), C.sun); },
  kite: () => { sh(Pth(p => { p.moveTo(0, -85); p.lineTo(55, -10); p.lineTo(0, 55); p.lineTo(-55, -10); p.closePath(); }), C.mint); sh(Pth(p => { p.moveTo(0, -85); p.lineTo(0, 55); p.moveTo(-55, -10); p.lineTo(55, -10); p.moveTo(0, 55); p.bezierCurveTo(20, 70, -20, 80, 5, 95); }), 'none'); },
  anchor: () => { sh(Pth(p => { p.arc(0, -62, 16, 0, 7); p.moveTo(0, -46); p.lineTo(0, 70); p.moveTo(-36, -24); p.lineTo(36, -24); p.moveTo(-70, 20); p.quadraticCurveTo(-60, 72, 0, 74); p.quadraticCurveTo(60, 72, 70, 20); }), 'none'); },
};
// rounds: [items shown, items after shuffle (one missing), the missing one]
const R = [
  { show: ['apple', 'key', 'umbrella', 'bulb', 'mug', 'clock', 'glasses', 'crown'], after: ['crown', 'mug', 'apple', 'glasses', 'umbrella', 'clock', 'bulb'], miss: 'key', t0: 3.8, hold: 5, q: 9.5, cd: 12.1, ans: 15.0, end: 16.5 },
  { show: ['fish', 'bell', 'crown', 'star', 'kite', 'mug', 'anchor', 'apple', 'clock'], after: ['star', 'apple', 'anchor', 'mug', 'clock', 'fish', 'kite', 'crown'], miss: 'bell', t0: 19.2, hold: 4, q: 23.9, cd: 25.7, ans: 28.6, end: 29.7 },
];
const CELL = 300, GX = 540 - CELL, GY = 560;
const cellXY = k => [GX + (k % 3) * CELL, GY + Math.floor(k / 3) * CELL];
function card(x, y, s, content, flip = 1, hi = false) {   // flip: 1 = face, -1 = back (scaleX animation)
  g.save(); g.translate(x, y); g.scale(Math.abs(flip) * s, s);
  g.save(); g.shadowColor = 'rgba(61,44,62,.22)'; g.shadowBlur = 24; g.shadowOffsetY = 10; rr(g, -125, -125, 250, 250, 36); g.fillStyle = flip > 0 ? (hi ? '#fff3c4' : C.card) : C.back; g.fill(); g.restore();
  rr(g, -125, -125, 250, 250, 36); g.lineWidth = 6; g.strokeStyle = C.ink; g.stroke();
  if (flip > 0) { if (content === '?') text(g, '?', 0, 8, 170, C.berry, F, { weight: 700 }); else if (content) { g.scale(.95, .95); ICON[content](); } }
  else { g.save(); rr(g, -125, -125, 250, 250, 36); g.clip(); g.strokeStyle = C.back2; g.lineWidth = 16; for (let k = -300; k < 300; k += 44) { g.beginPath(); g.moveTo(k, -130); g.lineTo(k + 260, 130); g.stroke(); } g.restore(); text(g, '?', 0, 8, 120, C.card, F, { weight: 700 }); }
  g.restore();
}
function round(t, r, idx) {
  const L = r.show.length;
  // header
  const head = t < r.q ? [`${L} OBJECTS`, `${r.hold} SECONDS`] : ['WHICH ONE', 'IS GONE?'];
  text(g, head[0], 540, 200, 96, C.ink, F, { weight: 700 }); text(g, head[1], 540, 300, 80, C.berry, F, { weight: 700 });
  if (t < r.q) {
    for (let k = 0; k < L; k++) {
      const [x, y] = cellXY(k), a = r.t0 + k * .06, s = back(seg(t, a, a + .3));
      const fl = t < r.t0 + r.hold ? 1 : Math.cos(Math.PI * seg(t, r.t0 + r.hold + k * .03, r.t0 + r.hold + .35 + k * .03));
      if (s > 0) card(x, y, s * .92, fl > 0 ? r.show[k] : null, fl);
    }
    if (t >= r.t0 && t < r.t0 + r.hold) {   // timer bar
      const u = 1 - seg(t, r.t0, r.t0 + r.hold); rr(g, 140, 1500, 800, 36, 18); g.fillStyle = 'rgba(61,44,62,.12)'; g.fill();
      rr(g, 140, 1500, Math.max(36, 800 * u), 36, 18); g.fillStyle = u < .3 ? C.berry : C.mint; g.fill();
      text(g, String(Math.ceil(r.hold * u)), 540, 1600, 80, C.ink, F, { weight: 700 });
    }
  } else {
    const order = [...r.after, '?'];
    for (let k = 0; k < order.length; k++) {
      const [x, y] = cellXY(k), a = r.q + k * .05, s = back(seg(t, a, a + .3));
      let c = order[k], fl = 1, hi = false;
      if (c === '?' && t >= r.ans) { fl = Math.cos(Math.PI * seg(t, r.ans, r.ans + .3)); c = fl < 0 ? '?' : r.miss; if (t > r.ans + .3) { fl = 1; c = r.miss; hi = true; } else fl = Math.abs(fl) < .05 ? .05 : fl; }
      if (s > 0) card(x, y, s * .92 * (hi ? 1 + .06 * Math.sin((t - r.ans) * 8) * Math.exp(-(t - r.ans)) : 1), c, fl === 1 ? 1 : Math.abs(fl), hi);
    }
    if (t >= r.cd && t < r.cd + 2.7) { const n = 3 - Math.floor((t - r.cd) / .9), lt = ((t - r.cd) % .9) / .9; g.save(); g.globalAlpha = 1 - seg(lt, .75, 1); text(g, String(n), 540, 1560, 200 * back(seg(lt, 0, .3)), C.berry, F, { weight: 700, stroke: 14, strokeCol: C.card }); g.restore(); }
    if (t >= r.ans) { const k = back(seg(t, r.ans + .2, r.ans + .5)); g.save(); g.translate(540, 1560); g.scale(k, k); rr(g, -330, -70, 660, 140, 70); g.fillStyle = C.mint; g.fill(); g.lineWidth = 6; g.strokeStyle = C.ink; g.stroke(); text(g, `THE ${r.miss.toUpperCase()}!`, 0, 6, 80, C.ink, F, { weight: 700 }); g.restore(); }
  }
}
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0);
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, C.bg0); bg.addColorStop(1, C.bg1); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.fillStyle = 'rgba(255,255,255,.35)'; for (let k = 0; k < 14; k++) { g.beginPath(); g.arc((k * 233) % W, (k * 411) % H, 40 + (k % 4) * 30, 0, 7); g.fill(); }
  if (t < 3.8) { const k = back(seg(t, .2, .6)); g.save(); g.translate(540, 760); g.scale(k, k); text(g, 'MEMORY', 0, -120, 150, C.ink, F, { weight: 700 }); text(g, 'TEST', 0, 40, 190, C.berry, F, { weight: 700 }); text(g, '2 rounds · no scrolling back', 0, 200, 50, C.ink, F, { weight: 600 }); g.restore(); }
  else if (t < R[0].end) round(t, R[0], 0);
  else if (t < R[1].t0) { const k = back(seg(t, 16.6, 17.0)); g.save(); g.translate(540, 820); g.scale(k, k); text(g, 'ROUND 2', 0, -70, 150, C.ink, F, { weight: 700 }); text(g, '9 objects · 4 seconds', 0, 70, 70, C.berry, F, { weight: 700 }); g.restore(); }
  else if (t < R[1].end) round(t, R[1], 1);
  else if (t < 41.6) {
    text(g, 'WHY IS IT', 540, 200, 96, C.ink, F, { weight: 700 }); text(g, 'SO HARD?', 540, 300, 96, C.berry, F, { weight: 700 });
    if (t < 35.4) {   // juggling 4 balls
      const k = back(seg(t, 30.0, 30.4)); g.save(); g.translate(540, 900); g.scale(k, k);
      g.beginPath(); g.arc(0, 40, 150, 0, 7); g.fillStyle = '#ffb4c8'; g.fill(); g.lineWidth = 8; g.strokeStyle = C.ink; g.stroke();
      for (let i = 0; i < 4; i++) { const a = t * 2.4 + i * Math.PI / 2; const x = Math.cos(a) * 260, y = -200 + Math.sin(a) * 90; g.beginPath(); g.arc(x, y, 44, 0, 7); g.fillStyle = [C.sun, C.mint, C.sky, C.plum][i]; g.fill(); g.stroke(); }
      text(g, 'brain', 0, 46, 60, C.ink, F, { weight: 700 }); g.restore();
      if (t > 32.0) text(g, 'WORKING MEMORY ≈ 3–5 THINGS', 540, 1300, 62, C.ink, F, { weight: 700 });
    } else {
      const k = back(seg(t, 35.6, 36.0)); g.save(); g.translate(330, 900); g.scale(k, k); text(g, '7', 0, 0, 380, 'rgba(61,44,62,.35)', F, { weight: 700 });
      if (t > 37.4) { g.lineWidth = 22; g.lineCap = 'round'; g.strokeStyle = C.berry; g.beginPath(); g.moveTo(-120, -130); g.lineTo(120, 130); g.stroke(); } g.restore();
      text(g, 'Miller, 1956', 330, 1140, 46, C.ink, F, { weight: 600 });
      if (t > 38.2) { const kk = back(seg(t, 38.2, 38.6)); g.save(); g.translate(760, 900); g.scale(kk, kk); text(g, '≈4', 0, 0, 330, C.mint, F, { weight: 700, stroke: 16, strokeCol: C.ink }); g.restore(); text(g, 'Cowan, 2001', 760, 1140, 46, C.ink, F, { weight: 600 }); }
    }
  } else {
    const k = back(seg(t, 41.8, 42.2)); g.save(); g.translate(540, 760); g.scale(k, k);
    text(g, 'YOUR SCORE', 0, -160, 110, C.ink, F, { weight: 700 });
    rr(g, -260, -60, 520, 260, 50); g.fillStyle = C.card; g.fill(); g.lineWidth = 8; g.strokeStyle = C.ink; g.stroke();
    text(g, '_ / 2', 0, 76, 180, C.berry, F, { weight: 700 }); g.restore();
    text(g, 'comment it below 👇'.replace(' 👇', ''), 540, 1200, 64, C.ink, F, { weight: 700 });
  }
  const S = subAt(SUBS, t);
  if (S) { g.save(); g.font = '700 62px Fredoka'; const w = g.measureText(S.text).width + 70; g.restore(); rr(g, 540 - w / 2, 1740 - 50, w, 100, 50); g.fillStyle = C.ink; g.fill(); text(g, S.text, 540, 1744, 62, C.card, F, { weight: 700 }); }
}
const EV = Object.entries(VO).map(([id, t]) => ({ type: 'vo', id, t }));
for (const r of R) { EV.push({ type: 'deal', t: r.t0, n: r.show.length }, { type: 'flipall', t: r.t0 + r.hold }, { type: 'deal', t: r.q, n: r.after.length + 1 }, { type: 'reveal', t: r.ans }); for (let k = 0; k < r.hold; k++) EV.push({ type: 'clock', t: r.t0 + k + .5 }); for (let k = 0; k < 3; k++) EV.push({ type: 'tick', t: r.cd + k * .9 }); }
for (const [t, type] of [[.2, 'pop'], [16.6, 'whoosh'], [30.0, 'pop'], [35.6, 'pop'], [37.4, 'swipe'], [38.2, 'pop'], [41.8, 'pop']]) EV.push({ type, t });
expose({ render, DUR, EV, SUBS, box: [60, 1690, 1020, 1795] });
