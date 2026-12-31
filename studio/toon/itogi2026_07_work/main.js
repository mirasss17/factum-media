// «Итоги 2026 · 07 Работа» (no voice — Google TTS daily quota spent). BNS Q3 2026 via informburo.kz, airpress.kz, nur.kz, exclusive.kz, standard.kz, ulysmedia.kz, the-tenge.kz: mean wage 463 834 ₸ (+8% y/y), median 332 259 ₸, real wage index 98.4% (−1.6%), fastest growth: agriculture +20.2%, Turkestan region +15.2%.
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, dot, reset } from './toon.js';
import { T, sticker, subs, pop12, rays, cam } from './base.js';
import { NAVY, WHITE, GOLD, SKY, RED, GREEN, DIM, eo, eb, fmt, bg, header, wipe, kicker, title, bigNum, bars, line, card, cta } from './series.js';
import { SH, TOTAL } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j] ?? SH['b' + k][0];
const C = '#3ee08f', C2 = '#0d3a2a', C3 = '#06180f';
const txt = (s_, y, size, col = WHITE, a = 1, font = 'Russo') => T(s_, 540, y, { size, font, w: font === 'Russo' ? 400 : 900, fill: col, lw: 0, alpha: a });
function bill(x, y, r, t, i) { reset(); translate(x, y); rotate(r + Math.sin(t * 2 + i) * .08); shape(rr(-110, -55, 220, 110, 14), { fill: '#7fd8a6', lw: 6, line: '#2d7a52', boil: 0 }); shape(ell(0, 0, 34, 34), { fill: '#2d7a52', lw: 0, boil: 0 }); reset(); T('₸', x, y + 16, { size: 44, font: 'Russo', w: 400, fill: '#d9ffe9', lw: 0 }); }
function rain(t, n = 10) { for (let i = 0; i < n; i++) { const y = ((hash(i) * H + t * 260) % (H + 300)) - 150; bill(80 + hash(i + 5) * 920, y, hash(i + 2) * 2 - 1, t, i); } }
function wallet(x, y, t, k) { reset(); translate(x, y); shape(rr(-200, -120, 400, 240, 40), { fill: '#6b4a2b', lw: 0, boil: 0 }); shape(rr(80, -50, 140, 100, 30), { fill: '#86603a', lw: 0, boil: 0 }); reset(); for (let i = 0; i < 3; i++) { const f = clamp(k - i * .2); if (f > 0) { reset(); shape(rr(x - 150 + i * 40, y - 120 - f * 160, 200, 100, 12), { fill: `rgba(127,216,166,${1 - f})`, lw: 0, boil: 0 }); } } }
function s1(t) { bg(t, C3, C2, C); for (let i = 0; i < 9; i++) bill(120 + (i % 5) * 210 + (i > 4 ? 100 : 0), 1250 + (i > 4 ? 170 : 0) + Math.sin(t * 2 + i) * 14, (hash(i) - .5) * .8, t, i); sticker('ИТОГИ ГОДА: РАБОТА', 540, 300, { size: 54, bg: GOLD, fill: NAVY, rot: -.02, sc: 1 });
  txt('463 834 ₸', 520, 170, C); txt('СРЕДНЯЯ ЗАРПЛАТА', 640, 62); txt('3 КВАРТАЛ 2026', 720, 44, DIM); sticker('+8% ЗА ГОД', 760, 880, { size: 60, bg: C, fill: NAVY, rot: .04, sc: 1 }); }
function s2(t, t0) { bg(t, C3, C2, C); kicker('НО ЭТО «СРЕДНЯЯ»', 300, t, t0, GOLD, 60); bars([['СРЕДНЯЯ', 463834, C, '463 834 ₸'], ['МЕДИАНА', 332259, GOLD, '332 259 ₸']], 480, t, t0 + .3, { max: 470000, gap: 190 });
  if (t > S(2, 1) - .1) { sticker('ПОЛОВИНА ЛЮДЕЙ', 540, 1000, { size: 64, bg: WHITE, fill: NAVY, sc: pop12(t, S(2, 1)), rot: -.02 }); sticker('ПОЛУЧАЕТ МЕНЬШЕ 332 ТЫС.', 540, 1130, { size: 54, bg: GOLD, fill: NAVY, sc: pop12(t, S(2, 1) + .25), rot: .02 }); } }
function s3(t, t0) { bg(t, C3, C2, C); kicker('А С УЧЁТОМ ЦЕН', 300, t, t0, RED, 60); bigNum(1.6, 1, '−', '%', 520, t, t0 + .2, t0 + 1.2, RED, 240); txt('реальная зарплата за год', 640, 50, WHITE, eo((t - t0 - .4) / .4), 'Rubik'); wallet(540, 1050, t, clamp((t - t0 - .6) / 2));
  if (t > S(3, 1) - .1) { card(300, 1400, 440, 210, '+8%', 'зарплата', C, t, S(3, 1)); card(780, 1400, 440, 210, '+9,2%', 'цены', RED, t, S(3, 1) + .3); } }
function s4(t, t0) { bg(t, C3, C2, C); for (let i = 0; i < 5; i++) bill(160 + i * 190, 1300 + Math.sin(t * 2 + i) * 14, (hash(i + 3) - .5) * .8, t, i); kicker('КОМУ ПОДНЯЛИ БОЛЬШЕ ВСЕХ', 300, t, t0, C, 50); card(540, 560, 800, 240, '+20,2%', 'сельское хозяйство', C, t, t0 + .2); if (t > S(4, 1) - .1) card(540, 880, 800, 240, '+15,2%', 'Туркестанская область', GOLD, t, S(4, 1)); }
function s5(t, t0) { bg(t, C3, C2, C); const items = [['463 834 ₸', 'средняя'], ['332 259 ₸', 'медиана'], ['−1,6%', 'реально'], ['+20,2%', 'агро']]; items.forEach(([v, l], i) => card(290 + (i % 2) * 500, 1060 + Math.floor(i / 2) * 250, 440, 210, v, l, i === 2 ? RED : C, t, t0 + .3 + i * .2));
  cta(t, t0, 'ВАША ЗАРПЛАТА', 'В 2026 ВЫРОСЛА?', 'У МЕНЯ — ОСТАЛАСЬ ТА ЖЕ', '💬 ПИШИТЕ, КАК У ВАС', S(5, 1), S(5, 2), GOLD, C); }
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  let k = 1; while (k < 5 && t >= B(k + 1) - .1) k++; const t0 = B(k) - .1;
  [s1, s2, s3, s4, s5][k - 1](t, t0);
  reset(); header(t, TOTAL, '07', 'РАБОТА', C); for (let j = 2; j <= 5; j++) wipe(t, B(j) - .32, j % 2 ? C : GOLD, WHITE);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
