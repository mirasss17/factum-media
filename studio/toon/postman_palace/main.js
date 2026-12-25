// Postman who built a palace from stones over 33 years (Palais Idéal). Naive-art ochre toon on lemo-opuscar. Generic characters.
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { coder } from './chars.js';
import { q, pop12, cam, T, sticker, tag, subs, rays, counter, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j];
const OCH = '#f2c879', OCH2 = '#e0a84f', SAND = '#d9b98a', STONE = ['#b8a07c', '#a38a66', '#cbb490', '#8f7a5c'], LEAF = '#3f8a4f', LEAF2 = '#2c6b3b', BLUE = '#2f4f8f', RED = '#c8402e', YEL = '#ffd34d', NIGHT = '#1d2747';

function sky(c = OCH) { screenRect(c); reset(); fillOnly(ell(860, 330, 110, 110), '#fff1c4', { boil: 0 }); }
function palm(x, y, s, t) { reset(); stroke(spline([[x, y], [x + 10 * s, y - 120 * s], [x - 6 * s, y - 240 * s]], false), 18 * s, { line: '#7a5a3a' }); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * .6 + Math.sin(t * 1.5 + i) * .05; shape([[x - 6 * s, y - 240 * s], [x - 6 * s + Math.cos(a - .15) * 130 * s, y - 240 * s + Math.sin(a - .15) * 130 * s + 30 * s], [x - 6 * s + Math.cos(a) * 160 * s, y - 240 * s + Math.sin(a) * 160 * s + 50 * s]], { fill: i % 2 ? LEAF : LEAF2, lw: 4 }); } }
function ground(y = 1400, c = SAND) { reset(); fillOnly(rect(-50, y, 1200, 700), c, { boil: 0 }); stroke([[-50, y], [1150, y]], 6); }
function stoneAt(x, y, r, i) { reset(); shape(ell(x, y, r * (1 + hash(i) * .3), r * (.8 + hash(i + 1) * .3)), { fill: STONE[i % 4], lw: 4 }); }
function palace(cx, by, s, k, t) { // k: 0..1 build progress (rows from bottom)
  const w = 760 * s, h = 620 * s, rows = 14, rh = h / rows, shown = Math.floor(k * rows + .0001);
  for (let r = 0; r < shown; r++) { const y = by - r * rh - rh / 2; const tow = r > 8; for (let c = 0; c < 16; c++) { const x = cx - w / 2 + (c + .5 + (r % 2) * .5) * w / 16; if (tow && Math.abs(x - cx) < w * .22) continue; if (x > cx + w / 2) continue; stoneAt(x, y, rh * .55, r * 31 + c); } }
  if (k > .55) { reset(); for (const ax of [-.28, 0, .28]) shape([[cx + ax * w - 50 * s, by], [cx + ax * w - 50 * s, by - 150 * s], [cx + ax * w, by - 210 * s], [cx + ax * w + 50 * s, by - 150 * s], [cx + ax * w + 50 * s, by]], { fill: '#3a2a1a', lw: 5 }); }
  if (k > .95) { reset(); for (const tx of [-.38, .38]) { shape([[cx + tx * w - 40 * s, by - h], [cx + tx * w, by - h - 160 * s], [cx + tx * w + 40 * s, by - h]], { fill: STONE[1], lw: 5 }); } for (let i = 0; i < 3; i++) palm(cx - w / 2 + 120 * s + i * 260 * s, by - h + 10 * s, .5 * s, t); }
}
function postman(x, y, s, t, o = {}) { coder({ x, y, s, face: 1, hood: BLUE, hoodS: '#223a6a', hair: '#3a2a1c', beard: '#3a2a1c', glasses: false, tie: null, jean: '#2a2a3a', look: [0, 0], mouth: { o: 0, sm: .4 }, blink: blinkAt(t), ...o }); const top = y - 452 * s - 112 * s; reset(); shape(rr(x - 95 * s, top - 30 * s, 190 * s, 70 * s, 20 * s), { fill: BLUE, lw: 6 }); shape(rr(x - 120 * s, top + 25 * s, 240 * s, 22 * s, 10 * s), { fill: '#223a6a', lw: 5 }); }
function bag(x, y, s) { reset(); shape(rr(x - 70 * s, y - 60 * s, 140 * s, 110 * s, 18 * s), { fill: '#8a5a2a', lw: 6 }); T('✉', x, y + 20 * s, { size: 60 * s, font: 'Rubik', w: 900, fill: '#fff', lw: 0 }); }

function s1(t) {
  sky(); cam(540, 960, 1.04 + .01 * t, t); ground(1420); palace(540, 1420, 1.12, clamp(.62 + t / 4.2 * .38), t); postman(860, 1560, .32, t, { look: [-1, 0] });
  T('ПОЧТАЛЬОН', 540, 260, { size: 100, font: 'Russo', w: 400, fill: BLUE, lw: 0 }); T('33 ГОДА СТРОИЛ ДВОРЕЦ', 540, 400, { size: 76, font: 'Russo', w: 400, fill: '#fff', lw: 14, sc: 1 + .03 * Math.sin(q(t) * 5) });
}
function s2(t, t0) {
  if (t < S(2, 1) - .05) {
    sky('#f6d999'); cam(540, 960, 1.02, t); reset(); shape(spline([[-100, 1300], [300, 1150], [700, 1250], [1200, 1120], [1200, 1500], [-100, 1500]], true, 3), { fill: '#8fbf6a', lw: 6 }); ground(1450);
    reset(); for (let i = 0; i < 3; i++) { shape(rect(640 + i * 120, 1260, 100, 150), { fill: '#efe2c4', lw: 5 }); shape([[630 + i * 120, 1260], [690 + i * 120, 1200], [750 + i * 120, 1260]], { fill: RED, lw: 5 }); }
    T('ФРАНЦИЯ', 540, 620, { size: 140, font: 'Russo', w: 400, fill: BLUE, lw: 14, sc: pop12(t, t0 + .1) }); tag('1879 ГОД', t, t0 + .05, 60, 160, YEL);
  } else {
    sky(); cam(540, 960, 1.04, t); postman(540, 1780, 1.15, t); bag(760, 1400, 1);
    sticker('43 ГОДА', 540, 360, { size: 100, bg: RED, sc: pop12(t, S(2, 1) + .1), rot: -.04 }); sticker('СЕЛЬСКИЙ ПОЧТАЛЬОН', 540, 510, { size: 56, bg: '#fff', fill: INK, sc: pop12(t, S(2, 1) + .5), rot: .03 });
  }
}
function s3(t, t0) {
  sky('#f6d999'); cam(540, 960, 1.03, t); ground(1500);
  const k = clamp((t - t0) / 1.6); const trip = t > t0 + 1.6 && t < t0 + 2.4;
  postman(lerp(200, 430, k), 1880, .85, t, { look: [1, 1], mouth: { o: trip ? .5 : 0, sm: trip ? -.2 : .3 }, eyeBig: trip });
  const lift = t > t0 + 2.4 ? ss(clamp((t - t0 - 2.4) / .8)) : 0;
  reset(); shape(ell(620, 1480 - lift * 250, 70, 50), { fill: STONE[3], lw: 7 }); fillOnly(ell(600, 1465 - lift * 250, 20, 12), '#d8c8a8', { boil: 0 });
  if (trip) T('!', 470, 1180, { size: 150, font: 'Russo', w: 400, fill: RED, lw: 12 });
  sticker('СТРАННЫЙ КАМЕНЬ', 540, 360, { size: 76, bg: BLUE, sc: pop12(t, t0 + 1.6), rot: -.03 }); if (lift > .5) sticker('ЗАБИРАЕТ ДОМОЙ', 540, 510, { size: 60, bg: '#fff', fill: INK, sc: pop12(t, t0 + 2.8), rot: .03 });
}
function s4(t, t0) {
  const night = t > S(4, 2) - .05; sky(night ? NIGHT : OCH); if (night) { reset(); for (let i = 0; i < 30; i++) dot(hash(i) * 1080, hash(i + 4) * 800, 4); }
  cam(540, 960, 1.02, t); ground(1500, night ? '#7a6a52' : SAND);
  const n = Math.floor(clamp((t - t0) / 4.4) * 96) + 1; for (let i = 0; i < n; i++) stoneAt(200 + (i % 12) * 50 + (Math.floor(i / 12) % 2) * 25, 1475 - Math.floor(i / 12) * 46, 28, i);
  reset(); shape([[700, 1440], [900, 1440], [880, 1500], [720, 1500]], { fill: '#8a5a2a', lw: 6 }); shape(ell(730, 1510, 30, 30), { fill: '#444', lw: 5 }); stroke([[880, 1440], [980, 1380]], 10);
  if (t < S(4, 2) - .05) sticker(t < S(4, 1) ? 'ЕЩЁ ОДИН' : 'И ЕЩЁ', 540, 360, { size: 84, bg: RED, sc: pop12(t, t < S(4, 1) ? t0 + .1 : S(4, 1)), rot: -.03 });
  else { sticker('КАЖДЫЙ ДЕНЬ ПОСЛЕ РАБОТЫ', 540, 360, { size: 56, bg: YEL, fill: INK, sc: pop12(t, S(4, 2)), rot: -.03 }); sticker('СВОИМИ РУКАМИ', 540, 510, { size: 64, bg: '#fff', fill: INK, sc: pop12(t, S(4, 2) + .8), rot: .03 }); }
}
function s5(t, t0) {
  sky(); rays(540, 1100, 18, ['#f6d999', OCH], t * .3); cam(540, 960, 1.0, t); ground(1500);
  const k = ss(clamp((t - t0) / 3)); palace(540, 1500, 1.15, k, t);
  const y = counter(t, t0 + .1, t0 + 2.8, 33, x => Math.round(x) + ' ЛЕТ'); T(y, 540, 330, { size: 120, font: 'Russo', w: 400, fill: BLUE, lw: 14 });
  if (t > S(5, 0) + 3) sticker('1912 · ГОТОВО', 540, 490, { size: 70, bg: RED, sc: pop12(t, S(5, 0) + 3), rot: .04 });
}
function s6(t, t0) {
  sky(); cam(540, 960, 1.02, t); ground(1500); palace(540, 1330, .95, 1, t);
  for (let i = 0; i < 12; i++) { const x = 80 + i * 85, y = 1460 + (i % 2) * 40, j = Math.abs(Math.sin(t * 5 + i)) * 8; reset(); shape(rr(x - 22, y - 60 - j, 44, 60, 14), { fill: [RED, BLUE, YEL, LEAF][i % 4], lw: 4 }); shape(ell(x, y - 76 - j, 18, 18), { fill: ['#f0c8a0', '#8a5a3a', '#c99a70'][i % 3], lw: 4 }); }
  if (t < S(6, 1) - .05) sticker('ИСТОРИЧЕСКИЙ ПАМЯТНИК', 540, 340, { size: 62, bg: BLUE, sc: pop12(t, t0 + .1), rot: -.03 });
  else { const v = counter(t, S(6, 1), S(6, 1) + 1.8, 120000, x => (Math.round(x / 1000) * 1000).toLocaleString('ru-RU').replace(/\u00a0/g, ' ')); T(v + '+', 540, 380, { size: 120, font: 'Russo', w: 400, fill: RED, lw: 16 }); sticker('ГОСТЕЙ В ГОД', 540, 520, { size: 60, bg: '#fff', fill: INK, sc: pop12(t, S(6, 1) + .3), rot: .03 }); }
}
function s7(t, t0) {
  sky(); cam(540, 960, 1.02, t); ground(1500); palace(540, 1500, .7, 1, t); postman(540, 1760, .95, t, { mouth: { o: (Math.sin(t * 9) > 0 && t < S(7, 3)) ? .3 : 0, sm: .5 } });
  sticker('СМОГ БЫ 33 ГОДА', 540, 280, { size: 80, bg: '#fff', fill: INK, sc: pop12(t, t0 + .05), rot: -.04 });
  sticker('ДЕЛАТЬ ОДНО ДЕЛО?', 540, 420, { size: 72, bg: BLUE, sc: pop12(t, t0 + .4), rot: .04 });
  if (t > S(7, 1)) sticker('Я БЫ БРОСИЛ ЧЕРЕЗ НЕДЕЛЮ 😅', 540, 570, { size: 46, bg: YEL, fill: INK, sc: pop12(t, S(7, 1)), font: 'Rubik', w: 900, rot: -.02 });
  if (t > S(7, 2)) sticker('💬 А ТЫ? ПИШИ В КОММЕНТАРИЯХ', 540, 700, { size: 44, bg: '#fff', fill: INK, sc: pop12(t, S(7, 2)), font: 'Rubik', w: 900, rot: .02 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const F = [s1, s2, s3, s4, s5, s6, s7]; let k = 1; while (k < 7 && t >= B(k + 1) - .1) k++;
  F[k - 1](t, B(k) - .1); reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
