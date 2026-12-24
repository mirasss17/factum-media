// "Town where dying is banned" — Longyearbyen myth vs reality. Nordic-night linocut toon on lemo-opuscar. Generic characters.
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { coder } from './chars.js';
import { q, pop12, cam, T, sticker, tag, subs, rays, counter, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j];
const NAVY = '#14213d', NAVY2 = '#1d2f55', SNOW = '#f2efe6', SNOW2 = '#cfd6e4', AUR = '#4fe3a0', AUR2 = '#7a6cff', RED = '#d8402e', YEL = '#ffd34d', ICEB = '#9fd3f0';
const HOUSE = ['#d8402e', '#ffd34d', '#4f9be3', '#3fbf8a', '#e37a4f'];

function aurora(t, y = 420, a = 1) { reset(); for (let k = 0; k < 3; k++) { const pts = []; for (let x = -100; x <= 1200; x += 60) pts.push([x, y + k * 60 + Math.sin(x * .006 + t * .8 + k) * 70]); const pts2 = pts.map(([x, yy]) => [x, yy + 120]).reverse(); fillOnly([...pts, ...pts2], k % 2 ? AUR2 : AUR, { boil: 0, alpha: .35 * a }); } }
function stars(t) { reset(); for (let i = 0; i < 40; i++) { const tw = .5 + .5 * Math.sin(t * 3 + i); dot(hash(i) * 1080, hash(i + 9) * 900, 3 + 3 * tw); } }
function night(t) { screenRect(NAVY); stars(t); aurora(t); }
function hills(y = 1250, col = SNOW) { reset(); shape(spline([[-100, y], [180, y - 260], [420, y - 120], [700, y - 330], [1000, y - 160], [1200, y - 220], [1200, 2000], [-100, 2000]], true, 3), { fill: col, lw: 7 }); }
function house(x, y, w, h, col, t) { reset(); shape(rect(x - w / 2, y - h, w, h), { fill: col, lw: 6 }); shape([[x - w / 2 - 14, y - h], [x, y - h - w * .45], [x + w / 2 + 14, y - h]], { fill: SNOW, lw: 6 }); const on = hash(Math.floor(t * 1.5) + x) > .3; fillOnly(rect(x - w * .25, y - h * .6, w * .2, h * .22), on ? YEL : '#555', { boil: 0 }); fillOnly(rect(x + w * .05, y - h * .6, w * .2, h * .22), YEL, { boil: 0 }); }
function town(t, y = 1400) { hills(y - 100, SNOW2); reset(); fillOnly(rect(-50, y, 1200, 700), SNOW, { boil: 0 }); stroke([[-50, y], [1150, y]], 6); for (let i = 0; i < 6; i++) house(110 + i * 175, y + 10, 140, 120 + (i % 3) * 30, HOUSE[i % 5], t); }
function cross(x, y, s = 1) { reset(); shape(rect(x - 8 * s, y - 120 * s, 16 * s, 120 * s), { fill: '#3a3a44', lw: 4 }); shape(rect(x - 40 * s, y - 95 * s, 80 * s, 14 * s), { fill: '#3a3a44', lw: 4 }); }
function coffin(x, y, s = 1) { reset(); shape([[x - 90 * s, y], [x - 70 * s, y - 34 * s], [x + 80 * s, y - 34 * s], [x + 100 * s, y], [x + 80 * s, y + 34 * s], [x - 70 * s, y + 34 * s]], { fill: '#6a4a2a', lw: 5 }); }
function virus(x, y, r, t) { reset(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + t * .5; stroke([[x + Math.cos(a) * r, y + Math.sin(a) * r], [x + Math.cos(a) * r * 1.4, y + Math.sin(a) * r * 1.4]], 6); dot(x + Math.cos(a) * r * 1.45, y + Math.sin(a) * r * 1.45, 10); } shape(ell(x, y, r, r), { fill: RED, lw: 7 }); for (let i = 0; i < 5; i++) fillOnly(ell(x - r * .4 + hash(i) * r * .8, y - r * .4 + hash(i + 2) * r * .8, 10, 10), '#ff9a8a', { boil: 0 }); }
function plane(x, y, s) { reset(); shape([[x - 120 * s, y], [x + 120 * s, y - 10 * s], [x + 140 * s, y + 6 * s], [x - 110 * s, y + 20 * s]], { fill: '#eee', lw: 5 }); shape([[x - 10 * s, y], [x - 60 * s, y + 90 * s], [x - 20 * s, y + 90 * s], [x + 40 * s, y]], { fill: '#ccc', lw: 4 }); shape([[x - 100 * s, y], [x - 130 * s, y - 50 * s], [x - 105 * s, y - 50 * s], [x - 80 * s, y]], { fill: RED, lw: 4 }); }
function parka(x, y, s, t, o = {}) { coder({ x, y, s, face: 1, hood: RED, hoodS: '#a82e20', hair: '#3a2a1c', glasses: false, tie: null, jean: '#2a2a3a', look: [0, 0], mouth: { o: 0, sm: .4 }, blink: blinkAt(t), ...o }); }

function s1(t) {
  night(t); cam(540, 960, 1.04 + .01 * t, t); town(t, 1450);
  reset(); shape(rect(520, 980, 40, 470), { fill: '#5a4a3a', lw: 5 }); shape(ell(540, 880, 150, 150), { fill: '#fff', lw: 10 }); fillOnly(ell(540, 880, 128, 128), RED, { boil: 0 }); T('✝', 540, 930, { size: 140, font: 'Rubik', w: 900, fill: '#fff', lw: 0 }); reset(); stroke([[440, 980], [640, 780]], 22, { line: '#fff' });
  T('ЗДЕСЬ ЗАПРЕЩЕНО', 540, 300, { size: 92, font: 'Russo', w: 400, fill: '#fff', lw: 16 }); T('УМИРАТЬ?', 540, 430, { size: 130, font: 'Russo', w: 400, fill: YEL, lw: 18, sc: 1 + .03 * Math.sin(q(t) * 5) });
}
function s2(t, t0) {
  if (t < S(2, 1) - .05) {
    screenRect('#bcd9ee'); cam(540, 960, 1.02, t); reset();
    shape(spline([[180, 1700], [330, 1300], [470, 1180], [560, 1300], [620, 1600], [520, 1800]], true, 3), { fill: '#e8e0c8', lw: 6 }); T('НОРВЕГИЯ', 400, 1560, { size: 46, font: 'Russo', w: 400, fill: INK, lw: 0 });
    shape(spline([[520, 520], [700, 440], [820, 560], [760, 700], [580, 680]], true, 3), { fill: SNOW, lw: 6 }); T('ШПИЦБЕРГЕН', 680, 780, { size: 46, font: 'Russo', w: 400, fill: INK, lw: 0 });
    const k = ss(clamp((t - t0) / 1)); reset(); for (let i = 0; i < 14; i++) { const u = i / 14; if (u > k) break; dot(lerp(450, 670, u), lerp(1200, 600, u), 6); }
    reset(); shape(ell(670, 590, 26, 26), { fill: RED, lw: 6, });
    sticker('78° С. Ш.', 540, 330, { size: 80, bg: NAVY, sc: pop12(t, t0 + .2), rot: -.03 }); tag('ЛОНГЙИР', t, t0 + .05, 60, 160, YEL);
  } else {
    night(t); cam(540, 960, 1.03, t); town(t, 1450); sticker('ОДИН ИЗ САМЫХ', 540, 330, { size: 70, bg: '#fff', fill: INK, sc: pop12(t, S(2, 1) + .05), rot: -.03 }); sticker('СЕВЕРНЫХ ГОРОДОВ', 540, 470, { size: 70, bg: AUR2, sc: pop12(t, S(2, 1) + .4), rot: .03 });
  }
}
function s3(t, t0) {
  screenRect(NAVY2); stars(t); cam(540, 960, 1.02 + (t > S(3, 1) ? .04 : 0), t);
  reset(); fillOnly(rect(-50, 900, 1200, 1100), '#6a7a92', { boil: 0 }); fillOnly(rect(-50, 900, 1200, 90), SNOW, { boil: 0 }); stroke([[-50, 900], [1150, 900]], 7); stroke([[-50, 990], [1150, 990]], 4);
  const fr = ss(clamp((t - t0) / 2)); reset(); for (let i = 0; i < 22; i++) { const x = hash(i) * 1080, y = 1010 + hash(i + 5) * 600; fillOnly([[x, y], [x + 50, y + 20], [x + 20, y + 60]], ICEB, { boil: 0, alpha: fr }); }
  for (let i = 0; i < 4; i++) cross(170 + i * 250, 900, 1.1);
  for (let i = 0; i < 4; i++) coffin(170 + i * 250, 1200 + (i % 2) * 140, .9);
  tag('1950', t, t0 + .05, 60, 160, YEL); if (t < S(3, 1) - .05) T('1950', 540, 700, { size: 170, font: 'Russo', w: 400, fill: YEL, lw: 16, sc: pop12(t, t0 + .1) });
  if (t < S(3, 1) - .05) sticker('ТЕЛА НЕ РАЗЛАГАЮТСЯ', 540, 400, { size: 64, bg: RED, sc: pop12(t, S(3, 0) + 1.6), rot: -.03 });
  else sticker('ВЕЧНАЯ МЕРЗЛОТА', 540, 400, { size: 74, bg: ICEB, fill: INK, sc: pop12(t, S(3, 1)), rot: .03 });
}
function s4(t, t0) {
  screenRect('#e9eef5'); cam(540, 960, 1.02, t);
  reset(); shape(rr(80, 1250, 920, 60, 10), { fill: '#b98a5a', lw: 6 });
  parka(260, 1640, 1.0, t, { hood: '#f4f4f4', hoodS: '#cfcfcf', glasses: true, look: [1, 0] });
  reset(); shape(rect(640, 1030, 40, 220), { fill: '#555', lw: 5 }); shape(rect(600, 1230, 140, 24), { fill: '#555', lw: 5 }); shape(ell(660, 1010, 60, 60), { fill: '#888', lw: 5 });
  virus(780, 720, 110 + 8 * Math.sin(t * 4), t);
  T('1918', 780, 980, { size: 110, font: 'Russo', w: 400, fill: RED, lw: 14, sc: pop12(t, S(4, 0) + 1.8) });
  sticker('СЛЕДЫ ВИРУСА ГРИППА', 540, 330, { size: 62, bg: NAVY, sc: pop12(t, t0 + .2), rot: -.03 });
}
function s5(t, t0) {
  if (t < S(5, 1) - .05) {
    night(t); cam(540, 960, 1.02, t); hills(1300);
    for (let i = 0; i < 3; i++) cross(300 + i * 240, 1350, 1);
    reset(); shape(rect(140, 1050, 30, 450), { fill: '#3a3a44', lw: 5 }); shape(rect(910, 1050, 30, 450), { fill: '#3a3a44', lw: 5 }); for (let i = 0; i < 9; i++) { reset(); shape(ell(180 + i * 90, 1250 + Math.sin(i) * 20, 34, 18), { fill: 'transparent', lw: 8 }); }
    reset(); shape(rr(490, 1240, 100, 90, 14), { fill: YEL, lw: 6 });
    sticker('ХОРОНИТЬ ПОЧТИ ПЕРЕСТАЛИ', 540, 380, { size: 56, bg: RED, sc: pop12(t, t0 + .2), rot: -.03 });
  } else {
    screenRect('#8fb8d8'); cam(540, 960, 1.0, t); reset(); fillOnly(rect(-50, 1300, 1200, 700), '#2b5f8a', { boil: 0 }); stroke([[-50, 1300], [1150, 1300]], 6);
    const k = clamp((t - S(5, 1)) / 1.8); plane(lerp(250, 850, k), lerp(900, 1100, k), 1.4);
    sticker('НА МАТЕРИК', 540, 380, { size: 84, bg: '#fff', fill: INK, sc: pop12(t, S(5, 1)), rot: .03 });
  }
}
function s6(t, t0) {
  screenRect(YEL); rays(540, 1000, 18, ['#ffdd70', YEL], t * .4); cam(540, 960, 1.0, t);
  const op = ss(clamp((t - t0) / .8));
  reset(); shape(rr(240, 760, 600, 640, 20), { fill: '#7a2a2a', lw: 8 });
  reset(); shape(rr(540 - 300 * op, 760, 300 * op, 640, 16), { fill: SNOW, lw: 6 }); shape(rr(540, 760, 300, 640, 16), { fill: SNOW, lw: 6 });
  T('ЗАКОН', 690, 860, { size: 48, font: 'Russo', w: 400, fill: INK, lw: 0 }); for (let i = 0; i < 6 && op > .9; i++) stroke([[580, 940 + i * 60], [800, 940 + i * 60]], 3, { line: '#d9d2bf' });
  if (t > S(6, 1)) { T('?', 690, 1200, { size: 220, font: 'Russo', w: 400, fill: RED, lw: 16, sc: pop12(t, S(6, 1)) }); }
  sticker('ЗАКОНА НЕТ', 540, 400, { size: 96, bg: RED, sc: pop12(t, t0 + .1), rot: -.04 }); if (t > S(6, 1) + .4) sticker('ЭТО МИФ', 540, 560, { size: 74, bg: NAVY, sc: pop12(t, S(6, 1) + .4), rot: .04 });
}
function s7(t, t0) {
  night(t); cam(540, 960, 1.02, t); town(t, 1450); parka(540, 1700, 1.0, t, { look: [0, 0], mouth: { o: (Math.sin(t * 9) > 0 && t < S(7, 3)) ? .3 : 0, sm: .5 } });
  sticker('СМОГ БЫ ЖИТЬ', 540, 300, { size: 88, bg: '#fff', fill: INK, sc: pop12(t, t0 + .05), rot: -.04 });
  sticker('В ТАКОМ МЕСТЕ?', 540, 450, { size: 80, bg: AUR2, sc: pop12(t, t0 + .4), rot: .04 });
  if (t > S(7, 1)) sticker('Я БЫ — ТОЛЬКО ЛЕТОМ ☀️', 540, 600, { size: 50, bg: YEL, fill: INK, sc: pop12(t, S(7, 1)), font: 'Rubik', w: 900, rot: -.02 });
  if (t > S(7, 3)) sticker('💬 А ТЫ? ПИШИ В КОММЕНТАРИЯХ', 540, 740, { size: 44, bg: '#fff', fill: INK, sc: pop12(t, S(7, 3)), font: 'Rubik', w: 900, rot: .02 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const F = [s1, s2, s3, s4, s5, s6, s7]; let k = 1; while (k < 7 && t >= B(k + 1) - .1) k++;
  F[k - 1](t, B(k) - .1); reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
