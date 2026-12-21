// Shared plumbing for the brain-challenge Shorts (1080×1920 Canvas 2D). Content, look and story live in each video.
export const W = 1080, H = 1920;
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export const eo = x => 1 - Math.pow(1 - x, 3);
export const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
export const back = x => { const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
export const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

export async function boot(fonts) {
  const cv = document.getElementById('gl'), g = cv.getContext('2d');
  await Promise.all(fonts.map(f => document.fonts.load(f)));
  const lines = await (await fetch('lines.json')).json(), dur = await (await fetch('voices/dur.json')).json();
  return { g, lines, dur };
}
export function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
export function text(g, s, x, y, size, col, font, o = {}) {
  g.save(); g.font = `${o.weight || 400} ${size}px "${font}"`; g.textAlign = o.align || 'center'; g.textBaseline = 'middle';
  if (o.shadow) { g.shadowColor = o.shadow; g.shadowBlur = o.blur || 30; }
  if (o.stroke) { g.lineJoin = 'round'; g.lineWidth = o.stroke; g.strokeStyle = o.strokeCol || '#000'; g.strokeText(s, x, y); }
  g.fillStyle = col; g.fillText(s, x, y); g.restore();
}
// captions: ≤3-word chunks timed by characters across each spoken line
export function makeSubs(lines, dur, VO, upper = false) {
  const S = [];
  for (const l of lines) {
    if (VO[l.id] == null) continue;
    const words = (l.asr || l.text).split(' '), ch = []; let cur = [];
    for (const w of words) { cur.push(w); if (cur.length >= 3 || /[.,?!]$/.test(w) || cur.join(' ').length > 15) { ch.push(cur.join(' ')); cur = []; } }
    if (cur.length) ch.push(cur.join(' '));
    const tot = ch.reduce((a, c) => a + c.length + 4, 0); let t = VO[l.id];
    ch.forEach((c, i) => { const d = dur[l.id] * (c.length + 4) / tot; S.push({ t0: t, t1: i === ch.length - 1 ? VO[l.id] + dur[l.id] + .2 : t + d, text: upper ? c.toUpperCase() : c }); t += d; });
  }
  return S;
}
export const subAt = (S, t) => S.find(s => t >= s.t0 && t < s.t1);
// expose the page contract for the renderer
export function expose({ render, DUR, EV, SUBS, box = [80, 1660, 1000, 1780] }) {
  window.DUR = DUR; window.EV = EV.sort((a, b) => a.t - b.t); window.render = render;
  window.TEXTS = t => { const S = subAt(SUBS, t); return S ? [{ id: 'sub' + S.t0, text: S.text, x0: box[0], y0: box[1], x1: box[2], y1: box[3], pass: true }] : []; };
  render(parseFloat(new URLSearchParams(location.search).get('t') ?? '3')); window.READY = true;
}
