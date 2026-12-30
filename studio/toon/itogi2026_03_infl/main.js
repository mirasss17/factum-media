// «Итоги 2026 · 03 Инфляция» — BNS Nov 2026 (stat.gov.kz release; kursiv, kapital.kz, airpress, lsm.kz, forbes.kz): annual 9.2% (Oct 9.2%); monthly 0.8% (Oct 0.5%); paid services +11.3% (Oct 10.3%), non-food +10.3% (10.4%), food +6.9% (7.6%); gas via networks +31.4% top riser, then cold water and sewerage (vlast.kz, kursiv).
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, dot, reset } from './toon.js';
import { T, sticker, subs, pop12, rays, cam } from './base.js';
import { NAVY, WHITE, GOLD, SKY, RED, GREEN, DIM, eo, eb, fmt, bg, header, wipe, kicker, title, bigNum, bars, line, card, cta } from './series.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j] ?? SH['b' + k][0];
const C = '#ff7a3d', C2 = '#3a1410', C3 = '#1a0c14';

function tag(x, y, txt, s, t, col = C) { reset(); translate(x, y + Math.sin(t * 2.4 + x) * 8); rotate(Math.sin(t * 1.7 + y) * .08); scale(s, s); fillOnly([[-200, -50], [160, -50], [200, 0], [160, 50], [-200, 50]], col, { boil: 0 }); shape(ell(155, 0, 12, 12), { fill: C3, lw: 0, boil: 0 }); reset(); T(txt, x - 20 * s, y + 14 * s + Math.sin(t * 2.4 + x) * 8, { size: 42 * s, font: 'Russo', w: 400, fill: WHITE, lw: 0 }); }
function flame(x, y, s, t) { reset(); translate(x, y); scale(s, s); for (let i = 0; i < 3; i++) { const k = 1 - i * .28, w = Math.sin(t * 9 + i) * 10; fillOnly([[0, -260 * k + w], [110 * k, -60 * k], [80 * k, 60 * k], [0, 100 * k], [-80 * k, 60 * k], [-110 * k, -60 * k]], [C, GOLD, WHITE][i], { boil: 0 }); } shape(rr(-150, 100, 300, 40, 20), { fill: SKY, lw: 0, boil: 0 }); reset(); }

function s1(t) { bg(t, C3, C2, C); cam(540, 960, 1, t); rays(540, 1250, 18, ['rgba(255,122,61,.18)', 'rgba(255,122,61,0)'], t * .2);
  sticker('ЧТО ПОДОРОЖАЛО СИЛЬНЕЕ ВСЕГО', 540, 300, { size: 50, bg: GOLD, fill: NAVY, rot: -.02, sc: 1 });
  T('+9,2%', 540, 520, { size: 230, font: 'Russo', w: 400, fill: C, lw: 0 }); T('ЦЕНЫ ЗА ГОД · НОЯБРЬ', 540, 640, { size: 58, font: 'Russo', w: 400, fill: WHITE, lw: 0 });
  tag(330, 880, 'ГАЗ +31,4%', 1.05, t, RED); tag(720, 1030, 'УСЛУГИ +11,3%', 1.0, t, C); tag(360, 1180, 'ЕДА +6,9%', .95, t, GOLD); }
function s2(t, t0) { bg(t, C3, C2, C); kicker('ЦЕНЫ ЗА ОДИН МЕСЯЦ', 300, t, t0, C); line([['ОКТЯБРЬ', .5], ['НОЯБРЬ', .8]], 560, 420, t, t0 + .2, { min: .3, max: .9, col: C, d: 1 });
  if (t > S(2, 0) + 2) card(540, 1330, 820, 200, 'УСКОРЕНИЕ', 'месячный рост цен — в 1,6 раза быстрее', GOLD, t, S(2, 0) + 2); }
function s3(t, t0) { bg(t, C3, C2, C); kicker('БЫСТРЕЕ ВСЕГО ДОРОЖАЛИ', 300, t, t0, C); title('ПЛАТНЫЕ УСЛУГИ', 400, t, t0 + .2, WHITE, 86); bigNum(11.3, 1, '+', '%', 680, t, t0 + .4, t0 + 1.8, C, 240);
  if (t > t0 + 1.2) sticker('ОКТЯБРЬ БЫЛО +10,3%', 540, 900, { size: 46, bg: 'rgba(0,0,0,.35)', fill: GOLD, sc: pop12(t, t0 + 1.2) }); }
function s4(t, t0) { bg(t, C3, C2, C); kicker('РОСТ ЦЕН ЗА ГОД · ПО ГРУППАМ', 300, t, t0, C, 46);
  bars([['Платные услуги', 11.3, C], ['Непродовольственные', 10.3, GOLD], ['Продукты', 6.9, GREEN]], 460, t, t0 + .2, { max: 12, gap: 200 });
  if (t > S(4, 1)) card(540, 1250, 820, 180, 'ПРОДУКТЫ — МЕНЬШЕ ВСЕХ', 'но всё равно +6,9% за год', GREEN, t, S(4, 1)); }
function s5(t, t0) { bg(t, '#2a0808', '#4a1010', RED); flame(540, 1080, 1.4, t); kicker('РЕКОРДСМЕН ГОДА', 300, t, t0, GOLD); title('ГАЗ ПО СЕТЯМ', 400, t, t0 + .2, WHITE, 90); bigNum(31.4, 1, '+', '%', 640, t, t0 + .4, t0 + 1.8, RED, 230);
  if (t > S(5, 1) - .1) { sticker('ХОЛОДНАЯ ВОДА', 540, 1350, { size: 46, bg: SKY, fill: NAVY, sc: pop12(t, S(5, 1)), rot: -.03 }); sticker('КАНАЛИЗАЦИЯ', 540, 1460, { size: 46, bg: SKY, fill: NAVY, sc: pop12(t, S(5, 1) + .2), rot: .03 }); } }
function s6(t, t0) { bg(t, '#0c1f17', '#123a2a', GREEN); kicker('ХОРОШАЯ НОВОСТЬ', 300, t, t0, GREEN); title('ПРОДУКТЫ ЗАМЕДЛЯЮТСЯ', 400, t, t0 + .2, WHITE, 70);
  line([['ОКТЯБРЬ', 7.6], ['НОЯБРЬ', 6.9]], 600, 420, t, t0 + .5, { min: 6.5, max: 8, col: GREEN, d: 1 }); }
function s7(t, t0) { bg(t, C3, C2, C); const items = [['+9,2%', 'за год'], ['+0,8%', 'за ноябрь'], ['+11,3%', 'услуги'], ['+31,4%', 'газ']]; items.forEach(([v, l], i) => card(290 + (i % 2) * 500, 1060 + Math.floor(i / 2) * 250, 440, 210, v, l, i === 3 ? RED : C, t, t0 + .3 + i * .2));
  cta(t, t0, 'ЧТО ЗА ГОД ПОДОРОЖАЛО', 'СИЛЬНЕЕ ВСЕГО ДЛЯ ВАС?', 'У МЕНЯ — КОММУНАЛКА', '💬 ПИШИТЕ СВОЁ', S(7, 1), S(7, 2), GOLD, C); }
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  let k = 1; while (k < 7 && t >= B(k + 1) - .1) k++; const t0 = B(k) - .1;
  [s1, s2, s3, s4, s5, s6, s7][k - 1](t, t0);
  reset(); header(t, TOTAL, '03', 'ИНФЛЯЦИЯ', C); for (let j = 2; j <= 7; j++) wipe(t, B(j) - .32, j % 2 ? C : GOLD, WHITE); reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
