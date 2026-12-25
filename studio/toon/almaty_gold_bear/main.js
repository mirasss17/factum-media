// Gold bear in a looted Saka kurgan, Almaty (Nov 2026). Steppe "animal-style" gold/turquoise toon on lemo-opuscar. Generic characters.
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { coder } from './chars.js';
import { q, pop12, cam, T, sticker, tag, subs, rays, counter, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j];
const SKY = '#9fd3e0', SKY2 = '#d9eef2', MT = '#6d7fa3', SNOW = '#f4f6fb', EARTH = '#7a5634', EARTH2 = '#5c3f25', GRASS = '#b9a35a', GOLD = '#f2b632', GOLD2 = '#b9801c', TURQ = '#21a69a', RED = '#c8402e', VEL = '#2a1c14', CREAM = '#f4ead5';

function steppe(t, hy = 1100) { screenRect(SKY); reset(); fillOnly(rect(-50, hy - 500, 1200, 500), SKY2, { boil: 0, alpha: .5 }); shape([[-50, hy], [150, hy - 380], [330, hy - 180], [520, hy - 460], [720, hy - 220], [900, hy - 420], [1130, hy - 150], [1130, hy]], { fill: MT, lw: 6 }); fillOnly([[450, hy - 400], [520, hy - 460], [590, hy - 400]], SNOW, { boil: 0 }); fillOnly([[850, hy - 370], [900, hy - 420], [950, hy - 370]], SNOW, { boil: 0 }); fillOnly(rect(-50, hy, 1200, 1000), GRASS, { boil: 0 }); stroke([[-50, hy], [1150, hy]], 6); }
function mound(cx, by, w, h, cut = false) { reset(); if (cut) { shape([[cx - w, by], ...Array.from({ length: 21 }, (_, i) => { const a = Math.PI - i * Math.PI / 20; return [cx + Math.cos(a) * w, by - Math.sin(a) * h]; }), [cx + w, by]], { fill: EARTH, lw: 7 }); for (let i = 1; i < 4; i++) stroke(spline(Array.from({ length: 11 }, (_, j) => { const a = Math.PI - j * Math.PI / 10; return [cx + Math.cos(a) * w * (1 - i * .2), by - Math.sin(a) * h * (1 - i * .22)]; }), false), 3, { line: EARTH2 }); } else shape([[cx - w, by], ...Array.from({ length: 21 }, (_, i) => { const a = Math.PI - i * Math.PI / 20; return [cx + Math.cos(a) * w, by - Math.sin(a) * h]; }), [cx + w, by]], { fill: '#a48a4a', lw: 7 }); }
function bear(x, y, s, t, glow = 0) { reset(); if (glow) fillOnly(ell(x, y, 160 * s, 130 * s), GOLD, { boil: 0, alpha: glow * (.25 + .08 * Math.sin(t * 6)) }); translate(x, y); scale(s, s); shape(ell(0, 0, 90, 55), { fill: GOLD, lw: 6 }); shape(ell(80, -35, 40, 36), { fill: GOLD, lw: 6 }); shape(ell(70, -68, 13, 13), { fill: GOLD, lw: 5 }); shape(ell(100, -66, 13, 13), { fill: GOLD, lw: 5 }); shape(ell(115, -26, 16, 12), { fill: GOLD2, lw: 4 }); for (const lx of [-55, -20, 25, 55]) shape(rr(lx - 14, 30, 28, 46, 10), { fill: GOLD, lw: 5 }); stroke(spline([[-60, -10], [-20, -30], [30, -20]], false), 4, { line: GOLD2 }); stroke(spline([[-40, 15], [0, 0], [40, 10]], false), 4, { line: GOLD2 }); dot(88, -42, 5); reset(); }
function digger(x, y, s, t, o = {}) { coder({ x, y, s, face: 1, hood: o.c || '#8a6a4a', hoodS: '#5a4630', hair: o.hair || '#2a1d14', skin: '#d9a57a', glasses: false, tie: null, jean: '#4a3a2a', look: o.look || [0, 1], mouth: o.mouth || { o: 0, sm: .2 }, blink: blinkAt(t + x * .01) }); }
function arch(x, y, s, t, o = {}) { coder({ x, y, s, face: 1, hood: TURQ, hoodS: '#17786f', hair: '#3a2a1c', skin: '#e8c09a', glasses: false, tie: null, jean: '#3a4a5a', look: o.look || [0, 1], mouth: o.mouth || { o: 0, sm: .5 }, blink: blinkAt(t) }); const top = y - 452 * s - 112 * s; reset(); shape(ell(x, top + 20 * s, 150 * s, 30 * s), { fill: '#d9c38a', lw: 5 }); shape(rr(x - 80 * s, top - 50 * s, 160 * s, 80 * s, 30 * s), { fill: '#d9c38a', lw: 6 }); }

function s1(t) {
  steppe(t, 1150); cam(540, 960, 1.03 + .01 * t, t); mound(540, 1500, 470, 300, true); reset(); fillOnly(rect(-50, 1500, 1200, 500), EARTH2, { boil: 0 }); stroke([[-50, 1500], [1150, 1500]], 6);
  reset(); shape([[500, 1200], [580, 1200], [570, 1460], [510, 1460]], { fill: VEL, lw: 5 }); bear(720, 1390, .5, t, 1);
  digger(380, 1240, .35, t, { look: [1, 1] }); reset(); stroke([[430, 1080], [500, 1210]], 7, { line: '#6a4a2a' });
  T('ГРАБИТЕЛИ', 540, 230, { size: 110, font: 'Russo', w: 400, fill: VEL, lw: 0 }); T('НЕ ЗАМЕТИЛИ ЗОЛОТО', 540, 360, { size: 76, font: 'Russo', w: 400, fill: GOLD, lw: 14, sc: 1 + .03 * Math.sin(q(t) * 5) });
}
function s2(t, t0) {
  if (t < S(2, 1) - .05) { steppe(t, 1300); cam(540, 960, 1.03, t); reset(); for (let i = 0; i < 6; i++) shape(rect(120 + i * 150, 1180 - (i % 3) * 60, 90, 120 + (i % 3) * 60), { fill: '#e8dcc0', lw: 5 }); const k = pop12(t, t0 + .2); reset(); shape([[540, 1080], [480, 960], [540, 900], [600, 960]], { fill: RED, lw: 6 }); fillOnly(ell(540, 950, 22, 22), '#fff', { boil: 0 }); T('АЛМАТЫ', 540, 420, { size: 130, font: 'Russo', w: 400, fill: VEL, lw: 0, sc: k }); sticker('НАУРЫЗБАЙСКИЙ РАЙОН', 540, 580, { size: 56, bg: TURQ, sc: pop12(t, t0 + .3), rot: -.03 }); }
  else { steppe(t, 1250); cam(540, 960, 1.02, t); mound(540, 1450, 440, 280); reset(); fillOnly(rect(-50, 1450, 1200, 500), GRASS, { boil: 0 }); const v = counter(t, S(2, 1) + .1, S(2, 1) + 1.8, 2300, x => '≈' + Math.round(x / 10) * 10 + ' ЛЕТ'); T(v, 540, 380, { size: 120, font: 'Russo', w: 400, fill: VEL, lw: 0 }); sticker('САКСКИЙ КУРГАН', 540, 540, { size: 70, bg: GOLD, fill: VEL, sc: pop12(t, S(2, 1) + .2), rot: .03 }); if (t > 8.3) { const k = ss(clamp((t - 8.3) / .7)); reset(); stroke([[540 - 440 * k, 1520], [540 + 440 * k, 1520]], 8, { line: RED }); stroke([[100, 1490], [100, 1550]], 8, { line: RED }); stroke([[980, 1490], [980, 1550]], 8, { line: RED }); T('25 М', 540, 1630, { size: 90, font: 'Russo', w: 400, fill: RED, lw: 10, sc: pop12(t, 8.4) }); } }
}
function s3(t, t0) {
  if (t < S(3, 1) - .05) { screenRect('#3a2a1e'); reset(); for (let i = 0; i < 40; i++) dot(hash(i) * 1080, hash(i + 3) * 700, 3); cam(540, 960, 1.04, t); mound(540, 1500, 470, 330, true); reset(); fillOnly(rect(-50, 1500, 1200, 500), EARTH2, { boil: 0 }); const d = clamp((t - t0) / 1.6); reset(); shape([[490, 1170], [590, 1170], [580, 1170 + 260 * d], [500, 1170 + 260 * d]], { fill: VEL, lw: 5 }); digger(420, 1200, .4, t, { look: [1, 1] }); digger(680, 1200, .4, t + 1, { c: '#6a5a8a', look: [-1, 1] }); reset(); const sw = Math.sin(t * 8) * .3; translate(470, 1060); rotate(.6 + sw); stroke([[0, 0], [0, 150]], 8, { line: '#6a4a2a' }); reset(); sticker('РАЗГРАБИЛИ В ДРЕВНОСТИ', 540, 330, { size: 60, bg: RED, sc: pop12(t, t0 + .1), rot: -.03 }); }
  else { screenRect(EARTH); reset(); for (let i = 0; i < 60; i++) fillOnly(ell(hash(i) * 1080, 900 + hash(i + 5) * 1000, 6 + hash(i + 1) * 10, 4 + hash(i + 2) * 6), EARTH2, { boil: 0 }); cam(540, 960, 1.04 + .05 * clamp((t - S(3, 1)) / 4), t); arch(300, 1600, .8, t, { look: [1, 1] }); reset(); stroke([[430, 1260], [600, 1320]], 10, { line: '#a07a4a' }); fillOnly(ell(620, 1330, 30, 14), '#d9c38a', { boil: 0 }); const k = ss(clamp((t - 13.5) / 1.2)); bear(760, 1250 - 60 * k, .45 + .4 * k, t, .4 + .6 * k); sticker('КРОШЕЧНЫЙ', 540, 330, { size: 80, bg: '#fff', fill: VEL, sc: pop12(t, S(3, 1) + .2), rot: .03 }); if (t > 13.5) sticker('ЗОЛОТОЙ МЕДВЕДЬ', 540, 480, { size: 80, bg: GOLD, fill: VEL, sc: pop12(t, 13.5), rot: -.03 }); }
}
function s4(t, t0) {
  screenRect(VEL); rays(540, 1050, 20, ['#3a2a1e', VEL], t * .3); cam(540, 960, 1.0, t); bear(540, 1050, 2.4 + .05 * Math.sin(t * 2), t, 1);
  sticker('ТАКИХ В КАЗАХСТАНЕ', 540, 380, { size: 70, bg: TURQ, sc: pop12(t, t0 + .2), rot: -.03 }); sticker('ЕЩЁ НЕ НАХОДИЛИ', 540, 520, { size: 78, bg: GOLD, fill: VEL, sc: pop12(t, t0 + .7), rot: .03 });
}
function s5(t, t0) {
  screenRect('#2e2218'); cam(540, 960, 1.02, t); mound(540, 1450, 480, 520, true); reset(); fillOnly(rect(-50, 1450, 1200, 500), EARTH2, { boil: 0 });
  const n = Math.min(5, Math.floor(clamp((t - t0) / 2.4) * 5) + 1); for (let i = 0; i < n; i++) { const x = 300 + i * 120, y = 1300 - (i % 2) * 120; reset(); fillOnly(ell(x, y - 70, 26, 26), CREAM, { boil: 0, alpha: .85 }); fillOnly(rr(x - 20, y - 40, 40, 110, 16), CREAM, { boil: 0, alpha: .85 }); }
  sticker('НЕСКОЛЬКО ЧЕЛОВЕК', 540, 330, { size: 78, bg: '#fff', fill: VEL, sc: pop12(t, t0 + .2), rot: -.03 }); sticker('В ОДНОМ КУРГАНЕ', 540, 470, { size: 66, bg: TURQ, sc: pop12(t, t0 + .7), rot: .03 }); if (t > 23.6) sticker('РЕДКОСТЬ', 540, 640, { size: 90, bg: RED, sc: pop12(t, 23.6), rot: -.04 });
}
function s6(t, t0) {
  screenRect('#efe6d6'); cam(540, 960, 1.03, t); reset(); fillOnly(rect(-50, 1480, 1200, 500), '#c9b99a', { boil: 0 }); stroke([[-50, 1480], [1150, 1480]], 6);
  reset(); shape(rr(380, 1100, 320, 380, 10), { fill: VEL, lw: 7 }); shape(rr(360, 760, 360, 340, 14), { fill: 'rgba(190,230,240,0.35)', lw: 7 }); bear(540, 950, .9, t, 1);
  for (let i = 0; i < 4; i++) { const x = [140, 260, 840, 960][i]; reset(); shape(rr(x - 35, 1340, 70, 130, 24), { fill: [RED, TURQ, '#6a5a8a', GOLD2][i], lw: 5 }); shape(ell(x, 1310, 30, 30), { fill: ['#e8c09a', '#d9a57a', '#f0c8a0', '#c99a70'][i], lw: 5 }); }
  sticker('МУЗЕЙ АЛМАТЫ', 540, 380, { size: 90, bg: TURQ, sc: pop12(t, t0 + .2), rot: -.03 }); sticker('ОБЕЩАЮТ ПОКАЗАТЬ', 540, 530, { size: 60, bg: '#fff', fill: VEL, sc: pop12(t, t0 + .7), rot: .03 });
}
function s7(t, t0) {
  steppe(t, 1250); cam(540, 960, 1.02, t); mound(540, 1450, 440, 200); reset(); fillOnly(rect(-50, 1450, 1200, 500), GRASS, { boil: 0 }); arch(540, 1700, .85, t, { look: [0, 0], mouth: { o: (Math.sin(t * 9) > 0 && t < S(7, 3)) ? .3 : 0, sm: .6 } }); bear(800, 1300, .5, t, 1);
  sticker('ПОШЁЛ БЫ ПОСМОТРЕТЬ?', 540, 280, { size: 76, bg: '#fff', fill: VEL, sc: pop12(t, t0 + .05), rot: -.03 });
  if (t > S(7, 1)) sticker('Я — ТОЧНО 🐻', 540, 430, { size: 66, bg: GOLD, fill: VEL, sc: pop12(t, S(7, 1)), font: 'Rubik', w: 900, rot: .02 });
  if (t > S(7, 2)) sticker('💬 А ТЫ? ПИШИ В КОММЕНТАРИЯХ', 540, 570, { size: 46, bg: TURQ, sc: pop12(t, S(7, 2)), font: 'Rubik', w: 900, rot: -.02 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const F = [s1, s2, s3, s4, s5, s6, s7]; let k = 1; while (k < 7 && t >= B(k + 1) - .1) k++;
  F[k - 1](t, B(k) - .1); reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
