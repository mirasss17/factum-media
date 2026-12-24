// First SMS "Merry Christmas" (1992) → NFT auction (2021). Retro-90s LCD toon on lemo-opuscar. Generic characters, no logos.
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { coder } from './chars.js';
import { q, pop12, cam, T, sticker, tag, subs, rays, counter, blinkAt, confetti } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j];
const LCD = '#a8c66c', LCD2 = '#8fb057', PIX = '#24361a', BEIGE = '#e8dcc0', BEIGE2 = '#cbbd9c', TEAL = '#2b6f77', PINK = '#ff5f8f', YEL = '#ffd34d', RED = '#d8402e', BG = '#f3e9d2';
const MSG = 'MERRY CHRISTMAS';

function grid(col = '#e6dcc2') { reset(); for (let x = 0; x <= 1080; x += 90) stroke([[x, 0], [x, 1920]], 2, { line: col }); for (let y = 0; y <= 1920; y += 90) stroke([[0, y], [1080, y]], 2, { line: col }); }
// big LCD screen panel (absolute coords)
function lcd(x, y, w, h, txt, n, t, { size = 70, caret = true } = {}) {
  reset(); shape(rr(x - 20, y - 20, w + 40, h + 40, 30), { fill: '#3a3a3e', lw: 8 }); shape(rr(x, y, w, h, 14), { fill: LCD, lw: 5 });
  for (let i = 0; i < 6; i++) stroke([[x + 10, y + 20 + i * h / 6], [x + w - 10, y + 20 + i * h / 6]], 2, { line: LCD2 });
  const s = txt.slice(0, n); const on = caret && Math.floor(t * 2.5) % 2 === 0;
  T(s + (on ? '_' : ' '), x + w / 2, y + h / 2 + size * .35, { size, font: 'PTMono', w: 700, fill: PIX, lw: 0 });
}
function brick(x, y, s, t, { scr = '', n = 0 } = {}) { // generic early-90s handset
  reset(); shape(rr(x - 90 * s, y - 330 * s, 180 * s, 560 * s, 34 * s), { fill: '#2e2e33', lw: 7 }); shape(rect(x + 40 * s, y - 470 * s, 22 * s, 150 * s), { fill: '#2e2e33', lw: 6 });
  shape(rr(x - 66 * s, y - 280 * s, 132 * s, 110 * s, 10 * s), { fill: LCD, lw: 4 });
  if (scr) T(scr.slice(0, n), x, y - 215 * s, { size: 22 * s, font: 'PTMono', w: 700, fill: PIX, lw: 0 });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) shape(rr(x - 60 * s + c * 44 * s, y - 130 * s + r * 52 * s, 34 * s, 36 * s, 8 * s), { fill: '#5a5a62', lw: 3 });
}
function crt(x, y, s, t, txt, n) { // beige computer
  reset(); shape(rr(x - 230 * s, y - 380 * s, 460 * s, 360 * s, 26 * s), { fill: BEIGE, lw: 7 }); shape(rr(x - 190 * s, y - 345 * s, 380 * s, 270 * s, 18 * s), { fill: '#1c2a20', lw: 5 });
  T(txt.slice(0, n) + (Math.floor(t * 2.5) % 2 ? '_' : ''), x, y - 200 * s, { size: 34 * s, font: 'PTMono', w: 700, fill: '#9ff7a4', lw: 0 });
  shape(rect(x - 60 * s, y - 20 * s, 120 * s, 50 * s), { fill: BEIGE2, lw: 6 }); shape(rr(x - 260 * s, y + 30 * s, 520 * s, 70 * s, 14 * s), { fill: BEIGE, lw: 6 });
  for (let i = 0; i < 12; i++) shape(rr(x - 240 * s + i * 40 * s, y + 44 * s, 30 * s, 22 * s, 4 * s), { fill: BEIGE2, lw: 2 });
}
function desk(y = 1380) { reset(); fillOnly(rect(-50, y, 1200, 700), '#b98a5a', { boil: 0 }); stroke([[-50, y], [1150, y]], 7); }
function heart(x, y, s, col = PINK) { reset(); shape(spline([[x, y + 60 * s], [x - 90 * s, y - 10 * s], [x - 60 * s, y - 80 * s], [x, y - 40 * s], [x + 60 * s, y - 80 * s], [x + 90 * s, y - 10 * s]], true, 3), { fill: col, lw: 7 }); }

function s1(t) { // hook: big LCD typing the message
  screenRect(BG); grid(); cam(540, 960, 1.02 + .01 * t, t);
  T('ПЕРВОЕ SMS В МИРЕ', 540, 300, { size: 92, font: 'Russo', w: 400, fill: YEL, lw: 16 });
  const n = Math.min(15, Math.floor(clamp((t - .2) / 3.2) * 15) + 1);
  lcd(90, 620, 900, 360, MSG, n, t, { size: 84 });
  sticker('ВСЕГО ДВА СЛОВА', 540, 1150, { size: 64, bg: TEAL, sc: 1 + .03 * Math.sin(q(t) * 5), rot: -.03 });
  brick(540, 1450, .6, t, { scr: 'MERRY XMAS', n: t > 3.4 ? 10 : 0 });
  if (t > 3.6) sticker('1992', 840, 470, { size: 70, bg: RED, sc: pop12(t, 3.6), rot: .08 });
}
function s2(t, t0) {
  if (t < S(2, 1) - .05) {
    screenRect(BG); grid(); cam(540, 960, 1.02, t);
    reset(); shape(rr(290, 480, 500, 560, 30), { fill: '#fff', lw: 8 }); fillOnly(rr(290, 480, 500, 140, 30), RED, { boil: 0 }); fillOnly(rect(290, 560, 500, 60), RED, { boil: 0 }); stroke([[290, 620], [790, 620]], 6);
    T('ДЕКАБРЬ', 540, 580, { size: 70, font: 'Russo', w: 400, fill: '#fff', lw: 0 }); T('3', 540, 930, { size: 300, font: 'Russo', w: 400, fill: INK, lw: 0, sc: pop12(t, t0 + .15) });
    tag('1992 ГОД', t, t0 + .05, 60, 160, YEL); T('1992', 540, 1330, { size: 190, font: 'Russo', w: 400, fill: TEAL, lw: 16, sc: pop12(t, t0 + .6) });
  } else {
    screenRect('#dfe9ef'); grid('#cfdbe3'); cam(540, 960, 1.03, t); desk(1380);
    const n = Math.min(15, Math.floor(clamp((t - S(2, 1)) / 2) * 15) + 1);
    coder({ x: 170, y: 1900, s: 1.0, face: 1, hood: TEAL, hoodS: '#1f565c', hair: '#3a2a1c', glasses: true, tie: null, jean: '#3a3a4a', look: [1, 0], mouth: { o: 0, sm: .3 }, blink: blinkAt(t) });
    crt(480, 1380, 1.0, t, MSG, n);
    brick(860, 1300, .9, t);
    if (t > S(2, 1) + 1.9) { reset(); stroke([[740, 1050], [980, 1330]], 14, { line: RED }); stroke([[980, 1050], [740, 1330]], 14, { line: RED }); sticker('НЕТ КЛАВИАТУРЫ', 760, 900, { size: 54, bg: RED, sc: pop12(t, S(2, 1) + 1.9), rot: .04 }); }
    sticker('НАБИРАЕТ НА КОМПЬЮТЕРЕ', 540, 330, { size: 56, bg: '#fff', fill: INK, sc: pop12(t, S(2, 1) + .1), rot: -.03 });
  }
}
function s3(t, t0) {
  if (t < S(3, 1) - .05) {
    screenRect(PIX); cam(540, 960, 1.02, t);
    const k = clamp((t - t0) / 1.2); const n = Math.round(k * 15);
    for (let i = 0; i < 15; i++) { const x = 120 + (i % 5) * 210, y = 640 + Math.floor(i / 5) * 230; reset(); shape(rr(x - 85, y - 95, 170, 190, 18), { fill: i < n ? LCD : '#3a4a2e', lw: 6 }); if (i < n) T(MSG[i] === ' ' ? '␣' : MSG[i], x, y + 40, { size: 110, font: 'PTMono', w: 700, fill: PIX, lw: 0 }); }
    T(String(n), 540, 400, { size: 220, font: 'Russo', w: 400, fill: YEL, lw: 18 }); sticker('СИМВОЛОВ', 540, 1420, { size: 70, bg: TEAL, sc: pop12(t, t0 + .3), rot: -.03 });
  } else {
    screenRect('#2a2140'); rays(540, 1100, 18, ['#3a2d58', '#2a2140'], t * .4); cam(540, 960, 1.02, t);
    reset(); shape([[540, 560], [470, 1200], [610, 1200]], { fill: '#4a3d6a', lw: 6 }); shape(rect(430, 1200, 220, 30), { fill: '#4a3d6a', lw: 5 }); stroke([[495, 900], [585, 900]], 6); stroke([[480, 1050], [600, 1050]], 6);
    reset(); shape(rr(140, 1250, 800, 300, 20), { fill: '#7a4a2a', lw: 7 }); // podium
    const a = Math.sin(clamp((t - S(3, 1) - 2.6) / .25) * Math.PI) * -.7; // gavel strike
    reset(); translate(760, 1180); rotate(a); shape(rect(-12, -10, 24, 200), { fill: '#a0703a', lw: 5 }); shape(rr(-70, -60, 140, 70, 14), { fill: '#8a5a2a', lw: 6 }); reset();
    const fl = 1 + .05 * Math.sin(t * 4); reset(); shape(rr(250, 1290, 380, 220, 24), { fill: LCD, lw: 6 }); T('NFT', 440, 1430, { size: 110 * fl, font: 'Russo', w: 400, fill: PIX, lw: 0 });
    tag('ПАРИЖ · 2021', t, S(3, 1) + .05, 60, 160, YEL);
    sticker('ЧЕРЕЗ 29 ЛЕТ', 540, 330, { size: 70, bg: PINK, sc: pop12(t, S(3, 1) + .1), rot: -.03 }); sticker('АУКЦИОН', 540, 470, { size: 60, bg: '#fff', fill: INK, sc: pop12(t, S(3, 1) + 1), rot: .03 });
  }
}
function s4(t, t0) {
  if (t < S(4, 1) - .05) {
    screenRect(YEL); rays(540, 900, 20, ['#ffdd70', YEL], t * .6); cam(540, 960, 1.0, t, 4);
    const v = counter(t, t0 + .1, S(4, 1) - .4, 107000, x => Math.round(x / 1000) * 1000);
    T(v.toLocaleString('ru-RU').replace(/\u00a0/g, ' ') + ' €', 540, 1000, { size: 150, font: 'Russo', w: 400, fill: RED, lw: 20 });
    confetti(t); sticker('ЦЕНА', 540, 700, { size: 80, bg: INK, sc: pop12(t, t0 + .05), rot: -.04 });
  } else {
    screenRect(BG); grid(); cam(540, 960, 1.02, t);
    const k = ss(clamp((t - S(4, 1)) / 1.5));
    reset(); for (let i = 0; i < 8; i++) { const u = clamp(k * 1.2 - i * .08); dot(lerp(260, 820, u), lerp(1050, 1050, u) - Math.sin(u * Math.PI) * 220, 16); }
    T('107 000 €', 300, 1180, { size: 86, font: 'Russo', w: 400, fill: RED, lw: 12 });
    heart(820, 1050, 1.6 + .08 * Math.sin(t * 6));
    sticker('АГЕНТСТВУ ООН', 540, 420, { size: 74, bg: TEAL, sc: pop12(t, S(4, 1) + .2), rot: -.03 }); sticker('ПО ДЕЛАМ БЕЖЕНЦЕВ', 540, 570, { size: 60, bg: '#fff', fill: INK, sc: pop12(t, S(4, 1) + .9), rot: .03 });
  }
}
function s5(t, t0) {
  screenRect('#dfe9ef'); grid('#cfdbe3'); cam(540, 960, 1.02, t);
  reset(); shape(rr(240, 520, 600, 1060, 70), { fill: '#2e2e33', lw: 8 }); shape(rr(275, 600, 530, 880, 30), { fill: '#f6f6f6', lw: 5 });
  reset(); shape(rr(300, 660, 380, 110, 30), { fill: LCD, lw: 5 }); T('MERRY CHRISTMAS', 490, 728, { size: 34, font: 'PTMono', w: 700, fill: PIX, lw: 0 });
  if (t > t0 + .6) { reset(); shape(rr(400, 820, 380, 110, 30), { fill: PINK, lw: 5 }); T('А ТВОЁ ПЕРВОЕ?', 590, 890, { size: 40, font: 'Russo', w: 400, fill: '#fff', lw: 0, sc: pop12(t, t0 + .6) }); }
  if (t > t0 + 1.4) { reset(); for (let i = 0; i < 3; i++) dot(340 + i * 40, 1010 + Math.sin(t * 8 + i) * 8, 12); }
  sticker('КАКОЕ ПЕРВОЕ', 540, 250, { size: 80, bg: '#fff', fill: INK, sc: pop12(t, t0 + .05), rot: -.04 });
  sticker('СООБЩЕНИЕ ПОМНИШЬ ТЫ?', 540, 390, { size: 62, bg: TEAL, sc: pop12(t, t0 + .4), rot: .03 });
  if (t > S(5, 1)) sticker('💬 ПИШИ В КОММЕНТАРИЯХ', 540, 1620, { size: 46, bg: '#fff', fill: INK, sc: pop12(t, S(5, 1)), font: 'Rubik', w: 900, rot: .02 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const F = [s1, s2, s3, s4, s5]; let k = 1; while (k < 5 && t >= B(k + 1) - .1) k++;
  F[k - 1](t, B(k) - .1); reset(); if (k < 5) subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
