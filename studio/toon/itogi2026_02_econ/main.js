// «Итоги 2026 · 02 Экономика» — GDP Jan–Nov 2026 +4.7% (BNS via inform.kz, kaztag, finversia, airpress, 1prime); +0.2 pp vs Jan–Oct; non-resource sector main driver; construction +14%, manufacturing +9.9%, transport & storage +7.1%, trade +6.3%, communications +5.3%, industry +4.1%, mining the only negative major sector (inform.kz, nur.kz, airpress); base rate 18% Jan/Mar 2026 → 15.75% (nationalbank.kz, 24.kz).
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, dot, reset } from './toon.js';
import { T, sticker, subs, pop12, rays, cam } from './base.js';
import { NAVY, WHITE, GOLD, SKY, RED, GREEN, DIM, eo, eb, fmt, bg, header, wipe, kicker, title, bigNum, bars, line, card, cta } from './series.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j] ?? SH['b' + k][0];
const C = GREEN, C2 = '#0f3d3a', C3 = '#0b1f2e';

function arrowUp(x, y, s, t, col = C) { reset(); translate(x, y + Math.sin(t * 3) * 10); scale(s, s); fillOnly([[0, -120], [90, -20], [35, -20], [35, 110], [-35, 110], [-35, -20], [-90, -20]], col, { boil: 0 }); reset(); }
function crane(x, y, s, t) { reset(); translate(x, y); scale(s, s); stroke([[0, 0], [0, -520]], 16, { line: GOLD, boil: 0 }); stroke([[-120, -500], [380, -500]], 14, { line: GOLD, boil: 0 }); stroke([[0, -560], [-120, -500]], 6, { line: GOLD, boil: 0 }); stroke([[0, -560], [380, -500]], 6, { line: GOLD, boil: 0 }); const hx = 120 + 180 * (0.5 + 0.5 * Math.sin(t * .9)); stroke([[hx, -500], [hx, -300]], 4, { line: WHITE, boil: 0 }); shape(rr(hx - 50, -300, 100, 50, 6), { fill: SKY, lw: 0, boil: 0 }); for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) shape(rr(-360 + j * 120, -60 - i * 70, 100, 60, 6), { fill: i < 3 + (t * 1.2 % 3) ? 'rgba(255,255,255,.85)' : 'rgba(255,255,255,.15)', lw: 0, boil: 0 }); reset(); }

function s1(t) { // hook — frame 0
  bg(t, C3, C2, C); cam(540, 960, 1, t); rays(540, 1150, 18, ['rgba(47,211,154,.18)', 'rgba(47,211,154,0)'], t * .2); arrowUp(540, 1300, 1.4, t);
  T('+4,7%', 540, 470, { size: 230, font: 'Russo', w: 400, fill: C, lw: 0 }); T('ВВП ЗА 11 МЕСЯЦЕВ', 540, 590, { size: 64, font: 'Russo', w: 400, fill: WHITE, lw: 0 });
  sticker('ЧТО РОСЛО, А ЧТО — НЕТ', 540, 300, { size: 56, bg: GOLD, fill: NAVY, rot: -.02, sc: 1 }); [['СТРОЙКА +14%', GOLD], ['ОБРАБОТКА +9,9%', C], ['ГОРНОДОБЫЧА ↓', RED]].forEach(([s_, c_], i) => { reset(); shape(rr(140, 700 + i * 0, 0, 0, 0), { fill: c_, lw: 0, boil: 0 }); sticker(s_, 540, 720 + i * 100, { size: 44, bg: 'rgba(0,0,0,.35)', fill: c_, rot: 0, sc: 1 }); });
}
function s2(t, t0) { bg(t, C3, C2, C); kicker('ЯНВ–ОКТ → ЯНВ–НОЯ', 300, t, t0); line([['ЯНВ–ОКТ', 4.5], ['ЯНВ–НОЯ', 4.7]], 560, 420, t, t0 + .2, { min: 4.3, max: 4.8, col: C, d: 1 }); if (t > S(2, 1) - .1) card(540, 1350, 860, 220, 'НЕСЫРЬЕВОЙ СЕКТОР', 'главный вклад в рост', GOLD, t, S(2, 1)); }
function s3(t, t0) { bg(t, '#1d1a0b', '#3d3210', GOLD); crane(640, 1420, 1.2, t); kicker('ЛИДЕР ГОДА', 300, t, t0, GOLD); title('СТРОИТЕЛЬСТВО', 400, t, t0 + .2, WHITE, 92); bigNum(14, 0, '+', '%', 640, t, t0 + .4, t0 + 1.8, GOLD, 240); }
function s4(t, t0) { bg(t, C3, C2, C); kicker('ОТРАСЛИ · ЯНВ–НОЯ 2026', 270, t, t0, C, 46);
  const rows = [['Строительство', 14, GOLD], ['Обрабатывающая пром.', 9.9, C], ['Транспорт и склады', 7.1, C], ['Торговля', 6.3, C], ['Связь', 5.3, C], ['Промышленность в целом', 4.1, C], ['Горнодобыча', -1, RED]];
  const vis = t < S(5, 0) - .1 ? 3 : t < S(6, 0) - .1 ? 6 : 7; bars(rows.slice(0, vis).map(r => r[0] === 'Горнодобыча' ? [r[0], -1.2, RED, 'В МИНУСЕ'] : r), 400, t, t0 + .2, { max: 15, gap: 160 });
}
function s7(t, t0) { bg(t, '#0b1638', '#16275e', GOLD); kicker('БАЗОВАЯ СТАВКА НАЦБАНКА', 300, t, t0, GOLD, 50); line([['ЯНВ', 18], ['ОКТ', 15.75], ['ДЕК', 15.75]], 600, 520, t, t0 + .3, { min: 15, max: 18.5, col: GOLD, d: 2 }); if (t > S(7, 1) - .1) card(540, 1330, 760, 180, '−2,25 П.П. ЗА ГОД', 'кредиты постепенно дешевеют', C, t, S(7, 1)); }
function s8(t, t0) { bg(t, C3, C2, C); const items = [['+4,7%', 'ВВП'], ['+14%', 'стройка'], ['+9,9%', 'обработка'], ['15,75%', 'ставка']]; items.forEach(([v, l], i) => card(290 + (i % 2) * 500, 1060 + Math.floor(i / 2) * 250, 440, 210, v, l, i === 3 ? GOLD : C, t, t0 + .3 + i * .2));
  cta(t, t0, 'ВАША ОТРАСЛЬ В 2026', 'РОСЛА ИЛИ НЕТ?', 'Я В МЕДИА — У НАС РОСТ', '💬 ПИШИТЕ СВОЮ', S(8, 1), S(8, 2), GOLD, C); }
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  let k = 1; while (k < 8 && t >= B(k + 1) - .1) k++; const t0 = B(k) - .1;
  if (k === 1) s1(t); else if (k === 2) s2(t, t0); else if (k === 3) s3(t, t0); else if (k <= 6) s4(t, B(4) - .1); else if (k === 7) s7(t, t0); else s8(t, t0);
  reset(); header(t, TOTAL, '02', 'ЭКОНОМИКА', C); for (const j of [2, 3, 4, 7, 8]) wipe(t, B(j) - .32, j % 2 ? C : GOLD, WHITE); reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
