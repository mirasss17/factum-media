// «Итоги 2026 · 04 Авто» — production Jan–Nov 2026: 189 781 units +29.6% (BNS/KAO via forbes.kz, inform.kz, the-tenge.kz, airpress.kz, bizmedia.kz); cars 176 669 +33.1%, trucks −3.9%, buses −13.6%, special +10.8%, trailers −0.5%; Kostanay plant 73 894 (kursiv, bizmedia); new-vehicle sales Jan–Nov 210 633 +1.6% vs 207 395 (KAO via airpress, bizmedia, kursiv); Nov 22 928 best month of 2026, −10.9% vs 25 747; 2025 market +14.8%, 2026 forecast ~+1% (kursiv/Orbis Auto, lada.kz).
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, dot, reset } from './toon.js';
import { T, sticker, subs, pop12, rays, cam } from './base.js';
import { NAVY, WHITE, GOLD, SKY, RED, GREEN, DIM, eo, eb, fmt, bg, header, wipe, kicker, title, bigNum, bars, line, card, cta } from './series.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j] ?? SH['b' + k][0];
const C = '#ff8a2e', C2 = '#3a1f12', C3 = '#140b08';

function car(x, y, s, t, col = C) { reset(); translate(x, y + Math.sin(t * 14) * 2); scale(s, s);
  fillOnly([[-200, 0], [-190, -60], [-90, -70], [-40, -130], [90, -130], [150, -70], [200, -55], [205, 0]], col, { boil: 0 });
  fillOnly([[-30, -118], [40, -118], [40, -74], [-70, -74]], '#bfe6ff', { boil: 0 }); fillOnly([[55, -118], [85, -118], [130, -74], [55, -74]], '#bfe6ff', { boil: 0 });
  reset(); [-120, 125].forEach(wx => { shape(ell(x + wx * s, y + 4 * s, 44 * s, 44 * s), { fill: '#1a1a1a', lw: 0, boil: 0 }); shape(ell(x + wx * s, y + 4 * s, 18 * s, 18 * s), { fill: '#bbb', lw: 0, boil: 0 }); }); reset(); }
function road(y, t) { reset(); shape(rect(0, y, W, 120), { fill: '#2a2a2e', lw: 0, boil: 0 }); for (let i = -1; i < 8; i++) { const x = ((i * 180 - t * 400) % 1260 + 1260) % 1260 - 180; shape(rect(x, y + 54, 100, 12), { fill: GOLD, lw: 0, boil: 0 }); } }
function factory(x, y, t) { reset(); fillOnly([[x - 260, y], [x - 260, y - 160], [x - 160, y - 230], [x - 160, y - 160], [x - 60, y - 230], [x - 60, y - 160], [x + 40, y - 230], [x + 40, y - 160], [x + 260, y - 160], [x + 260, y]], '#5a3a2a', { boil: 0 });
  shape(rect(x + 150, y - 330, 50, 170), { fill: '#4a2e22', lw: 0, boil: 0 }); for (let i = 0; i < 3; i++) { const f = ((t * .6 + i / 3) % 1); shape(ell(x + 175 + f * 60, y - 350 - f * 160, 30 + f * 40, 30 + f * 40), { fill: `rgba(255,255,255,${.35 * (1 - f)})`, lw: 0, boil: 0 }); }
  for (let i = 0; i < 4; i++) shape(rect(x - 220 + i * 110, y - 110, 70, 50), { fill: GOLD, lw: 0, boil: 0 }); reset(); }

function s1(t) { bg(t, C3, C2, C); cam(540, 960, 1, t); road(1460, t); car(300 + Math.sin(t * .8) * 40, 1450, 1.15, t);
  sticker('ИТОГИ ГОДА: АВТО', 540, 300, { size: 54, bg: GOLD, fill: NAVY, rot: -.02, sc: 1 });
  T('189 781', 540, 520, { size: 190, font: 'Russo', w: 400, fill: C, lw: 0 }); T('МАШИНА СОБРАНА', 540, 640, { size: 64, font: 'Russo', w: 400, fill: WHITE, lw: 0 }); T('В КАЗАХСТАНЕ · ЯНВ–НОЯ 2026', 540, 720, { size: 44, font: 'Russo', w: 400, fill: DIM, lw: 0 });
  sticker('+29,6% К 2025', 780, 880, { size: 56, bg: GREEN, fill: NAVY, rot: .04, sc: 1 }); }
function s2(t, t0) { bg(t, C3, C2, C); kicker('ЧТО СОБИРАЛИ', 300, t, t0, C); card(540, 520, 700, 220, '176 669', 'легковых · +33,1%', C, t, t0 + .2);
  if (t > S(2, 1) - .3) bars([['ЛЕГКОВЫЕ', 33.1, GREEN], ['СПЕЦТЕХНИКА', 10.8, GREEN], ['ПРИЦЕПЫ', -0.5], ['ГРУЗОВИКИ', -3.9], ['АВТОБУСЫ', -13.6]], 820, t, S(2, 1) - .3, { max: 35, gap: 150 }); }
function s3(t, t0) { bg(t, C3, C2, C); kicker('ГЛАВНЫЙ АВТОЗАВОД', 300, t, t0, GOLD); title('КОСТАНАЙ', 400, t, t0 + .2, WHITE, 110); bigNum(73894, 0, '', '', 620, t, t0 + .4, t0 + 1.8, GOLD, 180);
  T('машин за 11 месяцев', 540, 720, { size: 50, font: 'Rubik', w: 900, fill: WHITE, lw: 0, alpha: eo((t - t0 - .6) / .4) }); T('≈ 2 из 5 машин страны', 540, 800, { size: 46, font: 'Rubik', w: 900, fill: DIM, lw: 0, alpha: eo((t - t0 - 1.2) / .4) }); factory(540, 1380, t); }
function s4(t, t0) { bg(t, C3, C2, C); kicker('А ПРОДАЖИ?', 300, t, t0, RED, 64); bigNum(210633, 0, '', '', 480, t, t0 + .2, t0 + 1.6, WHITE, 170); T('новых машин продано · янв–ноя', 540, 580, { size: 46, font: 'Rubik', w: 900, fill: DIM, lw: 0, alpha: eo((t - t0 - .4) / .4) });
  bars([['ВЫПУСК', 29.6, GREEN], ['ПРОДАЖИ', 1.6, C]], 860, t, t0 + 1.4, { max: 30, gap: 190 }); if (t > t0 + 3.6) sticker('ПОЧТИ ВСТАЛИ', 540, 1340, { size: 64, bg: RED, fill: WHITE, sc: pop12(t, t0 + 3.6), rot: -.03 }); }
function s5(t, t0) { bg(t, C3, C2, C); sticker('ЛУЧШИЙ МЕСЯЦ 2026', 540, 300, { size: 54, bg: GOLD, fill: NAVY, sc: pop12(t, t0 + .05), rot: .02 }); title('НОЯБРЬ', 430, t, t0 + .2, WHITE, 110);
  bars([['НОЯБРЬ 2025', 25747, DIM, '25 747'], ['НОЯБРЬ 2026', 22928, C, '22 928']], 640, t, t0 + .5, { max: 26000, gap: 190 }); if (t > S(5, 1) - .1) card(540, 1180, 600, 240, '−10,9%', 'к ноябрю прошлого года', RED, t, S(5, 1)); }
function s6(t, t0) { bg(t, C3, C2, C); const items = [['189 781', 'собрали'], ['+29,6%', 'выпуск'], ['210 633', 'продали'], ['≈ +1%', 'рынок 2026 · был +14,8%']]; items.forEach(([v, l], i) => card(290 + (i % 2) * 500, 1060 + Math.floor(i / 2) * 250, 440, 210, v, l, i % 2 ? GOLD : C, t, t0 + .3 + i * .2));
  cta(t, t0, 'ВЫ В 2026 КУПИЛИ МАШИНУ', 'ИЛИ ОТЛОЖИЛИ?', 'Я — ОТЛОЖИЛ', '💬 ПИШИТЕ, КАК У ВАС', S(6, 1), S(6, 2), GOLD, C); }
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  let k = 1; while (k < 6 && t >= B(k + 1) - .1) k++; const t0 = B(k) - .1;
  [s1, s2, s3, s4, s5, s6][k - 1](t, t0);
  reset(); header(t, TOTAL, '04', 'АВТО', C); for (let j = 2; j <= 6; j++) wipe(t, B(j) - .32, j % 2 ? C : GOLD, WHITE); reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
