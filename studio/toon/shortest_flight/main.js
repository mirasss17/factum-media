// "The flight that lasts under a minute" (Westray – Papa Westray, Orkney) — toon (lemo-opuscar engine), mid-century palette, vertical
import { clamp, lerp, seg, ss, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, screenRect, bands, reset } from './toon.js';
import { coder, PAL } from './chars.js';
import { q, pop12, cam, T, sticker, tag, subs, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0];
const C = { cream: '#f3e9d2', teal: '#2a9d8f', sea: '#3d8fb5', sea2: '#347ea1', orange: '#e76f51', mustard: '#e9c46a', dark: '#264653', grass: '#7cb26a', grass2: '#5f9a50' };
const pilot = (t, o = {}) => ({ x: 540, y: 1590, s: 1.15, face: 1, hood: C.dark, hoodS: '#1a333d', hair: '#8a5a2e', tie: C.mustard, glasses: false, jean: '#1a333d', sq: 1 + .01 * Math.sin(q(t) * 3), look: [0, 0], mouth: { o: 0, sm: .6 }, blink: blinkAt(t), ...o });
function plane(x, y, a = 0, s = 1, t = 0) {
  reset(); translate(x, y); rotate(a); scale(s);
  shape(rr(-170, -34, 330, 68, 34), { fill: '#fdfdf8', lw: 7, shade: () => fillOnly(rect(-170, 6, 330, 30), '#dcd8cc', { boil: .3 }) });   // fuselage
  shape([[130, -30], [190, -100], [214, -100], [190, -20]], { fill: C.orange, lw: 6 });                                                  // tail fin
  shape(rr(-60, -60, 150, 22, 10), { fill: C.orange, lw: 6 });                                                                           // high wing
  for (const ex of [-30, 60]) { shape(rr(ex - 22, -48, 44, 40, 12), { fill: '#cfd3d8', lw: 5 }); const pr = Math.sin(t * 60 + ex) * 34; stroke([[ex + 20, -28 - pr], [ex + 20, -28 + pr]], 5); }
  for (let i = 0; i < 4; i++) shape(rr(-120 + i * 52, -16, 30, 22, 6), { fill: '#9fd3ee', lw: 4 });                                      // windows
  shape(rr(-180, -20, 30, 36, 14), { fill: '#9fd3ee', lw: 5 });
  shape(rr(-80, 30, 10, 26, 4), { fill: INK, lw: 0 }); shape(ell(-75, 60, 12, 12, 10), { fill: '#333', lw: 4 }); shape(ell(80, 50, 10, 10, 10), { fill: '#333', lw: 4 });
  reset();
}
function island(cx, cy, w, h, label) {
  reset(); shape(spline([[cx - w / 2, cy], [cx - w * .38, cy - h * .7], [cx - w * .1, cy - h], [cx + w * .25, cy - h * .85], [cx + w / 2, cy]]), { fill: C.grass, lw: 7, shade: () => fillOnly(rect(cx - w / 2, cy - h * .35, w, h * .35), C.grass2, { boil: .3 }) });
  if (label) T(label, cx, cy + 70, { size: 44, font: 'Rubik', w: 900, fill: '#fff', lw: 10 });
}
function sea(y0 = 1150) { reset(); fillOnly(rect(-100, y0, 1300, 2400), C.sea, { boil: 0 }); for (let i = 0; i < 30; i++) { const yy = y0 + 60 + i * 70; stroke(Array.from({ length: 14 }, (_, j) => [40 + j * 75, yy + Math.sin(j * 1.4 + i + q(0)) * 8]), 4, { line: C.sea2 }); } }
function stopwatch(cx, cy, r, sec, label) {
  reset(); shape(rr(cx - 34, cy - r - 60, 68, 50, 10), { fill: C.dark, lw: 6 });
  shape(ell(cx, cy, r, r, 48), { fill: '#fffdf6', lw: 9 });
  for (let i = 0; i < 60; i += 5) { const a = i / 60 * TAU - Math.PI / 2; stroke([[cx + Math.cos(a) * r * .82, cy + Math.sin(a) * r * .82], [cx + Math.cos(a) * r * .94, cy + Math.sin(a) * r * .94]], 6); }
  const a = sec / 60 * TAU - Math.PI / 2; stroke([[cx, cy], [cx + Math.cos(a) * r * .78, cy + Math.sin(a) * r * .78]], 10, { line: C.orange });
  shape(ell(cx, cy, 18, 18, 12), { fill: C.dark, lw: 5 });
  if (label) T(label, cx, cy + r * .42, { size: r * .26, font: 'Russo', w: 400, fill: C.dark, lw: 0 });
}
function sHook(t) {
  screenRect(C.cream); cam(540, 960, 1 + .03 * t, t);
  for (let i = 0; i < 6; i++) { reset(); fillOnly(ell(160 + i * 180, 1520 + (i % 2) * 40, 160, 60, 20), '#e8dcc0', { boil: 0 }); }
  stopwatch(540, 860, 300, Math.min(58, 8 + t * 14), '');
  plane(540 + Math.sin(t * 2) * 40, 1360, -.05, 1.2, t);
  T('РЕЙС', 540, 190, { size: 140, font: 'Russo', w: 400, fill: C.orange, lw: 16 });
  T('МЕНЬШЕ МИНУТЫ', 540, 330, { size: 96, font: 'Russo', w: 400, fill: C.dark, lw: 0 });
}
function sMap(t, t0) {
  screenRect('#cfe7ee'); cam(540, 960, 1, t);
  if (t < SH.b2[1]) {
    reset(); shape(spline([[380, 1500], [300, 1250], [340, 1000], [300, 820], [400, 700], [520, 740], [560, 900], [600, 1100], [560, 1300], [520, 1500]]), { fill: C.grass, lw: 7 });
    for (const [x, y, r] of [[600, 560, 50], [660, 610, 30], [560, 620, 26], [640, 520, 22], [700, 545, 18]]) { reset(); shape(ell(x, y, r, r * .7, 18), { fill: C.grass, lw: 5 }); }
    reset(); shape(ell(625, 565, 140 + 8 * Math.sin(q(t) * 6), 110, 30), { fill: null, lw: 9, line: C.orange });
    T('ШОТЛАНДИЯ', 450, 1150, { size: 50, font: 'Rubik', w: 900, fill: '#fff', lw: 10 });
  } else {
    sea(-100);
    island(300, 900, 520, 300); island(800, 1260, 380, 220);
    plane(560, 1060 - Math.sin((t - SH.b2[1]) * 2) * 20, .5, .6, t);
    sticker('УЭСТРЕЙ', 300, 980, { size: 60, bg: C.teal, sc: pop12(t, SH.b2[1] + .4), rot: -.05 });
    sticker('ПАПА-УЭСТРЕЙ', 760, 1340, { size: 60, bg: C.orange, sc: pop12(t, SH.b2[1] + 1.2), rot: .05 });
  }
  tag('ОРКНЕЙСКИЕ ОСТРОВА', t, t0 + .1, 70, 120, C.mustard);
}
function sDist(t, t0) {
  screenRect('#cfe7ee'); cam(540, 960, 1, t); sea(1150);
  island(200, 1180, 330, 220, 'УЭСТРЕЙ'); island(880, 1180, 330, 200, 'ПАПА-УЭСТРЕЙ');
  const k = ss(clamp((t - t0 - .3) / 1.2)); reset();
  for (let i = 0; i < 12; i++) { const u0 = i / 12, u1 = u0 + .05; if (u0 > k) break; stroke([[lerp(260, 820, u0), 820], [lerp(260, 820, Math.min(u1, k)), 820]], 8, { line: C.dark }); }
  if (k > .9) T('2,7 КМ', 540, 740, { size: 110, font: 'Russo', w: 400, fill: C.orange, lw: 14 });
  if (t > SH.b3[1]) {
    const w = clamp((t - SH.b3[1]) / 1.6);
    T('🚶 ≈ 30 МИН', 540, 520, { size: 70, font: 'Rubik', w: 900, fill: C.dark, lw: 0 });
    coder(pilot(t, { x: lerp(150, 300, w), y: 1110, s: .5, hood: '#b56b4a', tie: null, look: [1, .2], mouth: w >= 1 ? { o: .5, sm: -.4 } : { o: 0, sm: .4 } }));
    if (w >= 1) sticker('ПРОЛИВ!', 560, 1000, { size: 64, bg: C.sea2, sc: pop12(t, SH.b3[1] + 1.6), rot: .06 });
  }
}
function sFly(t, t0) {
  screenRect('#cfe7ee'); cam(540, 960, 1, t); sea(1250);
  island(130, 1280, 320, 180); island(950, 1280, 320, 170);
  const k = clamp((t - t0 - .2) / 3.2), px = lerp(150, 930, ss(k)), py = 1170 - Math.sin(k * Math.PI) * 190;
  plane(px, py, (k < .5 ? -.12 : .12) * Math.sin(k * Math.PI), .9, t);
  const sec = Math.round(90 * k);
  stopwatch(540, 540, 180, sec % 60, '');
  T(Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'), 540, 810, { size: 110, font: 'Russo', w: 400, fill: C.dark, lw: 0 });
  T('ПО РАСПИСАНИЮ', 540, 250, { size: 60, font: 'Rubik', w: 900, fill: C.dark, lw: 0 });
  if (t > SH.b4[1]) sticker('РЕКОРД: < 1 МИН', 540, 1000, { size: 76, bg: C.orange, sc: pop12(t, SH.b4[1] + .3), rot: -.04 });
}
function sRecord(t, t0) {
  screenRect(C.teal); cam(540, 960, 1, t);
  for (let i = 0; i < 14; i++) { reset(); const a = i / 14 * TAU + t * .2; fillOnly([[540, 700], [540 + Math.cos(a) * 1500, 700 + Math.sin(a) * 1500], [540 + Math.cos(a + .2) * 1500, 700 + Math.sin(a + .2) * 1500]], '#33a99b', { boil: 0 }); }
  const s = pop12(t, t0 + .1);
  reset(); translate(540, 700); scale(Math.max(.01, s)); shape(ell(0, 0, 230, 230, 40), { fill: C.mustard, lw: 9 }); shape(ell(0, 0, 180, 180, 36), { fill: '#f4d98a', lw: 6 }); reset();
  T('№1', 540, 700, { size: 170 * Math.max(.01, s), font: 'Russo', w: 400, fill: C.dark, lw: 0 });
  T('САМЫЙ КОРОТКИЙ', 540, 1020, { size: 76, font: 'Russo', w: 400, fill: '#fff', lw: 12 });
  T('РЕГУЛЯРНЫЙ РЕЙС', 540, 1110, { size: 76, font: 'Russo', w: 400, fill: '#fff', lw: 12 });
  if (t > SH.b5[1]) sticker('ЛЕТАЕТ С 1967', 540, 1270, { size: 70, bg: C.orange, sc: pop12(t, SH.b5[1] + .2), rot: .04 });
  T('по данным Книги рекордов Гиннесса', 540, 330, { size: 40, font: 'Rubik', w: 800, fill: '#e6f4f1', lw: 0 });
}
function sCTA(t, t0) {
  screenRect(C.orange); cam(540, 960, 1, t);
  plane(540 + Math.sin(t * 1.5) * 30, 820, -.05, 1.1, t);
  coder(pilot(t, { look: [0, .1], mouth: { o: .3, sm: .9 }, armL: { h: [150, -300], bend: -30 } }));
  sticker('А ТВОЙ САМЫЙ', 540, 300, { size: 78, bg: C.dark, fill: C.mustard, sc: pop12(t, t0 + .1), rot: -.04 });
  sticker('КОРОТКИЙ ПЕРЕЛЁТ?', 540, 430, { size: 78, bg: C.dark, fill: C.mustard, sc: pop12(t, t0 + .3), rot: .03 });
  if (t > t0 + 1.4) sticker('💬 ПИШИ В КОММЕНТАРИЯХ', 540, 570, { size: 46, bg: '#fff', fill: INK, sc: pop12(t, t0 + 1.4), font: 'Rubik', w: 900, rot: .02 });
}
function caps(t) {   // silent version: big captions on a dark plate
  const c = SUBS.find(u => t >= u.t0 && t < u.t1); if (!c) return;
  g.font = '900 70px Rubik'; const words = c.text.split(' '); const lines = []; let cur = '';
  for (const w of words) { const tt = cur ? cur + ' ' + w : w; if (g.measureText(tt).width > 940 && cur) { lines.push(cur); cur = w; } else cur = tt; } lines.push(cur);
  const y0 = 1700 - (lines.length - 1) * 44, h = lines.length * 88 + 40;
  reset(); fillOnly(rr(40, y0 - 64, 1000, h, 26), 'rgba(20,16,24,.82)', { boil: 0 });
  lines.forEach((l, i) => T(l, W / 2, y0 + i * 88, { size: 70, lw: 0, fill: i === 0 && c.t0 < .5 ? '#ffd34d' : '#fff' }));
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  if (t < B(2) - .1) sHook(t); else if (t < B(3) - .1) sMap(t, B(2) - .1); else if (t < B(4) - .1) sDist(t, B(3) - .1);
  else if (t < B(5) - .1) sFly(t, B(4) - .1); else if (t < B(6) - .1) sRecord(t, B(5) - .1); else sCTA(t, B(6) - .1);
  reset(); caps(t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
