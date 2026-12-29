// Karaganda open-air rink: ~30,000 m² (≈ 4 football fields), ~3,000 m³ of well water (not drinking water), city preparing Guinness paperwork (claim not yet confirmed). Retro ski-poster toon (sunset peach/pink/violet, snow white, red) on lemo-opuscar. Generic characters, no logos/brands.
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { coder } from './chars.js';
import { q, pop12, cam, T, sticker, subs, rays, counter, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j];
const PEACH = '#ffc59a', PINK = '#f28fa6', VIOLET = '#6b4c9a', DEEP = '#2e2350', SNOW = '#fbf8ff', ICE = '#cfe9f7', ICE2 = '#a9d6ef', RED = '#d94a38', GRASS = '#4fae5b', WATER = '#4a9fe0', WATER2 = '#7cc0f0', SUN = '#ffe27a';

function sky(t, a = PEACH, b = PINK, c = VIOLET) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, c); gr.addColorStop(.45, b); gr.addColorStop(.75, a); gr.addColorStop(1, a); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); }
function snowfall(t, n = 40) { for (let i = 0; i < n; i++) { const ph = (t * .07 * (0.6 + hash(i)) + hash(i * 3)) % 1; reset(); dot(hash(i * 7) * 1080 + Math.sin(t + i) * 20, -20 + ph * 1960, 4 + hash(i * 5) * 6, 'rgba(255,255,255,.85)'); } }
function blocks(y, col = DEEP, seed = 0) { for (let i = 0; i < 9; i++) { const w = 90 + hash(i + seed) * 70, h = 160 + hash(i * 3 + seed) * 260, x = i * 125 - 20; reset(); shape(rect(x, y - h, w, h), { fill: col, lw: 5 }); for (let r = 0; r < Math.floor(h / 46); r++) for (let c = 0; c < Math.floor(w / 34); c++) if (hash(i * 31 + r * 7 + c) > .45) { reset(); fillOnly(rect(x + 12 + c * 32, y - h + 18 + r * 46, 14, 20), SUN, { boil: 0 }); } } }
function skater(x, y, s, t, ph = 0, o = {}) { const sw = Math.sin(t * 3.2 + ph); reset(); fillOnly(ell(x, y + 6 * s, 110 * s, 16 * s), 'rgba(46,35,80,.18)', { boil: 0 });
  coder({ x, y, s, face: o.face ?? 1, hood: o.hood || RED, hoodS: '#a8342a', hair: o.hair || '#3a2618', skin: o.skin || '#eac39d', glasses: false, tie: null, jean: o.jean || DEEP, look: [o.face ?? 1, 0], mouth: { o: 0, sm: .8 }, blink: blinkAt(t + ph * 3), armR: { h: [120 + 30 * sw, -40], bend: 20 }, armL: { h: [-120 + 30 * sw, -30], bend: -20 } });
  reset(); stroke([[x - 70 * s, y + 6 * s], [x + 70 * s, y + 6 * s]], 7 * s, { line: '#c8d0dc' }); }
function rinkTop(x, y, w, h, t, k = 1) { reset(); shape(rr(x - 14, y - 14, w + 28, h + 28, 60), { fill: SNOW, lw: 7 }); shape(rr(x, y, w, h, 50), { fill: ICE, lw: 6 });
  for (let i = 0; i < 6; i++) { reset(); stroke(spline([[x + 40, y + 60 + i * h / 6], [x + w * .5, y + 30 + i * h / 6 + Math.sin(i) * 30], [x + w - 40, y + 80 + i * h / 6]]), 4, { line: ICE2, boil: 0 }); }
  const fw = w / 2, fh = h / 2; for (let i = 0; i < 4; i++) { const a = clamp(k * 4 - i); if (a <= 0) continue; const fx = x + (i % 2) * fw, fy = y + Math.floor(i / 2) * fh; reset(); g.save(); g.setLineDash([18, 12]); const p = 18; shape(rect(fx + p, fy + p, fw - 2 * p, fh - 2 * p), { fill: 'rgba(79,174,91,.16)', line: GRASS, lw: 7, alpha: a, boil: 0 }); stroke([[fx + fw / 2, fy + p], [fx + fw / 2, fy + fh - p]], 5, { line: GRASS, alpha: a, boil: 0 }); g.restore(); reset(); stroke(Array.from({ length: 25 }, (_, j) => [fx + fw / 2 + Math.cos(j / 24 * TAU) * fw * .12, fy + fh / 2 + Math.sin(j / 24 * TAU) * fw * .12]), 5, { line: GRASS, alpha: a, boil: 0 }); }
  for (let i = 0; i < 14; i++) { const a = t * (0.3 + hash(i) * .4) + hash(i * 9) * TAU; reset(); dot(x + w / 2 + Math.cos(a) * w * (.2 + hash(i * 2) * .25), y + h / 2 + Math.sin(a) * h * (.2 + hash(i * 4) * .25), 9, i % 3 ? RED : DEEP); } }

function s1(t) {   // hook — visible on frame 0
  sky(t); snowfall(t, 30); cam(540, 960, 1.02 + .006 * t, t);
  rinkTop(150, 640, 780, 900, t, 1);
  sticker('КАРАГАНДА', 540, 260, { size: 60, bg: DEEP, rot: -.03 });
  T('КАТОК РАЗМЕРОМ', 540, 420, { size: 82, font: 'Russo', w: 400, fill: SNOW, lw: 12 }); T('С 4 ФУТБОЛЬНЫХ ПОЛЯ', 540, 530, { size: 76, font: 'Russo', w: 400, fill: SUN, lw: 12 });
}
function s2(t, t0) {
  sky(t); snowfall(t, 34); cam(540, 960, 1.02, t); blocks(1180, DEEP, 3);
  reset(); shape(rect(-60, 1180, 1200, 760), { fill: ICE, lw: 7 }); for (let i = 0; i < 5; i++) { reset(); stroke([[-40, 1260 + i * 70], [1120, 1240 + i * 70 + (i % 2) * 30]], 4, { line: ICE2, boil: 0 }); }
  [[0, RED, 1], [1.7, '#3d7cc9', 1], [3.1, '#f2a33a', -1]].forEach(([ph, col, f], i) => { const x = ((t * 140 * f + ph * 300 + (f < 0 ? 1200 : 0)) % 1400 + 1400) % 1400 - 160; skater(x, 1440 + i * 90, .55, t, ph, { hood: col, face: f }); });
  reset(); shape(rr(170, 400, 740, 300, 34), { fill: SNOW, lw: 8 }); T(counter(t, t0 + .2, t0 + 2.4, 30000, v => Math.round(v / 100) * 100 === 30000 ? '30 000' : Math.round(v).toLocaleString('ru-RU')), 540, 560, { size: 150, font: 'Russo', w: 400, fill: VIOLET, lw: 0 }); T('КВ. МЕТРОВ ЛЬДА', 540, 660, { size: 58, font: 'Russo', w: 400, fill: RED, lw: 0 });
}
function s3(t, t0) {
  sky(t, '#cfe6ff', '#9cc7f2', '#4a6fb0'); cam(540, 960, 1.02, t);
  const px = 140, py = 820, pw = 800, ph = 560; reset(); shape(rect(px - 30, py - 30, pw + 60, ph + 30), { fill: '#e9edf3', lw: 7 }); shape(rect(px, py, pw, ph), { fill: '#dff1fb', lw: 6 });
  const k = clamp((t - t0 - .2) / 2.6), over = t > S(3, 1) - .1 ? clamp((t - S(3, 1) + .1) / .8) : 0; const lvl = py + ph - ph * k - over * 26;
  reset(); fillOnly([...Array.from({ length: 21 }, (_, i) => [px + i * pw / 20, lvl + 10 * Math.sin(t * 3 + i * .9)]), [px + pw, py + ph], [px, py + ph]], WATER, { boil: 0, alpha: .9 });
  for (let i = 1; i < 8; i++) { reset(); g.save(); g.setLineDash([24, 18]); stroke([[px + i * pw / 8, py + 20], [px + i * pw / 8, py + ph - 20]], 5, { line: i % 2 ? RED : SNOW, boil: 0, alpha: .8 }); g.restore(); }
  if (over > 0) for (let i = 0; i < 16; i++) { const ph2 = ((t - S(3, 1)) * 1.6 + hash(i)) % 1, side = i % 2 ? 1 : -1; reset(); dot(540 + side * (pw / 2 + 30 + ph2 * 70), py - 20 + ph2 * ph2 * 560, 13 - ph2 * 5, WATER2); }
  reset(); shape(rr(190, 300, 700, 260, 34), { fill: SNOW, lw: 8 }); T(`${counter(t, t0 + .2, t0 + 2.6, 3000, v => (Math.round(v / 10) * 10).toLocaleString('ru-RU'))} м³`, 540, 450, { size: 130, font: 'Russo', w: 400, fill: WATER, lw: 0 }); T('ВОДЫ НА ЗАЛИВКУ', 540, 530, { size: 50, font: 'Russo', w: 400, fill: DEEP, lw: 0 });
  if (over > 0) sticker('БОЛЬШЕ, ЧЕМ ОЛИМПИЙСКИЙ БАССЕЙН', 540, 1500, { size: 48, bg: RED, sc: pop12(t, S(3, 1)), rot: -.02 });
}
function well(x, y, t, ph) { reset(); shape(rect(x - 70, y - 40, 140, 120), { fill: '#8a6a52', lw: 6 }); shape(rect(x - 90, y - 70, 180, 40), { fill: '#6b4f3c', lw: 6 }); const a = Math.sin(t * 4 + ph) * .35; reset(); stroke([[x, y - 70], [x, y - 230]], 12, { line: DEEP }); stroke([[x - 110 * Math.cos(a), y - 230 - 110 * Math.sin(a)], [x + 110 * Math.cos(a), y - 230 + 110 * Math.sin(a)]], 14, { line: RED }); dot(x, y - 230, 14, SUN); }
function s4(t, t0) {
  sky(t, PEACH, '#f6b3a0', '#7a5aa8'); snowfall(t, 20); cam(540, 960, 1.02, t);
  reset(); shape(rect(-60, 1260, 1200, 700), { fill: SNOW, lw: 7 }); well(240, 1260, t, 0); well(840, 1260, t, 1.5);
  reset(); shape(rr(330, 1340, 420, 120, 30), { fill: ICE, lw: 6 }); [[240, 1320], [840, 1320]].forEach(([x], i) => { reset(); stroke(spline([[x, 1340], [x + (i ? -60 : 60), 1400], [i ? 750 : 330, 1400]]), 16, { line: '#5b6c8f' }); const k = ((t - t0) * 1.2 + i * .5) % 1; dot(lerp(x, i ? 750 : 330, k), 1395 - Math.sin(k * Math.PI) * 10, 9, WATER2); });
  sticker('2 СКВАЖИНЫ', 540, 360, { size: 82, bg: DEEP, sc: pop12(t, t0 + .1), rot: -.03 });
  if (t > t0 + 1.2) { const gx = 540, gy = 640; reset(); shape([[gx - 80, gy - 120], [gx + 80, gy - 120], [gx + 60, gy + 110], [gx - 60, gy + 110]], { fill: '#e6f4ff', lw: 7 }); fillOnly([[gx - 72, gy - 40], [gx + 72, gy - 40], [gx + 60, gy + 102], [gx - 60, gy + 102]], WATER2, { boil: 0 }); const a = clamp((t - t0 - 1.3) * 3); reset(); stroke([[gx - 150, gy - 150], [gx - 150 + 300 * a, gy - 150 + 300 * a]], 22, { line: RED }); T('ПИТЬЕВУЮ НЕ ТРАТИЛИ', 540, 870, { size: 66, font: 'Russo', w: 400, fill: SNOW, lw: 12, sc: pop12(t, t0 + 1.4) }); }
}
function s5(t, t0) {
  sky(t, '#ffb98a', PINK, DEEP); rays(540, 980, 16, ['rgba(255,255,255,.10)', 'rgba(255,255,255,0)'], t * .3); snowfall(t, 24); cam(540, 960, 1.02, t);
  reset(); shape(ell(540, 930, 260, 260), { fill: WATER, lw: 9 }); for (let i = 0; i < 6; i++) { const a = i * 1.1 + t * .5; if (Math.cos(a) < -.1) continue; reset(); fillOnly(ell(540 + Math.sin(a) * 170, 930 + Math.sin(i * 2.3) * 160, 90 * Math.cos(a) + 20, 60), GRASS, { boil: 0 }); }
  reset(); shape(rr(450, 720, 180, 100, 26), { fill: ICE, lw: 6 }); reset(); stroke([[630, 720], [630, 600]], 8, { line: DEEP }); shape([[630, 600], [720, 625], [630, 650]], { fill: RED, lw: 5 });
  sticker('САМЫЙ БОЛЬШОЙ НА ПЛАНЕТЕ?', 540, 300, { size: 58, bg: VIOLET, sc: pop12(t, t0 + .1), rot: -.03 }); T('так говорят в городе', 540, 430, { size: 50, w: 900, fill: SNOW, lw: 10, alpha: clamp((t - t0 - .6) * 2) });
  if (t > t0 + 3.2) { const fx = 540, fy = 1370; reset(); shape(rr(fx - 200, fy - 110, 400, 230, 18), { fill: '#f2c14e', lw: 7 }); shape(rr(fx - 170, fy - 150, 340, 120, 12), { fill: SNOW, lw: 5, rot: -.05 }); sticker('СОБИРАЮТ ДОКУМЕНТЫ', fx, fy + 10, { size: 44, bg: RED, sc: pop12(t, t0 + 3.3), rot: -.04 }); T('в Книгу рекордов', fx, fy + 170, { size: 50, w: 900, fill: SNOW, lw: 10, sc: pop12(t, t0 + 3.6) }); }
}
function s6(t, t0) {
  sky(t, PEACH, PINK, VIOLET); snowfall(t, 30); cam(540, 960, 1.02, t); blocks(1250, '#4a3a78', 11);
  reset(); shape(rect(-60, 1250, 1200, 700), { fill: SNOW, lw: 7 }); shape(ell(700, 1420, 300, 90), { fill: ICE, lw: 6 });
  const nx = 230, ny = 1520; coder({ x: nx, y: ny, s: .62, face: 1, hood: '#3d7cc9', hoodS: '#2c5e9c', hair: '#555', skin: '#e0b48f', glasses: false, tie: null, jean: DEEP, look: [1, 0], mouth: { o: 0, sm: .6 }, blink: blinkAt(t), armR: { h: [110, -10], bend: 10 }, armL: { h: [90, 10], bend: -10 } });
  reset(); const hx = nx + 80, hy = ny - 170; stroke(spline([[nx - 60, ny], [nx + 20, ny - 120], [hx, hy]]), 9, { line: '#2f8f4f' }); for (let i = 0; i < 9; i++) { const k = ((t * 1.3 + i / 9) % 1); reset(); dot(hx + k * 380, hy - 120 * Math.sin(k * Math.PI) + k * 170, 10 - k * 4, WATER2); }
  skater(760 + Math.sin(t * .9) * 120, 1440, .5, t, 2, { hood: '#f2a33a', face: Math.cos(t * .9) > 0 ? 1 : -1 });
  sticker('А ГДЕ ЛУЧШИЙ КАТОК', 540, 260, { size: 62, bg: SNOW, fill: VIOLET, sc: pop12(t, t0 + .05), rot: -.03 }); sticker('В ВАШЕМ ГОРОДЕ?', 540, 380, { size: 62, bg: SNOW, fill: VIOLET, sc: pop12(t, t0 + .25), rot: .02 });
  if (t > S(6, 1)) sticker('У МЕНЯ — ВО ДВОРЕ, СОСЕД ЗАЛИВАЕТ ИЗ ШЛАНГА', 540, 530, { size: 36, bg: RED, sc: pop12(t, S(6, 1)), font: 'Rubik', w: 900, rot: -.02 });
  if (t > S(6, 2)) sticker('💬 ПИШИТЕ СВОЙ', 540, 650, { size: 56, bg: DEEP, sc: pop12(t, S(6, 2)), font: 'Rubik', w: 900, rot: .02 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const F = [s1, s2, s3, s4, s5, s6]; let k = 1; while (k < 6 && t >= B(k + 1) - .1) k++;
  F[k - 1](t, B(k) - .1); reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
