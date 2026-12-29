// Autopilot reel: Kazakh startup's camera + AI checks restaurant order assembly; $1.35M round announced Dec 2026 at a tech summit in Baku (digitalbusiness.kz 09.12.2026, dealroom.co). No brand names on screen/voice. Mid-century flat style on lemo-opuscar. Generic characters.
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { coder } from './chars.js';
import { q, pop12, cam, T, sticker, subs, rays, counter, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j];
const CREAM = '#f3e9d2', TEAL = '#2a9d8f', MUST = '#e9c46a', ORG = '#f4a261', BURNT = '#e76f51', NAVY = '#264653', PAPER = '#c99a62', WHITE = '#ffffff', GREEN = '#3bb273', RED = '#d62f2f';

function bg(t, col = CREAM, acc = MUST) { screenRect(col); for (let i = 0; i < 7; i++) { reset(); translate(hash(i) * 1080, 200 + hash(i * 3) * 1500); rotate(t * .2 * (i % 2 ? 1 : -1) + i); fillOnly(spline([[-70, 0], [0, -30], [70, 0], [0, 18]]), i % 2 ? acc : 'rgba(42,157,143,.25)', { boil: 0, alpha: .5 }); } for (let i = 0; i < 5; i++) { reset(); const x = 100 + hash(i * 9) * 880, y = 300 + hash(i * 4) * 1300; for (let k = 0; k < 8; k++) { const a = k / 8 * TAU + t * .3; stroke([[x, y], [x + Math.cos(a) * 26, y + Math.sin(a) * 26]], 4, { line: NAVY, alpha: .35, boil: 0 }); } } }
function person(x, y, s, t, o = {}) { coder({ x, y, s, face: o.face ?? 1, hood: o.hood || TEAL, hoodS: '#1f7a6f', hair: o.hair || '#2b1d14', skin: o.skin || '#e8b98f', glasses: !!o.glasses, tie: null, jean: NAVY, look: o.look || [0, 0], mouth: o.mouth || { o: 0, sm: .5 }, blink: blinkAt(t + x * .01), armR: o.armR, armL: o.armL }); }
function bag(x, y, s, open = 0) { reset(); translate(x, y); scale(s, s); shape([[-120, -140], [120, -140], [140, 160], [-140, 160]], { fill: PAPER, lw: 7 }); shape([[-120, -140], [120, -140], [100 - open * 40, -190], [-100 + open * 40, -190]], { fill: '#b5874f', lw: 6 }); fillOnly(ell(0, 10, 60, 60), MUST, { boil: 0, alpha: .9 }); reset(); }
function fries(x, y, s, full = 1, rot = 0) { reset(); translate(x, y); rotate(rot); scale(s, s); for (let i = 0; i < 6 * full; i++) { shape(rr(-50 + i * 18, -120 - (i % 3) * 14, 14, 110, 5), { fill: MUST, lw: 4 }); } shape([[-70, -40], [70, -40], [55, 80], [-55, 80]], { fill: BURNT, lw: 6 }); reset(); }
function sauce(x, y, s) { reset(); translate(x, y); scale(s, s); shape(ell(0, 0, 50, 26), { fill: RED, lw: 5 }); shape(rr(-50, 0, 100, 40, 10), { fill: WHITE, lw: 5 }); reset(); }
function burger(x, y, s) { reset(); translate(x, y); scale(s, s); shape(spline([[-80, 0], [-70, -50], [0, -70], [70, -50], [80, 0]]), { fill: ORG, lw: 6 }); shape(rr(-90, 0, 180, 22, 10), { fill: GREEN, lw: 5 }); shape(rr(-85, 20, 170, 28, 12), { fill: '#6b3e26', lw: 5 }); shape(rr(-80, 46, 160, 26, 12), { fill: ORG, lw: 5 }); reset(); }
function drink(x, y, s) { reset(); translate(x, y); scale(s, s); shape([[-45, -80], [45, -80], [35, 80], [-35, 80]], { fill: TEAL, lw: 6 }); stroke([[10, -80], [30, -140]], 8, { line: BURNT }); reset(); }
function camera(x, y, s, t, scan = 1) { reset(); stroke([[x, y - 260 * s], [x, y - 60 * s]], 10, { line: NAVY }); shape(rr(x - 80 * s, y - 70 * s, 160 * s, 100 * s, 20 * s), { fill: NAVY, lw: 6 }); shape(ell(x + 30 * s, y - 20 * s, 34 * s, 34 * s), { fill: '#0b1a24', lw: 5 }); dot(x + 30 * s, y - 20 * s, 12 * s, scan ? (Math.sin(t * 8) > 0 ? RED : MUST) : '#555'); if (scan) { reset(); fillOnly([[x + 30 * s, y + 10 * s], [x - 260 * s, y + 520 * s], [x + 320 * s, y + 520 * s]], 'rgba(233,196,106,.28)', { boil: 0 }); } }
function check(x, y, ok, sc = 1) { reset(); translate(x, y); scale(sc, sc); shape(ell(0, 0, 32, 32), { fill: ok ? GREEN : RED, lw: 5 }); stroke(ok ? [[-14, 0], [-3, 12], [16, -12]] : [[-12, -12], [12, 12]], 7, { line: WHITE, boil: 0 }); if (!ok) stroke([[12, -12], [-12, 12]], 7, { line: WHITE, boil: 0 }); reset(); }

function s1(t) {   // hook — frame 0
  bg(t); cam(540, 960, 1.02 + .01 * t, t); reset(); fillOnly(rect(-60, 1350, 1200, 700), '#d8c7a3', { boil: 0 });
  bag(560, 1240, 1.05, 1); fries(800, 1290, .9, .2, .25); person(330, 1560, .8, t, { look: [1, 1], mouth: { o: .5, sm: -.6 } });
  T('ГДЕ МОЯ', 540, 300, { size: 110, font: 'Russo', w: 400, fill: BURNT, lw: 12, line: NAVY }); T('КАРТОШКА?!', 540, 420, { size: 110, font: 'Russo', w: 400, fill: MUST, lw: 12, line: NAVY });
  sticker('…И СОУСА НЕТ', 540, 560, { size: 60, bg: TEAL, rot: -.03, sc: 1 });
}
function s2(t, t0) {
  bg(t, '#e7f0ea', ORG); cam(540, 960, 1.02, t); reset(); fillOnly(rect(-60, 1250, 1200, 800), '#b8c9c0', { boil: 0 }); shape(rr(120, 1180, 840, 90, 20), { fill: '#e0d6c0', lw: 7 });
  camera(540, 700, 1.1, t); burger(400, 1130, .8); drink(700, 1110, .8);
  person(860, 1580, .6, t, { face: -1, hood: BURNT, look: [-1, -1] });
  sticker('СТАРТАП ИЗ КАЗАХСТАНА', 540, 290, { size: 66, bg: NAVY, fill: MUST, sc: pop12(t, t0 + .05), rot: -.03 }); sticker('ЛОВИТ ОШИБКИ В ЗАКАЗАХ', 540, 420, { size: 56, bg: BURNT, sc: pop12(t, t0 + .9), rot: .02 });
}
function s3(t, t0) {
  bg(t, '#f6efe0'); cam(540, 960, 1.02, t); reset(); shape(rr(90, 620, 560, 780, 40), { fill: '#e2d2b0', lw: 8 });
  const items = [[burger, 250, 800, 'БУРГЕР'], [fries, 480, 830, 'КАРТОШКА'], [drink, 260, 1170, 'НАПИТОК'], [sauce, 480, 1200, 'СОУС']]; const dt = (t - t0);
  items.forEach(([f, x, y, name], i) => { const on = dt > .4 + i * .9; const late = i === 3; const shown = late ? dt > 4.1 : on; if (shown) f(x, y, .8, 1); const yy = 760 + i * 150; T(name, 820, yy, { size: 42, font: 'Russo', w: 400, fill: NAVY, lw: 0 }); if (late) { if (dt > 3.6 && dt < 4.1) check(1010, yy - 12, false, pop12(t, t0 + 3.6)); else if (dt >= 4.1) check(1010, yy - 12, true, pop12(t, t0 + 4.1)); } else if (on) check(1010, yy - 12, true, pop12(t, t0 + .4 + i * .9)); });
  reset(); g.save(); g.setLineDash([18, 12]); shape(rr(70, 600, 600, 820, 44), { fill: 'rgba(0,0,0,0)', line: RED, lw: 6, boil: 0 }); g.restore(); const sy = 620 + ((dt * 380) % 780); reset(); stroke([[90, sy], [650, sy]], 6, { line: RED, alpha: .7, boil: 0 });
  sticker('ИИ ПРОВЕРЯЕТ: ВСЁ ЛИ НА МЕСТЕ', 540, 300, { size: 52, bg: NAVY, fill: WHITE, sc: pop12(t, t0 + .05), rot: -.02 });
}
function s4(t, t0) {
  bg(t, '#fff4d6', TEAL); rays(540, 1050, 16, ['rgba(244,162,97,.35)', 'rgba(244,162,97,0)'], t * .3); cam(540, 960, 1.02, t);
  const k = ss(clamp((t - t0) / 3)); for (let i = 0; i < Math.round(k * 12); i++) { reset(); shape(rr(330 + (i % 2) * 30, 1360 - i * 34, 420, 40, 10), { fill: i % 2 ? '#7cc48a' : GREEN, lw: 5 }); dot(540 + (i % 2) * 30, 1380 - i * 34, 12, '#e8f5e9'); }
  const v = counter(t, t0 + .3, t0 + 3.4, 1350000, x => x); T('$' + String(Math.round(v / 1000) * 1000).replace(/\B(?=(\d{3})+(?!\d))/g, ' '), 540, 560, { size: 120, font: 'Russo', w: 400, fill: GREEN, lw: 14, line: NAVY });
  sticker('ДЕКАБРЬ 2026', 540, 300, { size: 64, bg: NAVY, fill: MUST, sc: pop12(t, t0 + .05), rot: -.03 }); sticker('ВЛОЖИЛИ ИНВЕСТОРЫ', 540, 420, { size: 56, bg: TEAL, sc: pop12(t, t0 + .5), rot: .02 });
}
function s5(t, t0) {
  bg(t, '#1f3a46', BURNT); cam(540, 960, 1.02, t); reset(); shape(rr(140, 560, 800, 450, 30), { fill: '#0f2530', lw: 8 }); T('САММИТ', 540, 720, { size: 90, font: 'Russo', w: 400, fill: MUST, lw: 0 }); T('БАКУ', 540, 850, { size: 110, font: 'Russo', w: 400, fill: ORG, lw: 0 });
  reset(); fillOnly(rect(-60, 1360, 1200, 700), '#16303b', { boil: 0 }); shape(rr(380, 1180, 320, 220, 16), { fill: TEAL, lw: 7 }); person(540, 1300, .6, t, { hood: MUST, look: [0, 0], mouth: { o: .3 + .3 * Math.sin(t * 12), sm: .6 }, glasses: true });
  for (let i = 0; i < 6; i++) { reset(); shape(ell(110 + i * 172, 1700, 60, 70), { fill: '#0b1d25', lw: 5 }); }
  sticker('РАУНД ОБЪЯВИЛИ ЗДЕСЬ', 540, 330, { size: 58, bg: BURNT, sc: pop12(t, t0 + .05), rot: -.02 });
}
function s6(t, t0) {
  bg(t); cam(540, 960, 1.02, t); reset(); fillOnly(rect(-60, 1400, 1200, 700), '#d8c7a3', { boil: 0 }); bag(380, 1260, .9, 1);
  const fk = clamp((t - S(6, 1)) * 1.5); reset(); translate(lerp(380, 760, ss(fk)), lerp(1100, 980, ss(fk)) - Math.sin(fk * Math.PI) * 200); rotate(fk * 4); shape(rr(-10, -10, 20, 170, 8), { fill: '#cfd8dc', lw: 5 }); for (let i = -1; i <= 1; i++) shape(rr(i * 18 - 5, -80, 10, 80, 4), { fill: '#cfd8dc', lw: 4 }); reset();
  person(760, 1620, .75, t, { face: -1, hood: BURNT, look: [-1, -1], mouth: { o: .2, sm: .9 } });
  sticker('ЧТО ВАМ ЧАЩЕ ВСЕГО', 540, 280, { size: 62, bg: WHITE, fill: NAVY, sc: pop12(t, t0 + .05), rot: -.03 }); sticker('ЗАБЫВАЮТ ПОЛОЖИТЬ?', 540, 400, { size: 62, bg: WHITE, fill: NAVY, sc: pop12(t, t0 + .25), rot: .02 });
  if (t > S(6, 1)) sticker('МНЕ — ВИЛКУ', 540, 540, { size: 56, bg: ORG, sc: pop12(t, S(6, 1)), font: 'Rubik', w: 900, rot: -.02 });
  if (t > S(6, 2)) sticker('💬 ПИШИТЕ СВОЁ', 540, 670, { size: 56, bg: TEAL, sc: pop12(t, S(6, 2)), font: 'Rubik', w: 900, rot: .02 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const F = [s1, s2, s3, s4, s5, s6]; let k = 1; while (k < 6 && t >= B(k + 1) - .1) k++;
  F[k - 1](t, B(k) - .1); reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
