// «Итоги 2026 · 06 Население» (no voice — Google TTS daily quota spent; big on-screen text). BNS via inform.kz, vechastana.kz, ztgzt.kz: population 1 Nov 2026 = 20 646 602; +146 780 since Jan (natural 141 230, migration +5 550); births Jan–Sep −8.9% (inbusiness.kz/BNS), Jan–Oct −9.6% (qazatlas/BNS) → «почти на 10% меньше»; urban share ~64% (BNS 64.3%, ru.wikipedia ~63%).
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, dot, reset } from './toon.js';
import { T, sticker, subs, pop12, rays, cam } from './base.js';
import { NAVY, WHITE, GOLD, SKY, RED, GREEN, DIM, eo, eb, fmt, bg, header, wipe, kicker, title, bigNum, bars, line, card, cta } from './series.js';
import { SH, TOTAL } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j] ?? SH['b' + k][0];
const C = '#b48cff', C2 = '#2a1a4a', C3 = '#120a24', PINK = '#ff6fae';
function folk(x, y, s, col, t, i) { reset(); const b = Math.abs(Math.sin(t * 5 + i)) * 10 * s; shape(ell(x, y - 120 * s - b, 30 * s, 30 * s), { fill: '#f2c9a0', lw: 0, boil: 0 }); shape(rr(x - 36 * s, y - 88 * s - b, 72 * s, 96 * s, 30 * s), { fill: col, lw: 0, boil: 0 }); }
function crowd(y, n, t, k = 1) { for (let i = 0; i < n * k; i++) folk(80 + (i % 10) * 102, y + Math.floor(i / 10) * 150, .9, [C, PINK, GOLD, SKY, GREEN][i % 5], t, i); }
function baby(x, y, t) { reset(); translate(x, y + Math.sin(t * 3) * 6); shape(rr(-110, -40, 220, 110, 55), { fill: WHITE, lw: 0, boil: 0 }); shape(ell(-70, -50, 62, 62), { fill: '#f2c9a0', lw: 0, boil: 0 }); shape(ell(-88, -58, 8, 8), { fill: NAVY, lw: 0, boil: 0 }); shape(ell(-52, -58, 8, 8), { fill: NAVY, lw: 0, boil: 0 }); reset(); }
function pie(x, y, r, frac, t, at, col) { const k = eo((t - at) / 1.2); reset(); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.fillStyle = col; g.beginPath(); g.moveTo(x, y); g.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * frac * k); g.fill(); g.fillStyle = C3; g.beginPath(); g.arc(x, y, r * .58, 0, TAU); g.fill(); g.restore(); }
const txt = (s_, y, size, col = WHITE, a = 1, font = 'Russo') => T(s_, 540, y, { size, font, w: font === 'Russo' ? 400 : 900, fill: col, lw: 0, alpha: a });
function s1(t) { bg(t, C3, C2, C); crowd(1250, 30, t, 1); sticker('ИТОГИ ГОДА: НАСЕЛЕНИЕ', 540, 300, { size: 52, bg: GOLD, fill: NAVY, rot: -.02, sc: 1 });
  txt('20 646 602', 520, 170, C); txt('ЧЕЛОВЕКА В КАЗАХСТАНЕ', 650, 58); txt('НА 1 НОЯБРЯ 2026', 730, 44, DIM); if (t > S(1, 1)) sticker('≈ 20,65 МЛН', 540, 900, { size: 60, bg: WHITE, fill: NAVY, sc: pop12(t, S(1, 1)), rot: .03 }); }
function s2(t, t0) { bg(t, C3, C2, C); crowd(1480, 20, t, eo((t - t0) / 2)); kicker('ЗА 10 МЕСЯЦЕВ НАС СТАЛО БОЛЬШЕ НА', 300, t, t0, C, 44); bigNum(146780, 0, '+', '', 480, t, t0 + .2, t0 + 1.6, GREEN, 170);
  if (t > S(2, 1) - .2) { bars([['РОЖДЕНИЯ − СМЕРТИ', 141230, GREEN, '141 230'], ['МИГРАЦИЯ', 5550, SKY, '+5 550']], 720, t, S(2, 1) - .2, { max: 141230, gap: 190 }); txt('96% прироста — за счёт рождаемости', 1180, 44, WHITE, eo((t - S(2, 1) - 1.2) / .4), 'Rubik'); } }
function s3(t, t0) { bg(t, C3, C2, C); kicker('НО ДЕТЕЙ РОДИЛОСЬ', 300, t, t0, PINK, 60); txt('ПОЧТИ НА 10%', 480, 120, PINK, eo((t - t0 - .2) / .3)); txt('МЕНЬШЕ, ЧЕМ В 2025', 590, 70, WHITE, eo((t - t0 - .4) / .3)); baby(540, 900, t);
  if (t > S(3, 1) - .1) { card(300, 1250, 440, 210, '−8,9%', 'янв–сен', PINK, t, S(3, 1)); card(780, 1250, 440, 210, '−9,6%', 'янв–окт', PINK, t, S(3, 1) + .3); } }
function s4(t, t0) { bg(t, C3, C2, C); kicker('ГДЕ ЖИВУТ', 300, t, t0, GOLD, 64); pie(540, 760, 280, .643, t, t0 + .2, GOLD); txt('≈ 2/3', 790, 110, GOLD); txt('в городах', 855, 38, WHITE, 1, 'Rubik');
  if (t > S(4, 1) - .1) card(540, 1250, 700, 220, '13,3 МЛН', 'горожан · 64,3%', GOLD, t, S(4, 1)); }
function s5(t, t0) { bg(t, C3, C2, C); const items = [['20,65 МЛН', 'население'], ['+146 780', 'за 10 мес.'], ['≈ −10%', 'рождений'], ['64%', 'в городах']]; items.forEach(([v, l], i) => card(290 + (i % 2) * 500, 1060 + Math.floor(i / 2) * 250, 440, 210, v, l, i === 2 ? PINK : C, t, t0 + .3 + i * .2));
  cta(t, t0, 'В ВАШЕЙ СЕМЬЕ В 2026', 'КТО-ТО РОДИЛСЯ?', 'У НАС — ПЛЕМЯННИЦА', '💬 ПИШИТЕ, КТО У ВАС', S(5, 1), S(5, 2), GOLD, C); }
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  let k = 1; while (k < 5 && t >= B(k + 1) - .1) k++; const t0 = B(k) - .1;
  [s1, s2, s3, s4, s5][k - 1](t, t0);
  reset(); header(t, TOTAL, '06', 'НАСЕЛЕНИЕ', C); for (let j = 2; j <= 5; j++) wipe(t, B(j) - .32, j % 2 ? C : GOLD, WHITE);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
