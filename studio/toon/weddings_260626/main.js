// 4,400 marriages in one day on 26.06.26 — Kazakhstan record. Retro pop-art wedding toon (pink/mint) on lemo-opuscar. Generic characters.
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { coder } from './chars.js';
import { q, pop12, cam, T, sticker, tag, subs, rays, counter, blinkAt, confetti } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j];
const PINK = '#ff6fa3', PINK2 = '#ffd1e1', MINT = '#7fe0c4', MINT2 = '#d8f6ec', NAVY = '#24305e', CREAM = '#fff6ea', GOLD = '#f2b632', RED = '#e0443a';

function dots(c1, c2) { screenRect(c1); reset(); for (let y = 0; y < 2000; y += 70) for (let x = (y / 70 % 2) * 35; x < 1100; x += 70) fillOnly(ell(x, y, 9, 9), c2, { boil: 0 }); }
function groom(x, y, s, t, o = {}) { coder({ x, y, s, face: 1, hood: '#2a2a3a', hoodS: '#1a1a26', hair: o.hair || '#2a1d14', skin: o.skin || '#e8c09a', glasses: false, tie: NAVY, jean: '#2a2a3a', look: o.look || [1, 0], mouth: o.mouth || { o: 0, sm: .8 }, blink: blinkAt(t + x * .01) }); }
function bride(x, y, s, t, o = {}) { { const hy0 = y - 452 * s; reset(); fillOnly(ell(x, hy0 + 40 * s, 150 * s, 230 * s), '#ffffff', { boil: 0, alpha: .6 }); } coder({ x, y, s, face: 1, hood: '#ffffff', hoodS: '#e6e6ee', hair: o.hair || '#4a2a1a', skin: o.skin || '#f0c8a0', glasses: false, tie: null, jean: '#ffffff', look: o.look || [-1, 0], mouth: o.mouth || { o: 0, sm: .8 }, blink: blinkAt(t + 1 + x * .01) }); const hy = y - 452 * s; reset(); shape(ell(x, hy - 170 * s, 60 * s, 22 * s), { fill: PINK2, lw: 4 }); }
function couple(x, y, s, t, o = {}) { groom(x - 150 * s, y, s, t, o); bride(x + 150 * s, y, s, t, o); }
function rings(x, y, s, t) { reset(); const r = 70 * s; stroke(spline(Array.from({ length: 25 }, (_, i) => [x - 40 * s + Math.cos(i / 24 * TAU) * r, y + Math.sin(i / 24 * TAU) * r]), false), 16 * s, { line: GOLD }); stroke(spline(Array.from({ length: 25 }, (_, i) => [x + 40 * s + Math.cos(i / 24 * TAU) * r, y + Math.sin(i / 24 * TAU) * r]), false), 16 * s, { line: GOLD }); }
function calendar(x, y, s, top, big, sub) { reset(); shape(rr(x - 260 * s, y - 300 * s, 520 * s, 600 * s, 30 * s), { fill: '#fff', lw: 8 }); shape(rr(x - 260 * s, y - 300 * s, 520 * s, 150 * s, 30 * s), { fill: PINK, lw: 8 }); T(top, x, y - 200 * s, { size: 64 * s, font: 'Russo', w: 400, fill: '#fff', lw: 0 }); T(big, x, y + 80 * s, { size: 260 * s, font: 'Russo', w: 400, fill: NAVY, lw: 0 }); if (sub) T(sub, x, y + 220 * s, { size: 56 * s, font: 'Russo', w: 400, fill: PINK, lw: 0 }); }
function zags(x, by, s) { reset(); shape(rect(x - 300 * s, by - 520 * s, 600 * s, 520 * s), { fill: CREAM, lw: 8 }); shape([[x - 340 * s, by - 520 * s], [x, by - 680 * s], [x + 340 * s, by - 520 * s]], { fill: PINK, lw: 8 }); T('ЗАГС', x, by - 560 * s, { size: 64 * s, font: 'Russo', w: 400, fill: '#fff', lw: 0 }); shape(rr(x - 70 * s, by - 260 * s, 140 * s, 260 * s, 60 * s), { fill: NAVY, lw: 6 }); for (const dx of [-200, 200]) shape(rr(x + dx * s - 60 * s, by - 420 * s, 120 * s, 120 * s, 10 * s), { fill: MINT2, lw: 5 }); }

function s1(t) {
  dots(MINT2, '#c4eede'); cam(540, 960, 1.03 + .01 * t, t);
  for (let i = 0; i < 3; i++) { const x = ((i * 420 + t * 60) % 1300) - 150; couple(x, 1560, .5, t); }
  rings(540, 820, 1.6, t);
  T('4400 СВАДЕБ', 540, 260, { size: 120, font: 'Russo', w: 400, fill: PINK, lw: 14, sc: 1 + .03 * Math.sin(q(t) * 5) }); T('ЗА ОДИН ДЕНЬ', 540, 400, { size: 92, font: 'Russo', w: 400, fill: NAVY, lw: 0 });
  if (t > 3.6) sticker('РЕКОРД КАЗАХСТАНА', 540, 560, { size: 64, bg: NAVY, sc: pop12(t, 3.7), rot: -.03 });
}
function s2(t, t0) {
  if (t < S(2, 1) - .05) { dots(PINK2, '#ffc0d6'); cam(540, 960, 1.03, t); calendar(540, 1000, 1.2, 'ИЮНЬ', '26', '2026'); confetti(t); }
  else { screenRect(NAVY); rays(540, 960, 16, ['#2e3c72', NAVY], t * .4); cam(540, 960, 1.02, t); T('26.06.26', 540, 860, { size: 200, font: 'Russo', w: 400, fill: PINK, lw: 14, sc: pop12(t, S(2, 1) + .05) }); reset(); stroke([[120, 960], [960, 960]], 6, { line: MINT }); sticker('ЗЕРКАЛЬНАЯ ДАТА', 540, 400, { size: 70, bg: MINT, fill: NAVY, sc: pop12(t, S(2, 1) + .4), rot: -.03 }); }
}
function s3(t, t0) {
  dots(CREAM, '#f6e6cf'); cam(540, 960, 1.03, t);
  reset(); shape(rr(180, 760, 720, 480, 30), { fill: NAVY, lw: 8 }); shape(rr(220, 800, 640, 400, 16), { fill: MINT2, lw: 4 }); shape(rect(500, 1240, 80, 120), { fill: NAVY, lw: 6 }); shape(rr(380, 1350, 320, 40, 14), { fill: NAVY, lw: 6 });
  if (t < 14.25) { T('С 2008', 540, 970, { size: 130, font: 'Russo', w: 400, fill: NAVY, lw: 0, sc: pop12(t, t0 + .2) }); T('ЦИФРОВОЙ ЗАГС', 540, 1100, { size: 50, font: 'Russo', w: 400, fill: PINK, lw: 0 }); }
  else { const v = counter(t, 14.3, 15.8, 4400, x => String(Math.round(x))); T(v, 540, 1010, { size: 170, font: 'Russo', w: 400, fill: PINK, lw: 10 }); T('МАКСИМУМ', 540, 1150, { size: 54, font: 'Russo', w: 400, fill: NAVY, lw: 0 }); }
  sticker('ДАННЫЕ МИНЮСТА', 540, 400, { size: 70, bg: PINK, sc: pop12(t, t0 + .1), rot: -.03 }); if (t > 13) sticker('РЕКОРД ЗА 18 ЛЕТ', 540, 550, { size: 60, bg: NAVY, sc: pop12(t, 13), rot: .03 });
  groom(160, 1720, .45, t, { look: [1, -1] });
}
function s4(t, t0) {
  dots(PINK2, '#ffc0d6'); cam(540, 960, 1.03, t); calendar(540, 1050, 1.1, 'ИЮНЬ', '26', '');
  reset(); translate(560, 1180); rotate(-.18); shape(rr(-300, -70, 600, 140, 16), { fill: 'rgba(0,0,0,0)', lw: 0 }); reset(); if (t > t0 + .8) sticker('МЕСТ НЕТ', 560, 1250, { size: 90, bg: RED, sc: pop12(t, t0 + .8), rot: -.18 });
  sticker('ПРИЁМ ЗАЯВЛЕНИЙ ЗАКРЫТ', 540, 330, { size: 54, bg: NAVY, sc: pop12(t, t0 + .1), rot: -.03 }); sticker('ЕЩЁ 11 ИЮНЯ', 540, 470, { size: 76, bg: PINK, sc: pop12(t, t0 + .6), rot: .03 });
}
function s5(t, t0) {
  dots(MINT2, '#c4eede'); cam(540, 960, 1.02, t);
  const base = 1500, sc = .9; const ka = ss(clamp((t - t0) / 1.2)), kb = ss(clamp((t - S(5, 1)) / 1.2));
  reset(); shape(rect(220, base - 830 * sc * ka, 260, 830 * sc * ka), { fill: PINK, lw: 7 }); T('АЛМАТЫ', 350, base + 70, { size: 52, font: 'Russo', w: 400, fill: NAVY, lw: 0 }); if (ka > .1) T(String(Math.round(830 * ka)), 350, base - 830 * sc * ka - 40, { size: 84, font: 'Russo', w: 400, fill: PINK, lw: 10 });
  if (t > S(5, 1) - .1) { reset(); shape(rect(600, base - 740 * sc * kb, 260, 740 * sc * kb), { fill: MINT, lw: 7 }); T('АСТАНА', 730, base + 70, { size: 52, font: 'Russo', w: 400, fill: NAVY, lw: 0 }); if (kb > .1) T(String(Math.round(740 * kb)), 730, base - 740 * sc * kb - 40, { size: 84, font: 'Russo', w: 400, fill: '#1f8f72', lw: 10 }); }
  reset(); stroke([[150, base], [930, base]], 8, { line: NAVY }); sticker('БОЛЬШЕ ВСЕГО ЗАЯВОК', 540, 300, { size: 62, bg: NAVY, sc: pop12(t, t0 + .1), rot: -.03 });
}
function s6(t, t0) {
  if (t < S(6, 1) - .05) { screenRect(PINK); rays(540, 960, 16, ['#ff86b3', PINK], t * .6); cam(540, 960, 1.0, t); T('ПОЧЕМУ?', 540, 1000, { size: 190, font: 'Russo', w: 400, fill: '#fff', lw: 16, sc: pop12(t, t0 + .05) }); }
  else if (t < S(6, 2) - .05) { screenRect(NAVY); cam(540, 960, 1.04, t); T('26.06.26', 540, 900, { size: 200, font: 'Russo', w: 400, fill: MINT, lw: 14, sc: pop12(t, S(6, 1)) }); sticker('КРАСИВЫЕ ЧИСЛА', 540, 1150, { size: 70, bg: PINK, sc: pop12(t, S(6, 1) + .2), rot: .03 }); }
  else { dots(CREAM, '#f6e6cf'); cam(540, 960, 1.03, t, 2); zags(540, 1420, .9); for (let i = 0; i < 4; i++) couple(140 + i * 265, 1620, .3, t + i); reset(); fillOnly(rect(-50, 1420, 1200, 600), '#e9d9c0', { boil: 0, alpha: .0 }); sticker('АВРАЛ В ЗАГСАХ', 540, 330, { size: 80, bg: RED, sc: pop12(t, S(6, 2) + .1), rot: -.03 }); sticker('КАЖДЫЙ ГОД', 540, 470, { size: 60, bg: '#fff', fill: NAVY, sc: pop12(t, S(6, 2) + .6), rot: .03 }); }
}
function s7(t, t0) {
  dots(MINT2, '#c4eede'); cam(540, 960, 1.02, t); couple(540, 1620, .75, t, { look: [0, 0], mouth: { o: (Math.sin(t * 9) > 0 && t < S(7, 3)) ? .3 : 0, sm: .8 } }); rings(860, 1000, .5, t);
  sticker('КАКУЮ ДАТУ ВЫБРАЛ БЫ ТЫ?', 540, 280, { size: 62, bg: '#fff', fill: NAVY, sc: pop12(t, t0 + .05), rot: -.03 });
  if (t > S(7, 1)) sticker('Я — ДЕНЬ ЗНАКОМСТВА 💍', 540, 430, { size: 54, bg: PINK, sc: pop12(t, S(7, 1)), font: 'Rubik', w: 900, rot: .02 });
  if (t > S(7, 2)) sticker('💬 А ТЫ? ПИШИ В КОММЕНТАРИЯХ', 540, 570, { size: 46, bg: NAVY, sc: pop12(t, S(7, 2)), font: 'Rubik', w: 900, rot: -.02 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const F = [s1, s2, s3, s4, s5, s6, s7]; let k = 1; while (k < 7 && t >= B(k + 1) - .1) k++;
  F[k - 1](t, B(k) - .1); reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
