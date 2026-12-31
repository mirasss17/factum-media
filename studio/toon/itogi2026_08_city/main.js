// «Итоги 2026 · 08 Города» (no voice — Google TTS daily quota spent). Housing commissioning Jan–Nov 2026, BNS via vechastana.kz, standard.kz, elordainfo.kz, el.kz, baq.kz, kazlenta.kz, azattyq-ruhy.kz, qyzyq.kz: 17.43 mn m² (+2.8%); Astana 4.26 (+7.4%), Almaty 2.40 (+1.4%), Shymkent 1.21, Almaty region 1.19, Turkestan region 1.17; Astana+Almaty ≈38%; apartment blocks 11.31, individual houses 6.04; population self-built 6.54 mn m² (+3.5%).
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, dot, reset } from './toon.js';
import { T, sticker, subs, pop12, rays, cam } from './base.js';
import { NAVY, WHITE, GOLD, SKY, RED, GREEN, DIM, eo, eb, fmt, bg, header, wipe, kicker, title, bigNum, bars, line, card, cta } from './series.js';
import { SH, TOTAL } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j] ?? SH['b' + k][0];
const C = '#ffc23e', C2 = '#3a2a08', C3 = '#171004';
const txt = (s_, y, size, col = WHITE, a = 1, font = 'Russo') => T(s_, 540, y, { size, font, w: font === 'Russo' ? 400 : 900, fill: col, lw: 0, alpha: a });
function tower(x, base, w, h, k, col, t, i) { const hh = h * eo(k); if (hh < 4) return; reset(); shape(rect(x - w / 2, base - hh, w, hh), { fill: col, lw: 0, boil: 0 }); for (let r = 0; r < hh / 46 - 1; r++) for (let c = 0; c < Math.floor(w / 40); c++) shape(rect(x - w / 2 + 12 + c * 40, base - hh + 16 + r * 46, 20, 24), { fill: hash(i * 50 + r * 9 + c) > .3 ? 'rgba(255,230,150,.9)' : 'rgba(0,0,0,.25)', lw: 0, boil: 0 }); }
function crane(x, base, t) { reset(); stroke([[x, base], [x, base - 640]], 16, { line: C, boil: 0 }); stroke([[x - 120, base - 620], [x + 360, base - 620]], 14, { line: C, boil: 0 }); const hx = x + 140 + Math.sin(t * 1.2) * 160; stroke([[hx, base - 620], [hx, base - 420 + Math.sin(t * 2) * 30]], 4, { line: WHITE, boil: 0 }); shape(rect(hx - 40, base - 420 + Math.sin(t * 2) * 30, 80, 40), { fill: '#888', lw: 0, boil: 0 }); }
function skyline(base, t, k) { [[140, 150, 520], [300, 130, 380], [450, 160, 640], [620, 140, 460], [780, 150, 560], [940, 130, 400]].forEach(([x, w, h], i) => tower(x, base, w, h, clamp(k * 1.6 - i * .12), i % 2 ? '#3d4a66' : '#2c3650', t, i)); }
function pie(x, y, r, frac, t, at, col) { const k = eo((t - at) / 1.2); reset(); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.fillStyle = col; g.beginPath(); g.moveTo(x, y); g.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * frac * k); g.fill(); g.fillStyle = C3; g.beginPath(); g.arc(x, y, r * .58, 0, TAU); g.fill(); g.restore(); }
function s1(t) { bg(t, C3, C2, C); skyline(1700, t, 1); crane(860, 1700, t); sticker('ИТОГИ ГОДА: ГОРОДА', 540, 300, { size: 54, bg: C, fill: NAVY, rot: -.02, sc: 1 });
  txt('17,43 МЛН М²', 520, 130, C); txt('НОВОГО ЖИЛЬЯ', 640, 64); txt('ЯНВАРЬ – НОЯБРЬ 2026', 720, 44, DIM); sticker('+2,8% К 2025', 540, 860, { size: 56, bg: GREEN, fill: NAVY, rot: .03, sc: 1 }); }
function s2(t, t0) { bg(t, C3, C2, C); kicker('ГДЕ СТРОИЛИ БОЛЬШЕ ВСЕГО · МЛН М²', 300, t, t0, C, 44); bars([['АСТАНА · +7,4%', 4.26, C, '4,26'], ['АЛМАТЫ · +1,4%', 2.40, SKY, '2,40'], ['ШЫМКЕНТ', 1.21, WHITE, '1,21'], ['АЛМАТИНСКАЯ ОБЛ.', 1.19, WHITE, '1,19'], ['ТУРКЕСТАНСКАЯ ОБЛ.', 1.17, WHITE, '1,17']], 440, t, t0 + .3, { max: 4.4, gap: 160 }); skyline(1750, t, clamp((t - t0) / 3) * .6); }
function s3(t, t0) { bg(t, C3, C2, C); kicker('АСТАНА + АЛМАТЫ', 300, t, t0, C, 64); pie(540, 760, 290, .38, t, t0 + .2, C); txt('38%', 790, 130, C); txt('всего жилья страны', 1170, 50, WHITE, eo((t - t0 - .8) / .4), 'Rubik');
  if (t > S(3, 1) - .1) sticker('ПОЧТИ 2 ИЗ 5 КВАДРАТОВ', 540, 1300, { size: 56, bg: WHITE, fill: NAVY, sc: pop12(t, S(3, 1)), rot: -.02 }); }
function s4(t, t0) { bg(t, C3, C2, C); kicker('ЧТО СТРОИЛИ · МЛН М²', 300, t, t0, C, 54); bars([['МНОГОКВАРТИРНЫЕ', 11.31, C, '11,31'], ['ЧАСТНЫЕ ДОМА', 6.04, SKY, '6,04']], 460, t, t0 + .3, { max: 11.5, gap: 190 });
  if (t > S(4, 1) - .1) { card(540, 1000, 800, 240, '6,5 МЛН М²', 'люди построили сами · +3,5%', GREEN, t, S(4, 1)); } skyline(1750, t, .5); }
function s5(t, t0) { bg(t, C3, C2, C); const items = [['17,43 МЛН', 'м² жилья'], ['4,26 МЛН', 'Астана'], ['38%', 'Астана+Алматы'], ['+2,8%', 'к 2025']]; items.forEach(([v, l], i) => card(290 + (i % 2) * 500, 1060 + Math.floor(i / 2) * 250, 440, 210, v, l, i === 3 ? GREEN : C, t, t0 + .3 + i * .2));
  cta(t, t0, 'ВЫ В 2026 ПЕРЕЕХАЛИ', 'В НОВОСТРОЙКУ?', 'Я — ПОКА СНИМАЮ', '💬 ПИШИТЕ, КАК У ВАС', S(5, 1), S(5, 2), GREEN, C); }
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  let k = 1; while (k < 5 && t >= B(k + 1) - .1) k++; const t0 = B(k) - .1;
  [s1, s2, s3, s4, s5][k - 1](t, t0);
  reset(); header(t, TOTAL, '08', 'ГОРОДА', C); for (let j = 2; j <= 5; j++) wipe(t, B(j) - .32, j % 2 ? C : SKY, WHITE);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
