// "Nokia started with paper" — toon (lemo-opuscar engine), blueprint palette. No logos drawn.
import { clamp, lerp, ss, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { coder, paper } from './chars.js';
import { q, pop12, cam, T, sticker, tag, subs, rays, counter, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S2 = k => SH['b' + k][1];
const BP = '#0f3b52', BP2 = '#14506c', GRID = '#2a6a88', LINE = '#dff3ff', YEL = '#ffd34d', RED = '#e8553a', GRN = '#9be37a';

function blueprint(t) { screenRect(BP); reset(); for (let x = 0; x <= 1080; x += 60) stroke([[x, 0], [x, 1920]], x % 240 ? 1.5 : 3, { line: GRID }); for (let y = 0; y <= 1920; y += 60) stroke([[0, y], [1080, y]], y % 240 ? 1.5 : 3, { line: GRID }); }
function phone(x, y, s, t, { glow = 1, a = 0 } = {}) {
  reset(); translate(x, y); rotate(a); scale(s);
  shape(rr(-110, -260, 220, 520, 70), { fill: '#3d4e6a', lw: 8, shade: () => fillOnly(rect(40, -270, 90, 540), '#2f3d56', { boil: .3 }) });
  shape(rr(-80, -200, 160, 130, 16), { fill: glow ? GRN : '#4a6a4a', lw: 6 });
  shape(rr(-56, -40, 112, 40, 18), { fill: '#c8d2e0', lw: 5 });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) shape(rr(-70 + c * 50, 30 + r * 50, 40, 34, 10), { fill: '#c8d2e0', lw: 4 });
  reset();
  if (glow) { const k = (Math.sin(t * 3) + 1) / 2; reset(); stroke([[x - 40 * s, y - 150 * s], [x + 20 * s + k * 20 * s, y - 150 * s]], 6 * s, { line: '#2a4a2a' }); stroke([[x - 40 * s, y - 120 * s], [x + 30 * s, y - 120 * s]], 6 * s, { line: '#2a4a2a' }); }
}
function roll(x, y, s, a = 0) { reset(); translate(x, y); rotate(a); scale(s); shape(rect(-120, -60, 240, 120), { fill: '#fbf7ec', lw: 6 }); shape(ell(120, 0, 26, 60), { fill: '#efe6d0', lw: 6 }); shape(ell(120, 0, 10, 22), { fill: '#bba', lw: 4 }); reset(); }
function mill(x, y, s, t) {
  reset(); translate(x, y); scale(s);
  shape(rect(-200, -300, 400, 300), { fill: '#b85a3a', lw: 7 }); shape([[-230, -300], [0, -440], [230, -300]], { fill: '#6a3a2a', lw: 7 });
  shape(rect(120, -520, 60, 200), { fill: '#8a4a32', lw: 6 });
  for (let i = 0; i < 3; i++) shape(rr(-160 + i * 120, -230, 80, 90, 10), { fill: YEL, lw: 5 });
  reset();
  // water wheel
  const a = t * 1.5, cx = x - 250 * s, cy = y - 110 * s, r = 120 * s; reset(); shape(ell(cx, cy, r, r), { fill: '#7a5a3a', lw: 7 }); for (let i = 0; i < 8; i++) { const b = a + i * TAU / 8; stroke([[cx, cy], [cx + Math.cos(b) * r, cy + Math.sin(b) * r]], 6); } dot(cx, cy, 14 * s);
  // smoke
  for (let i = 0; i < 4; i++) { const ph = (t * .5 + i * .25) % 1; reset(); shape(ell(x + 150 * s + ph * 60 * s, y - 540 * s - ph * 300 * s, (30 + ph * 50) * s, (26 + ph * 40) * s), { fill: '#c8d2e0', lw: 4 }); }
}
function river(t, y0 = 1500) { reset(); fillOnly(rect(-100, y0, 1300, 700), '#2f7fb0', { boil: 0 }); for (let i = 0; i < 12; i++) { const x = ((i * 130 + t * 220) % 1500) - 200, y = y0 + 40 + (i % 4) * 60; reset(); stroke(spline([[x, y], [x + 30, y - 12], [x + 60, y]], false), 5, { line: '#bfe6ff' }); } reset(); stroke([[-100, y0], [1200, y0]], 6); }
function engineer(x, y, s, t, o = {}) { coder({ x, y, s, face: 1, hood: '#2a2a3a', hoodS: '#1c1c2a', hair: '#8a7a6a', beard: '#8a7a6a', glasses: false, tie: '#e8553a', look: [1, 0], mouth: { o: 0, sm: .5 }, blink: blinkAt(t), ...o }); const hy = y - 452 * s - 115 * s; reset(); shape(rr(x - 70 * s, hy - 120 * s, 140 * s, 130 * s, 10 * s), { fill: '#1c1c2a', lw: 6 }); shape(ell(x, hy + 10 * s, 120 * s, 20 * s), { fill: '#1c1c2a', lw: 6 }); }
function boot(x, y, s) { reset(); translate(x, y); scale(s); shape(spline([[-60, -240], [40, -240], [40, -60], [130, -40], [140, 0], [-70, 0], [-70, -120]], true, 3), { fill: '#2f8a4a', lw: 7 }); shape(rect(-66, -250, 112, 30), { fill: '#257a3e', lw: 6 }); reset(); }
function tyre(x, y, s, t) { reset(); shape(ell(x, y, 130 * s, 130 * s), { fill: '#2a2a30', lw: 7 }); shape(ell(x, y, 60 * s, 60 * s), { fill: '#9aa6b8', lw: 6 }); for (let i = 0; i < 10; i++) { const b = t * 2 + i * TAU / 10; reset(); stroke([[x + Math.cos(b) * 95 * s, y + Math.sin(b) * 95 * s], [x + Math.cos(b) * 125 * s, y + Math.sin(b) * 125 * s]], 5, { line: '#555' }); } }
function cable(x, y, s) { reset(); for (let i = 0; i < 4; i++) shape(ell(x, y, (130 - i * 22) * s, (90 - i * 15) * s), { fill: i % 2 ? '#e8553a' : '#c8402a', lw: 6 }); reset(); stroke(spline([[x + 120 * s, y], [x + 200 * s, y + 60 * s], [x + 260 * s, y + 20 * s]], false), 10 * s, { line: '#e8553a' }); }

// ---------- scenes ----------
function sHook(t) {
  blueprint(t); cam(540, 960, 1 + .02 * t, t);
  roll(300, 1180, 1.6, -.1); roll(330, 1360, 1.6, .05);
  T('→', 560, 1240, { size: 160, font: 'Russo', w: 400, fill: YEL, lw: 14 });
  phone(800, 1240, 1.15, t, { a: .08 });
  T('NOKIA', 540, 260, { size: 170, font: 'Russo', w: 400, fill: '#fff', lw: 18 });
  sticker('НАЧИНАЛАСЬ С БУМАГИ', 540, 470, { size: 70, bg: RED, sc: 1 + .04 * Math.sin(q(t) * 5), rot: -.04 });
}
function sMill(t, t0) {
  const b = S2(2);
  screenRect('#cfe6f2'); cam(540, 960, 1.02 + .01 * (t - t0), t);
  reset(); fillOnly(spline([[-200, 1500], [100, 1150], [400, 1260], [700, 1120], [1000, 1250], [1300, 1500]], true, 4), '#7ea87a', { boil: 0 });
  // pines
  for (let i = 0; i < 6; i++) { const x = 60 + i * 190; reset(); shape([[x - 50, 1360], [x, 1220], [x + 50, 1360]], { fill: '#3a6a4a', lw: 5 }); }
  mill(600, 1500, 1.1, t); river(t);
  engineer(200, 1560, 1.0, t, { armR: { h: [120, -120], bend: 30 } });
  tag('ФИНЛЯНДИЯ · 1865', t, t0 + .05, 60, 130, YEL);
  if (t > b - .05) { for (let i = 0; i < 3; i++) { const k = ss(clamp((t - b - i * .5) / 1.2)); if (k > 0) roll(lerp(700, 860 - i * 60, k), lerp(1340, 980 + i * 150, k), .9 * k, .1 * i); } sticker('ЦЕЛЛЮЛОЗА · БУМАГА', 540, 330, { size: 60, bg: '#fff', fill: INK, sc: pop12(t, b), rot: .03 }); }
}
function sTown(t, t0) {
  const b = S2(3);
  screenRect('#cfe6f2'); cam(540, 960, 1.03, t);
  reset(); fillOnly(rect(-100, 1480, 1300, 700), '#9cc48a', { boil: 0 }); stroke([[-100, 1480], [1200, 1480]], 6);
  mill(760, 1480, .8, t);
  // road sign
  reset(); shape(rect(250, 1060, 20, 420), { fill: '#666', lw: 5 }); shape(rr(80, 900, 360, 170, 16), { fill: '#2a6ab0', lw: 7 }); T('НОКИА', 260, 985, { size: 76, font: 'Russo', w: 400, fill: '#fff', lw: 0 });
  sticker('2-Я ФАБРИКА', 760, 760, { size: 56, bg: YEL, fill: INK, sc: pop12(t, t0 + .3), rot: .04 });
  if (t > b - .05) { const L = 'NOKIA'; for (let i = 0; i < 5; i++) { const k = pop12(t, b + i * .12); if (k > 0) T(L[i], 300 + i * 120, 400, { size: 150 * k, font: 'Russo', w: 400, fill: '#fff', lw: 16 }); } sticker('ОТСЮДА НАЗВАНИЕ', 540, 570, { size: 58, bg: RED, sc: pop12(t, b + .7), rot: -.03 }); }
}
function sMerge(t, t0) {
  const b = S2(4);
  blueprint(t); cam(540, 960, 1, t);
  if (t < b - .05) {
    const k1 = pop12(t, t0 + .2), k2 = pop12(t, t0 + .9), k3 = pop12(t, t0 + 1.6);
    if (k1 > 0) { boot(220, 1200, 1.2 * k1); T('САПОГИ', 220, 1300, { size: 52, font: 'Russo', w: 400, fill: '#fff', lw: 10 }); }
    if (k2 > 0) { tyre(540, 1080, 1.1 * k2, t); T('ШИНЫ', 540, 1300, { size: 52, font: 'Russo', w: 400, fill: '#fff', lw: 10 }); }
    if (k3 > 0) { cable(840, 1100, 1.0 * k3); T('КАБЕЛИ', 860, 1300, { size: 52, font: 'Russo', w: 400, fill: '#fff', lw: 10 }); }
    sticker('А ЕЩЁ…', 540, 420, { size: 80, bg: YEL, fill: INK, sc: pop12(t, t0 + .1), rot: -.04 });
  } else {
    const k = ss(clamp((t - b) / 1.2));
    boot(lerp(220, 470, k), lerp(1200, 1060, k), 1.2 * (1 - k * .6)); tyre(540, lerp(1080, 1000, k), 1.1 * (1 - k * .6), t); cable(lerp(840, 600, k), lerp(1100, 1040, k), 1 - k * .6);
    if (k >= 1) { reset(); shape(rr(240, 820, 600, 420, 30), { fill: '#d9b77e', lw: 8 }); shape(rect(240, 900, 600, 30), { fill: '#c49a5a', lw: 6 }); T('1967', 540, 1040, { size: 110, font: 'Russo', w: 400, fill: INK, lw: 0 }); T('ОДНА КОРПОРАЦИЯ', 540, 1150, { size: 54, font: 'Russo', w: 400, fill: INK, lw: 0 }); }
    sticker('ВСЁ В ОДНУ', 540, 420, { size: 80, bg: RED, sc: pop12(t, b + .1), rot: .04 });
  }
}
function sPhone(t, t0) {
  const b = S2(5);
  screenRect(BP2); rays(540, 1100, 18, ['#1a5a78', BP2], t * .4); cam(540, 960, 1, t);
  if (t < b - .05) { phone(540, 1150, 1.4 * pop12(t, t0 + .1), t); sticker('ТЕЛЕФОНЫ', 540, 420, { size: 90, bg: YEL, fill: INK, sc: pop12(t, t0 + .2), rot: -.04 }); }
  else {
    // stack of phones grows
    const n = Math.floor(clamp((t - b) / 4) * 18);
    for (let i = 0; i < n; i++) phone(180 + (i % 6) * 144, 1580 - Math.floor(i / 6) * 150, .32, t, { glow: 0, a: (hash(i) - .5) * .3 });
    phone(540, 1000, 1.2, t);
    T('1100 · 2003', 540, 330, { size: 90, font: 'Russo', w: 400, fill: '#fff', lw: 14 });
    const v = counter(t, b + .3, b + 4, 250, x => '≈' + Math.round(x) + ' МЛН');
    sticker(v, 540, 500, { size: 80, bg: RED, sc: pop12(t, b + .3), rot: -.03 });
  }
}
function sCTA(t, t0) {
  screenRect(YEL); rays(540, 1000, 18, ['#ffdd70', YEL], t * .5); cam(540, 960, 1, t);
  coder({ x: 540, y: 1640, s: 1.15, face: 1, hood: '#2a6ab0', hoodS: '#22589a', hair: '#3a2a1c', glasses: false, tie: null, look: [.6, -.4], mouth: { o: 0, sm: .9 }, lid: .3, blink: blinkAt(t), armR: { h: [80, -180], bend: 40 } });
  phone(760, 1020, .55, t, { a: .15 });
  sticker('ТВОЙ ПЕРВЫЙ', 540, 300, { size: 88, bg: '#fff', fill: INK, sc: pop12(t, t0 + .1), rot: -.04 });
  sticker('ТЕЛЕФОН?', 540, 450, { size: 88, bg: RED, sc: pop12(t, t0 + .5), rot: .04 });
  if (t > t0 + 1.4) sticker('💬 ПИШИ В КОММЕНТАРИЯХ', 540, 610, { size: 46, bg: '#fff', fill: INK, sc: pop12(t, t0 + 1.4), font: 'Rubik', w: 900, rot: .02 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  if (t < B(2) - .1) sHook(t); else if (t < B(3) - .1) sMill(t, B(2) - .1); else if (t < B(4) - .1) sTown(t, B(3) - .1);
  else if (t < B(5) - .1) sMerge(t, B(4) - .1); else if (t < B(6) - .1) sPhone(t, B(5) - .1); else sCTA(t, B(6) - .1);
  reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
