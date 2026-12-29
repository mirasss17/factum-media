// base.js — shared helpers for the factum toon films (screen text, stickers, tags, subtitles, camera, backgrounds)
import { clamp, lerp, seg, ss, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, g, translate, rotate, scale, shape, fillOnly, stroke, rr, rect, reset, screenRect, ell, spline, dot } from './toon.js';
export const q = t => Math.floor(t * 12) / 12;
export const pop12 = (t, t0, d = .3) => t < t0 ? 0 : back(clamp((q(t) - t0) / d), 2.2);
export function cam(cx, cy, z, t = 0, shake = 0) { reset(); translate(W / 2, H / 2); if (shake) { const f = Math.floor(t * 24); translate((hash(f) - .5) * shake * 2, (hash(f + 77) - .5) * shake * 2); } scale(z); translate(-cx, -cy); }
export function T(str, x, y, { size = 60, font = 'Rubik', w = 900, fill = '#fff', line = INK, lw = 12, align = 'center', rot = 0, sc = 1, alpha = 1 } = {}) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = alpha; g.translate(x, y); if (rot) g.rotate(rot); if (sc !== 1) g.scale(sc, sc);
  g.font = `${w} ${size}px ${font}`; g.textAlign = align; g.textBaseline = 'middle';
  if (lw) { g.lineWidth = lw; g.lineJoin = 'round'; g.strokeStyle = line; g.strokeText(str, 0, 0); }
  g.fillStyle = fill; g.fillText(str, 0, 0); g.restore();
}
export function wrap(str, maxW, size, font = 'Rubik', w = 900) { g.font = `${w} ${size}px ${font}`; const out = []; let cur = ''; for (const wd of str.split(' ')) { const t = cur ? cur + ' ' + wd : wd; if (g.measureText(t).width > maxW && cur) { out.push(cur); cur = wd; } else cur = t; } if (cur) out.push(cur); return out; }
export function sticker(str, x, y, { size = 70, fill = '#fff', bg = '#d8402f', rot = -.06, sc = 1, font = 'Russo', w = 400, padX = 34, padY = 20 } = {}) {
  if (sc <= 0) return; g.font = `${w} ${size}px ${font}`; const tw = g.measureText(str).width;
  reset(); translate(x, y); rotate(rot); scale(sc); shape(rr(-tw / 2 - padX, -size / 2 - padY, tw + padX * 2, size + padY * 2, 22), { fill: bg, lw: 7 });
  T(str, x, y, { size, font, w, fill, lw: 0, rot, sc }); reset();
}
export function tag(str, t, t0, x = 70, y = 150, col = '#9ff7a4') {
  const n = Math.floor(clamp((t - t0) * 22, 0, str.length)); if (n <= 0) return;
  g.font = '700 46px PTMono'; const tw = g.measureText(str).width;
  reset(); shape(rr(x - 22, y - 42, tw + 44, 84, 14), { fill: '#141018', lw: 6 });
  T(str.slice(0, n) + (Math.floor(t * 4) % 2 && n < str.length ? '▌' : ''), x, y + 2, { size: 46, font: 'PTMono', w: 700, fill: col, lw: 0, align: 'left' }); reset();
}
export function subs(SUBS, t, y = 1730) {
  const s = SUBS.find(u => t >= u.t0 && t < u.t1); if (!s) return;
  const lines = wrap(s.text, 920, 58); const y0 = y - (lines.length - 1) * 36;
  g.font = '900 58px Rubik'; const bw = Math.max(...lines.map(l => g.measureText(l).width)) + 70; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(18,32,63,.82)'; g.beginPath(); g.roundRect(W / 2 - bw / 2, y0 - 56, bw, (lines.length - 1) * 72 + 112, 28); g.fill();
  lines.forEach((l, i) => T(l, W / 2, y0 + i * 72, { size: 58, lw: 9 }));
}
export function rays(cx, cy, n, cols, t) { reset(); for (let i = 0; i < n; i++) { const a0 = i / n * TAU + t * .15, a1 = a0 + TAU / n / 2; fillOnly([[cx, cy], [cx + Math.cos(a0) * 2600, cy + Math.sin(a0) * 2600], [cx + Math.cos(a1) * 2600, cy + Math.sin(a1) * 2600]], cols[i % cols.length], { boil: 0 }); } }
export function counter(t, t0, t1, v1, fmt) { const k = ss(clamp((t - t0) / Math.max(.3, t1 - t0))); return fmt(v1 * k, k); }
export const blinkAt = t => Math.floor(t * 12) % 40 === 0;
export function confetti(t, n = 26) { for (let i = 0; i < n; i++) { const ph = (t * .6 + hash(i * 2)) % 1; reset(); fillOnly(rect(80 + hash(i) * 920, -40 + ph * 1500, 18, 30), ['#ffd34d', '#d8402f', '#5b7cff', '#fff'][i % 4], { boil: 0 }); } }
