// Olympic swimmer who barely could swim (Sydney 2000). Mid-century sports-poster toon on lemo-opuscar. Generic characters, no logos/rings.
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { coder } from './chars.js';
import { q, pop12, cam, T, sticker, tag, subs, rays, counter, blinkAt, confetti } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j];
const CREAM = '#f4ead5', POOL = '#2fa7b8', POOL2 = '#1f8394', ORA = '#ff7a3d', RED = '#d8402e', YEL = '#ffd34d', NAVY = '#1d2f55', SKIN = '#8a5a3a';

function poolTop(t, y0 = 300, y1 = 1650, lanes = 5) {
  reset(); fillOnly(rect(0, y0, 1080, y1 - y0), POOL, { boil: 0 });
  for (let i = 0; i < 30; i++) { const x = (hash(i) * 1080 + t * 30) % 1080, y = y0 + hash(i + 3) * (y1 - y0); stroke(spline([[x, y], [x + 30, y - 8], [x + 60, y]], false), 4, { line: '#7fd6e2' }); }
  for (let l = 1; l < lanes; l++) { const x = l * 1080 / lanes; for (let y = y0; y < y1; y += 46) { reset(); fillOnly(ell(x, y, 12, 18), (y / 46 | 0) % 2 ? RED : '#fff', { boil: 0 }); } }
}
function swimmerTop(x, y, s, t, flail = 1) { // top-down swimmer, cap + arms
  const a = t * 6 * flail; reset();
  for (let i = 0; i < 6; i++) { const ph = (t * 2 + i / 6) % 1; fillOnly(ell(x + (hash(i) - .5) * 160 * s, y + 60 * s + ph * 90 * s, (14 + ph * 20) * s, (10 + ph * 14) * s), '#e8fbff', { boil: 0, alpha: 1 - ph }); }
  stroke([[x - 30 * s, y], [x - 30 * s - Math.cos(a) * 90 * s, y - Math.sin(a) * 90 * s]], 18 * s, { line: SKIN }); stroke([[x + 30 * s, y], [x + 30 * s + Math.cos(a + Math.PI) * 90 * s, y - Math.sin(a + Math.PI) * 90 * s]], 18 * s, { line: SKIN });
  shape(ell(x, y + 30 * s, 34 * s, 60 * s), { fill: SKIN, lw: 5 }); shape(ell(x, y - 30 * s, 34 * s, 34 * s), { fill: ORA, lw: 6 });
}
function athlete(x, y, s, t, o = {}) { coder({ x, y, s, face: 1, hood: ORA, hoodS: '#c95a28', hair: '#1a1a1a', skin: SKIN, glasses: false, tie: null, jean: NAVY, look: [0, 0], mouth: { o: 0, sm: .4 }, blink: blinkAt(t), ...o }); }
function crowd(t, y0, rows = 4, cheer = 1) { for (let r = 0; r < rows; r++) for (let i = 0; i < 11; i++) { const x = 50 + i * 98 + (r % 2) * 40, y = y0 + r * 120, j = cheer * Math.abs(Math.sin(t * 8 + i + r)) * 18; reset(); shape(rr(x - 30, y - 40 - j, 60, 70, 18), { fill: ['#4f6db8', ORA, YEL, '#3fbf8a', RED][(i + r) % 5], lw: 4 }); shape(ell(x, y - 62 - j, 22, 22), { fill: ['#f0c8a0', '#8a5a3a', '#c99a70'][(i + r) % 3], lw: 4 }); if (cheer) stroke([[x + 24, y - 40 - j], [x + 40, y - 100 - j]], 7); } }
function blocks(y = 1500) { reset(); fillOnly(rect(0, y, 1080, 420), '#d9d2bf', { boil: 0 }); stroke([[0, y], [1080, y]], 6); for (let i = 0; i < 3; i++) { shape(rect(170 + i * 300, y - 70, 140, 70), { fill: '#eee', lw: 6 }); T(String(i + 4), 240 + i * 300, y - 20, { size: 46, font: 'Russo', w: 400, fill: INK, lw: 0 }); } }

function s1(t) {
  screenRect(CREAM); cam(540, 960, 1.03 + .01 * t, t, 0); poolTop(t, 560, 1650, 3);
  swimmerTop(540, 1150 - t * 30, 1.5, t, 1.6);
  T('ОЛИМПИАДА —', 540, 260, { size: 92, font: 'Russo', w: 400, fill: NAVY, lw: 0 }); T('ПОЧТИ НЕ УМЕЯ ПЛАВАТЬ', 540, 400, { size: 70, font: 'Russo', w: 400, fill: ORA, lw: 12, sc: 1 + .03 * Math.sin(q(t) * 5) });
}
function s2(t, t0) {
  if (t < S(2, 1) - .05) {
    screenRect(ORA); rays(540, 1100, 16, ['#ff8e58', ORA], t * .4); cam(540, 960, 1.02, t);
    reset(); for (let i = 0; i < 4; i++) shape([[260 + i * 150, 1300], [330 + i * 150, 950 - i * 40], [400 + i * 150, 1300]], { fill: CREAM, lw: 7 }); fillOnly(rect(150, 1300, 780, 60), NAVY, { boil: 0 });
    T('СИДНЕЙ', 540, 600, { size: 150, font: 'Russo', w: 400, fill: CREAM, lw: 16, sc: pop12(t, t0 + .1) }); tag('2000 ГОД', t, t0 + .05, 60, 160, YEL);
  } else if (t < S(2, 2) - .05) {
    screenRect(CREAM); cam(540, 960, 1.04, t); athlete(540, 1760, 1.15, t, { look: [0, 0] });
    sticker('ЭКВАТОРИАЛЬНАЯ ГВИНЕЯ', 540, 360, { size: 60, bg: NAVY, sc: pop12(t, S(2, 1)), rot: -.03 });
  } else {
    screenRect(CREAM); cam(540, 960, 1.0, t); poolTop(t, 700, 1650, 3); reset(); stroke([[100, 640], [980, 640]], 10, { line: NAVY });
    T('100 М', 540, 460, { size: 190, font: 'Russo', w: 400, fill: ORA, lw: 16, sc: pop12(t, S(2, 2)) }); sticker('ВОЛЬНЫМ СТИЛЕМ', 540, 620, { size: 60, bg: POOL2, sc: pop12(t, S(2, 2) + .3), rot: .03 });
  }
}
function s3(t, t0) {
  screenRect(CREAM); cam(540, 960, 1.02, t);
  const k = ss(clamp((t - t0) / 2.6));
  reset(); shape(rr(120, 700, 280, 200, 60), { fill: POOL, lw: 7 }); T('ДО ИГР', 260, 960, { size: 46, font: 'Russo', w: 400, fill: NAVY, lw: 0 });
  reset(); shape(rr(80, 1080, 920 * Math.max(.3, k), 360, 20), { fill: POOL, lw: 7 }); for (let l = 1; l < 6; l++) { const y = 1080 + l * 60; stroke([[100, y], [80 + 900 * Math.max(.3, k), y]], 4, { line: '#fff' }); }
  T('50 М', 80 + 460 * Math.max(.3, k), 1290, { size: 110, font: 'Russo', w: 400, fill: '#fff', lw: 12 });
  sticker('НЕСКОЛЬКО МЕСЯЦЕВ', 540, 330, { size: 70, bg: ORA, sc: pop12(t, t0 + .1), rot: -.03 }); if (t > S(3, 0) + 3) sticker('НИ РАЗУ НЕ ВИДЕЛ', 700, 820, { size: 50, bg: NAVY, sc: pop12(t, S(3, 0) + 3), rot: .04 });
}
function s4(t, t0) {
  if (t < S(4, 1) - .05) {
    screenRect('#e9f4f6'); cam(540, 960, 1.02, t); poolTop(t, 1500, 1920, 3); blocks(1500);
    const k = clamp((t - t0) / 1.2);
    for (const i of [0, 2]) { const x = 240 + i * 300, y = 1400 - Math.sin(k * Math.PI) * 220 + k * 160; reset(); translate(x, y); rotate(1.3 * k); shape(rr(-26, -90, 52, 110, 20), { fill: SKIN, lw: 5 }); shape(ell(0, -108, 26, 26), { fill: RED, lw: 5 }); stroke([[-20, -80], [-50, -150]], 12, { line: SKIN }); stroke([[20, -80], [50, -150]], 12, { line: SKIN }); reset(); if (t > t0 + 1.1) { stroke([[x - 90, 1050], [x + 90, 1250]], 18, { line: RED }); stroke([[x + 90, 1050], [x - 90, 1250]], 18, { line: RED }); } }
    athlete(540, 1500, .55, t, { look: [0, 0], mouth: { o: .3, sm: 0 } });
    sticker('ФАЛЬСТАРТ ×2', 540, 360, { size: 84, bg: RED, sc: pop12(t, t0 + 1.1), rot: -.04 });
  } else {
    screenRect(CREAM); cam(540, 960, 1.02, t); poolTop(t, 400, 1650, 3); swimmerTop(540, 1300 - (t - S(4, 1)) * 60, 1.2, t, 1.3);
    sticker('ОДИН В ЗАПЛЫВЕ', 540, 300, { size: 84, bg: NAVY, sc: pop12(t, S(4, 1)), rot: .03 });
  }
}
function s5(t, t0) {
  if (t < S(5, 1) - .05) {
    screenRect(CREAM); cam(540, 960, 1.06, t, 5); poolTop(t, 400, 1650, 3); swimmerTop(540, 900 + Math.sin(t * 3) * 40, 1.6, t, .6);
    reset(); stroke([[100, 560], [980, 560]], 10, { line: NAVY }); T('ФИНИШ', 540, 520, { size: 60, font: 'Russo', w: 400, fill: NAVY, lw: 0 });
    sticker('ЕЛЕ ДЕРЖИТСЯ', 540, 300, { size: 80, bg: ORA, sc: pop12(t, t0 + .2), rot: -.03 });
  } else {
    screenRect(YEL); rays(540, 1000, 18, ['#ffdd70', YEL], t * .5); cam(540, 960, 1.0, t); crowd(t, 950, 5, 1);
    sticker('ТРИБУНЫ ВСТАЮТ!', 540, 380, { size: 88, bg: RED, sc: pop12(t, S(5, 1)), rot: .04 });
  }
}
function s6(t, t0) {
  screenRect(NAVY); cam(540, 960, 1.0, t);
  reset(); shape(rr(110, 640, 860, 380, 30), { fill: '#111', lw: 8 });
  const v = counter(t, t0 + .1, t0 + 1.6, 112.72, x => { const m = Math.floor(x / 60), s = x - m * 60; return m + ':' + s.toFixed(2).padStart(5, '0'); });
  T(v, 540, 900, { size: 200, font: 'PTMono', w: 700, fill: YEL, lw: 0 });
  if (t < S(6, 1) - .05) sticker('САМЫЙ МЕДЛЕННЫЙ В ИСТОРИИ', 540, 1200, { size: 54, bg: '#fff', fill: INK, sc: pop12(t, t0 + 1.8), rot: -.03 });
  else { confetti(t); sticker('1-Е МЕСТО В ЗАПЛЫВЕ', 540, 1200, { size: 70, bg: ORA, sc: pop12(t, S(6, 1)), rot: .03 }); }
}
function s7(t, t0) {
  screenRect(CREAM); cam(540, 960, 1.02, t); poolTop(t, 1550, 1920, 3); blocks(1550);
  athlete(540, 1560, .9, t, { mouth: { o: (Math.sin(t * 9) > 0 && t < S(7, 3)) ? .3 : 0, sm: .5 } });
  sticker('ХВАТИЛО БЫ СМЕЛОСТИ', 540, 280, { size: 76, bg: '#fff', fill: INK, sc: pop12(t, t0 + .05), rot: -.04 });
  sticker('ВЫЙТИ ТАК ПЕРЕД МИРОМ?', 540, 420, { size: 62, bg: POOL2, sc: pop12(t, t0 + .4), rot: .04 });
  if (t > S(7, 1)) sticker('Я БЫ СТРУСИЛ 😅', 540, 570, { size: 52, bg: YEL, fill: INK, sc: pop12(t, S(7, 1)), font: 'Rubik', w: 900, rot: -.02 });
  if (t > S(7, 2)) sticker('💬 А ТЫ? ПИШИ В КОММЕНТАРИЯХ', 540, 710, { size: 44, bg: '#fff', fill: INK, sc: pop12(t, S(7, 2)), font: 'Rubik', w: 900, rot: .02 });
}
window.DUR = Math.min(TOTAL, 39.9);
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const F = [s1, s2, s3, s4, s5, s6, s7]; let k = 1; while (k < 7 && t >= B(k + 1) - .1) k++;
  F[k - 1](t, B(k) - .1); reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
