// "10% of Apple for $800" — toon (lemo-opuscar engine), vertical
import { clamp, lerp, seg, ss, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, screenRect, bands, reset } from './toon.js';
import { coder, paper, coin, PAL } from './chars.js';
import { q, pop12, cam, T, sticker, tag, subs, rays, confetti, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0];
// Ron: beard, no glasses, mustard cardigan; 1976 look
const ron = (t, o = {}) => ({ x: 540, y: 1560, s: 1.22, face: 1, hood: '#c99a2e', hoodS: '#9c741c', hair: '#5a4030', beard: '#5a4030', glasses: false, jean: '#6b5a44', sq: 1 + .01 * Math.sin(q(t) * 3), look: [0, 0], mouth: { o: 0, sm: .3 }, blink: blinkAt(t), ...o });
function pie(cx, cy, r, parts, t, pull = 0) {   // parts: [{v, col, label}]
  let a = -Math.PI / 2;
  for (const p of parts) {
    const a1 = a + p.v * TAU, mid = (a + a1) / 2, d = p.pull ? pull : 0;
    const ox = Math.cos(mid) * d, oy = Math.sin(mid) * d, pts = [[cx + ox, cy + oy]];
    for (let i = 0; i <= 24; i++) { const u = lerp(a, a1, i / 24); pts.push([cx + ox + Math.cos(u) * r, cy + oy + Math.sin(u) * r]); }
    reset(); shape(pts, { fill: p.col, lw: 7 });
    T(p.label, cx + ox + Math.cos(mid) * r * .62, cy + oy + Math.sin(mid) * r * .62, { size: 48, font: 'Russo', w: 400, fill: '#fff', lw: 9 });
    a = a1;
  }
}
const SPLIT = [{ v: .45, col: '#3b7dd8', label: '45%' }, { v: .45, col: '#2f9e7a', label: '45%' }, { v: .10, col: '#e8553a', label: '10%', pull: 1 }];
function garage() {
  bands(['#cdb98e', '#c4ae80', '#bba274'], -400, 1480);
  fillOnly(rect(-2000, 1480, 5000, 1200), '#7d6a52', { boil: 0 }); stroke([[-2000, 1480], [3000, 1480]], 6);
  for (let i = 0; i < 9; i++) stroke([[560, 560 + i * 70], [1040, 560 + i * 70]], 5);   // roller door slats
  shape(rr(550, 540, 500, 640, 8), { fill: null, lw: 7 });
  shape(rr(60, 1290, 340, 30, 6), { fill: '#8a5f36', lw: 6 }); shape(rect(80, 1320, 24, 165), { fill: '#6e4a28', lw: 5 }); shape(rect(356, 1320, 24, 165), { fill: '#6e4a28', lw: 5 });
     // a box of parts
}
function sHook(t) {
  screenRect('#e8553a'); rays(540, 760, 18, ['#f06a4c', '#e8553a'], t);
  cam(540, 960, 1 + .03 * t, t);
  pie(540, 600, 165, SPLIT, t, 22 + 14 * Math.sin(q(t) * 4));
  coder(ron(t, { look: [0, -.6], eyeBig: 1.1, mouth: { o: .3, sm: .7 }, armR: { h: [-80, -40], bend: 30 }, armL: { h: [60, 120], bend: -10 } }));
  sticker('$800', 820, 1060, { size: 96, bg: '#2f9e7a', rot: .08, sc: 1 });
  T('10% APPLE', 540, 200, { size: 140, font: 'Russo', w: 400, fill: '#ffd34d', lw: 18 });
  T('ЗА $800', 540, 340, { size: 110, font: 'Russo', w: 400, fill: '#fff', lw: 16 });
}
function sDeal(t, t0) {
  cam(540, 960, 1.02 + .02 * (t - t0), t); garage();
  coder(ron(t, { x: 800, y: 1540, s: 1.12, face: -1, look: [.7, -.3], mouth: { o: 0, sm: .6 }, armR: { h: [-90, 30], bend: 30 } }));
  paper(250, 1130, 360, 300, -.05, 4, { title: 'ДОГОВОР · 01.04.1976' });
  const sign = clamp((t - SH.b2[1]) / 1.6);
  for (let i = 0; i < 3; i++) { const k = clamp(sign * 3 - i); if (k > 0) { reset(); stroke(Array.from({ length: 10 }, (_, j) => [100 + i * 90 + j * 7 * k, 1235 + Math.sin(j * 1.7 + i) * 8]), 4, { line: '#2a3a8a' }); } }
  if (t > SH.b2[1] + 1.2) pie(300, 600, 170, SPLIT, t, 18);
  tag('КАЛИФОРНИЯ · 1976', t, t0 + .1, 70, 150, '#ffd34d');
}
function sBack(t, t0) {
  const u = t - t0;
  screenRect('#efe3c2'); cam(540, 960, 1, t);
  const day = Math.min(12, 1 + Math.floor(u * 6));   // calendar counts to 12
  reset(); shape(rr(330, 230, 420, 380, 26), { fill: '#fff', lw: 8, shade: () => fillOnly(rect(300, 210, 480, 110), '#d8402f', { boil: .3 }) });
  T('ДЕНЬ', 540, 275, { size: 56, font: 'Russo', w: 400, fill: '#fff', lw: 0 });
  T(String(day), 540, 460, { size: 200, font: 'Russo', w: 400, fill: INK, lw: 0 });
  const giving = t > SH.b3[1];
  coder(ron(t, { look: [0, -.2], eyeBig: 1.15, pj: (hash(Math.floor(t * 12)) - .5) * 4, mouth: { o: .15, sm: -.5 }, sweat: t * 1.5, brow: .6, armR: { h: [-60, giving ? -60 : 80], bend: 30, coin: giving ? 0 : null }, armL: { h: [50, 120], bend: -10 } }));
  if (giving) { sticker('$800', 540, 700, { size: 110, bg: '#2f9e7a', sc: pop12(t, SH.b3[1]), rot: -.06 }); }
  tag('ЧЕРЕЗ 12 ДНЕЙ', t, t0 + .1, 70, 150, '#ffd34d');
}
function sExtra(t, t0) {
  screenRect('#2f9e7a'); rays(540, 900, 16, ['#36ad87', '#2f9e7a'], t); cam(540, 960, 1, t);
  paper(540, 560, 560, 380, -.04, 5, { title: 'ОТКАЗ ОТ ПРЕТЕНЗИЙ' });
  sticker('+$1 500', 700, 690, { size: 90, bg: '#e8553a', sc: pop12(t, t0 + .4), rot: .1 });
  if (t > t0 + 1.6) sticker('ИТОГО $2 300', 540, 880, { size: 80, bg: '#141018', fill: '#ffd34d', sc: pop12(t, t0 + 1.6), rot: -.03 });
  coder(ron(t, { y: 1600, s: 1.0, look: [0, -.8], mouth: { o: 0, sm: .4 } }));
}
function sToday(t, t0) {
  const u = t - t0, n1 = B(6) - .5, mid = SH.b5[1] - .2;
  screenRect('#1d1a3a'); 
  cam(540, 960, 1, t, Math.abs(t - n1) < .25 ? 10 : 0);
  // market cap counter
  const k1 = ss(clamp((t - t0 - .2) / 1.4));
  T('APPLE СЕГОДНЯ', 540, 230, { size: 56, w: 900, fill: '#9fb3ff', lw: 0 });
  T('≈ $' + (5 * k1).toFixed(k1 < 1 ? 1 : 0) + ' ТРЛН', 540, 340, { size: 120, font: 'Russo', w: 400, fill: '#fff', lw: 16 });
  if (t > mid) {
    const k2 = ss(clamp((t - mid) / Math.max(.6, n1 - mid)));
    T('10% = $' + Math.round(500 * k2) + ' МЛРД', 540, 560, { size: 98, font: 'Russo', w: 400, fill: '#ffd34d', lw: 16, sc: 1 + (k2 >= 1 ? .06 * Math.exp(-(t - n1) * 4) : 0) });
    T('теоретически, без учёта размытия доли', 540, 660, { size: 38, w: 700, fill: '#cfd6ff', lw: 0 });
  }
  const panic = clamp((t - mid) / 1.5);
  coder(ron(t, { y: 1580, s: 1.1, look: [0, -1], eyeBig: 1 + panic * .35, pupil: 5 - panic * 2, jit: (hash(Math.floor(t * 12) + 9) - .5) * 8 * panic, mouth: { o: .2 + panic * .7, sm: -.6 }, sweat: panic > .3 ? t * 1.5 : null, brow: panic }));
}
function sCTA(t, t0) {
  screenRect('#e8553a'); rays(540, 900, 18, ['#f06a4c', '#e8553a'], t * .5); cam(540, 960, 1, t);
  coder(ron(t, { look: [0, .15], mouth: { o: 0, sm: .9 }, lid: .35, armR: { h: [-30, -100], bend: 40, fist: true } }));
  sticker('«НЕ ЖАЛЕЮ»', 540, 560, { size: 80, bg: '#fff', fill: INK, sc: pop12(t, t0 + .1), font: 'Russo', rot: .04 });
  if (t > SH.b6[1] - .1) sticker('А ТЫ БЫ ПОЖАЛЕЛ?', 540, 300, { size: 90, bg: '#141018', fill: '#ffd34d', sc: pop12(t, SH.b6[1] - .1), rot: -.04 });
  if (t > SH.b6[2] - .1) sticker('💬 ПИШИ В КОММЕНТАРИЯХ', 540, 430, { size: 46, bg: '#fff', fill: INK, sc: pop12(t, SH.b6[2] - .1), font: 'Rubik', w: 900, rot: .02 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  if (t < B(2) - .1) sHook(t); else if (t < B(3) - .1) sDeal(t, B(2) - .1); else if (t < B(4) - .1) sBack(t, B(3) - .1);
  else if (t < B(5) - .1) sExtra(t, B(4) - .1); else if (t < B(6) - .1) sToday(t, B(5) - .1); else sCTA(t, B(6) - .1);
  reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
