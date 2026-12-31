// «Итоги 2026 · 05 Туризм» — Jan–Sep 2026 accommodation stats (BNS via inform.kz, airpress, lada.kz; gov.kz MinTourism): 8.3 mn visitors, 7.2 mn residents, 1.1 mn (1.15 mn per ministry, +5.8%) foreigners; China 218.9k top; then India, USA, Germany, Korea; Almaty 1.96 mn tourists, 51.5% of foreign guests (time.kz, centralasia.media, airpress); accommodation revenue 306.9 bn ₸ +14.5% (inform.kz, gov.kz); tourism investment +68% (gov.kz, baq.kz).
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, dot, reset } from './toon.js';
import { T, sticker, subs, pop12, rays, cam } from './base.js';
import { NAVY, WHITE, GOLD, SKY, RED, GREEN, DIM, eo, eb, fmt, bg, header, wipe, kicker, title, bigNum, bars, line, card, cta } from './series.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j] ?? SH['b' + k][0];
const C = '#2ec5ff', C2 = '#0e2f5a', C3 = '#081a33', PINK = '#ff6fae';

function plane(x, y, s, t) { reset(); translate(x, y); rotate(-.18); scale(s, s); fillOnly([[-160, -14], [140, -18], [180, 0], [140, 18], [-160, 14]], WHITE, { boil: 0 }); fillOnly([[-10, -10], [-80, -120], [-40, -120], [60, -10]], SILV_(), { boil: 0 }); fillOnly([[-10, 10], [-80, 120], [-40, 120], [60, 10]], SILV_(), { boil: 0 }); fillOnly([[-150, -10], [-190, -70], [-165, -70], [-120, -10]], C, { boil: 0 }); reset(); }
function SILV_() { return '#c9d3df'; }
function trail(x0, y0, x1, y1, t, k) { reset(); const n = 14; for (let i = 0; i < n * k; i++) { const f = i / n; shape(ell(lerp(x0, x1, f), lerp(y0, y1, f) + Math.sin(f * 6 + t) * 10, 8, 8), { fill: 'rgba(255,255,255,.5)', lw: 0, boil: 0 }); } }
function mountains(y, t) { reset(); fillOnly([[0, y], [180, y - 260], [330, y - 120], [520, y - 380], [700, y - 150], [860, y - 300], [1080, y - 90], [1080, H], [0, H]], '#1b4a7a', { boil: 0 }); fillOnly([[520, y - 380], [470, y - 300], [560, y - 290]], WHITE, { boil: 0 }); fillOnly([[180, y - 260], [150, y - 210], [215, y - 205]], WHITE, { boil: 0 }); reset(); }
function pie(x, y, r, frac, t, at, col, rest = 'rgba(255,255,255,.1)') { const k = eo((t - at) / 1.2); reset(); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = rest; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.fillStyle = col; g.beginPath(); g.moveTo(x, y); g.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * frac * k); g.fill(); g.fillStyle = C3; g.beginPath(); g.arc(x, y, r * .58, 0, TAU); g.fill(); g.restore(); }

function s1(t) { bg(t, C3, C2, C); cam(540, 960, 1, t); mountains(1500, t); const px = 200 + ((t * 120) % 900); trail(px - 520, 1150, px - 120, 1080, t, 1); plane(px, 1070, 1.1, t);
  sticker('ИТОГИ ГОДА: ТУРИЗМ', 540, 300, { size: 54, bg: GOLD, fill: NAVY, rot: -.02, sc: 1 });
  T('8,3 МЛН', 540, 520, { size: 200, font: 'Russo', w: 400, fill: C, lw: 0 }); T('ГОСТЕЙ ГОСТИНИЦ', 540, 640, { size: 64, font: 'Russo', w: 400, fill: WHITE, lw: 0 }); T('ЯНВАРЬ – СЕНТЯБРЬ 2026', 540, 720, { size: 44, font: 'Russo', w: 400, fill: DIM, lw: 0 }); }
function s2(t, t0) { bg(t, C3, C2, C); kicker('КТО ЭТИ ГОСТИ', 300, t, t0, C); pie(540, 760, 280, 7.2 / 8.3, t, t0 + .2, C, PINK);
  T('8,3', 540, 760, { size: 120, font: 'Russo', w: 400, fill: WHITE, lw: 0 }); T('МЛН', 540, 830, { size: 44, font: 'Russo', w: 400, fill: DIM, lw: 0 });
  card(300, 1250, 440, 210, '7,2 МЛН', 'казахстанцы', C, t, t0 + .6); if (t > S(2, 1) - .1) card(780, 1250, 440, 210, '1,1+ МЛН', 'иностранцы', PINK, t, S(2, 1)); }
function s3(t, t0) { bg(t, C3, C2, C); kicker('ИНОСТРАНЦЫ: КТО ЕДЕТ', 300, t, t0, PINK); title('КИТАЙ — №1', 400, t, t0 + .2, WHITE, 96); bigNum(219, 0, '', ' ТЫС.', 640, t, t0 + .4, t0 + 1.6, PINK, 190);
  ['ИНДИЯ', 'США', 'ГЕРМАНИЯ', 'КОРЕЯ'].forEach((s_, i) => { const a = S(3, 1) + i * .3; if (t > a) sticker((i + 2) + '. ' + s_, 540, 880 + i * 115, { size: 50, bg: 'rgba(255,255,255,.1)', fill: WHITE, sc: pop12(t, a), rot: (i % 2 ? .02 : -.02) }); }); }
function s4(t, t0) { bg(t, C3, C2, C); mountains(1780, t); kicker('АЛМАТЫ', 300, t, t0, GOLD, 64); bigNum(1.96, 2, '', ' МЛН', 480, t, t0 + .2, t0 + 1.4, GOLD, 170); T('ТУРИСТОВ ЗА 9 МЕСЯЦЕВ', 540, 580, { size: 50, font: 'Russo', w: 400, fill: WHITE, lw: 0, alpha: eo((t - t0 - .4) / .4) });
  if (t > S(4, 1) - .1) { pie(540, 950, 220, .515, t, S(4, 1), GOLD); T('51,5%', 540, 975, { size: 90, font: 'Russo', w: 400, fill: GOLD, lw: 0 }); T('всех иностранных гостей страны', 540, 1250, { size: 44, font: 'Rubik', w: 900, fill: WHITE, lw: 0 }); } }
function s5(t, t0) { bg(t, C3, C2, C); kicker('ДЕНЬГИ ТУРИЗМА', 300, t, t0, GREEN); bigNum(306, 0, '', ' МЛРД ₸', 480, t, t0 + .2, t0 + 1.4, GREEN, 150); T('доход мест размещения · +14,5%', 540, 580, { size: 46, font: 'Rubik', w: 900, fill: WHITE, lw: 0, alpha: eo((t - t0 - .5) / .4) });
  if (t > S(5, 1) - .1) { kicker('ИНВЕСТИЦИИ В ТУРИЗМ', 780, t, S(5, 1), GOLD, 50); bigNum(68, 0, '+', '%', 1000, t, S(5, 1) + .2, S(5, 1) + 1.4, GOLD, 220); } }
function s6(t, t0) { bg(t, C3, C2, C); const items = [['8,3 МЛН', 'гостей'], ['1,1+ МЛН', 'иностранцев'], ['1,96 МЛН', 'Алматы'], ['+68%', 'инвестиции']]; items.forEach(([v, l], i) => card(290 + (i % 2) * 500, 1060 + Math.floor(i / 2) * 250, 440, 210, v, l, i === 3 ? GOLD : C, t, t0 + .3 + i * .2));
  cta(t, t0, 'КУДА ПО КАЗАХСТАНУ', 'ВЫ СЪЕЗДИЛИ В 2026?', 'Я — В ТУРКЕСТАН', '💬 ПИШИТЕ СВОЙ МАРШРУТ', S(6, 1), S(6, 2), GOLD, C); }
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  let k = 1; while (k < 6 && t >= B(k + 1) - .1) k++; const t0 = B(k) - .1;
  [s1, s2, s3, s4, s5, s6][k - 1](t, t0);
  reset(); header(t, TOTAL, '05', 'ТУРИЗМ', C); for (let j = 2; j <= 6; j++) wipe(t, B(j) - .32, j % 2 ? C : GOLD, WHITE); reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
