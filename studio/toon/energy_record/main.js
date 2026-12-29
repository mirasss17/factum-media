// Kazakhstan power-generation record: 18,187 MW in December 2026 frosts. Mid-century flat toon (cream/teal/mustard/coral) on lemo-opuscar. Generic characters, no logos/company names.
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { coder } from './chars.js';
import { q, pop12, cam, T, sticker, subs, rays, counter, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j];
const CREAM = '#f4ead5', TEAL = '#2a9d8f', TEAL2 = '#1d6f66', MUST = '#e9b44c', CORAL = '#e76f51', BROWN = '#3d2c29', SKY = '#a8dadc', NIGHT = '#1f2b3a', SNOW = '#fbf7ee';

function atoms(bg, fg, t) { screenRect(bg); for (let i = 0; i < 14; i++) { const x = hash(i * 3) * 1080, y = hash(i * 7) * 1920, r = 22 + hash(i) * 20, a = t * .3 + i; reset(); translate(x, y); rotate(a); for (let k = 0; k < 4; k++) { const b = k / 4 * Math.PI; stroke([[Math.cos(b) * r, Math.sin(b) * r], [-Math.cos(b) * r, -Math.sin(b) * r]], 5, { line: fg }); } reset(); } }
function snow(t, n = 50) { for (let i = 0; i < n; i++) { const ph = (t * .1 * (0.6 + hash(i)) + hash(i * 3)) % 1; reset(); dot((hash(i * 7) * 1180 + Math.sin(t + i) * 15) % 1180 - 50, -30 + ph * 2000, 4 + hash(i * 5) * 6, SNOW); } }
function bolt(x, y, s, col = MUST) { reset(); shape([[x - 20 * s, y - 150 * s], [x + 70 * s, y - 150 * s], [x + 20 * s, y - 20 * s], [x + 80 * s, y - 20 * s], [x - 50 * s, y + 170 * s], [x - 5 * s, y + 20 * s], [x - 70 * s, y + 20 * s]], { fill: col, lw: 8 }); }
function cityNight(t, y = 1500) { reset(); for (let i = 0; i < 8; i++) { const x = i * 145 - 30, h = 260 + hash(i * 5) * 300; shape(rect(x, y - h, 125, h), { fill: i % 2 ? '#2c3e50' : '#34495e', lw: 6 }); for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) if (hash(i * 17 + r * 5 + c) > .3) fillOnly(rect(x + 20 + c * 50, y - h + 30 + r * 50, 30, 30), hash(i + r + c + Math.floor(t * 2)) > .08 ? MUST : '#5d6d7e', { boil: 0 }); } }
function plant(x, by, s, t) { reset(); shape(rect(x - 260 * s, by - 260 * s, 520 * s, 260 * s), { fill: CORAL, lw: 8 }); for (let i = 0; i < 4; i++) shape(rr(x - 220 * s + i * 120 * s, by - 200 * s, 70 * s, 70 * s, 8 * s), { fill: MUST, lw: 5 });
  for (const dx of [-150, 40]) { shape([[x + (dx - 55) * s, by - 260 * s], [x + (dx - 35) * s, by - 620 * s], [x + (dx + 85) * s, by - 620 * s], [x + (dx + 105) * s, by - 260 * s]], { fill: SNOW, lw: 8 }); fillOnly(rect(x + (dx - 45) * s, by - 560 * s, 140 * s, 30 * s), CORAL, { boil: 0 });
    for (let k = 0; k < 4; k++) { const ph = (t * .5 + k / 4) % 1; reset(); shape(ell(x + (dx + 25) * s + ph * 60 * s, by - 640 * s - ph * 230 * s, (40 + ph * 60) * s, (34 + ph * 50) * s), { fill: '#e8e2d4', lw: 6, alpha: 1 - ph * .7 }); } } }
function pylon(x, by, s) { reset(); for (const d of [-1, 1]) stroke([[x + d * 70 * s, by], [x + d * 12 * s, by - 520 * s]], 9 * s, { line: BROWN }); for (let i = 1; i < 5; i++) { const yy = by - i * 100 * s, w = 70 - i * 11; stroke([[x - w * s, yy], [x + w * s, yy + 100 * s]], 5 * s, { line: BROWN }); stroke([[x + w * s, yy], [x - w * s, yy + 100 * s]], 5 * s, { line: BROWN }); } stroke([[x - 110 * s, by - 430 * s], [x + 110 * s, by - 430 * s]], 9 * s, { line: BROWN }); stroke([[x - 80 * s, by - 500 * s], [x + 80 * s, by - 500 * s]], 9 * s, { line: BROWN }); }
function wire(x0, y0, x1, y1, sag) { reset(); stroke(Array.from({ length: 21 }, (_, i) => { const k = i / 20; return [lerp(x0, x1, k), lerp(y0, y1, k) + Math.sin(k * Math.PI) * sag]; }), 4, { line: BROWN }); }
function thermo(x, y, s, label) { reset(); shape(rr(x - 30 * s, y - 300 * s, 60 * s, 330 * s, 30 * s), { fill: SNOW, lw: 7 }); shape(ell(x, y + 40 * s, 55 * s, 55 * s), { fill: SKY, lw: 7 }); fillOnly(rr(x - 15 * s, y - 60 * s, 30 * s, 100 * s, 15 * s), SKY, { boil: 0 }); if (label) T(label, x, y + 140 * s, { size: 56 * s, font: 'Russo', w: 400, fill: SNOW, lw: 9 }); }
function kettle(x, y, s, t, col = TEAL, ph = 0) { reset(); const bob = Math.sin(q(t) * 8 + ph) * 4 * s;
  shape(spline([[x - 70 * s, y + 70 * s], [x - 80 * s, y - 20 * s + bob], [x - 50 * s, y - 80 * s + bob], [x + 50 * s, y - 80 * s + bob], [x + 80 * s, y - 20 * s + bob], [x + 70 * s, y + 70 * s]]), { fill: col, lw: 6 });
  stroke([[x + 72 * s, y - 40 * s + bob], [x + 115 * s, y - 70 * s + bob]], 16 * s, { line: INK }); stroke([[x + 72 * s, y - 40 * s + bob], [x + 115 * s, y - 70 * s + bob]], 8 * s, { line: col });
  stroke(spline([[x - 75 * s, y - 30 * s + bob], [x - 115 * s, y - 10 * s + bob], [x - 100 * s, y + 40 * s + bob], [x - 72 * s, y + 40 * s + bob]], false), 10 * s, { line: INK });
  shape(rr(x - 80 * s, y + 62 * s, 160 * s, 22 * s, 8 * s), { fill: BROWN, lw: 5 }); shape(ell(x, y - 88 * s + bob, 18 * s, 10 * s), { fill: BROWN, lw: 4 });
  const bl = blinkAt(t + ph); for (const dx of [-25, 25]) { if (bl) stroke([[x + (dx - 9) * s, y - 15 * s + bob], [x + (dx + 9) * s, y - 15 * s + bob]], 4 * s, { line: INK }); else dot(x + dx * s, y - 15 * s + bob, 7 * s, INK); }
  stroke(spline([[x - 16 * s, y + 12 * s + bob], [x, y + 24 * s + bob], [x + 16 * s, y + 12 * s + bob]], false), 4 * s, { line: INK });
  for (let k = 0; k < 2; k++) { const p = (t * .8 + k * .5 + ph * .1) % 1; reset(); shape(ell(x + 120 * s + p * 30 * s, y - 85 * s - p * 120 * s, (12 + p * 22) * s, (10 + p * 18) * s), { fill: '#ffffff', lw: 4, alpha: 1 - p }); } }
function houseLit(x, by, s) { reset(); shape(rect(x - 240 * s, by - 320 * s, 480 * s, 320 * s), { fill: MUST, lw: 8 }); shape([[x - 290 * s, by - 320 * s], [x, by - 520 * s], [x + 290 * s, by - 320 * s]], { fill: SNOW, lw: 8 }); for (const dx of [-140, 140]) { shape(rr(x + dx * s - 60 * s, by - 250 * s, 120 * s, 110 * s, 10 * s), { fill: '#fff3b0', lw: 6 }); stroke([[x + dx * s, by - 250 * s], [x + dx * s, by - 140 * s]], 5 * s, { line: INK }); } shape(rr(x - 55 * s, by - 190 * s, 110 * s, 190 * s, 10 * s), { fill: TEAL, lw: 6 }); }
function heater(x, y, s, t) { reset(); shape(rr(x - 170 * s, y - 120 * s, 340 * s, 240 * s, 24 * s), { fill: SNOW, lw: 8 }); for (let i = 0; i < 4; i++) { const gl = .6 + .4 * Math.sin(q(t) * 6 + i); shape(rr(x - 140 * s, y - 90 * s + i * 50 * s, 280 * s, 26 * s, 13 * s), { fill: `rgba(231,111,81,${gl})`, lw: 5 }); } for (let k = 0; k < 3; k++) { const p = (t * .6 + k / 3) % 1; reset(); stroke(spline([[x - 80 * s + k * 80 * s, y - 140 * s - p * 140 * s], [x - 60 * s + k * 80 * s, y - 170 * s - p * 140 * s], [x - 80 * s + k * 80 * s, y - 200 * s - p * 140 * s]], false), 6 * s, { line: CORAL, alpha: 1 - p }); } }
function person(x, y, s, t, o = {}) { coder({ x, y, s, face: o.face ?? 1, hood: o.hood || TEAL, hoodS: TEAL2, hair: '#2a1d14', skin: '#e8c09a', glasses: false, tie: null, jean: '#3b4a6b', look: o.look || [0, 0], mouth: o.mouth || { o: 0, sm: .6 }, blink: blinkAt(t + x * .01), armR: o.armR, armL: o.armL }); }

function s1(t) {   // hook — visible on frame 0
  screenRect(NIGHT); cam(540, 960, 1.02 + .006 * t, t); cityNight(t); reset(); fillOnly(rect(-50, 1500, 1200, 500), '#2c3e50', { boil: 0 });
  bolt(540, 900, 1.6 + .04 * Math.sin(q(t) * 9));
  person(820, 1560, .6, t, { look: [-1, 1], armR: { h: [-70, 70], bend: 30 }, armL: { h: [70, 70], bend: -30 } }); reset(); shape(rr(792, 1350, 56, 84, 10), { fill: BROWN, lw: 5 }); fillOnly(rr(800, 1360, 40, 64, 5), SKY, { boil: 0 });
  T('КАЗАХСТАН', 540, 210, { size: 110, font: 'Russo', w: 400, fill: MUST, lw: 12 }); T('ПОБИЛ РЕКОРД', 540, 340, { size: 110, font: 'Russo', w: 400, fill: MUST, lw: 12 });
  sticker('…И ПОЧТИ НИКТО НЕ ЗАМЕТИЛ', 540, 500, { size: 58, bg: CORAL, rot: -.03 });
}
function s2(t, t0) {
  screenRect(SKY); cam(540, 960, 1.02, t); reset(); fillOnly(rect(-50, 1480, 1200, 600), SNOW, { boil: 0 }); plant(380, 1490, 1.0, t); pylon(870, 1490, .9); wire(-50, 1060, 760, 1100, 40); wire(980, 1100, 1180, 1090, 20); thermo(130, 1150, .7, 'МОРОЗ'); snow(t, 45);
  sticker('ДЕКАБРЬ', 540, 210, { size: 80, bg: TEAL, sc: pop12(t, t0 + .05), rot: -.03 });
  const v = counter(t, t0 + .4, t0 + 5.2, 18187, x => Math.round(x).toLocaleString('ru-RU'));
  reset(); shape(rr(140, 310, 800, 200, 30), { fill: NIGHT, lw: 8 }); T(v, 540, 400, { size: 120, font: 'Russo', w: 400, fill: MUST, lw: 0 }); T('МЕГАВАТТ', 540, 565, { size: 60, font: 'Russo', w: 400, fill: SNOW, lw: 10 });
}
function s3(t, t0) {
  atoms(CREAM, '#e9dcc0', t); cam(540, 960, 1.02, t);
  reset(); shape(rr(120, 600, 840, 700, 30), { fill: SNOW, lw: 8 }); for (let i = 1; i < 5; i++) stroke([[170, 600 + i * 140], [910, 600 + i * 140]], 3, { line: '#d9cdb3' });
  const k = ss(clamp((t - t0) / 1.3)); const pts = [[180, 1180], [320, 1120], [460, 1150], [600, 1000], [740, 1040], [880, 700]]; const n = Math.max(2, Math.ceil(k * pts.length)); stroke(pts.slice(0, n), 14, { line: CORAL }); dot(pts[n - 1][0], pts[n - 1][1], 22, CORAL);
  if (t > t0 + 1.1) { reset(); translate(540, 1420); rotate(-.08); scale(pop12(t, t0 + 1.1)); shape(rr(-380, -80, 760, 160, 20), { fill: 'rgba(0,0,0,0)', lw: 10, line: CORAL }); reset(); T('ИСТОРИЧЕСКИЙ МАКСИМУМ', 540, 1420, { size: 58, font: 'Russo', w: 400, fill: CORAL, lw: 0, rot: -.08, sc: pop12(t, t0 + 1.1) }); }
  T('18 187 МВт', 540, 400, { size: 110, font: 'Russo', w: 400, fill: TEAL, lw: 10, sc: pop12(t, t0 + .05) });
}
function s4(t, t0) {
  screenRect(MUST); rays(540, 1050, 16, ['#f0c46a', MUST], t * .4); cam(540, 960, 1.02, t);
  const cols = [TEAL, CORAL, SKY, '#f4a261']; let i = 0;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const ap = t0 + .3 + i * .12; if (t > ap) kettle(170 + c * 245, 760 + r * 250, .9 * pop12(t, ap), t, cols[(r + c) % 4], i); i++; }
  const v = counter(t, t0 + .3, t0 + 2.6, 9, x => (x >= 8.995 ? '9' : x.toFixed(1)).replace('.', ','));
  T(`${v} МЛН ЧАЙНИКОВ`, 540, 330, { size: 86, font: 'Russo', w: 400, fill: SNOW, lw: 12 });
  if (t > t0 + 2.4) sticker('ПО 2 кВт — РАЗОМ', 540, 480, { size: 64, bg: TEAL, sc: pop12(t, t0 + 2.4), rot: -.03 });
}
function s5(t, t0) {
  screenRect(NIGHT); cam(540, 960, 1.02, t); reset(); fillOnly(rect(-50, 1480, 1200, 600), SNOW, { boil: 0 }); houseLit(540, 1490, 1.05); pylon(140, 1490, .6); pylon(940, 1490, .6); wire(140, 1190, 400, 1180, 30); wire(680, 1180, 940, 1190, 30); snow(t, 40);
  sticker('ОГРАНИЧЕНИЙ НЕ ВВОДИЛИ ✔', 540, 300, { size: 62, bg: TEAL, sc: pop12(t, t0 + .4), rot: -.03 });
  if (t > t0 + 2.2) sticker('С НАЧАЛА ОТОПИТЕЛЬНОГО СЕЗОНА', 540, 450, { size: 46, bg: SNOW, fill: NIGHT, sc: pop12(t, t0 + 2.2), rot: .02 });
  T('по данным системного оператора', 540, 580, { size: 40, w: 700, fill: SNOW, lw: 8, alpha: clamp((t - t0 - 1) * 2) });
}
function s6(t, t0) {
  atoms(CREAM, '#e9dcc0', t); cam(540, 960, 1.02, t); reset(); fillOnly(rect(-50, 1500, 1200, 600), '#cfe3e1', { boil: 0 }); for (let x = 0; x < 1100; x += 90) stroke([[x, 1500], [x, 2000]], 3, { line: '#b5cfcc' });
  heater(330, 1300, 1.0, t); person(760, 1720, .62, t, { look: [-1, 0], hood: CORAL, mouth: { o: (Math.sin(t * 9) > 0 && t < S(6, 2)) ? .3 : 0, sm: .8 }, armL: { h: [-90, 40], bend: -30 } });
  sticker('ЧТО У ВАС ЗИМОЙ СЪЕДАЕТ', 540, 250, { size: 58, bg: SNOW, fill: BROWN, sc: pop12(t, t0 + .05), rot: -.03 }); sticker('БОЛЬШЕ ВСЕГО СВЕТА?', 540, 370, { size: 58, bg: SNOW, fill: BROWN, sc: pop12(t, t0 + .25), rot: .02 });
  if (t > S(6, 1)) sticker('Я — ОБОГРЕВАТЕЛЬ В ВАННОЙ 🔥', 540, 520, { size: 52, bg: CORAL, sc: pop12(t, S(6, 1)), font: 'Rubik', w: 900, rot: -.02 });
  if (t > S(6, 2)) sticker('💬 ПИШИТЕ СВОЙ ОТВЕТ', 540, 660, { size: 54, bg: TEAL, sc: pop12(t, S(6, 2)), font: 'Rubik', w: 900, rot: .02 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const F = [s1, s2, s3, s4, s5, s6]; let k = 1; while (k < 6 && t >= B(k + 1) - .1) k++;
  F[k - 1](t, B(k) - .1); reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
