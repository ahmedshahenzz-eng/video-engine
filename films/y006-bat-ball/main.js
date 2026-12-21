// y006 "Brain Test #1: the bat and the ball" — Cognitive Reflection Test (Frederick 2005).
// Look: dark slate chalkboard, chalk-white drawing, ONE accent (amber). Grown-up, documentary-puzzle tone.
import { W, H, clamp, seg, eo, eio, back, boot, rr, text, makeSubs, subAt, expose, subscribeCTA } from '../_kit/kit.js';
const { g, lines, dur } = await boot(['600 80px Oswald', '700 80px Oswald', '500 60px Inter', '800 60px Inter', '400 80px "Archivo Black"']);
const C = { b0: '#1e2a2c', b1: '#263436', chalk: '#ece8dc', dim: 'rgba(236,232,220,.42)', faint: 'rgba(236,232,220,.10)', amber: '#f0a63a', ink: '#11181a' };
const HEAD = 'Archivo Black', BODY = 'Oswald', UI = 'Inter';

// ——— the maths, computed, never assumed ———
const TOTAL = 110, DIFF = 100;                    // cents
const BALL = (TOTAL - DIFF) / 2, BAT = BALL + DIFF;   // 5, 105
if (BALL !== 5 || BAT + BALL !== TOTAL || BAT - BALL !== DIFF) throw new Error('answer check failed');
const WRONG = TOTAL - DIFF;                       // the intuitive 10
const money = c => c >= 100 ? `$${(c / 100).toFixed(2)}` : `${c}¢`;

// ——— timeline from the real voice lengths ———
const order = [['b1', .5], ['b2', .35], ['b3', .3], ['CD', .2], ['b4', .2], ['b5', .4], ['b6', .4], ['b7', .4], ['b8', .3], ['b9', .4]];
const VO = {}; let t = 0, CD0 = 0;
for (const [id, gap] of order) { t += gap; if (id === 'CD') { CD0 = t; t += 3.0; continue; } VO[id] = t; t += dur[id]; }
const DUR = +(t + 1.4).toFixed(2), END = (id) => VO[id] + dur[id];
const T_CTA = VO.b8;
const SUBS = makeSubs(lines, dur, VO, true);

// ——— drawing helpers (chalk) ———
function chalkLine(pts, w = 9, col = C.chalk, k = 1) {   // k: 0..1 draw-on progress
  const total = pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
  let left = total * clamp(k); g.save(); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(...pts[0]);
  for (let i = 1; i < pts.length && left > 0; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], d = Math.hypot(x1 - x0, y1 - y0), u = Math.min(1, left / d); g.lineTo(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u); left -= d; }
  g.stroke(); g.restore();
}
function bat(x, y, s, k) {      // a baseball bat drawn as an outline, rotated
  g.save(); g.translate(x, y); g.rotate(-.55); g.scale(s, s);
  const P = [[-230, -14], [-60, -20], [150, -42], [215, -38], [232, 0], [215, 38], [150, 42], [-60, 20], [-230, 14], [-246, 26], [-262, 0], [-246, -26], [-230, -14]];
  chalkLine(P, 9, C.chalk, k); if (k > .95) { chalkLine([[-200, -12], [-200, 12]], 5, C.dim); chalkLine([[-170, -13], [-170, 13]], 5, C.dim); }
  g.restore();
}
function ball(x, y, r, k, col = C.chalk) {
  g.save(); g.strokeStyle = col; g.lineWidth = 9; g.beginPath(); g.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + 6.283 * clamp(k)); g.stroke();
  if (k > .9) { g.lineWidth = 5; g.strokeStyle = C.dim; g.beginPath(); g.arc(x - r * 1.35, y, r * .95, -.7, .7); g.stroke(); g.beginPath(); g.arc(x + r * 1.35, y, r * .95, Math.PI - .7, Math.PI + .7); g.stroke(); }
  g.restore();
}
function tag(x, y, label, s = 1, hi = false, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.font = `400 58px "${HEAD}"`; const w = g.measureText(label).width + 110;
  rr(g, -w / 2, -52, w, 104, 18); g.fillStyle = hi ? C.amber : C.chalk; g.fill();
  g.beginPath(); g.arc(-w / 2 + 30, 0, 10, 0, 7); g.fillStyle = C.b1; g.fill();
  text(g, label, 18, 4, 58, C.ink, HEAD); g.restore();
}
function board() {
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, C.b1); gr.addColorStop(1, C.b0); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.save(); g.globalAlpha = .03; g.fillStyle = C.chalk;            // faint smudges so it reads as chalkboard
  for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse((i * 397) % W, 300 + (i * 271) % 1300, 260, 60, (i % 3) * .4, 0, 7); g.fill(); }
  g.restore();
  g.strokeStyle = C.faint; g.lineWidth = 2; for (let y = 470; y < 1460; y += 120) { g.beginPath(); g.moveTo(70, y); g.lineTo(1010, y); g.stroke(); }
}
function seriesTag(a = 1) {     // series label, visible from frame 1
  g.save(); g.globalAlpha = a; rr(g, 330, 118, 420, 76, 38); g.strokeStyle = C.amber; g.lineWidth = 4; g.stroke();
  text(g, 'BRAIN TEST #1', 540, 158, 40, C.amber, UI, { weight: 800 }); g.restore();
}
function equation(y, ballC, batC, hi, k, verdict) {   // "ball + bat = total"
  const a = eo(seg(k, 0, .4)), b = eo(seg(k, .25, .65)), c = eo(seg(k, .5, .9));
  g.save(); g.globalAlpha = a; text(g, money(ballC), 175, y, 80, hi ? C.amber : C.chalk, HEAD); text(g, '+', 330, y, 64, C.dim, HEAD); g.restore();
  g.save(); g.globalAlpha = b; text(g, money(batC), 520, y, 80, hi ? C.amber : C.chalk, HEAD); text(g, '=', 710, y, 64, C.dim, HEAD); g.restore();
  g.save(); g.globalAlpha = c; text(g, money(ballC + batC), 885, y, 80, hi ? C.amber : C.chalk, HEAD); g.restore();
  text(g, 'ball', 175, y + 80, 40, C.dim, UI, { weight: 500 }); text(g, 'bat', 520, y + 80, 40, C.dim, UI, { weight: 500 }); text(g, 'total', 885, y + 80, 40, C.dim, UI, { weight: 500 });
  if (verdict && k > .95) {
    const v = back(seg(k, .95, 1.3));
    g.save(); g.translate(885, y - 110); g.scale(v, v); text(g, verdict, 0, 0, 52, verdict === 'TOO MUCH' ? C.chalk : C.amber, UI, { weight: 800 }); g.restore();
    if (verdict === 'TOO MUCH') { g.strokeStyle = C.chalk; g.lineWidth = 8; g.beginPath(); g.moveTo(780, y + 10); g.lineTo(990, y - 10); g.stroke(); }
  }
}

function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); board();
  const S = subAt(SUBS, t);
  if (t < VO.b4) {                                  // —— the puzzle ——
    seriesTag();
    const k1 = 1, k2 = 1;
    if (t < VO.b3) text(g, 'YOU GET 3 SECONDS', 540, 330, 56, C.chalk, BODY, { weight: 700 });
    bat(400, 720, 1.25, k1); ball(800, 860, 72, k2);
    tag(540, 1130, `${money(TOTAL)} total`, t < .05 ? 1 : back(seg(t, 0, .3)));
    if (t > VO.b2) { const k = back(seg(t, VO.b2 + .1, VO.b2 + .45)); g.save(); g.translate(540, 1290); g.scale(k, k); text(g, 'BAT = BALL + $1.00', 0, 0, 72, C.chalk, BODY, { weight: 700 }); g.restore(); }
    if (t > VO.b3) { const k = back(seg(t, VO.b3, VO.b3 + .35)); tag(800, 700, 'BALL = ?', k * .9, true, -.08); }
    if (t > CD0 && t < CD0 + 3) {
      const n = 3 - Math.floor(t - CD0), lt = (t - CD0) % 1;
      g.save(); g.fillStyle = 'rgba(17,24,26,.55)'; g.fillRect(0, 0, W, H); g.restore();
      text(g, 'TYPE YOUR ANSWER', 540, 400, 64, C.chalk, UI, { weight: 800 });
      g.save(); g.globalAlpha = 1 - seg(lt, .8, 1); g.translate(540, 930); const s = back(seg(lt, 0, .25)); g.scale(s, s); text(g, String(n), 0, 0, 380, C.amber, HEAD); g.restore();
      rr(g, 240, 1180, 600, 14, 7); g.fillStyle = C.faint; g.fill(); rr(g, 240, 1180, 600 * (1 - seg(t, CD0, CD0 + 3)), 14, 7); g.fillStyle = C.amber; g.fill();
    }
  } else if (t < VO.b6) {                           // —— the tempting wrong answer, then checking it ——
    seriesTag(.6);
    const k = back(seg(t, VO.b4, VO.b4 + .35)); g.save(); g.translate(540, 520); g.scale(k, k); text(g, `${money(WRONG)} ?`, 0, 0, 200, C.chalk, HEAD); g.restore();
    text(g, 'the answer most people give', 540, 660, 46, C.dim, UI, { weight: 500 });
    if (t > VO.b5) equation(1000, WRONG, WRONG + DIFF, false, seg(t, VO.b5 + .2, VO.b5 + 3.4), 'TOO MUCH');
  } else if (t < VO.b7) {                           // —— the reveal ——
    seriesTag(.6);
    const k = back(seg(t, VO.b6, VO.b6 + .4)); g.save(); g.translate(540, 520); g.scale(k, k); text(g, money(BALL), 0, 0, 250, C.amber, HEAD); g.restore();
    text(g, 'the ball', 540, 690, 50, C.dim, UI, { weight: 500 });
    ball(540, 860, 40 + 4 * Math.sin(t * 3), 1, C.amber);
    equation(1130, BALL, BAT, true, seg(t, VO.b6 + 1.0, VO.b6 + 3.6), '✓ $1.10');
  } else if (t < T_CTA) {                           // —— why: fast vs slow thinking ——
    text(g, 'WHY YOU FELL FOR IT', 540, 330, 66, C.chalk, BODY, { weight: 700 });
    const a = back(seg(t, VO.b7 + 2.4, VO.b7 + 2.8)), b = back(seg(t, VO.b7 + 4.2, VO.b7 + 4.6));
    g.save(); g.translate(300, 820); g.scale(a, a); rr(g, -200, -230, 400, 460, 36); g.strokeStyle = C.chalk; g.lineWidth = 6; g.stroke();
    text(g, 'FAST', 0, -140, 64, C.chalk, BODY, { weight: 700 }); text(g, 'brain', 0, -80, 40, C.dim, UI, { weight: 500 }); text(g, money(WRONG), 0, 60, 150, C.chalk, HEAD); text(g, '0.1 s', 0, 170, 40, C.dim, UI, { weight: 500 }); g.restore();
    g.save(); g.translate(780, 820); g.scale(b, b); rr(g, -200, -230, 400, 460, 36); g.strokeStyle = C.amber; g.lineWidth = 6; g.stroke();
    text(g, 'SLOW', 0, -140, 64, C.amber, BODY, { weight: 700 }); text(g, 'brain', 0, -80, 40, C.dim, UI, { weight: 500 }); text(g, money(BALL), 0, 60, 150, C.amber, HEAD); text(g, 'checks', 0, 170, 40, C.dim, UI, { weight: 500 }); g.restore();
    if (t > VO.b7 + .2) text(g, 'Shane Frederick · Cognitive Reflection Test · 2005', 540, 1180, 34, C.dim, UI, { weight: 500 });
  } else {                                          // —— subscribe, then the question that loops back to the start ——
    seriesTag();
    bat(400, 720, 1.25, 1); ball(800, 860, 72, 1);
    g.save(); g.fillStyle = 'rgba(17,24,26,.55)'; g.fillRect(0, 0, W, H); g.restore();
    if (t >= VO.b9) { const k = back(seg(t, VO.b9, VO.b9 + .35)); g.save(); g.translate(540, 400); g.scale(k, k); text(g, 'WHAT DID YOU', 0, -60, 84, C.chalk, BODY, { weight: 700 }); text(g, 'TYPE FIRST?', 0, 40, 84, C.amber, BODY, { weight: 700 }); g.restore(); }
    else text(g, 'NEXT: BRAIN TEST #2', 540, 400, 60, C.chalk, BODY, { weight: 700 });
    subscribeCTA(g, t, T_CTA, { accent: C.amber, font: HEAD, y: 1150 });
  }
  if (S) {                                          // captions, inside the safe area
    g.save(); g.font = `800 58px ${UI}`; const w = g.measureText(S.text).width + 64; g.restore();
    rr(g, 540 - w / 2, 1392, w, 92, 22); g.fillStyle = 'rgba(17,24,26,.86)'; g.fill();
    const words = S.text.split(' '); const hot = /\$|¢|CENTS|FIVE|TEN|1\.10|1\.05|1\.20/;
    g.save(); g.font = `800 58px ${UI}`; let x = 540 - (g.measureText(S.text).width) / 2; g.restore();
    for (const wd of words) { g.save(); g.font = `800 58px ${UI}`; const ww = g.measureText(wd + ' ').width; g.restore(); text(g, wd, x, 1440, 58, hot.test(wd) ? C.amber : C.chalk, UI, { weight: 800, align: 'left' }); x += ww; }
  }
}
const EV = Object.entries(VO).map(([id, t]) => ({ type: 'vo', id, t }));
for (let k = 0; k < 3; k++) EV.push({ type: 'tick', t: CD0 + k });
EV.push({ type: 'chalk', t: .1 }, { type: 'chalk', t: .6 }, { type: 'pop', t: VO.b3 }, { type: 'thud', t: VO.b4 }, { type: 'scratch', t: VO.b5 + 3.4 },
  { type: 'reveal', t: VO.b6 }, { type: 'pop', t: VO.b7 + 2.4 }, { type: 'pop', t: VO.b7 + 4.2 }, { type: 'pop', t: T_CTA }, { type: 'softtick', t: T_CTA + .75 }, { type: 'pop', t: VO.b9 });
window.META = { DUR, T_CTA, answer: BALL, VO, CD0 };
expose({ render, DUR, EV, SUBS, box: [60, 1392, 1020, 1484] });
