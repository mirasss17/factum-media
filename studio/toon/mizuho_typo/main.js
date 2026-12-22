// "One typo — $225M" (Mizuho / J-Com, 08.12.2005) — toon (lemo-opuscar engine), vertical
import { clamp, lerp, seg, ss, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, screenRect, bands, reset } from './toon.js';
import { coder, monitor, PAL } from './chars.js';
import { q, pop12, cam, T, sticker, tag, subs, rays, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0];
const ken = (t, o = {}) => ({ x: 540, y: 1580, s: 1.15, face: 1, hood: '#f4f1ea', hoodS: '#d6d0c2', hair: '#1d1d22', tie: '#c0392b', jean: '#2e3442', sq: 1 + .01 * Math.sin(q(t) * 3), look: [0, 0], mouth: { o: 0, sm: .2 }, blink: blinkAt(t), ...o });
function key(x, y, s, label, down = 0, col = '#f4f1ea') {
  reset(); translate(x, y + down * 18 * s); scale(s);
  shape(rr(-90, -70, 180, 160, 26), { fill: '#9aa0ab', lw: 7 });
  shape(rr(-80, -90, 160, 140, 22), { fill: col, lw: 7 });
  reset(); T(label, x, y - 20 * s + down * 18 * s, { size: 96 * s, font: 'Russo', w: 400, fill: INK, lw: 0 });
}
function screen(x, y, w, h, l1, l2, { col = '#0d1b2a', ink = '#58f29a', flash = 0 } = {}) {
  reset(); monitor(x, y, w, h, { col: flash ? (Math.floor(flash * 8) % 2 ? '#5a0f12' : '#2a0608') : col });
  T(l1, x, y - h + 120, { size: 52, font: 'PTMono', w: 700, fill: ink, lw: 0 });
  T(l2, x, y - h + 200, { size: 64, font: 'PTMono', w: 700, fill: ink, lw: 0 });
}
function office() {
  bands(['#d9e2ec', '#cfd9e4', '#c3cfdc'], -400, 1500);
  fillOnly(rect(-2000, 1500, 5000, 900), '#5f6b7a', { boil: 0 }); stroke([[-2000, 1500], [3000, 1500]], 6);
  for (let i = 0; i < 4; i++) { shape(rr(40 + i * 260, 180, 220, 300, 10), { fill: '#bfe0f5', lw: 6 }); stroke([[150 + i * 260, 180], [150 + i * 260, 480]], 4); }
}
function sHook(t) {
  screenRect('#c0392b'); rays(540, 900, 18, ['#d14535', '#c0392b'], t); cam(540, 960, 1 + .03 * t, t, t > .25 && t < .5 ? 9 : 0);
  key(540, 720, 1.5, '1', t > .2 && t < .55 ? 1 : 0);
  coder(ken(t, { look: [0, -.7], eyeBig: 1.35, pupil: 3, mouth: { o: .95, sm: -.6 }, brow: 1, sweat: t * 1.5, armR: { h: [-110, -130], bend: 40 }, armL: { h: [110, -130], bend: -40 } }));
  T('ОДНА ОПЕЧАТКА', 540, 190, { size: 110, font: 'Russo', w: 400, fill: '#fff', lw: 16 });
  T('= $225 000 000', 540, 330, { size: 112, font: 'Russo', w: 400, fill: '#ffd34d', lw: 16 });
}
function sOrder(t, t0) {
  cam(540, 960, 1.02 + .015 * (t - t0), t); office();
  screen(540, 900, 900, 400, 'ПРОДАТЬ: 1 акция', 'ЦЕНА: 610 000 ¥');
  coder(ken(t, { look: [0, -.5], mouth: { o: 0, sm: .6 }, armR: { h: [-60, -10], bend: 30 }, armL: { h: [60, -10], bend: -30 } }));
  tag('ТОКИО · 08.12.2005', t, t0 + .1, 70, 120, '#ffd34d');
  if (t > SH.b2[1]) sticker('MIZUHO SECURITIES', 540, 1160, { size: 46, bg: '#141018', fill: '#fff', font: 'Rubik', w: 900, sc: pop12(t, SH.b2[1]), rot: -.03 });
}
function sSwap(t, t0) {
  const u = t - t0, sw = u > .9;
  cam(540, 960, 1.04, t, sw && u < 1.3 ? 10 : 0); office();
  screen(540, 900, 900, 400, sw ? 'ПРОДАТЬ: 610 000 акций' : 'ПРОДАТЬ: 1 акция', sw ? 'ЦЕНА: 1 ¥' : 'ЦЕНА: 610 000 ¥', { ink: sw ? '#ff6b5e' : '#58f29a', flash: sw ? u : 0 });
  coder(ken(t, { look: [0, -.5], eyeBig: sw ? 1.35 : 1, pupil: sw ? 3 : 5, mouth: sw ? { o: .9, sm: -.7 } : { o: 0, sm: .5 }, brow: sw ? 1 : 0, sweat: sw ? t * 1.5 : null, jit: sw ? (hash(Math.floor(t * 12)) - .5) * 10 : 0, armR: { h: sw ? [-90, -170] : [-60, -10], bend: 30 }, armL: { h: sw ? [90, -170] : [60, -10], bend: -30 } }));
  tag('ТОКИО · 08.12.2005', t, -9, 70, 120, '#ffd34d');
  if (sw) sticker('ОЙ', 860, 400, { size: 120, bg: '#ffd34d', fill: INK, sc: pop12(t, t0 + .9), rot: .12 });
}
function sForty(t, t0) {
  screenRect('#f1e6c8'); cam(540, 960, 1, t);
  const n = Math.min(40, Math.floor(clamp((t - t0 - .6) / 2.0) * 40));
  T('БЫЛО АКЦИЙ У КОМПАНИИ:', 540, 300, { size: 46, font: 'Rubik', w: 900, fill: INK, lw: 0 });
  reset(); shape(rr(505, 360, 70, 96, 8), { fill: '#2f9e7a', lw: 5 });
  T('ВЫСТАВИЛИ НА ПРОДАЖУ:', 540, 560, { size: 46, font: 'Rubik', w: 900, fill: INK, lw: 0 });
  for (let i = 0; i < n; i++) { const cx = 130 + (i % 10) * 84, cy = 620 + Math.floor(i / 10) * 110; reset(); shape(rr(cx, cy, 70, 96, 8), { fill: '#e8553a', lw: 5 }); }
  if (n >= 40) T('×40', 540, 1140, { size: 150, font: 'Russo', w: 400, fill: '#e8553a', lw: 14, sc: 1 + .1 * Math.exp(-(t - t0 - 2.6) * 4) });
  const cancel = t > SH.b4[1];
  if (cancel) { const pressed = Math.floor(t * 4) % 2; reset(); translate(540, 1450 + pressed * 8); shape(rr(-230, -70, 460, 140, 30), { fill: pressed ? '#8a8f99' : '#b9bec7', lw: 7 }); reset(); T('ОТМЕНА ✕', 540, 1450 + pressed * 8, { size: 66, font: 'Russo', w: 400, fill: '#555', lw: 0 }); sticker('НЕ РАБОТАЕТ', 790, 1330, { size: 50, bg: '#c0392b', sc: pop12(t, SH.b4[1] + .4), rot: .1 }); }
}
function sLoss(t, t0) {
  screenRect('#141018'); cam(540, 960, 1, t, t - t0 < 2 ? 3 : 0);
  // crashing chart
  const k = clamp((t - t0) / 2.4); const pts = [];
  for (let i = 0; i <= 30; i++) { const x = 80 + i * 31; if (i / 30 > k) break; pts.push([x, 380 + (i / 30) ** 2 * 420 + Math.sin(i * 1.3) * 18]); }
  if (pts.length > 1) { reset(); stroke(pts, 12, { line: '#ff4b3e' }); }
  T('УБЫТОК', 540, 860, { size: 70, font: 'Rubik', w: 900, fill: '#ff8a80', lw: 0 });
  const v = Math.round(225 * ss(clamp((t - t0 - .3) / 1.8)));
  T('≈ $' + v + ' 000 000', 540, 980, { size: 104, font: 'Russo', w: 400, fill: '#fff', lw: 14 });
  T('(около 27 млрд иен)', 540, 1080, { size: 44, font: 'Rubik', w: 800, fill: '#cfd6ff', lw: 0 });
  coder(ken(t, { y: 1640, s: .72, look: [0, -.2], lid: .5, mouth: { o: .1, sm: -.8 }, brow: .3 }));
}
function sCTA(t, t0) {
  screenRect('#5b7cff'); rays(540, 900, 18, ['#6a89ff', '#5b7cff'], t * .5); cam(540, 960, 1, t);
  key(300, 820, .9, '1', 0); key(780, 820, .9, '0', 0);
  coder(ken(t, { look: [0, .1], mouth: { o: 0, sm: .7 }, lid: .3, armR: { h: [-30, -100], bend: 40 } }));
  sticker('А ТВОЯ САМАЯ', 540, 300, { size: 74, bg: '#141018', fill: '#ffd34d', sc: pop12(t, t0 + .1), rot: -.04 });
  sticker('ДОРОГАЯ ОПЕЧАТКА?', 540, 430, { size: 74, bg: '#141018', fill: '#ffd34d', sc: pop12(t, t0 + .3), rot: .03 });
  if (t > SH.b6[0] + 1.3) sticker('💬 ПИШИ В КОММЕНТАРИЯХ', 540, 570, { size: 46, bg: '#fff', fill: INK, sc: pop12(t, SH.b6[0] + 1.3), font: 'Rubik', w: 900, rot: .02 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  if (t < B(2) - .1) sHook(t); else if (t < B(3) - .1) sOrder(t, B(2) - .1); else if (t < B(4) - .1) sSwap(t, B(3) - .1);
  else if (t < B(5) - .1) sForty(t, B(4) - .1); else if (t < B(6) - .1) sLoss(t, B(5) - .1); else sCTA(t, B(6) - .1);
  reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
