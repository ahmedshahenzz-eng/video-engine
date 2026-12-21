// y008 "Brain Test #1: 3 trick questions" — the three items of the Cognitive Reflection Test (Frederick 2005) as a fast game:
// 3 rounds, 3-second timer, gut answer crossed out, real answer pops, score HUD. Look: dark game-show stage, gold accent (+ muted red for wrong).
import { W, H, clamp, seg, eo, eio, back, boot, rr, text, makeSubs, subAt, expose, subscribeCTA } from '../_kit/kit.js';
const { g, lines, dur } = await boot(['700 80px Oswald', '800 60px Inter', '400 80px "Archivo Black"']);
const C = { bg: '#101115', stage: '#1a1c22', panel: '#20232b', paper: '#efe9dc', dim: 'rgba(239,233,220,.5)', faint: 'rgba(239,233,220,.08)', gold: '#e8b04a', red: '#b9533f', ink: '#0d0e11' };
const HEAD = 'Archivo Black', BODY = 'Oswald', UI = 'Inter';

// ——— answers, computed ———
const r1 = (110 - 100) / 2;                          // ball, cents
const r2 = (() => { const perMachineMinutes = 5 * 5 / 5; return perMachineMinutes; })();   // each machine: 1 widget / 5 min → 100 machines, 100 widgets: 5 min
const r3 = 48 - 1;                                   // doubling: half the day before full
if (r1 !== 5 || r1 + (r1 + 100) !== 110 || r2 !== 5 || 2 ** (r3 - 48) !== .5) throw new Error('answer check failed');
const ROUNDS = [
  { id: 'c1', ans: 'a1', label: 'ROUND 1', gut: '10¢', right: `${r1}¢`, note: 'bat $1.05 + ball 5¢ = $1.10' },
  { id: 'c2', ans: 'a2', label: 'ROUND 2', gut: '100 MIN', right: `${r2} MIN`, note: 'each machine makes 1 widget in 5 min' },
  { id: 'c3', ans: 'a3', label: 'FINAL ROUND', gut: 'DAY 24', right: `DAY ${r3}`, note: 'it doubles: half full the day before' },
];
// ——— timeline from voice lengths ———
const VO = {}; let t = .3; VO.c0 = t; t += dur.c0 + .3;
for (const R of ROUNDS) { VO[R.id] = t; t += dur[R.id] + .1; R.cd = t; t += 3.0 + .2; VO[R.ans] = t; R.rev = t; t += dur[R.ans] + .5; R.end = t; }
VO.c4 = t; t += dur.c4 + .3; VO.c5 = t; t += dur.c5; const DUR = +(t + 1.2).toFixed(2), T_CTA = VO.c5;
const SUBS = makeSubs(lines, dur, VO, true);

function stage(t) {
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  const sp = g.createRadialGradient(540, 760, 40, 540, 760, 900); sp.addColorStop(0, 'rgba(232,176,74,.10)'); sp.addColorStop(1, 'rgba(232,176,74,0)'); g.fillStyle = sp; g.fillRect(0, 0, W, H);
  g.save(); g.strokeStyle = C.faint; g.lineWidth = 2;                    // stage floor lines
  for (let k = 0; k < 12; k++) { const y = 1250 + Math.pow(k / 11, 1.7) * 650; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  for (let k = -8; k <= 8; k++) { g.beginPath(); g.moveTo(540 + k * 50, 1250); g.lineTo(540 + k * 240, H); g.stroke(); }
  g.restore();
}
function hud(t) {      // series label + score slots (fill gold at each reveal)
  text(g, 'BRAIN TEST #1', 300, 150, 44, C.gold, UI, { weight: 800 });
  ROUNDS.forEach((R, i) => {
    const x = 700 + i * 110, on = t >= R.rev + .3, k = on ? back(seg(t, R.rev + .3, R.rev + .6)) : 1;
    g.save(); g.translate(x, 150); g.scale(k, k); g.beginPath(); g.arc(0, 0, 36, 0, 7);
    g.fillStyle = on ? C.gold : 'transparent'; g.fill(); g.lineWidth = 4; g.strokeStyle = on ? C.gold : C.dim; g.stroke();
    text(g, String(i + 1), 0, 3, 38, on ? C.ink : C.dim, UI, { weight: 800 }); g.restore();
  });
}
// —— per-round pictures ——
function pic1(t, a) {   // bat + ball with price tags
  g.save(); g.globalAlpha = a; g.translate(540, 760); g.strokeStyle = C.paper; g.lineWidth = 9; g.lineJoin = 'round';
  g.save(); g.rotate(-.5); g.beginPath(); g.moveTo(-230, -14); g.lineTo(150, -40); g.quadraticCurveTo(230, -40, 230, 0); g.quadraticCurveTo(230, 40, 150, 40); g.lineTo(-230, 14); g.closePath(); g.stroke(); g.restore();
  g.beginPath(); g.arc(250, 110, 60, 0, 7); g.stroke(); g.restore();
  text(g, '$1.10 TOTAL', 540, 1020, 64, C.paper, HEAD); text(g, 'BAT = BALL + $1.00', 540, 1110, 54, C.gold, BODY, { weight: 700 });
}
function gear(x, y, r, rot, col) {
  g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = col; g.beginPath();
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, rr_ = i % 2 ? r : r * 1.25; g.lineTo(Math.cos(a) * rr_, Math.sin(a) * rr_); } g.closePath(); g.fill();
  g.beginPath(); g.arc(0, 0, r * .4, 0, 7); g.fillStyle = C.bg; g.fill(); g.restore();
}
function pic2(t, a) {   // 5 machines → 5 widgets in 5 min
  g.save(); g.globalAlpha = a;
  for (let i = 0; i < 5; i++) gear(220 + i * 160, 700, 44, t * 1.5 * (i % 2 ? -1 : 1), C.paper);
  for (let i = 0; i < 5; i++) { rr(g, 190 + i * 160, 800, 60, 60, 10); g.fillStyle = C.gold; g.fill(); }
  g.restore();
  text(g, '5 MACHINES · 5 WIDGETS · 5 MIN', 540, 960, 52, C.paper, BODY, { weight: 700 });
  text(g, '100 MACHINES · 100 WIDGETS · ?', 540, 1060, 52, C.gold, BODY, { weight: 700 });
}
function pic3(t, a, day) {   // lake with lily pads, coverage by day (2^(day-48))
  g.save(); g.globalAlpha = a; const X = 190, Y = 580, Wd = 700, Hd = 420;
  rr(g, X, Y, Wd, Hd, 200); g.fillStyle = '#1d2b33'; g.fill(); g.save(); rr(g, X, Y, Wd, Hd, 200); g.clip();
  const cover = Math.pow(2, day - 48), cols = 14, rows = 8, n = Math.round(cover * cols * rows);
  for (let k = 0; k < n; k++) { const c = k % cols, r = Math.floor(k / cols); g.beginPath(); g.arc(X + 25 + c * 50, Y + 26 + r * 53, 22, .3, 6.0); g.lineTo(X + 25 + c * 50, Y + 26 + r * 53); g.fillStyle = '#6f8f5a'; g.fill(); }
  g.restore(); g.restore();
  text(g, `DAY ${Math.round(day)}: ${cover >= 1 ? 'FULL' : cover >= .5 ? 'HALF' : Math.round(cover * 100) + '%'}`, 540, 1080, 60, cover >= .5 ? C.gold : C.paper, HEAD);
}
function timer(t, t0) {
  const u = seg(t, t0, t0 + 3), n = Math.max(1, 3 - Math.floor(t - t0));
  g.save(); g.fillStyle = 'rgba(13,14,17,.9)'; g.fillRect(0, 0, W, H); g.restore();
  g.save(); g.translate(540, 760); g.lineWidth = 22; g.strokeStyle = C.faint; g.beginPath(); g.arc(0, 0, 190, 0, 7); g.stroke();
  g.strokeStyle = C.gold; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, 190, -Math.PI / 2, -Math.PI / 2 + 6.283 * (1 - u)); g.stroke();
  const s = back(seg((t - t0) % 1, 0, .25)); g.scale(s, s); text(g, String(n), 0, 8, 230, C.paper, HEAD); g.restore();
  text(g, 'LOCK IN YOUR ANSWER', 540, 1060, 60, C.paper, BODY, { weight: 700 });
}
function reveal(t, R) {
  const k1 = back(seg(t, R.rev, R.rev + .3)), k2 = back(seg(t, R.rev + .45, R.rev + .8));
  g.save(); g.translate(540, 560); g.scale(k1, k1); text(g, R.gut, 0, 0, 120, C.dim, HEAD);
  if (t > R.rev + .25) { g.strokeStyle = C.red; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(-260, 30); g.lineTo(260, -30); g.stroke(); }
  g.restore(); text(g, 'your gut', 540, 660, 40, C.dim, UI, { weight: 600 });
  if (t > R.rev + .45) {
    g.save(); g.translate(540, 860); g.scale(k2, k2); g.shadowColor = 'rgba(232,176,74,.55)'; g.shadowBlur = 50;
    g.font = `400 140px "${HEAD}"`; const w = g.measureText(R.right).width + 120; rr(g, -w / 2, -100, w, 200, 40); g.fillStyle = C.gold; g.fill(); g.shadowBlur = 0;
    text(g, R.right, 0, 8, 140, C.ink, HEAD); g.restore();
    text(g, R.note, 540, 1060, 42, C.paper, UI, { weight: 600 });
  }
}
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); stage(t); hud(t);
  const S = subAt(SUBS, t), R = ROUNDS.find(R => t >= VO[R.id] - .2 && t < R.end);
  if (t < VO.c1 - .2) {   // intro: hook visible from frame 1
    const k = t < .05 ? 1 : back(seg(t, 0, .3));
    g.save(); g.translate(540, 700); g.scale(k, k);
    text(g, '3 TRICK', 0, -110, 170, C.paper, HEAD); text(g, 'QUESTIONS', 0, 60, 150, C.gold, HEAD); g.restore();
    text(g, '3 SECONDS EACH · KEEP SCORE', 540, 1000, 52, C.dim, BODY, { weight: 700 });
  } else if (R) {
    const intro = back(seg(t, VO[R.id], VO[R.id] + .3));
    g.save(); g.translate(540, 300); g.scale(intro, intro); rr(g, -190, -44, 380, 88, 44); g.fillStyle = R.label === 'FINAL ROUND' ? C.red : C.panel; g.fill(); text(g, R.label, 0, 4, 46, C.paper, UI, { weight: 800 }); g.restore();
    const a = 1 - seg(t, R.rev - .1, R.rev + .1);
    if (t < R.cd) { if (R.id === 'c1') pic1(t, 1); else if (R.id === 'c2') pic2(t, 1); else pic3(t, 1, 48); }
    if (t >= R.cd && t < R.rev) timer(t, R.cd);
    if (t >= R.rev) {
      reveal(t, R);
    }
  } else if (t < T_CTA) {   // the stat
    const k = back(seg(t, VO.c4, VO.c4 + .35));
    text(g, 'AVERAGE SCORE', 540, 470, 72, C.paper, BODY, { weight: 700 });
    g.save(); g.translate(540, 720); g.scale(k, k); text(g, '1.2', -80, 0, 300, C.gold, HEAD); text(g, '/3', 290, 60, 120, C.dim, HEAD); g.restore();
    text(g, '3,428 people · Shane Frederick, 2005', 540, 960, 40, C.dim, UI, { weight: 600 });
  } else {                  // subscribe + score question (loops back to the hook)
    g.save(); g.translate(540, 560); const k = back(seg(t, VO.c5 + 1.2, VO.c5 + 1.5)); g.scale(k, k);
    text(g, 'YOUR SCORE?', 0, 0, 120, C.paper, HEAD); text(g, '_ / 3', 0, 150, 110, C.gold, HEAD); g.restore();
    subscribeCTA(g, t, T_CTA, { accent: C.gold, font: HEAD, y: 1060 });
  }
  if (S) {
    g.save(); g.font = `800 56px ${UI}`; const tw = g.measureText(S.text).width; g.restore(); const w = tw + 64;
    rr(g, 540 - w / 2, 1392, w, 92, 22); g.fillStyle = 'rgba(13,14,17,.9)'; g.fill();
    let x = 540 - tw / 2; const hot = /^\d|\$|¢|MIN|DAY|47|FIVE/;
    for (const wd of S.text.split(' ')) { g.save(); g.font = `800 56px ${UI}`; const ww = g.measureText(wd + ' ').width; g.restore(); text(g, wd, x, 1440, 56, hot.test(wd) ? C.gold : C.paper, UI, { weight: 800, align: 'left' }); x += ww; }
  }
}
const EV = Object.entries(VO).map(([id, t]) => ({ type: 'vo', id, t }));
EV.push({ type: 'hit', t: .1 });
for (const R of ROUNDS) { EV.push({ type: 'whoosh', t: VO[R.id] }); for (let k = 0; k < 3; k++) EV.push({ type: 'tick', t: R.cd + k }); EV.push({ type: 'buzz', t: R.rev + .25 }, { type: 'reveal', t: R.rev + .45 }, { type: 'pop', t: R.rev + .3 }); }
EV.push({ type: 'pop', t: VO.c4 }, { type: 'pop', t: T_CTA }, { type: 'softtick', t: T_CTA + .75 }, { type: 'pop', t: VO.c5 + 1.2 });
window.META = { DUR, T_CTA, answers: [r1, r2, r3] };
expose({ render, DUR, EV, SUBS, box: [60, 1392, 1020, 1484] });
