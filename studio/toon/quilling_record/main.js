// Astana artist's world-record quilling mosaic "72 Voices of Earth" (41.66 m², ~300,000 paper coils, 6 years). Papercraft toon (cream/lilac/teal/peach) on lemo-opuscar. Generic artist character, no logos/brands.
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { coder } from './chars.js';
import { q, pop12, cam, T, sticker, subs, rays, counter, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j];
const PAPER = '#fbf3e4', LILAC = '#b8a1d9', TEAL = '#4fb3a9', PEACH = '#f6a38b', GOLD = '#f2c14e', SPACE = '#1b2340', OCEAN = '#3d7cc9', OCEAN2 = '#5fa3e0', LAND = '#6dbb6a', CLOUD = '#ffffff', PLUM = '#5a3d7a';
const QC = [TEAL, PEACH, LILAC, GOLD, OCEAN2, LAND];

function coil(x, y, r, col, turns = 3, rot = 0, lw = 6) { const n = 40; const p = []; for (let i = 0; i <= n; i++) { const k = i / n, a = rot + k * turns * TAU; p.push([x + Math.cos(a) * r * k, y + Math.sin(a) * r * k]); } reset(); stroke(p, lw + 5, { line: INK, boil: 0 }); stroke(p, lw, { line: col, boil: 0 }); }
function paperBG(col, col2, t) { screenRect(col); for (let i = 0; i < 5; i++) { const y = 300 + i * 360 + Math.sin(t * .5 + i) * 6; reset(); fillOnly(spline([[-60, y + 22], [300, y + 2], [700, y + 30], [1140, y + 6], [1140, y + 120], [-60, y + 120]]), 'rgba(0,0,0,.08)', { boil: 0 }); fillOnly(spline([[-60, y + 12], [300, y - 8], [700, y + 20], [1140, y - 4], [1140, y + 110], [-60, y + 110]]), col2, { boil: 0 }); } }
function rain(t, n = 26, sp = 1) { for (let i = 0; i < n; i++) { const ph = (t * .18 * sp * (0.7 + hash(i)) + hash(i * 3)) % 1; coil(hash(i * 7) * 1080, -60 + ph * 2050, 18 + hash(i * 5) * 16, QC[i % QC.length], 2.5, t * 2 + i, 5); } }
function shadowed(pts, fill, lw = 7) { reset(); fillOnly(pts.map(([x, y]) => [x + 12, y + 14]), 'rgba(0,0,0,.18)', { boil: 0 }); shape(pts, { fill, lw }); }
function artist(x, y, s, t, o = {}) { const hy = y - 452 * s; reset(); shape(spline([[x - 95 * s, hy - 40 * s], [x - 110 * s, hy + 120 * s], [x - 70 * s, hy + 190 * s], [x + 70 * s, hy + 190 * s], [x + 110 * s, hy + 120 * s], [x + 95 * s, hy - 40 * s], [x, hy - 140 * s]]), { fill: '#2a1a14', lw: 6 });
  coder({ x, y, s, face: o.face ?? 1, hood: o.hood || LILAC, hoodS: '#9a82bd', hair: '#2a1a14', skin: '#eac39d', glasses: false, tie: null, jean: '#3e4a72', look: o.look || [0, 0], mouth: o.mouth || { o: 0, sm: .7 }, blink: blinkAt(t + 2 + x * .01), armR: o.armR, armL: o.armL }); }
// 8 cols × 9 rows = 72 panels; Earth disc inside
function panelCol(c, r, cx = 3.5, cy = 4) { const dx = (c - cx) / 3.9, dy = (r - cy) / 4.3, d = Math.hypot(dx, dy); if (d > 1) return SPACE; const h = hash(c * 13 + r * 7); if (d > .85 && h > .4) return CLOUD; return (Math.sin(c * 1.3 + r * .9) + Math.cos(r * 1.7 - c * .5)) > .6 ? LAND : (h > .8 ? CLOUD : OCEAN); }
function mosaic(x, y, cw, k, t, opt = {}) { const ch = cw; for (let i = 0; i < 72; i++) { const c = i % 8, r = Math.floor(i / 8); const a = clamp(k * 72 - i, 0, 1); if (a <= 0) continue; const px = x + (c - 4) * cw, py = y + (r - 4.5) * ch, col = panelCol(c, r); reset(); const sc = back01(a); shape(rect(px + cw * (1 - sc) / 2, py + ch * (1 - sc) / 2, cw * sc, ch * sc), { fill: col, lw: 3, boil: 0 }); if (opt.coils && sc > .9) coil(px + cw / 2, py + ch / 2, cw * .33, col === SPACE ? '#2d3a66' : (col === OCEAN ? OCEAN2 : (col === LAND ? '#8fd18b' : '#e8eef7')), 2.6, i, Math.max(2, cw * .05)); if (opt.nums && a >= 1) T(String(i + 1), px + cw / 2, py + ch / 2, { size: cw * .34, font: 'Russo', w: 400, fill: '#fff', lw: 5 }); } reset(); shape(rect(x - 4 * cw, y - 4.5 * ch, 8 * cw, 9 * ch), { fill: 'rgba(0,0,0,0)', lw: 9 }); }
const back01 = a => a >= 1 ? 1 : 1 - Math.pow(1 - a, 3) * (1 - 2.2 * a * 0);
function stars(n = 60, t = 0) { for (let i = 0; i < n; i++) { reset(); dot(hash(i * 11) * 1080, hash(i * 17) * 1920, 2 + hash(i) * 3 * (0.6 + .4 * Math.sin(t * 2 + i)), '#e9ecff'); } }
function floorPlan(x, y, w, h, a) { reset(); g.save(); g.setLineDash([22, 16]); shape(rect(x, y, w, h), { fill: 'rgba(255,255,255,0)', lw: 10, line: GOLD, alpha: a, boil: 0 }); shape(rect(x, y, w * .62, h * .58), { fill: 'rgba(255,255,255,0)', lw: 6, line: GOLD, alpha: a, boil: 0 }); shape(rect(x + w * .62, y + h * .58, w * .38, h * .42), { fill: 'rgba(255,255,255,0)', lw: 6, line: GOLD, alpha: a, boil: 0 }); g.restore(); }

function s1(t) {   // hook — visible on frame 0
  paperBG(PAPER, '#f1e4cc', t); cam(540, 960, 1.02 + .006 * t, t); rain(t, 30, 1.2);
  reset(); shadowed(rr(120, 600, 840, 360, 40), '#fff');
  const v = '300 000';
  T(v, 540, 740, { size: 160, font: 'Russo', w: 400, fill: PLUM, lw: 0 }); T('БУМАЖНЫХ ЗАВИТКОВ', 540, 880, { size: 64, font: 'Russo', w: 400, fill: TEAL, lw: 0 });
  sticker('МИРОВОЙ РЕКОРД ИЗ АСТАНЫ', 540, 380, { size: 54, bg: PEACH, rot: -.03 });
  coil(540, 1300, 150 + 10 * Math.sin(q(t) * 4), TEAL, 4, q(t) * 2, 14);
}
function s2(t, t0) {
  paperBG('#efe6f7', '#e2d5f0', t); cam(540, 960, 1.03, t);
  reset(); shadowed(rr(-40, 1380, 1160, 120, 20), '#c79b6d'); artist(540, 1400, .85, t, { look: [0, 1], armR: { h: [-60, 120], bend: 30 }, armL: { h: [60, 120], bend: -30 } });
  const gr = .4 + .6 * ((t - t0) % 2.2) / 2.2; coil(540, 1330, 70 * gr, PEACH, 3.5 * gr + .5, t * 3, 9);
  const yrs = Math.max(1, Math.round(counter(t, t0 + .3, t0 + 3.2, 6, x => x)));
  reset(); shadowed(rr(270, 230, 540, 300, 26), '#fff'); fillOnly(rr(270, 230, 540, 80, 26), PEACH, { boil: 0 }); T(`${yrs} ${yrs === 1 ? 'ГОД' : yrs < 5 ? 'ГОДА' : 'ЛЕТ'}`, 540, 420, { size: 96, font: 'Russo', w: 400, fill: PLUM, lw: 0 });
  if (t > S(2, 1) - .1) sticker('ВРУЧНУЮ И В ОДИНОЧКУ', 540, 640, { size: 62, bg: TEAL, sc: pop12(t, S(2, 1)), rot: -.03 });
}
function s3(t, t0) {
  screenRect('#2a2f55'); stars(50, t); cam(540, 960, 1.02, t);
  const k = clamp((t - t0) / 3.2); mosaic(540, 960, 92, k, t, { coils: true });
  if (t > t0 + 2.6) { T('41,66 м²', 540, 330, { size: 130, font: 'Russo', w: 400, fill: GOLD, lw: 12, sc: pop12(t, t0 + 2.6) }); }
  if (t > t0 + 4.4) { floorPlan(200, 560, 680, 800, clamp((t - t0 - 4.4) * 3)); sticker('≈ ОДНОКОМНАТНАЯ КВАРТИРА', 540, 1520, { size: 54, bg: GOLD, fill: SPACE, sc: pop12(t, t0 + 4.5), rot: -.02 }); }
}
function s4(t, t0) {
  screenRect(SPACE); stars(90, t); cam(540, 960, 1.0 + .02 * (t - t0), t); mosaic(540, 900, 100, 1, t, { coils: true });
  artist(930, 1700, .38, t, { look: [-1, -1] }); T('ЗЕМЛЯ ИЗ КОСМОСА', 540, 250, { size: 76, font: 'Russo', w: 400, fill: '#fff', lw: 10, sc: pop12(t, t0 + .1) });
}
function s5(t, t0) {
  paperBG(PAPER, '#f1e4cc', t); rays(540, 980, 18, ['#f7ead2', PAPER], t * .4); cam(540, 960, 1.02, t);
  reset(); shadowed([[440, 1150], [400, 1500], [500, 1430], [540, 1520], [580, 1430], [680, 1500], [640, 1150]], PEACH); shadowed(ell(540, 1000, 230, 230), GOLD); shape(ell(540, 1000, 170, 170), { fill: '#f7d87c', lw: 6 }); coil(540, 1000, 120, PLUM, 4, t, 10);
  sticker('САМАЯ БОЛЬШАЯ', 540, 300, { size: 80, bg: TEAL, sc: pop12(t, t0 + .2), rot: -.03 }); sticker('КВИЛЛИНГ-МОЗАИКА В МИРЕ', 540, 450, { size: 58, bg: PLUM, sc: pop12(t, t0 + .7), rot: .02 });
}
function s6(t, t0) {
  if (t < S(6, 2) - .05) { screenRect('#2a2f55'); stars(40, t); cam(540, 960, 1.02, t); mosaic(540, 1000, 92, 1, t, { nums: true }); T(t < S(6, 1) - .05 ? 'ПАНЕЛЕЙ — РОВНО 72' : 'ПОЧЕМУ 72?', 540, 330, { size: 90, font: 'Russo', w: 400, fill: GOLD, lw: 12, sc: pop12(t, t < S(6, 1) - .05 ? t0 + .05 : S(6, 1)) }); }
  else { screenRect(SPACE); stars(80, t); cam(540, 960, 1.02, t); const tilt = .41 + .06 * Math.sin((t - S(6, 2)) * 1.2);
    reset(); shape(ell(540, 1000, 300, 300), { fill: OCEAN, lw: 9 }); for (let i = 0; i < 5; i++) { const a = i * 1.3 + t * .8; reset(); fillOnly(ell(540 + Math.cos(a) * 170, 1000 + Math.sin(i * 2.1) * 170, 80, 55), LAND, { boil: 0, alpha: Math.cos(a) > -.2 ? 1 : 0 }); }
    reset(); const ax = [Math.sin(tilt) * 430, -Math.cos(tilt) * 430]; stroke([[540 - ax[0], 1000 - ax[1]], [540 + ax[0], 1000 + ax[1]]], 10, { line: GOLD }); g.save(); g.setLineDash([16, 14]); stroke(Array.from({ length: 33 }, (_, i) => { const a = i / 32 * TAU; return [540 + ax[0] + Math.cos(a) * 110, 1000 + ax[1] + Math.sin(a) * 34]; }), 5, { line: '#e9ecff', boil: 0 }); g.restore();
    sticker('ОСЬ ЗЕМЛИ', 540, 300, { size: 74, bg: GOLD, fill: SPACE, sc: pop12(t, S(6, 2) + .05), rot: -.03 }); if (t > S(6, 2) + 1.2) sticker('≈ 1° ЗА 72 ГОДА', 540, 1560, { size: 76, bg: TEAL, sc: pop12(t, S(6, 2) + 1.2), rot: .02 }); }
}
function s7(t, t0) {
  paperBG('#efe6f7', '#e2d5f0', t); cam(540, 960, 1.02, t); rain(t, 14, .6);
  artist(540, 1640, .8, t, { look: [0, 0], mouth: { o: (Math.sin(t * 9) > 0 && t < S(7, 2)) ? .3 : 0, sm: .8 }, armR: { h: [90, -170], bend: 20 } });
  sticker('НА ЧТО ВЫ ГОТОВЫ', 540, 260, { size: 66, bg: '#fff', fill: PLUM, sc: pop12(t, t0 + .05), rot: -.03 }); sticker('ПОТРАТИТЬ 6 ЛЕТ?', 540, 390, { size: 66, bg: '#fff', fill: PLUM, sc: pop12(t, t0 + .25), rot: .02 });
  if (t > S(7, 1)) sticker('Я — ВЫУЧИТЬ КАЗАХСКИЙ ИДЕАЛЬНО', 540, 540, { size: 46, bg: PEACH, sc: pop12(t, S(7, 1)), font: 'Rubik', w: 900, rot: -.02 });
  if (t > S(7, 2)) sticker('💬 ПИШИТЕ СВОЙ ОТВЕТ', 540, 670, { size: 54, bg: TEAL, sc: pop12(t, S(7, 2)), font: 'Rubik', w: 900, rot: .02 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const F = [s1, s2, s3, s4, s5, s6, s7]; let k = 1; while (k < 7 && t >= B(k + 1) - .1) k++;
  F[k - 1](t, B(k) - .1); reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
