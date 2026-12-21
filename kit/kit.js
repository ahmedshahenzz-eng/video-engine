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

// Subscribe call-to-action: a dark pill button with the channel's single accent, a tap, then "SUBSCRIBED ✓" with a bell.
// Show it ONCE per Short, right after the reveal/payoff (never in the first 3 s), for ~2.2 s. Long videos: at ~30% and in the outro.
// Keep it inside the safe area: centre x, y between 520 and 1250 (YouTube's own buttons cover the bottom ~420 px and the right edge).
// Add a 'pop' (button in) and a soft 'tick' (tap) to EV at t0 and t0 + 0.75 in the film's events.
export function subscribeCTA(g, t, t0, o = {}) {
  const dur = o.dur ?? 2.2, k = (t - t0) / dur;
  if (k < 0 || k > 1) return;
  const x = o.x ?? W / 2, y = o.y ?? 1080, font = o.font ?? 'Lilita One', accent = o.accent ?? '#e23b2e';
  const inn = eo(seg(t, t0, t0 + .25)), out = 1 - seg(t, t0 + dur - .25, t0 + dur);
  const tap = t0 + .75, pressed = t >= tap, press = Math.sin(Math.PI * seg(t, tap - .08, tap + .14));
  const s = (0.6 + 0.4 * back(clamp(inn))) * (1 - .06 * press), a = clamp(inn) * out;
  const label = (pressed ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'), bh = 120, fs = o.size ?? 54;
  g.save(); g.font = `400 ${fs}px "${font}"`; const tw = g.measureText(label).width; g.restore();
  const bw = tw + 190;
  g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s);
  g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 30; g.shadowOffsetY = 10;
  rr(g, -bw / 2, -bh / 2, bw, bh, bh / 2); g.fillStyle = pressed ? '#2b2f36' : accent; g.fill();
  g.shadowColor = 'transparent'; g.lineWidth = 4; g.strokeStyle = 'rgba(255,255,255,.18)'; g.stroke();
  text(g, label, 40, 4, fs, '#f4f1ea', font);
  // bell
  const bx = -bw / 2 + 62, ring = pressed ? Math.sin((t - tap) * 28) * .35 * (1 - seg(t, tap, tap + .6)) : 0;
  g.save(); g.translate(bx, -4); g.rotate(ring); g.fillStyle = '#f4f1ea';
  g.beginPath(); g.moveTo(-22, 18); g.quadraticCurveTo(-20, -26, 0, -28); g.quadraticCurveTo(20, -26, 22, 18); g.closePath(); g.fill();
  g.beginPath(); g.arc(0, 24, 7, 0, Math.PI * 2); g.fill(); g.restore();
  // pointer that taps it
  const hx = 150, hy = 70 + 60 * (1 - eo(seg(t, t0 + .2, tap))) - 14 * press;
  if (t < tap + .6) {
    g.globalAlpha = a * (1 - seg(t, tap + .3, tap + .6));
    g.beginPath(); g.arc(hx, hy, 26, 0, Math.PI * 2); g.fillStyle = 'rgba(244,241,234,.92)'; g.fill();
    g.beginPath(); g.arc(hx, hy, 34 + 40 * seg(t, tap, tap + .4), 0, Math.PI * 2); g.lineWidth = 5;
    g.strokeStyle = `rgba(244,241,234,${.6 * (1 - seg(t, tap, tap + .4)) * (pressed ? 1 : 0)})`; g.stroke();
  }
  g.restore();
}
