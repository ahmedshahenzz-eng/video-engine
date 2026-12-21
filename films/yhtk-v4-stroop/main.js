// Video 4: "Say the color, not the word" — the Stroop effect. Dark neon speed run.
import { W, H, seg, eo, back, hash, boot, rr, text, makeSubs, subAt, expose } from '../_kit/kit.js';
const { g, lines, dur } = await boot(['900 80px Orbitron', '700 80px Orbitron']);
const F = 'Orbitron';
const VO = { s1: .4, s2: 4.4, s3: 12.3, s4: 20.4, s5: 31.2, s6: 39.1, s7: 47.0 };
const DUR = 52.5, SUBS = makeSubs(lines, dur, VO, true);
const COL = { RED: '#ff3b3b', BLUE: '#3b8bff', GREEN: '#2fe36b', YELLOW: '#ffe23b', PURPLE: '#b45bff', ORANGE: '#ff9a2e' };
const NAMES = Object.keys(COL);
// three rounds: blocks, matching words, clashing words (each item: [word or null, ink])
const R1 = ['BLUE', 'RED', 'YELLOW', 'GREEN', 'PURPLE', 'ORANGE', 'RED', 'BLUE'].map(c => [null, c]);
const R2 = ['GREEN', 'ORANGE', 'BLUE', 'RED', 'YELLOW', 'PURPLE', 'GREEN', 'BLUE'].map(c => [c, c]);
const R3 = (() => { const out = []; let prev = ''; for (let i = 0; out.length < 12; i++) { const w = NAMES[Math.floor(hash(i * 3.7) * 6)], c = NAMES[Math.floor(hash(i * 9.1 + 2) * 6)]; if (w === c || c === prev || w === prev) continue; out.push([w, c]); prev = c; } return out; })();
const ROUNDS = [{ t0: 6.0, step: .75, items: R1, label: 'ROUND 1' }, { t0: 14.1, step: .75, items: R2, label: 'ROUND 2' }, { t0: 22.2, step: .7, items: R3, label: 'FINAL ROUND' }];
const BG = '#07060f';

function glowText(s, x, y, size, col, blur = 40, weight = 900) {
  text(g, s, x, y, size, col, F, { weight, shadow: col, blur });
  text(g, s, x, y, size, col, F, { weight });
}
function currentItem(t) {
  for (const R of ROUNDS) { const i = Math.floor((t - R.t0) / R.step); if (t >= R.t0 && i < R.items.length) return { R, i, lt: (t - R.t0 - i * R.step) / R.step }; }
  return null;
}
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = BG; g.fillRect(0, 0, W, H);
  // neon floor grid
  g.save(); g.strokeStyle = 'rgba(180,91,255,.16)'; g.lineWidth = 2;
  for (let k = 0; k < 16; k++) { const y = 1420 + Math.pow(k / 15, 1.8) * 500; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  for (let k = -10; k <= 10; k++) { g.beginPath(); g.moveTo(540 + k * 40, 1420); g.lineTo(540 + k * 260, H); g.stroke(); }
  g.restore();
  // intro title
  if (t < 5.9) {
    const k = back(seg(t, .2, .6)); g.save(); g.translate(540, 620); g.scale(k, k);
    glowText('SAY THE', 0, -170, 110, '#ffffff', 30); glowText('COLOR', 0, -20, 190, COL.YELLOW); glowText('NOT THE', 0, 140, 110, '#ffffff', 30); glowText('WORD', 0, 290, 190, COL.RED);
    g.restore();
    if (t > 1.6) { const kk = back(seg(t, 1.6, 1.9)); g.save(); g.translate(540, 1150); g.scale(kk, kk); glowText('BLUE', 0, 0, 170, COL.GREEN); g.restore(); text(g, 'say "GREEN"', 540, 1290, 52, '#ffffff', F, { weight: 700 }); }
  }
  // round labels
  for (const R of ROUNDS) if (t >= R.t0 - 1.7 && t < R.t0) { const k = back(seg(t, R.t0 - 1.7, R.t0 - 1.4)); g.save(); g.translate(540, 820); g.scale(k, k); glowText(R.label, 0, 0, 130, R.label === 'FINAL ROUND' ? COL.RED : '#ffffff', 30); g.restore(); }
  // the item
  const it = currentItem(t);
  if (it) {
    const [word, ink] = it.R.items[it.i], k = .9 + .1 * back(seg(it.lt, 0, .25)), col = COL[ink];
    g.save(); g.translate(540, 820); g.scale(k, k);
    if (!word) { rr(g, -300, -170, 600, 340, 60); g.shadowColor = col; g.shadowBlur = 60; g.fillStyle = col; g.fill(); }
    else glowText(word, 0, 0, word.length > 5 ? 190 : 230, col, 55);
    g.restore();
    // progress pips + beat ring
    const n = it.R.items.length;
    for (let i = 0; i < n; i++) { g.beginPath(); g.arc(540 + (i - (n - 1) / 2) * 56, 1160, 12, 0, Math.PI * 2); g.fillStyle = i < it.i ? 'rgba(255,255,255,.85)' : i === it.i ? col : 'rgba(255,255,255,.18)'; g.fill(); }
    text(g, it.R.label, 540, 300, 60, 'rgba(255,255,255,.7)', F, { weight: 700 });
    text(g, 'SAY THE COLOR', 540, 380, 44, COL.YELLOW, F, { weight: 700 });
  }
  // "STOP"
  if (t >= 30.6 && t < 31.2) glowText('STOP', 540, 820, 230, '#ffffff', 50);
  // explanation
  if (t >= 31.2 && t < 46.9) {
    const k = back(seg(t, 31.3, 31.7)); g.save(); g.translate(540, 420); g.scale(k, k);
    glowText('THE STROOP', 0, -60, 120, '#ffffff', 30); glowText('EFFECT', 0, 80, 170, COL.PURPLE); g.restore();
    if (t > 33.5) text(g, 'J. Ridley Stroop · 1935', 540, 640, 46, 'rgba(255,255,255,.75)', F, { weight: 700 });
    // two lanes racing: reading vs naming the colour
    if (t > 39.1) {
      const u = seg(t, 39.6, 42.0), v = seg(t, 40.4, 46.0);
      const lane = (label, y, p, col, note) => {
        text(g, label, 120, y - 70, 52, '#ffffff', F, { align: 'left', weight: 700 });
        rr(g, 120, y - 25, 840, 50, 25); g.fillStyle = 'rgba(255,255,255,.1)'; g.fill();
        rr(g, 120, y - 25, Math.max(50, 840 * p), 50, 25); g.shadowColor = col; g.fillStyle = col; g.fill();
        text(g, note, 960, y + 62, 40, col, F, { align: 'right', weight: 700 });
      };
      lane('READING', 900, u, COL.GREEN, 'AUTOMATIC'); lane('NAMING THE COLOR', 1160, v, COL.ORANGE, 'TAKES EFFORT');
    } else if (t > 34.0) { const kk = back(seg(t, 34.0, 34.4)); g.save(); g.translate(540, 1000); g.scale(kk, kk); glowText('RED', 0, 0, 230, COL.BLUE, 55); g.restore(); text(g, 'your brain reads "RED" first', 540, 1180, 46, '#ffffff', F, { weight: 700 }); }
  }
  // call to action
  if (t >= 46.9) {
    const k = back(seg(t, 47.1, 47.5)); g.save(); g.translate(540, 560); g.scale(k, k); glowText('DID YOU', 0, -80, 130, '#ffffff', 30); glowText('SLIP?', 0, 80, 190, COL.YELLOW); g.restore();
    [['MADE IT', COL.GREEN, 48.0], ['GLITCHED', COL.RED, 49.6]].forEach(([s, c, a], i) => { const kk = back(seg(t, a, a + .35)); if (kk <= 0) return; g.save(); g.translate(540, 980 + i * 260); g.scale(kk, kk); rr(g, -360, -95, 720, 190, 95); g.lineWidth = 8; g.strokeStyle = c; g.shadowColor = c; g.shadowBlur = 30; g.stroke(); text(g, s, 0, 6, 92, c, F, { weight: 900 }); g.restore(); });
    text(g, 'COMMENT ONE', 540, 1500, 56, '#ffffff', F, { weight: 700 });
  }
  const S = subAt(SUBS, t);
  if (S) { g.save(); g.font = '700 54px Orbitron'; const w = g.measureText(S.text).width + 70; g.restore(); rr(g, 540 - w / 2, 1735 - 48, w, 96, 48); g.fillStyle = 'rgba(255,255,255,.95)'; g.fill(); text(g, S.text, 540, 1738, 54, BG, F, { weight: 700 }); }
}
const EV = Object.entries(VO).map(([id, t]) => ({ type: 'vo', id, t }));
for (const R of ROUNDS) R.items.forEach((_, i) => EV.push({ type: 'item', t: +(R.t0 + i * R.step).toFixed(3), fin: R.label === 'FINAL ROUND' }));
for (const [t, type] of [[.2, 'pop'], [1.6, 'pop'], [4.3, 'whoosh'], [12.4, 'whoosh'], [20.5, 'whoosh'], [30.6, 'stop'], [31.3, 'reveal'], [39.6, 'riser'], [47.1, 'pop'], [48.0, 'pop'], [49.6, 'pop']]) EV.push({ type, t });
window.ROUNDS = ROUNDS;
expose({ render, DUR, EV, SUBS, box: [60, 1685, 1020, 1790] });
