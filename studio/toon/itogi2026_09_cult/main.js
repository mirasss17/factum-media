// «Итоги 2026 · 09 Культура: кино» (no voice — Google TTS daily quota spent). Ministry of Culture data via inform.kz, inbusiness.kz, airpress.kz, el.kz, cinemaplex.ru, 24.kz, azattyq-ruhy.kz: national films Jan–Nov 2026 box office > 25 bn ₸; for the first time two national films passed 2 bn ₸ each; releases 94 (2024) → 103 (2025) → 115 expected (2026); H1 2026: national films topped the weekly box office 16 of 26 weeks. No film titles (brand rule).
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, dot, reset } from './toon.js';
import { T, sticker, subs, pop12, rays, cam } from './base.js';
import { NAVY, WHITE, GOLD, SKY, RED, GREEN, DIM, eo, eb, fmt, bg, header, wipe, kicker, title, bigNum, bars, line, card, cta } from './series.js';
import { SH, TOTAL } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j] ?? SH['b' + k][0];
const C = '#ff5470', C2 = '#3a0d1a', C3 = '#16050b';
const txt = (s_, y, size, col = WHITE, a = 1, font = 'Russo') => T(s_, 540, y, { size, font, w: font === 'Russo' ? 400 : 900, fill: col, lw: 0, alpha: a });
function reel(x, y, r, t, sp = 1) { reset(); translate(x, y); rotate(t * sp); shape(ell(0, 0, r, r), { fill: '#2a2a33', lw: 10, line: '#888', boil: 0 }); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; shape(ell(Math.cos(a) * r * .55, Math.sin(a) * r * .55, r * .2, r * .2), { fill: C3, lw: 0, boil: 0 }); } shape(ell(0, 0, r * .12, r * .12), { fill: '#888', lw: 0, boil: 0 }); reset(); }
function screen(t) { reset(); shape(rr(90, 1150, 900, 460, 20), { fill: '#e8f0ff', lw: 0, boil: 0 }); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const gr = g.createRadialGradient(540, 1000, 50, 540, 1380, 700); gr.addColorStop(0, 'rgba(255,240,200,.35)'); gr.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(540, 980); g.lineTo(90, 1150); g.lineTo(990, 1150); g.fill(); g.restore(); for (let i = 0; i < 8; i++) { reset(); shape(ell(130 + i * 117, 1700 + Math.sin(t * 2 + i) * 4, 48, 52), { fill: '#1a0a12', lw: 0, boil: 0 }); } }
function s1(t) { bg(t, C3, C2, C); screen(t); reel(230, 1010, 90, t); reel(850, 1010, 90, t, -1); sticker('ИТОГИ ГОДА: КУЛЬТУРА', 540, 300, { size: 54, bg: GOLD, fill: NAVY, rot: -.02, sc: 1 });
  txt('25+ МЛРД ₸', 520, 140, C); txt('СОБРАЛО КАЗАХСТАНСКОЕ КИНО', 640, 54); txt('В ПРОКАТЕ · ЯНВ–НОЯ 2026', 720, 44, DIM); }
function s2(t, t0) { bg(t, C3, C2, C); kicker('СКОЛЬКО ФИЛЬМОВ ВЫШЛО', 300, t, t0, C, 56); bars([['2024', 94, DIM, '94'], ['2025', 103, SKY, '103'], ['2026 · ОЖИДАЕТСЯ', 115, C, '115']], 460, t, t0 + .3, { max: 120, gap: 190 });
  if (t > S(2, 1) + .6) sticker('НОВЫЙ МАКСИМУМ', 540, 1150, { size: 64, bg: GOLD, fill: NAVY, sc: pop12(t, S(2, 1) + .6), rot: -.02 }); reel(200, 1550, 110, t); reel(880, 1550, 110, t, -1); }
function s3(t, t0) { bg(t, C3, C2, C); kicker('ВПЕРВЫЕ В ИСТОРИИ', 300, t, t0, GOLD, 64); txt('2 ФИЛЬМА', 480, 140, WHITE, eo((t - t0 - .2) / .3)); txt('> 2 МЛРД ₸', 640, 150, C, eo((t - t0 - .5) / .3)); txt('каждый', 740, 54, DIM, eo((t - t0 - .7) / .3), 'Rubik');
  [330, 750].forEach((x, i) => { const k = pop12(t, S(3, 1) + i * .3); if (t > S(3, 1) + i * .3) { reset(); translate(x, 1150); scale(k, k); shape(rr(-150, -210, 300, 420, 24), { fill: i ? SKY : GOLD, lw: 0, boil: 0 }); shape(rr(-120, -180, 240, 260, 14), { fill: C3, lw: 0, boil: 0 }); reset(); T('2+ МЛРД', x, 1290, { size: 52, font: 'Russo', w: 400, fill: NAVY, lw: 0 }); reel(x, 1060, 70, t, i ? -1 : 1); } }); }
function s4(t, t0) { bg(t, C3, C2, C); kicker('1-Е ПОЛУГОДИЕ 2026', 300, t, t0, C, 56); txt('16 ИЗ 26 НЕДЕЛЬ', 470, 110, WHITE, eo((t - t0 - .2) / .3)); txt('наше кино было №1 в кассе', 570, 52, DIM, eo((t - t0 - .4) / .3), 'Rubik');
  for (let i = 0; i < 26; i++) { const a = t0 + .6 + i * .08; if (t < a) continue; const x = 150 + (i % 6) * 156, y = 760 + Math.floor(i / 6) * 156; const on = i < 16; reset(); shape(rr(x - 60, y - 60, 120, 120, 22), { fill: on ? C : 'rgba(255,255,255,.12)', lw: 0, boil: 0 }); if (on) T('№1', x, y + 16, { size: 44, font: 'Russo', w: 400, fill: WHITE, lw: 0 }); } }
function s5(t, t0) { bg(t, C3, C2, C); const items = [['25+ МЛРД ₸', 'сборы'], ['115', 'релизов'], ['2 × 2+ МЛРД', 'рекорд'], ['16/26', 'недель №1']]; items.forEach(([v, l], i) => card(290 + (i % 2) * 500, 1060 + Math.floor(i / 2) * 250, 440, 210, v, l, i % 2 ? GOLD : C, t, t0 + .3 + i * .2));
  cta(t, t0, 'КАКОЕ НАШЕ КИНО 2026', 'ВЫ СМОТРЕЛИ?', 'Я — КОМЕДИЮ С СЕМЬЁЙ', '💬 ПИШИТЕ НАЗВАНИЕ', S(5, 1), S(5, 2), GOLD, C); }
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  let k = 1; while (k < 5 && t >= B(k + 1) - .1) k++; const t0 = B(k) - .1;
  [s1, s2, s3, s4, s5][k - 1](t, t0);
  reset(); header(t, TOTAL, '09', 'КУЛЬТУРА', C); for (let j = 2; j <= 5; j++) wipe(t, B(j) - .32, j % 2 ? C : GOLD, WHITE);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
