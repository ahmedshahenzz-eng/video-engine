// Video 3: "Which square is darker?" — lightness constancy (an original checker-shadow scene). A and B are the SAME pixel value.
import { W, H, seg, eo, eio, back, boot, rr, text, makeSubs, subAt, expose } from '../_kit/kit.js';
const { g, lines, dur } = await boot(['400 80px "Lilita One"']);
const F = 'Lilita One';
const VO = { g1: .4, g2: 4.4, g3: 10.9, g4: 13.7, g5: 17.6, g6: 20.3, g7: 26.0, g8: 33.9, g9: 38.5 };
const DUR = 43.0, SUBS = makeSubs(lines, dur, VO, true);
const SAME = 104;                                   // the shared gray (A = dark tile in light, B = light tile in shadow)
const LIGHT = 200, DARK = SAME, SH = SAME / LIGHT;  // shadow factor chosen so light×shadow = SAME exactly
const C = { bg0: '#2b1d52', bg1: '#120c2a', gold: '#ffc94a', teal: '#2ad4c0', pink: '#ff5d8f', ink: '#ffffff', navy: '#120c2a' };

// board in isometric view: tile (i,j), 6×6
const N = 6, SX = 82, SY = 50, CX = 540, CY = 640;
const P = (u, v) => [CX + (u - v) * SX, CY + (u + v) * SY];
const CYL = [2.6, .25];                             // cylinder base (board units)
const A = [0, 1], B = [2, 2];                       // A: dark tile in light;  B: light tile in shadow
const tileGray = (i, j) => (i + j) % 2 === 0 ? LIGHT : DARK;
// soft shadow, painted once: a band from the cylinder toward the viewer, blurred, multiplied over the board
const SHC = document.createElement('canvas'); SHC.width = W; SHC.height = H;
{
  const s = SHC.getContext('2d'); s.fillStyle = '#fff'; s.fillRect(0, 0, W, H);
  const band = [[CYL[0] - .85, CYL[1]], [CYL[0] + .85, CYL[1]], [CYL[0] + 1.15, 4.3], [CYL[0] + .6, 4.95], [CYL[0] - .6, 4.95], [CYL[0] - 1.15, 4.3]];
  s.filter = 'blur(16px)'; s.beginPath(); band.forEach((p, i) => s[i ? 'lineTo' : 'moveTo'](...P(...p))); s.closePath();
  const k = Math.round(255 * SH); s.fillStyle = `rgb(${k},${k},${k})`; s.fill(); s.filter = 'none';
}
const gray = v => `rgb(${v},${v},${v})`;
const tilePoly = (i, j) => [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)];
const center = (i, j) => P(i + .5, j + .5);
function poly(pts) { g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) g.lineTo(...p); g.closePath(); }

function board() {
  // body / sides
  const L = P(0, N), R = P(N, 0), Bm = P(N, N);
  poly([L, Bm, [Bm[0], Bm[1] + 46], [L[0], L[1] + 46]]); g.fillStyle = '#5a4a7a'; g.fill();
  poly([Bm, R, [R[0], R[1] + 46], [Bm[0], Bm[1] + 46]]); g.fillStyle = '#3d3060'; g.fill();
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { poly(tilePoly(i, j)); g.fillStyle = gray(tileGray(i, j)); g.fill(); }
  // shadow over the tiles only
  g.save(); poly([P(0, 0), P(N, 0), P(N, N), P(0, N)]); g.clip(); g.globalCompositeOperation = 'multiply'; g.drawImage(SHC, 0, 0); g.restore();
  // A and B: repainted flat with the identical value (B sits in the shadow's core anyway)
  for (const tl of [A, B]) { poly(tilePoly(...tl)); g.fillStyle = gray(SAME); g.fill(); }
}
function cylinder() {
  const [bx, by] = P(...CYL), r = 62, h = 230;
  const gr = g.createLinearGradient(bx - r, 0, bx + r, 0); gr.addColorStop(0, '#0f8f80'); gr.addColorStop(.6, '#2ad4c0'); gr.addColorStop(1, '#8af5e8');
  g.beginPath(); g.ellipse(bx, by, r, r * .6, 0, 0, Math.PI); g.lineTo(bx - r, by - h); g.ellipse(bx, by - h, r, r * .6, 0, Math.PI, 0, true); g.closePath(); g.fillStyle = gr; g.fill();
  g.beginPath(); g.ellipse(bx, by - h, r, r * .6, 0, 0, Math.PI * 2); g.fillStyle = '#9ff8ee'; g.fill();
}
function badge(l, i, j, k, dx, dy) {   // floating label with a pointer, never drawn ON the tile
  if (k <= 0) return; const [x, y] = center(i, j), bx = x + dx, by = y + dy;
  g.save(); g.globalAlpha = Math.min(1, k); g.strokeStyle = C.ink; g.lineWidth = 5; g.beginPath(); g.moveTo(bx, by); g.lineTo(x + dx * .12, y + dy * .12); g.stroke(); g.restore();
  g.save(); g.translate(bx, by); g.scale(k, k); g.beginPath(); g.arc(0, 0, 54, 0, Math.PI * 2); g.fillStyle = C.gold; g.fill(); g.lineWidth = 6; g.strokeStyle = C.navy; g.stroke(); text(g, l, 0, 6, 72, C.navy, F); g.restore();
}

function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0);
  const bg = g.createRadialGradient(540, 760, 100, 540, 900, 1300); bg.addColorStop(0, C.bg0); bg.addColorStop(1, C.bg1); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  // table spot (drawn under the board only, never over tiles)
  g.save(); g.globalAlpha = .35; const sp = g.createRadialGradient(540, 900, 50, 540, 900, 700); sp.addColorStop(0, '#6a5aa6'); sp.addColorStop(1, 'rgba(106,90,166,0)'); g.fillStyle = sp; g.fillRect(0, 300, W, 1300); g.restore();
  // headline
  const head = t < 10.8 ? ['WHICH SQUARE', 'IS DARKER?'] : t < 25.9 ? ['LOOK AGAIN', ''] : t < 38.4 ? ['WHY?', ''] : ['', ''];
  if (head[0]) { const k = back(seg(t, .2, .55)); g.save(); g.translate(540, 190); g.scale(k, k); text(g, head[0], 0, -10, 96, C.ink, F, { stroke: 14, strokeCol: C.navy }); if (head[1]) text(g, head[1], 0, 90, 116, C.gold, F, { stroke: 16, strokeCol: C.navy }); g.restore(); }

  const sceneOn = t < 25.9 || t >= 38.4;
  if (sceneOn) { board(); cylinder(); }
  // labels
  if (sceneOn) { badge('A', ...A, back(seg(t, 1.2, 1.5)), -120, -190); badge('B', ...B, back(seg(t, 1.6, 1.9)), -250, 170); }
  // the strip of the same gray joining A and B (g4)
  if (t >= 14.8 && t < 25.9) {
    const [ax, ay] = center(...A), [bx, by] = center(...B), u = eio(seg(t, 14.8, 16.2));
    const ex = ax + (bx - ax) * u, ey = ay + (by - ay) * u, nx = -(by - ay), ny = bx - ax, nl = Math.hypot(nx, ny), w = 26;
    poly([[ax + nx / nl * w, ay + ny / nl * w], [ex + nx / nl * w, ey + ny / nl * w], [ex - nx / nl * w, ey - ny / nl * w], [ax - nx / nl * w, ay - ny / nl * w]]);
    g.fillStyle = gray(SAME); g.fill();
  }
  // hide everything else (g5) — then bring it back with the shadow drawn out (g6)
  if (t >= 18.0 && t < 25.9) {
    const k = seg(t, 18.0, 18.5) * (1 - seg(t, 21.0, 21.6));
    g.save(); g.globalAlpha = k * .96; g.fillStyle = C.navy;
    g.beginPath(); g.rect(0, 300, W, 1300);
    for (const tl of [A, B]) { const p = tilePoly(...tl); g.moveTo(...p[0]); for (const q of p.slice(1).reverse()) g.lineTo(...q); g.closePath(); }
    const [ax, ay] = center(...A), [bx, by] = center(...B), nx = -(by - ay), ny = bx - ax, nl = Math.hypot(nx, ny), w = 26;
    g.moveTo(ax + nx / nl * w, ay + ny / nl * w); g.lineTo(ax - nx / nl * w, ay - ny / nl * w); g.lineTo(bx - nx / nl * w, by - ny / nl * w); g.lineTo(bx + nx / nl * w, by + ny / nl * w); g.closePath();
    g.fill('evenodd'); g.restore();
    if (t > 18.6 && t < 21.2) text(g, 'SAME GRAY', 540, 1340, 110, C.gold, F, { stroke: 14, strokeCol: C.navy });
  }
  if (t >= 21.6 && t < 25.9) {   // annotate the shadow and the brain's correction
    const k = seg(t, 21.6, 22.0);
    g.save(); g.globalAlpha = k; g.setLineDash([14, 12]); g.lineWidth = 6; g.strokeStyle = C.pink;
    const s0 = P(CYL[0] - .9, CYL[1]), s1 = P(CYL[0] - 1.2, 4.9), s2 = P(CYL[0] + 1.2, 4.9), s3 = P(CYL[0] + .9, CYL[1]);
    poly([s0, s1, s2, s3]); g.stroke(); g.restore();
    text(g, 'SHADOW', P(2.6, 5.2)[0], P(2.6, 5.2)[1] + 80, 64, C.pink, F, { stroke: 10, strokeCol: C.navy });
    if (t > 23.0) { const [bx, by] = center(...B); g.save(); g.globalAlpha = seg(t, 23.0, 23.3); text(g, '+ BRAIN BOOST', bx + 230, by + 170, 58, C.teal, F, { stroke: 10, strokeCol: C.navy }); g.restore(); }
  }
  // countdown
  if (t >= 7.9 && t < 10.6) { const n = 3 - Math.floor((t - 7.9) / .9), lt = ((t - 7.9) % .9) / .9; g.save(); g.globalAlpha = 1 - seg(lt, .75, 1); text(g, String(n), 540, 1360, 260 * back(seg(lt, 0, .3)), C.gold, F, { stroke: 20, strokeCol: C.navy }); g.restore(); text(g, 'COMMENT  A  OR  B', 540, 1560, 56, C.ink, F, { stroke: 10, strokeCol: C.navy }); }
  // the answer stamp (g3)
  if (t >= 10.9 && t < 13.6) { const k = back(seg(t, 11.3, 11.6)); g.save(); g.translate(540, 1370); g.rotate(-.06); g.scale(k, k); rr(g, -400, -95, 800, 190, 30); g.fillStyle = C.pink; g.fill(); g.lineWidth = 8; g.strokeStyle = C.navy; g.stroke(); text(g, 'EXACTLY THE SAME', 0, 6, 84, C.ink, F); g.restore(); }
  // explanation cards
  if (t >= 25.9 && t < 38.4) {
    const k = back(seg(t, 26.1, 26.5));
    g.save(); g.translate(540, 640); g.scale(k, k); text(g, 'CHECKER', 0, -70, 150, C.ink, F, { stroke: 16, strokeCol: C.navy }); text(g, 'SHADOW', 0, 70, 150, C.gold, F, { stroke: 16, strokeCol: C.navy }); text(g, 'ILLUSION', 0, 200, 110, C.teal, F, { stroke: 14, strokeCol: C.navy }); g.restore();
    if (t > 28.0) text(g, 'Edward H. Adelson · MIT · 1995', 540, 960, 50, C.ink, F);
    if (t >= 33.9) {   // "your eyes guess": eye + question mark
      const kk = back(seg(t, 34.0, 34.4)); g.save(); g.translate(540, 1240); g.scale(kk, kk);
      g.beginPath(); g.moveTo(-230, 0); g.quadraticCurveTo(0, -170, 230, 0); g.quadraticCurveTo(0, 170, -230, 0); g.fillStyle = C.ink; g.fill(); g.lineWidth = 10; g.strokeStyle = C.navy; g.stroke();
      g.beginPath(); g.arc(0, 0, 80, 0, Math.PI * 2); g.fillStyle = C.teal; g.fill(); g.beginPath(); g.arc(0, 0, 36, 0, Math.PI * 2); g.fillStyle = C.navy; g.fill(); g.beginPath(); g.arc(-22, -24, 14, 0, Math.PI * 2); g.fillStyle = C.ink; g.fill();
      g.restore(); text(g, 'GUESSES, NOT MEASURES', 540, 1460, 62, C.gold, F, { stroke: 10, strokeCol: C.navy });
    }
  }
  if (t >= 38.4) { const k = back(seg(t, 38.6, 39.0)); g.save(); g.translate(540, 1380); g.scale(k, k); rr(g, -440, -120, 880, 240, 40); g.fillStyle = C.gold; g.fill(); g.lineWidth = 8; g.strokeStyle = C.navy; g.stroke(); text(g, 'DID A LOOK DARKER?', 0, -30, 76, C.navy, F); text(g, 'be honest in the comments', 0, 55, 46, C.navy, F); g.restore(); }
  // captions
  const S = subAt(SUBS, t);
  if (S && !(t >= 7.9 && t < 10.6)) text(g, S.text, 540, 1730, 72, C.ink, F, { stroke: 14, strokeCol: C.navy });
}
window.SAMPLE = { A: center(...A), B: center(...B), SAME };   // for the pixel check

const EV = Object.entries(VO).map(([id, t]) => ({ type: 'vo', id, t }));
for (const [t, type] of [[.2, 'pop'], [1.2, 'pop'], [1.6, 'pop'], [7.9, 'tick'], [8.8, 'tick'], [9.7, 'tick'], [11.3, 'stamp'], [14.8, 'slide'], [18.0, 'whoosh'], [21.6, 'pop'], [23.0, 'pop'], [26.1, 'reveal'], [34.0, 'pop'], [38.6, 'pop']]) EV.push({ type, t });
expose({ render, DUR, EV, SUBS, box: [60, 1680, 1020, 1790] });
