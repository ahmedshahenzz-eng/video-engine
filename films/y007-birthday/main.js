// y007 "Numbers Lie #1: the birthday paradox". Look: deep navy "data desk", paper-white figures, ONE accent (sea teal).
import { W, H, clamp, seg, eo, eio, back, hash, boot, rr, text, makeSubs, subAt, expose, subscribeCTA } from '../_kit/kit.js';
const { g, lines, dur } = await boot(['600 80px Oswald', '700 80px Oswald', '500 60px Inter', '800 60px Inter', '400 80px "Archivo Black"']);
const C = { b0: '#121a27', b1: '#1b2536', paper: '#e9e4d8', dim: 'rgba(233,228,216,.45)', faint: 'rgba(233,228,216,.09)', teal: '#43b3a4', ink: '#0d131d' };
const HEAD = 'Archivo Black', BODY = 'Oswald', UI = 'Inter';

// ——— the maths, computed ———
const P = n => { let q = 1; for (let i = 0; i < n; i++) q *= (365 - i) / 365; return 1 - q; };
const N50 = (() => { let n = 1; while (P(n) < .5) n++; return n; })();          // 23
const PAIRS = N50 * (N50 - 1) / 2;                                                // 253
const P23 = (P(N50) * 100).toFixed(1), P70 = (P(70) * 100).toFixed(1);           // 50.7, 99.9
if (N50 !== 23 || PAIRS !== 253 || P23 !== '50.7' || P70 !== '99.9') throw new Error('maths check failed');
const OPTS = [['A', 23], ['B', 183], ['C', 365]];

// ——— timeline from voice lengths ———
const order = [['n1', .4], ['n2', .3], ['CD', .2], ['n3', .2], ['n4', .4], ['n5', .4], ['n6', .4], ['n7', .3], ['n8', .4]];
const VO = {}; let t = 0, CD0 = 0;
for (const [id, gap] of order) { t += gap; if (id === 'CD') { CD0 = t; t += 3; continue; } VO[id] = t; t += dur[id]; }
const DUR = +(t + 1.4).toFixed(2), T_CTA = VO.n7;
const SUBS = makeSubs(lines, dur, VO, true);

// ——— 23 people in a loose crowd (fixed seed) ———
const PEOPLE = []; for (let i = 0; i < N50; i++) { const c = i % 5, r = Math.floor(i / 5); PEOPLE.push([170 + c * 185 + (hash(i) - .5) * 70 + (r % 2) * 40, 500 + r * 150 + (hash(i + 50) - .5) * 40]); }
function person(x, y, s, col, a = 1) {
  g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s); g.fillStyle = col;
  g.beginPath(); g.arc(0, -34, 20, 0, 7); g.fill(); rr(g, -26, -8, 52, 62, 20); g.fill(); g.restore();
}
function backdrop() {
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, C.b1); gr.addColorStop(1, C.b0); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.strokeStyle = C.faint; g.lineWidth = 1.5;
  for (let x = 60; x < W; x += 80) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
  for (let y = 40; y < H; y += 80) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
}
function seriesTag(a = 1) { g.save(); g.globalAlpha = a; rr(g, 320, 118, 440, 76, 38); g.strokeStyle = C.teal; g.lineWidth = 4; g.stroke(); text(g, 'NUMBERS LIE #1', 540, 158, 40, C.teal, UI, { weight: 800 }); g.restore(); }
function cake(x, y, s) {   // a simple birthday-cake icon, line style
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = C.paper; g.lineWidth = 7; g.lineJoin = 'round';
  rr(g, -80, -10, 160, 80, 10); g.stroke(); g.beginPath(); g.moveTo(-80, 20); g.quadraticCurveTo(-40, 40, 0, 20); g.quadraticCurveTo(40, 0, 80, 20); g.stroke();
  for (const cx of [-40, 0, 40]) { g.beginPath(); g.moveTo(cx, -10); g.lineTo(cx, -50); g.stroke(); g.fillStyle = C.teal; g.beginPath(); g.ellipse(cx, -64, 9, 14, 0, 0, 7); g.fill(); }
  g.restore();
}
function options(t, hiA) {
  OPTS.forEach(([L, n], i) => {
    const y = 1000 + i * 135, k = back(seg(t, VO.n2 + i * .9, VO.n2 + i * .9 + .3)); if (k <= 0) return;
    const on = hiA && i === 0, off = hiA && i > 0;
    g.save(); g.translate(540, y); g.scale(k, k); g.globalAlpha = off ? .3 : 1;
    rr(g, -330, -52, 660, 104, 24); g.fillStyle = on ? C.teal : 'rgba(233,228,216,.08)'; g.fill(); g.strokeStyle = on ? C.teal : C.dim; g.lineWidth = 3; g.stroke();
    text(g, L, -260, 4, 54, on ? C.ink : C.teal, HEAD); text(g, `${n} people`, 30, 4, 58, on ? C.ink : C.paper, BODY, { weight: 700 }); g.restore();
  });
}
function chart(t, t0) {   // probability curve n = 1..70
  const X0 = 150, X1 = 930, Y0 = 1220, Y1 = 640, x = n => X0 + (X1 - X0) * (n - 1) / 69, y = p => Y0 - (Y0 - Y1) * p;
  g.strokeStyle = C.dim; g.lineWidth = 3; g.beginPath(); g.moveTo(X0, Y1); g.lineTo(X0, Y0); g.lineTo(X1, Y0); g.stroke();
  for (const [p, l] of [[.5, '50%'], [1, '100%']]) { g.setLineDash([10, 12]); g.beginPath(); g.moveTo(X0, y(p)); g.lineTo(X1, y(p)); g.strokeStyle = C.faint; g.stroke(); g.setLineDash([]); text(g, l, X0 - 60, y(p), 32, C.dim, UI, { weight: 600 }); }
  text(g, 'people in the room', 540, Y0 + 60, 34, C.dim, UI, { weight: 500 });
  const k = eio(seg(t, t0, t0 + 3)), nMax = 1 + 69 * k;
  g.beginPath(); for (let n = 1; n <= nMax; n += .5) { const xx = x(n), yy = y(P(Math.floor(n))); n === 1 ? g.moveTo(xx, yy) : g.lineTo(xx, yy); }
  g.strokeStyle = C.paper; g.lineWidth = 7; g.stroke();
  const mark = (n, label, tt) => { if (t < tt) return; const s = back(seg(t, tt, tt + .3)); g.save(); g.translate(x(n), y(P(n))); g.scale(s, s); g.beginPath(); g.arc(0, 0, 16, 0, 7); g.fillStyle = C.teal; g.fill(); g.restore(); text(g, label, x(n) + (n > 60 ? -90 : 20), y(P(n)) - 60, 50, C.teal, HEAD, { align: n > 60 ? 'center' : 'left' }); };
  mark(23, `23 → ${P23}%`, t0 + 1.2); mark(70, `${P70}%`, VO.n6 + 3.6);
}

function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); backdrop();
  const S = subAt(SUBS, t);
  if (t < VO.n3) {                                    // —— question + options + countdown ——
    seriesTag(); cake(540, 330, 1);
    text(g, 'SAME BIRTHDAY?', 540, 520, 96, C.paper, BODY, { weight: 700 });
    text(g, 'how many people for a 50% chance', 540, 610, 44, C.dim, UI, { weight: 500 });
    if (t < CD0) for (let i = 0; i < 9; i++) person(220 + i * 80, 800, .9, C.paper, .35 + .65 * eo(seg(t, i * .06, i * .06 + .3)));
    options(t, false);
    if (t > CD0) {
      const n = 3 - Math.floor(t - CD0), lt = (t - CD0) % 1;
      g.save(); g.globalAlpha = 1 - seg(lt, .8, 1); const s = back(seg(lt, 0, .25)); g.translate(540, 810); g.scale(s, s); text(g, String(Math.max(1, n)), 0, 0, 200, C.teal, HEAD); g.restore();
    }
  } else if (t < VO.n4) {                             // —— reveal ——
    seriesTag(.6);
    const k = back(seg(t, VO.n3, VO.n3 + .4)); g.save(); g.translate(540, 470); g.scale(k, k); text(g, '23', 0, 0, 300, C.teal, HEAD); g.restore();
    text(g, 'PEOPLE IS ENOUGH', 540, 680, 66, C.paper, BODY, { weight: 700 });
    options(t, true);
  } else if (t < VO.n6) {                             // —— why: you vs everyone, then every pair ——
    seriesTag(.6);
    const pairsPhase = t >= VO.n5;
    text(g, pairsPhase ? 'EVERY PAIR COUNTS' : 'WHAT YOUR GUT COUNTS', 540, 330, 66, C.paper, BODY, { weight: 700 });
    const me = PEOPLE[11];
    if (!pairsPhase) {
      const k = seg(t, VO.n4 + .6, VO.n4 + 3.0);
      PEOPLE.forEach((p, i) => { if (i === 11 || hash(i + 9) > k * 1.05) return; g.strokeStyle = C.dim; g.lineWidth = 3; g.beginPath(); g.moveTo(...me); g.lineTo(...p); g.stroke(); });
      text(g, `${Math.round(22 * k)} comparisons`, 540, 1290, 60, C.paper, HEAD);
    } else {
      const k = seg(t, VO.n5 + .4, VO.n5 + 4.6); let drawn = 0;
      for (let i = 0; i < N50; i++) for (let j = i + 1; j < N50; j++) { if (hash(i * 31 + j) > k) continue; drawn++; g.strokeStyle = 'rgba(67,179,164,.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(...PEOPLE[i]); g.lineTo(...PEOPLE[j]); g.stroke(); }
      const shown = k >= 1 ? PAIRS : Math.min(PAIRS, drawn);
      text(g, `${shown} pairs`, 540, 1290, 80, C.teal, HEAD);
    }
    PEOPLE.forEach((p, i) => person(p[0], p[1] + 20, .9, i === 11 && !pairsPhase ? C.teal : C.paper));
  } else if (t < T_CTA) {                             // —— the curve + source ——
    seriesTag(.6);
    text(g, 'CHANCE OF A SHARED BIRTHDAY', 540, 380, 56, C.paper, BODY, { weight: 700 });
    chart(t, VO.n6);
    text(g, 'Source: W. Feller, An Introduction to Probability Theory (1968)', 540, 1380 - 60, 30, C.dim, UI, { weight: 500 });
  } else {                                            // —— subscribe, then back to the question (loop) ——
    seriesTag(); cake(540, 330, 1);
    if (t >= VO.n8) { const k = back(seg(t, VO.n8, VO.n8 + .35)); g.save(); g.translate(540, 560); g.scale(k, k); text(g, 'WHICH NUMBER', 0, -55, 88, C.paper, BODY, { weight: 700 }); text(g, 'DID YOU PICK?', 0, 45, 88, C.teal, BODY, { weight: 700 }); g.restore(); }
    else text(g, 'NEXT: NUMBERS LIE #2', 540, 560, 64, C.paper, BODY, { weight: 700 });
    for (let i = 0; i < 9; i++) person(220 + i * 80, 800, .9, C.paper, .5);
    subscribeCTA(g, t, T_CTA, { accent: C.teal, font: HEAD, y: 1060 });
  }
  if (S) {
    g.save(); g.font = `800 56px ${UI}`; const tw = g.measureText(S.text).width; g.restore(); const w = tw + 64;
    rr(g, 540 - w / 2, 1392, w, 92, 22); g.fillStyle = 'rgba(13,19,29,.88)'; g.fill();
    let x = 540 - tw / 2; const hot = /^\d|%|PAIRS|23/;
    for (const wd of S.text.split(' ')) { g.save(); g.font = `800 56px ${UI}`; const ww = g.measureText(wd + ' ').width; g.restore(); text(g, wd, x, 1440, 56, hot.test(wd) ? C.teal : C.paper, UI, { weight: 800, align: 'left' }); x += ww; }
  }
}
const EV = Object.entries(VO).map(([id, t]) => ({ type: 'vo', id, t }));
for (let k = 0; k < 3; k++) EV.push({ type: 'tick', t: CD0 + k });
for (let i = 0; i < 3; i++) EV.push({ type: 'pop', t: VO.n2 + i * .9 });
EV.push({ type: 'reveal', t: VO.n3 }, { type: 'web', t: VO.n4 + .6 }, { type: 'web', t: VO.n5 + .4 }, { type: 'sweep', t: VO.n6 }, { type: 'pop', t: VO.n6 + 1.2 }, { type: 'pop', t: VO.n6 + 3.6 }, { type: 'pop', t: T_CTA }, { type: 'softtick', t: T_CTA + .75 }, { type: 'pop', t: VO.n8 });
window.META = { DUR, T_CTA, answer: N50, P23, P70 };
expose({ render, DUR, EV, SUBS, box: [60, 1392, 1020, 1484] });
