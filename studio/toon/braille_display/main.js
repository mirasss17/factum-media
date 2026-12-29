// Kazakh inventor's magnetic Braille display for smartphones (privacy for blind users); won a startup programme at a big Las Vegas electronics show, Jan 2026; Stevie Wonder came to the stand (founder's account, Forbes.kz). Blueprint toon (navy grid, white lines, yellow/cyan/coral) on lemo-opuscar. Generic characters (no likeness), no logos/brands.
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { coder } from './chars.js';
import { q, pop12, cam, T, sticker, subs, rays, counter, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j];
const NAVY = '#1f4e8c', NAVY2 = '#173d70', LINE = 'rgba(255,255,255,.13)', WHITE = '#f4f8ff', YEL = '#ffd24a', CYAN = '#7fd3ff', CORAL = '#ff7a6b', DARKG = '#1a1a22';

function bp(t) { screenRect(NAVY); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.strokeStyle = LINE; g.lineWidth = 2; for (let x = 0; x <= W; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 0; y <= H; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); } g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 3; for (let x = 0; x <= W; x += 300) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } g.restore(); }
function phone(x, y, s, t, o = {}) { reset(); shape(rr(x - 150 * s, y - 290 * s, 300 * s, 580 * s, 40 * s), { fill: DARKG, line: WHITE, lw: 7 }); shape(rr(x - 128 * s, y - 250 * s, 256 * s, 480 * s, 22 * s), { fill: o.screen || '#2b6cb0', lw: 4, line: WHITE }); for (let i = 0; i < 4; i++) { reset(); fillOnly(rr(x - 100 * s, y - 200 * s + i * 70 * s, (140 + 50 * hash(i)) * s, 36 * s, 14 * s), 'rgba(255,255,255,.55)', { boil: 0 }); } }
function braille(x, y, s, t, k = 1) { reset(); shape(rr(x - 170 * s, y - 70 * s, 340 * s, 140 * s, 26 * s), { fill: WHITE, line: DARKG, lw: 6 }); for (let c = 0; c < 6; c++) for (let r = 0; r < 3; r++) for (let j = 0; j < 2; j++) { const id = c * 6 + r * 2 + j, up = hash(id + Math.floor(t * 1.5) * 7) > .45 && clamp(k * 36 - id) > 0; const px = x + (-140 + c * 54 + j * 20) * s, py = y + (-36 + r * 34) * s; reset(); if (up) { fillOnly(ell(px + 3 * s, py + 4 * s, 9 * s, 9 * s), 'rgba(0,0,0,.25)', { boil: 0 }); shape(ell(px, py, 9 * s, 9 * s), { fill: YEL, lw: 3, line: DARKG, boil: 0 }); } else dot(px, py, 4 * s, '#b9c6d8'); } }
function shades(x, y, s) { reset(); shape(ell(x - 46 * s, y, 40 * s, 30 * s), { fill: DARKG, lw: 4, line: DARKG }); shape(ell(x + 46 * s, y, 40 * s, 30 * s), { fill: DARKG, lw: 4, line: DARKG }); stroke([[x - 8 * s, y - 4 * s], [x + 8 * s, y - 4 * s]], 6 * s, { line: DARKG }); }
function person(x, y, s, t, o = {}) { coder({ x, y, s, face: o.face ?? 1, hood: o.hood || CORAL, hoodS: '#d65a4c', hair: o.hair || '#2a1a14', skin: o.skin || '#e5bb92', glasses: !!o.glasses, tie: null, jean: o.jean || '#2c3550', look: o.look || [0, 0], mouth: o.mouth || { o: 0, sm: .7 }, blink: blinkAt(t + x * .01), armR: o.armR, armL: o.armL }); if (o.shades) shades(x + (o.face ?? 1) * 6 * s, y - 452 * s - 10 * s, s); }
function waves(x, y, t, n = 3, col = CYAN) { for (let i = 0; i < n; i++) { const r = 60 + ((t * 120 + i * 60) % 180); reset(); stroke(Array.from({ length: 13 }, (_, j) => { const a = -0.7 + j / 12 * 1.4; return [x + Math.cos(a) * r, y + Math.sin(a) * r]; }), 8, { line: col, alpha: 1 - r / 260, boil: 0 }); } }
function note(x, y, s, col) { reset(); shape(ell(x, y, 22 * s, 16 * s), { fill: col, lw: 4 }); stroke([[x + 18 * s, y], [x + 18 * s, y - 70 * s], [x + 50 * s, y - 55 * s]], 7 * s, { line: col }); }

function s1(t) {   // hook — visible on frame 0
  bp(t); cam(540, 960, 1.02 + .006 * t, t);
  phone(390, 1080, .95, t); braille(390, 1430, 1, t); reset(); shape(ell(470, 1430, 34, 48), { fill: '#e5bb92', lw: 6 });
  person(800, 1560, .58, t, { face: -1, look: [-1, 0], shades: true, hood: '#6a4fb3', mouth: { o: .2, sm: 1 } }); for (let i = 0; i < 3; i++) note(700 + i * 90 + Math.sin(t * 2 + i) * 10, 980 - i * 40 - ((t * 40 + i * 30) % 60), .9, [YEL, CYAN, CORAL][i]);
  T('ГАДЖЕТ ДЛЯ НЕЗРЯЧИХ', 540, 300, { size: 70, font: 'Russo', w: 400, fill: WHITE, lw: 12, line: NAVY2 }); T('ИЗ КАЗАХСТАНА', 540, 395, { size: 74, font: 'Russo', w: 400, fill: YEL, lw: 12, line: NAVY2 });
  sticker('ИМ ЗАИНТЕРЕСОВАЛСЯ СТИВИ УАНДЕР', 540, 540, { size: 48, bg: CORAL, rot: -.03 });
}
function s2(t, t0) {
  bp(t); cam(540, 960, 1.02, t);
  person(540, 1560, .75, t, { shades: true, hood: '#6a4fb3', look: [0, 1], armR: { h: [60, -40], bend: 30 } }); reset(); phone(630, 1300, .3, t);
  waves(650, 1220, t, 3, CYAN); const words = ['ПАРОЛЬ 4821', 'ПЕРЕВОД 50 000 ₸', 'НОВОЕ СООБЩЕНИЕ']; words.forEach((w, i) => { const a = clamp((t - t0 - .3 - i * .7) * 3); if (a > 0) sticker(w, 540 + [-180, 180, 0][i], 420 + i * 150, { size: 46, bg: [CORAL, YEL, CYAN][i], fill: DARKG, sc: pop12(t, t0 + .3 + i * .7), rot: [-.05, .04, -.02][i], font: 'Rubik', w: 900 }); });
  person(150, 1620, .5, t, { hood: '#3aa38a', face: 1, look: [1, 0], mouth: { o: .5, sm: 0 } }); person(930, 1620, .5, t, { hood: YEL, face: -1, look: [-1, 0], mouth: { o: .5, sm: 0 } });
  if (t > S(2, 1) - .05) { T('!', 150, 1240, { size: 120, font: 'Russo', w: 400, fill: YEL, lw: 10, line: NAVY2, sc: pop12(t, S(2, 1)) }); T('!', 930, 1240, { size: 120, font: 'Russo', w: 400, fill: YEL, lw: 10, line: NAVY2, sc: pop12(t, S(2, 1) + .1) }); sticker('И РЯДОМ СЛЫШАТ ВСЕ', 540, 900, { size: 64, bg: DARKG, fill: YEL, sc: pop12(t, S(2, 1)), rot: .02 }); }
}
function s3(t, t0) {
  bp(t); cam(540, 960, 1.02, t);
  phone(540, 860, 1.0, t, { screen: '#244f86' }); braille(540, 1310, 1.35, t, clamp((t - t0) / 1.5));
  const fx = 400 + ((t - t0) * 140) % 300; reset(); shape(rr(fx - 30, 1330, 60, 150, 30), { fill: '#e5bb92', lw: 6 }); shape(ell(fx, 1335, 30, 22), { fill: '#f0cda8', lw: 4 });
  reset(); g.save(); g.setLineDash([14, 10]); stroke([[760, 1300], [900, 1180]], 5, { line: WHITE, boil: 0 }); g.restore(); T('магнитные', 930, 1130, { size: 40, w: 900, fill: WHITE, lw: 0 }); T('точки', 930, 1175, { size: 40, w: 900, fill: WHITE, lw: 0 });
  sticker('ДИСПЛЕЙ БРАЙЛЯ ДЛЯ ТЕЛЕФОНА', 540, 300, { size: 52, bg: YEL, fill: DARKG, sc: pop12(t, t0 + .1), rot: -.03 });
  if (t > S(3, 1) - .05) sticker('ТИХО И ПРИВАТНО', 540, 430, { size: 62, bg: CORAL, sc: pop12(t, S(3, 1)), rot: .02 });
}
function s4(t, t0) {
  bp(t); cam(540, 960, 1.02, t); rays(540, 980, 18, ['rgba(255,210,74,.16)', 'rgba(255,210,74,0)'], t * .4);
  for (let i = 0; i < 8; i++) { const h = 200 + hash(i) * 380, w = 110; reset(); shape(rect(40 + i * 130, 1500 - h, w, h), { fill: NAVY2, line: WHITE, lw: 5 }); for (let r = 0; r < 6; r++) if (hash(i * 9 + r) > .3) { reset(); fillOnly(rect(60 + i * 130, 1530 - h + r * 50, 70, 14), [YEL, CYAN, CORAL][(i + r) % 3], { boil: 0, alpha: .6 + .4 * Math.sin(t * 4 + i + r) }); } }
  reset(); shape([[460, 880], [620, 880], [600, 1080], [480, 1080]], { fill: YEL, lw: 7 }); shape(rect(500, 1080, 80, 70), { fill: YEL, lw: 6 }); shape(rect(450, 1150, 180, 50), { fill: '#e0b23a', lw: 6 }); stroke(spline([[460, 910], [380, 930], [400, 1010], [470, 1020]]), 10, { line: YEL }); stroke(spline([[620, 910], [700, 930], [680, 1010], [610, 1020]]), 10, { line: YEL });
  sticker('ЛАС-ВЕГАС · ЯНВАРЬ 2026', 540, 320, { size: 56, bg: DARKG, fill: YEL, sc: pop12(t, t0 + .1), rot: -.03 }); sticker('ПОБЕДА В СТАРТАП-ПРОГРАММЕ', 540, 460, { size: 50, bg: CORAL, sc: pop12(t, t0 + .7), rot: .02 });
}
function s5(t, t0) {
  bp(t); cam(540, 960, 1.02, t);
  reset(); shape(rect(80, 1250, 920, 70), { fill: WHITE, lw: 6 }); shape(rect(120, 1320, 840, 300), { fill: '#2b6cb0', lw: 6, line: WHITE }); braille(330, 1210, .55, t); phone(330, 1110, .22, t);
  person(220, 1250, .5, t, { hood: '#3aa38a', face: 1, look: [1, 0], mouth: { o: .3, sm: 1 }, armR: { h: [90, -40], bend: 10 } });
  const k = ss(clamp((t - t0) / 2)); const mx = lerp(1150, 720, k); person(mx + 130, 1250, .5, t, { hood: YEL, face: -1, look: [-1, 0], armL: { h: [-90, -30], bend: 10 } }); person(mx, 1250, .55, t, { hood: '#6a4fb3', face: -1, look: [-1, 0], shades: true, mouth: { o: .2, sm: 1 } });
  for (let i = 0; i < 4; i++) note(mx - 40 + i * 50, 780 - ((t * 50 + i * 40) % 120), .8, [YEL, CYAN, CORAL, WHITE][i]);
  sticker('К СТЕНДУ ПРИШЁЛ', 540, 300, { size: 64, bg: DARKG, fill: WHITE, sc: pop12(t, t0 + .1), rot: -.03 }); sticker('СТИВИ УАНДЕР', 540, 420, { size: 76, bg: CORAL, sc: pop12(t, t0 + .4), rot: .02 });
}
function s6(t, t0) {
  bp(t); cam(540, 960, 1.02, t);
  reset(); shape(ell(540, 1000, 150, 150), { fill: YEL, lw: 8 }); shape(rect(480, 1140, 120, 90), { fill: '#c9d3e0', lw: 6 }); rays(540, 1000, 14, ['rgba(255,210,74,.2)', 'rgba(255,210,74,0)'], t * .5);
  reset(); shape(rr(250, 1300, 580, 300, 26), { fill: DARKG, line: WHITE, lw: 7 }); shape([[500, 1390], [500, 1480], [580, 1435]], { fill: WHITE, lw: 4 }); fillOnly(rr(300, 1530, 480, 46, 12), 'rgba(255,255,255,.85)', { boil: 0 }); T('субтитры', 540, 1553, { size: 32, w: 900, fill: DARKG, lw: 0 });
  sticker('КАКОЕ ИЗОБРЕТЕНИЕ', 540, 260, { size: 62, bg: WHITE, fill: NAVY, sc: pop12(t, t0 + .05), rot: -.03 }); sticker('СИЛЬНЕЕ ВСЕГО МЕНЯЕТ ЖИЗНЬ?', 540, 380, { size: 54, bg: WHITE, fill: NAVY, sc: pop12(t, t0 + .25), rot: .02 });
  if (t > S(6, 1)) sticker('Я ДУМАЮ — СУБТИТРЫ К ВИДЕО', 540, 520, { size: 46, bg: CORAL, sc: pop12(t, S(6, 1)), font: 'Rubik', w: 900, rot: -.02 });
  if (t > S(6, 2)) sticker('💬 ПИШИТЕ СВОЁ', 540, 640, { size: 56, bg: YEL, fill: DARKG, sc: pop12(t, S(6, 2)), font: 'Rubik', w: 900, rot: .02 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const F = [s1, s2, s3, s4, s5, s6]; let k = 1; while (k < 6 && t >= B(k + 1) - .1) k++;
  F[k - 1](t, B(k) - .1); reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
