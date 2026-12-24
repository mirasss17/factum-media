// "Christmas in Japan = fried chicken" — toon (lemo-opuscar engine), pastel pop-art Tokyo palette.
// No logos, no mascot likeness: generic striped bucket and generic people.
import { clamp, lerp, ss, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { coder } from './chars.js';
import { q, pop12, cam, T, sticker, tag, subs, rays, counter, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S2 = k => SH['b' + k][1];
const PINK = '#ffd1dc', PINK2 = '#ff9ab5', MINT = '#c9f2e1', LAV = '#d9ccff', RED = '#e8343a', YEL = '#ffd34d', NAVY = '#2a2f5a', CREAM = '#fff4e2';

function dots(col, t) { reset(); for (let y = 0; y < 22; y++) for (let x = 0; x < 13; x++) fillOnly(ell(x * 90 + (y % 2) * 45, y * 90 + (t * 20) % 90, 8, 8), col, { boil: 0 }); }
function bucket(x, y, s, t = 0) {
  reset(); translate(x, y); scale(s);
  for (let i = 0; i < 4; i++) { const a = -.5 + i * .33; reset(); translate(x, y); scale(s); translate(-60 + i * 40, -150); rotate(a); shape(spline([[0, 0], [-30, -60], [-10, -110], [30, -110], [40, -60], [10, 0]], true, 4), { fill: '#d8903a', lw: 5 }); shape(ell(10, -120, 22, 18), { fill: '#f4efe0', lw: 4 }); }
  reset(); translate(x, y); scale(s);
  shape([[-130, -160], [130, -160], [100, 120], [-100, 120]], { fill: '#fff', lw: 7 });
  for (let i = 0; i < 4; i++) { const u = -100 + i * 60; fillOnly([[u - 8, -158], [u + 22, -158], [u + 16, 118], [u - 8 + 2, 118]], RED, { boil: 0 }); }
  shape([[-130, -160], [130, -160], [100, 120], [-100, 120]], { fill: null, lw: 7 });
  shape(rr(-90, -40, 180, 80, 14), { fill: '#fff', lw: 5 }); reset();
  T('КУРИЦА', x, y + 14 * s, { size: 40 * s, font: 'Russo', w: 400, fill: RED, lw: 0 });
}
function turkey(x, y, s) { reset(); translate(x, y); scale(s); shape(ell(0, 0, 150, 100), { fill: '#c8783a', lw: 7 }); shape(ell(-150, -20, 40, 26), { fill: '#c8783a', lw: 6 }); shape(ell(150, -20, 40, 26), { fill: '#c8783a', lw: 6 }); shape(ell(0, 80, 200, 30), { fill: '#eee', lw: 6 }); reset(); }
function xmark(x, y, s, k) { if (k <= 0) return; reset(); stroke([[x - 160 * s * k, y - 160 * s * k], [x + 160 * s * k, y + 160 * s * k]], 26 * s, { line: RED }); stroke([[x + 160 * s * k, y - 160 * s * k], [x - 160 * s * k, y + 160 * s * k]], 26 * s, { line: RED }); }
function hat(x, y, s) { reset(); shape([[x - 80 * s, y], [x + 70 * s, y], [x + 30 * s, y - 130 * s]], { fill: RED, lw: 6 }); shape(rr(x - 90 * s, y - 10 * s, 180 * s, 36 * s, 18 * s), { fill: '#fff', lw: 5 }); shape(ell(x + 34 * s, y - 136 * s, 22 * s, 22 * s), { fill: '#fff', lw: 5 }); }
function person(x, y, s, t, o = {}) { coder({ x, y, s, face: 1, hood: o.coat || NAVY, hoodS: '#1e2244', hair: o.hair || '#1c1410', glasses: false, tie: null, jean: '#3a3a4a', look: [1, 0], mouth: { o: 0, sm: .6 }, blink: blinkAt(t + x * .01), ...o }); }
function city(t) { reset(); for (let i = 0; i < 9; i++) { const x = i * 130 - 20, h = 300 + hash(i) * 380; shape(rect(x, 1450 - h, 120, h), { fill: [LAV, MINT, PINK2][i % 3], lw: 6 }); for (let r = 0; r < Math.floor(h / 90); r++) fillOnly(rect(x + 25, 1450 - h + 30 + r * 90, 70, 40), (hash(i * 9 + r) > .4) ? YEL : '#fff', { boil: 0 }); } reset(); fillOnly(rect(-100, 1450, 1300, 600), '#e8e2f4', { boil: 0 }); stroke([[-100, 1450], [1200, 1450]], 6); }

// ---------- scenes ----------
function sHook(t) {
  screenRect(PINK); dots('#ffc2d0', t); cam(540, 960, 1 + .02 * t, t);
  turkey(290, 1150, .9); xmark(290, 1130, .9, ss(clamp((t - .6) / .4)));
  bucket(780, 1240, 1.25, t); hat(780, 1000, .9);
  T('РОЖДЕСТВО В ЯПОНИИ', 540, 250, { size: 72, font: 'Russo', w: 400, fill: RED, lw: 16 });
  sticker('НЕ ИНДЕЙКА, А KFC', 540, 420, { size: 72, bg: NAVY, fill: '#fff', sc: 1 + .04 * Math.sin(q(t) * 5), rot: -.04 });
}
function sFacts(t, t0) {
  const half = t0 + (B(3) - t0) * .45;
  screenRect(MINT); cam(540, 960, 1.02, t);
  if (t < half) {
    city(t);
    // 1% pie
    reset(); shape(ell(540, 800, 220, 220), { fill: '#fff', lw: 8 }); const a = TAU * .01; fillOnly([[540, 800], ...Array.from({ length: 8 }, (_, i) => [540 + Math.cos(-Math.PI / 2 + a * i / 7) * 220, 800 + Math.sin(-Math.PI / 2 + a * i / 7) * 220])], RED, { boil: 0 });
    reset(); stroke([[540, 800], [540, 580]], 8, { line: RED }); stroke([[540, 800], [540 + Math.sin(a) * 220, 800 - Math.cos(a) * 220]], 8, { line: RED });
    T('≈1%', 540, 840, { size: 120, font: 'Russo', w: 400, fill: NAVY, lw: 0 });
    sticker('ХРИСТИАН', 540, 420, { size: 74, bg: NAVY, fill: '#fff', sc: pop12(t, t0 + .1), rot: -.03 });
  } else {
    reset(); fillOnly(rect(-100, 1450, 1300, 600), '#d9d2c4', { boil: 0 }); stroke([[-100, 1450], [1200, 1450]], 6);
    shape(rr(520, 1180, 480, 30, 8), { fill: '#a07a5a', lw: 6 }); shape(rect(560, 1210, 20, 240), { fill: '#a07a5a', lw: 5 }); shape(rect(940, 1210, 20, 240), { fill: '#a07a5a', lw: 5 });
    shape(rr(640, 1020, 220, 160, 12), { fill: '#3a3d48', lw: 6 }); fillOnly(rect(660, 1040, 180, 120), '#9ad8f0', { boil: 0 });
    person(380, 1620, 1.05, t, { coat: '#3a3d48', tie: RED, look: [1, .2], mouth: { o: 0, sm: .1 }, armR: { h: [220, -200], bend: 30 } });
    // calendar
    reset(); shape(rr(620, 560, 300, 330, 18), { fill: '#fff', lw: 7 }); fillOnly(rect(620, 560, 300, 80), RED, { boil: 0 }); T('ДЕКАБРЬ', 770, 620, { size: 40, font: 'Russo', w: 400, fill: '#fff', lw: 0 }); T('25', 770, 820, { size: 150, font: 'Russo', w: 400, fill: NAVY, lw: 0 });
    sticker('ОБЫЧНЫЙ РАБОЧИЙ ДЕНЬ', 540, 420, { size: 64, bg: YEL, fill: INK, sc: pop12(t, half + .05), rot: .03 });
  }
}
function sAd(t, t0) {
  const b = S2(3);
  screenRect(LAV); rays(540, 1000, 16, ['#e6dcff', LAV], t * .4); cam(540, 960, 1.02, t);
  tag('1974', t, t0 + .05, 60, 130, RED);
  // retro TV
  reset(); shape(rr(170, 740, 740, 600, 50), { fill: '#a07a5a', lw: 8 }); shape(rr(220, 790, 520, 440, 40), { fill: '#bfe8ff', lw: 7 });
  for (let i = 0; i < 2; i++) shape(ell(820, 880 + i * 110, 34, 34), { fill: '#e8d0a0', lw: 5 }); stroke([[400, 740], [320, 620]], 6); stroke([[560, 740], [660, 620]], 6);
  bucket(480, 1150, .75, t); hat(480, 990, .55);
  if (t > b - .05) { const k = pop12(t, b); reset(); shape(rr(80, 1380 - 0, 920, 150, 30), { fill: RED, lw: 8 }); if (k > .05) T('«КЕНТУККИ НА РОЖДЕСТВО!»', 540, 1475, { size: 50 * k, font: 'Russo', w: 400, fill: '#fff', lw: 0 }); }
  sticker('РЕКЛАМА KFC', 540, 420, { size: 74, bg: '#fff', fill: INK, sc: pop12(t, t0 + .2), rot: -.03 });
}
function sQueue(t, t0) {
  const b = S2(4);
  screenRect(PINK); cam(540, 960, 1.02, t);
  if (t < b - .05) {
    dots('#ffc2d0', t); bucket(540, 1250, 1.3, t); hat(540, 980, .9);
    sticker('СРАБОТАЛО!', 540, 420, { size: 100, bg: RED, sc: pop12(t, t0 + .05), rot: -.05 });
  } else {
    city(t);
    // shop front (generic)
    reset(); shape(rect(700, 1000, 380, 450), { fill: '#fff', lw: 7 }); for (let i = 0; i < 5; i++) fillOnly(rect(700 + i * 76, 1000, 38, 90), RED, { boil: 0 }); shape(rect(700, 1000, 380, 90), { fill: null, lw: 7 }); shape(rr(820, 1240, 130, 210, 10), { fill: '#bfe8ff', lw: 6 });
    const n = Math.min(5, 1 + Math.floor((t - b) * 2));
    for (let i = 0; i < n; i++) person(620 - i * 128, 1640, .66, t + i, { coat: [NAVY, '#7a3a5a', '#3a6a4a', '#8a5a2a'][i % 4], hair: i % 3 ? '#1c1410' : '#5a3a24', look: [1, 0], mouth: { o: 0, sm: .7 } });
    reset(); shape(rr(80, 700, 420, 220, 24), { fill: '#fff', lw: 7 }); T('ЗАКАЗ', 290, 790, { size: 60, font: 'Russo', w: 400, fill: NAVY, lw: 0 }); T('ЗАРАНЕЕ ✓', 290, 870, { size: 52, font: 'Russo', w: 400, fill: RED, lw: 0 });
    sticker('ОЧЕРЕДИ В СОЧЕЛЬНИК', 540, 420, { size: 66, bg: NAVY, fill: '#fff', sc: pop12(t, b + .05), rot: .03 });
  }
}
function sCTA(t, t0) {
  screenRect(YEL); rays(540, 1100, 18, ['#ffdd70', YEL], t * .5); cam(540, 960, 1, t);
  reset(); shape(ell(540, 1330, 440, 130), { fill: '#fff', lw: 8 });
  bucket(380, 1290, .6, t); turkey(700, 1300, .55);
  reset(); shape(ell(540, 1360, 90, 40), { fill: '#7ac87a', lw: 5 });
  T('🎄', 880, 1120, { size: 120, font: 'Rubik', w: 400, lw: 0 });
  sticker('ЧТО У ТЕБЯ', 540, 290, { size: 88, bg: '#fff', fill: INK, sc: pop12(t, t0 + .1), rot: -.04 });
  sticker('НА ПРАЗДНИЧНОМ СТОЛЕ?', 540, 440, { size: 66, bg: RED, sc: pop12(t, t0 + .5), rot: .04 });
  if (t > t0 + 1.4) sticker('💬 ПИШИ В КОММЕНТАРИЯХ', 540, 600, { size: 46, bg: '#fff', fill: INK, sc: pop12(t, t0 + 1.4), font: 'Rubik', w: 900, rot: .02 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  if (t < B(2) - .1) sHook(t); else if (t < B(3) - .1) sFacts(t, B(2) - .1); else if (t < B(4) - .1) sAd(t, B(3) - .1);
  else if (t < B(5) - .1) sQueue(t, B(4) - .1); else sCTA(t, B(5) - .1);
  reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
