// "Banana for $6.2M" (Cattelan, Comedian, Sotheby's 2024) — toon (lemo-opuscar engine), vertical
import { clamp, lerp, seg, ss, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, screenRect, bands, reset } from './toon.js';
import { coder, banana, paper, PAL } from './chars.js';
import { q, pop12, cam, T, sticker, tag, subs, rays, confetti, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0];
// generic collector (not a likeness of anyone): dark suit, gold tie, sunglasses-free
const buyer = (t, o = {}) => ({ x: 540, y: 1590, s: 1.15, face: 1, hood: '#26283a', hoodS: '#17182a', hair: '#2a2018', tie: '#e0b030', glasses: false, jean: '#26283a', sq: 1 + .01 * Math.sin(q(t) * 3), look: [0, 0], mouth: { o: 0, sm: .3 }, blink: blinkAt(t), ...o });
function wall(col = '#f4f1ea') { screenRect(col); fillOnly(rect(-100, 1480, 1300, 600), '#b89a74', { boil: 0 }); reset(); stroke([[-100, 1480], [1200, 1480]], 6); }
function frameArt(x, y, w, h) { reset(); shape(rect(x - w / 2, y - h / 2, w, h), { fill: null, lw: 6, line: '#c9c2b0' }); }
function label(x, y, l1, l2) { reset(); shape(rr(x - 150, y - 50, 300, 100, 8), { fill: '#fff', lw: 5 }); T(l1, x, y - 18, { size: 30, font: 'Rubik', w: 900, fill: INK, lw: 0 }); T(l2, x, y + 20, { size: 24, font: 'Rubik', w: 700, fill: '#555', lw: 0 }); }
function sHook(t) {
  screenRect('#fff7e0'); rays(540, 760, 18, ['#fff1c2', '#fff7e0'], t); cam(540, 960, 1 + .03 * t, t);
  banana(540, 760, -.25 + .03 * Math.sin(q(t) * 3), 2.2);
  sticker('$6 200 000', 540, 1060, { size: 110, bg: '#2f9e7a', sc: 1 + .05 * Math.sin(q(t) * 5), rot: -.05 });
  T('БАНАН', 540, 210, { size: 150, font: 'Russo', w: 400, fill: '#ffd34d', lw: 18 });
  T('НА СКОТЧЕ', 540, 360, { size: 104, font: 'Russo', w: 400, fill: '#fff', lw: 16 });
  // tiny visitor gasping
  coder(buyer(t, { y: 1640, s: .7, hood: '#7a8fb0', hoodS: '#5f7395', tie: null, look: [0, -.8], eyeBig: 1.3, mouth: { o: .8, sm: -.2 }, x: 830 }));
}
function sAuction(t, t0) {
  wall('#e9e1cf'); cam(540, 960, 1.02 + .015 * (t - t0), t);
  frameArt(540, 640, 520, 520); banana(540, 640, -.25, 1.4);
  label(640, 990, '«КОМЕДИАНТ»', 'Маурицио Каттелан');
  tag("SOTHEBY'S · НЬЮ-ЙОРК · 2024", t, t0 + .1, 50, 120, '#ffd34d');
  // gavel
  const hit = SH.b2[1] ? clamp(1 - Math.abs(t - SH.b2[1] - .3) * 4) : 0;
  reset(); translate(860, 1250); rotate(-.6 + hit * .7); shape(rr(-20, -10, 40, 200, 10), { fill: '#7a4a24', lw: 6 }); shape(rr(-70, -60, 140, 70, 14), { fill: '#8a5a2e', lw: 6 }); reset();
  shape(rr(760, 1380, 220, 50, 10), { fill: '#6e4222', lw: 6 });
  coder(buyer(t, { x: 300, y: 1600, s: 1, look: [.5, -.4], mouth: { o: 0, sm: .6 }, armL: { h: [150, -320], bend: -30 } }));
}
function sEstimate(t, t0) {
  screenRect('#1d1a3a'); cam(540, 960, 1, t);
  const k1 = ss(clamp((t - t0 - .2) / .8)), k2 = ss(clamp((t - SH.b3[1]) / 1.4)), base = 1250, U = 140;
  reset(); shape(rect(180, base - 1.5 * U * k1, 260, Math.max(2, 1.5 * U * k1)), { fill: '#7a86b8', lw: 6 });
  T('ОЦЕНКА', 310, base + 50, { size: 44, font: 'Rubik', w: 900, fill: '#cfd6ff', lw: 0 }); T('до $1,5 млн', 310, base - 1.5 * U * k1 - 50, { size: 44, font: 'Russo', w: 400, fill: '#fff', lw: 0 });
  if (t > SH.b3[1]) { reset(); shape(rect(640, base - 6.2 * U * k2, 260, Math.max(2, 6.2 * U * k2)), { fill: '#ffd34d', lw: 6 }); T('ИТОГ', 770, base + 50, { size: 44, font: 'Rubik', w: 900, fill: '#ffd34d', lw: 0 }); T('$' + (6.2 * k2).toFixed(1).replace('.', ',') + ' млн', 770, base - 6.2 * U * k2 - 50, { size: 50, font: 'Russo', w: 400, fill: '#fff', lw: 0 }); }
  if (k2 >= 1) sticker('×4', 400, 520, { size: 130, bg: '#e8553a', sc: pop12(t, SH.b3[1] + 1.4), rot: -.1 });
  reset(); stroke([[120, base], [960, base]], 6, { line: '#cfd6ff' });
}
function sEat(t, t0) {
  wall('#f1e6c8'); cam(540, 960, 1.03, t);
  const ate = t > SH.b4[1] + .4, chew = ate ? Math.floor(t * 8) % 2 : 0;
  tag('+9 ДНЕЙ · ГОНКОНГ', t, SH.b4[1] - .2, 70, 120, '#ffd34d');
  sticker('КРИПТОПРЕДПРИНИМАТЕЛЬ', 540, 330, { size: 52, bg: '#141018', fill: '#fff', sc: pop12(t, t0 + .3), font: 'Rubik', w: 900, rot: -.03 });
  coder(buyer(t, { look: [0, -.1], mouth: ate ? { o: chew * .4, sm: .6 } : { o: .6, sm: .8 }, armR: { h: [-30, -100], bend: 40 } }));
  if (!ate) banana(660, 1110, -.9, .8, { tape: true }); else { banana(680, 1130, -.9, .55, { tape: false }); sticker('ЧАВК!', 820, 760, { size: 90, bg: '#ffd34d', fill: INK, sc: pop12(t, SH.b4[1] + .4), rot: .12 }); }
}
function sCert(t, t0) {
  screenRect('#2f9e7a'); rays(540, 900, 16, ['#36ad87', '#2f9e7a'], t); cam(540, 960, 1, t);
  paper(330, 640, 440, 560, -.06, 6, { title: 'СЕРТИФИКАТ' });
  if (t > SH.b5[1] - .1) { paper(760, 760, 440, 560, .05, 0, { title: 'ИНСТРУКЦИЯ' });
    const st = ['1. Купи банан', '2. Возьми скотч', '3. Приклей к стене'];
    st.forEach((s, i) => { if (t > SH.b5[1] + .2 + i * .5) T(s, 760, 640 + i * 90, { size: 34, font: 'Rubik', w: 800, fill: INK, lw: 0, rot: .05 }); });
    banana(760, 960, -.2, .7);
  }
  sticker('$6,2 МЛН — ЗА ЭТО', 540, 1230, { size: 64, bg: '#141018', fill: '#ffd34d', sc: pop12(t, t0 + .5), rot: -.03 });
}
function sCTA(t, t0) {
  screenRect('#e8553a'); rays(540, 900, 18, ['#f06a4c', '#e8553a'], t * .5); cam(540, 960, 1, t);
  banana(540, 1050, -.25 + .05 * Math.sin(q(t) * 4), 2.0);
  sticker('ИСКУССТВО', 540, 330, { size: 92, bg: '#fff', fill: INK, sc: pop12(t, t0 + .1), rot: -.04 });
  sticker('ИЛИ РАЗВОД?', 540, 480, { size: 92, bg: '#141018', fill: '#ffd34d', sc: pop12(t, t0 + .5), rot: .04 });
  if (t > t0 + 1.4) sticker('💬 ПИШИ В КОММЕНТАРИЯХ', 540, 640, { size: 46, bg: '#fff', fill: INK, sc: pop12(t, t0 + 1.4), font: 'Rubik', w: 900, rot: .02 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  if (t < B(2) - .1) sHook(t); else if (t < B(3) - .1) sAuction(t, B(2) - .1); else if (t < B(4) - .1) sEstimate(t, B(3) - .1);
  else if (t < B(5) - .1) sEat(t, B(4) - .1); else if (t < B(6) - .1) sCert(t, B(5) - .1); else sCTA(t, B(6) - .1);
  reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
