// Para powerlifter David Degtyarev (KZ): up-to-54 kg class, defended world title in Bahrain (Dec 2026), 573 kg total of three attempts (avg 191 kg ≈ 3.5× bodyweight), first two-time Paralympic champion of Kazakhstan (Tokyo 2020, Paris 2024). Pop-art comic toon (yellow/red/cyan halftone) on lemo-opuscar. Generic athlete (no likeness), no logos.
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { coder } from './chars.js';
import { q, pop12, cam, T, sticker, subs, rays, counter, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j];
const YEL = '#ffd93b', RED = '#e8392f', CYAN = '#2bb7e6', PINK = '#ff8fb1', NAVY = '#1c2340', WHITE = '#fffdf5', SKIN = '#e3b48a', GOLD = '#f5b82e', STEEL = '#9aa6b8';

function pop(t, bg = YEL, dotc = 'rgba(232,57,47,.22)', cx = 540, cy = 960) { screenRect(bg); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = dotc; for (let y = 0; y < H; y += 34) for (let x = (y / 34 % 2) * 17; x < W; x += 34) { const d = Math.hypot(x - cx, y - cy) / 1100; const r = 2 + 9 * clamp(d); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); } g.restore(); }
function burst(x, y, r, col, n = 14, rot = 0) { const p = []; for (let i = 0; i < n * 2; i++) { const a = rot + i / (n * 2) * TAU, rr2 = i % 2 ? r * .62 : r; p.push([x + Math.cos(a) * rr2, y + Math.sin(a) * rr2]); } reset(); shape(p, { fill: col, lw: 8 }); }
function plates(x, y, s, n = 3) { for (let i = 0; i < n; i++) { reset(); shape(rr(x - (40 - i * 0) * s + (i - (n - 1) / 2) * 30 * s, y - (110 - i * 18) * s, 26 * s, (220 - i * 36) * s, 8 * s), { fill: [RED, CYAN, NAVY][i % 3], lw: 6 }); } }
function lifter(x, y, s, t, press = .5, o = {}) { // side view, head to the left
  reset(); shape(rect(x - 260 * s, y + 20 * s, 520 * s, 40 * s), { fill: NAVY, lw: 6 }); stroke([[x - 200 * s, y + 60 * s], [x - 200 * s, y + 200 * s]], 14 * s, { line: NAVY }); stroke([[x + 200 * s, y + 60 * s], [x + 200 * s, y + 200 * s]], 14 * s, { line: NAVY });
  reset(); shape(rr(x + 40 * s, y - 20 * s, 230 * s, 46 * s, 22 * s), { fill: '#3b4a7a', lw: 6 }); shape(rr(x - 170 * s, y - 50 * s, 230 * s, 80 * s, 36 * s), { fill: o.shirt || RED, lw: 6 });
  reset(); shape(ell(x - 210 * s, y - 20 * s, 46 * s, 46 * s), { fill: SKIN, lw: 6 }); fillOnly(ell(x - 222 * s, y - 52 * s, 44 * s, 22 * s), NAVY, { boil: 0 }); dot(x - 200 * s, y - 34 * s, 6 * s, NAVY); stroke([[x - 230 * s, y - 2 * s], [x - 206 * s, y + 2 * s]], 5 * s, { line: NAVY });
  const by = y - (110 + 150 * press) * s, sx = x - 110 * s; reset(); stroke([[sx, y - 30 * s], [sx + 20 * s, (y - 30 * s + by) / 2], [sx, by]], 22 * s, { line: SKIN }); stroke([[sx + 40 * s, y - 30 * s], [sx + 60 * s, (y - 30 * s + by) / 2], [sx + 40 * s, by]], 22 * s, { line: SKIN });
  reset(); stroke([[sx - 60 * s, by], [sx + 100 * s, by]], 16 * s, { line: STEEL }); plates(sx + 20 * s, by, s * .9, 3); }

function s1(t) {   // hook — visible on frame 0
  pop(t); cam(540, 960, 1.02 + .006 * t, t); burst(540, 1150, 420, WHITE, 16, t * .1);
  lifter(560, 1260, 1.1, t, .5 + .5 * Math.sin(t * 2.2));
  T('МЕНЬШЕ 54 КГ', 540, 330, { size: 120, font: 'Russo', w: 400, fill: RED, lw: 14, line: NAVY, rot: -.03 });
  sticker('…И СНОВА ЧЕМПИОН МИРА', 540, 500, { size: 62, bg: NAVY, fill: YEL, rot: .02 });
}
function s2(t, t0) {
  pop(t, CYAN, 'rgba(28,35,64,.18)'); cam(540, 960, 1.02, t);
  lifter(560, 1160, 1.15, t, .5 + .5 * Math.sin((t - t0) * 2.4), { shirt: YEL });
  sticker('ПАРА-ПАУЭРЛИФТИНГ', 540, 330, { size: 70, bg: RED, sc: pop12(t, t0 + .1), rot: -.03 });
  if (t > t0 + 1.6) { reset(); shape([[700, 760], [860, 700], [840, 790]], { fill: WHITE, lw: 6 }); sticker('ЖИМ ЛЁЖА', 820, 640, { size: 60, bg: WHITE, fill: NAVY, sc: pop12(t, t0 + 1.6), rot: .04 }); }
  if (t > t0 + 2.4) sticker('НА СКАМЬЕ', 540, 1480, { size: 56, bg: YEL, fill: NAVY, sc: pop12(t, t0 + 2.4), rot: -.02 });
}
function s3(t, t0) {
  pop(t, '#ffb347', 'rgba(232,57,47,.2)'); cam(540, 960, 1.02, t);
  if (t < S(3, 1) - .05) { burst(540, 960, 360, YEL, 18, t * .2); reset(); shape([[470, 600], [540, 760], [610, 600]], { fill: CYAN, lw: 6 }); shape([[500, 600], [580, 600], [560, 700], [520, 700]], { fill: RED, lw: 5 }); shape(ell(540, 960, 190, 190), { fill: GOLD, lw: 9 }); shape(ell(540, 960, 140, 140), { fill: '#ffd25e', lw: 5 }); T('1', 540, 970, { size: 170, font: 'Russo', w: 400, fill: NAVY, lw: 0 });
    sticker('БАХРЕЙН · ДЕКАБРЬ 2026', 540, 330, { size: 58, bg: NAVY, fill: YEL, sc: pop12(t, t0 + .1), rot: -.03 }); sticker('ЗАЩИТИЛ ТИТУЛ', 540, 1400, { size: 74, bg: RED, sc: pop12(t, t0 + .8), rot: .02 }); }
  else { const k = clamp((t - S(3, 1)) / 1.6); for (let i = 0; i < 3; i++) { if (k * 3 < i + .2) continue; reset(); shape(rr(220 + i * 230, 1150 - i * 0, 180, 300, 30), { fill: [RED, CYAN, NAVY][i], lw: 8 }); T(['1', '2', '3'][i], 310 + i * 230, 1300, { size: 90, font: 'Russo', w: 400, fill: WHITE, lw: 0 }); }
    T('ТРИ ПОДХОДА', 540, 360, { size: 80, font: 'Russo', w: 400, fill: NAVY, lw: 0 }); T(`${Math.round(counter(t, S(3, 1) + .2, S(3, 1) + 2, 573, v => v))} КГ`, 540, 560, { size: 170, font: 'Russo', w: 400, fill: RED, lw: 14, line: NAVY, sc: pop12(t, S(3, 1)) }); T('в сумме', 540, 700, { size: 56, w: 900, fill: NAVY, lw: 0 }); }
}
function s4(t, t0) {
  pop(t, PINK, 'rgba(28,35,64,.16)'); cam(540, 960, 1.02, t);
  const tilt = .12 * ss(clamp((t - t0 - .4) / 1.2)); reset(); stroke([[540, 1500], [540, 1060]], 22, { line: NAVY }); shape([[470, 1520], [610, 1520], [540, 1450]], { fill: NAVY, lw: 6 });
  const L = [540 - Math.cos(tilt) * 360, 1060 - Math.sin(tilt) * 360], R = [540 + Math.cos(tilt) * 360, 1060 + Math.sin(tilt) * 360]; reset(); stroke([L, R], 18, { line: NAVY });
  reset(); shape(rr(L[0] - 120, L[1] - 20, 240, 30, 10), { fill: STEEL, lw: 6 }); reset(); shape(ell(L[0], L[1] - 120, 44, 44), { fill: SKIN, lw: 6 }); shape(rr(L[0] - 50, L[1] - 80, 100, 60, 20), { fill: RED, lw: 6 }); T('≤ 54 КГ', L[0], L[1] + 90, { size: 60, font: 'Russo', w: 400, fill: NAVY, lw: 0 });
  reset(); shape(rr(R[0] - 120, R[1] - 20, 240, 30, 10), { fill: STEEL, lw: 6 }); plates(R[0], R[1] - 130, .9, 3); T('191 КГ', R[0], R[1] + 90, { size: 60, font: 'Russo', w: 400, fill: RED, lw: 0 });
  sticker('В СРЕДНЕМ ЗА ПОДХОД', 540, 340, { size: 60, bg: NAVY, fill: WHITE, sc: pop12(t, t0 + .1), rot: -.03 });
  if (t > S(4, 1) - .05) { burst(540, 640, 170, YEL, 14, t * .3); T('×3,5', 540, 650, { size: 120, font: 'Russo', w: 400, fill: RED, lw: 12, line: NAVY, sc: pop12(t, S(4, 1)) }); }
}
function medal(x, y, r, lbl, t) { reset(); shape([[x - 60, y - r - 170], [x, y - r + 10], [x + 60, y - r - 170]], { fill: CYAN, lw: 6 }); shape(ell(x, y, r, r), { fill: GOLD, lw: 8 }); shape(ell(x, y, r * .72, r * .72), { fill: '#ffd25e', lw: 5 }); T(lbl[0], x, y - 18, { size: 50, font: 'Russo', w: 400, fill: NAVY, lw: 0 }); T(lbl[1], x, y + 40, { size: 54, font: 'Russo', w: 400, fill: NAVY, lw: 0 }); }
function s5(t, t0) {
  pop(t, YEL); cam(540, 960, 1.02, t); burst(540, 1030, 480, WHITE, 18, t * .1);
  if (t > t0 + .3) medal(330, 1060, 170, ['ТОКИО', '2020'], t); if (t > t0 + .9) medal(750, 1060, 170, ['ПАРИЖ', '2024'], t);
  sticker('ПЕРВЫЙ В ИСТОРИИ КАЗАХСТАНА', 540, 330, { size: 52, bg: RED, sc: pop12(t, t0 + .1), rot: -.03 }); sticker('ДВУКРАТНЫЙ ПАРАЛИМПИЙСКИЙ ЧЕМПИОН', 540, 450, { size: 37, bg: NAVY, fill: YEL, sc: pop12(t, t0 + .5), rot: .02 });
}
function s6(t, t0) {
  pop(t, CYAN, 'rgba(255,253,245,.25)'); cam(540, 960, 1.02, t);
  lifter(540, 1300, .9, t, .5 + .5 * Math.sin(t * 1.6), { shirt: PINK }); burst(820, 1000, 160, YEL, 12, t * .4); T('40→60', 820, 1005, { size: 46, font: 'Russo', w: 400, fill: NAVY, lw: 0 });
  sticker('СКОЛЬКО ВЫ ЖМЁТЕ ЛЁЖА', 540, 260, { size: 58, bg: WHITE, fill: NAVY, sc: pop12(t, t0 + .05), rot: -.03 }); sticker('ИЛИ СКОЛЬКО МЕЧТАЕТЕ?', 540, 375, { size: 58, bg: WHITE, fill: NAVY, sc: pop12(t, t0 + .25), rot: .02 });
  if (t > S(6, 1)) sticker('Я — ПОКА 40, ЦЕЛЬ 60', 540, 515, { size: 52, bg: RED, sc: pop12(t, S(6, 1)), font: 'Rubik', w: 900, rot: -.02 });
  if (t > S(6, 2)) sticker('💬 ПИШИТЕ СВОЙ РЕЗУЛЬТАТ', 540, 635, { size: 50, bg: YEL, fill: NAVY, sc: pop12(t, S(6, 2)), font: 'Rubik', w: 900, rot: .02 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const F = [s1, s2, s3, s4, s5, s6]; let k = 1; while (k < 6 && t >= B(k + 1) - .1) k++;
  F[k - 1](t, B(k) - .1); reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
