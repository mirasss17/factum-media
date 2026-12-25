// Con man who "sold" the Eiffel Tower for scrap (1925). Art-deco gold/black toon on lemo-opuscar. Generic characters, no likeness.
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { coder } from './chars.js';
import { q, pop12, cam, T, sticker, tag, subs, rays, counter, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j];
const DECO = '#14161c', GOLD = '#e6b450', GOLD2 = '#b8862e', CREAM = '#f4ead5', TEAL = '#2f8f8a', RED = '#d8402e', IRON = '#6b4a3a', SKY = '#f2d7a8', BLUE = '#2d4f8f';

function tower(cx, by, s, o = {}) { // simplified lattice tower
  reset(); const c = o.c || IRON, h = 1000 * s, w = 420 * s;
  const L = [[cx - w / 2, by], [cx - w * .16, by - h * .38], [cx - w * .07, by - h * .7], [cx - w * .02, by - h]], R = L.map(([x, y]) => [2 * cx - x, y]);
  shape([...L, ...R.slice().reverse()], { fill: c, lw: 7 });
  fillOnly(spline([[cx - w * .3, by], [cx, by - h * .22], [cx + w * .3, by]], false), o.bg || SKY, { boil: 0 });
  for (const f of [.38, .7]) { const y = by - h * f, hw = f < .5 ? w * .2 : w * .09; shape(rr(cx - hw, y - 16 * s, hw * 2, 32 * s, 6 * s), { fill: GOLD2, lw: 5 }); }
  for (let i = 1; i < 9; i++) { const f = i / 10, y = by - h * f * .95, hw = lerp(w * .42, w * .03, f); stroke([[cx - hw, y], [cx + hw * .6, y - 50 * s]], 3, { line: '#3a2a20' }); stroke([[cx + hw, y], [cx - hw * .6, y - 50 * s]], 3, { line: '#3a2a20' }); }
  stroke([[cx, by - h], [cx, by - h - 70 * s]], 6 * s);
}
function deco(t, c1 = DECO, c2 = '#1d2029') { screenRect(c1); reset(); for (let i = 0; i < 14; i++) { const a = -Math.PI + i * Math.PI / 13; stroke([[540, 2000], [540 + Math.cos(a) * 1600, 2000 + Math.sin(a) * 1600]], 10, { line: c2 }); } }
function conman(x, y, s, t, o = {}) { coder({ x, y, s, face: 1, hood: '#2a2a33', hoodS: '#1a1a22', hair: '#1a1a1a', skin: '#e8c09a', glasses: false, tie: RED, jean: '#2a2a33', look: o.look || [0, 0], mouth: o.mouth || { o: 0, sm: .6 }, blink: blinkAt(t) }); const top = y - 452 * s - 112 * s; reset(); shape(rr(x - 85 * s, top - 70 * s, 170 * s, 90 * s, 14 * s), { fill: '#111', lw: 6 }); shape(rr(x - 130 * s, top + 14 * s, 260 * s, 20 * s, 8 * s), { fill: '#111', lw: 5 }); }
function dealer(x, y, s, t, c, o = {}) { coder({ x, y, s, face: 1, hood: c, hoodS: '#333', hair: o.hair || '#5a3a22', skin: o.skin || '#e8c09a', glasses: !!o.glasses, tie: null, jean: '#333', look: o.look || [0, 0], mouth: o.mouth || { o: 0, sm: .3 }, blink: blinkAt(t + x * .01) }); }

function s1(t) {
  screenRect(SKY); rays(540, 1500, 18, ['#f7e2b8', SKY], t * .3); cam(540, 960, 1.03 + .01 * t, t);
  tower(540, 1560, 1.05); reset(); fillOnly(rect(-50, 1560, 1200, 400), '#c9a46c', { boil: 0 }); stroke([[-50, 1560], [1150, 1560]], 6);
  T('МОШЕННИК ПРОДАЛ', 540, 230, { size: 86, font: 'Russo', w: 400, fill: DECO, lw: 0 }); T('ЭЙФЕЛЕВУ БАШНЮ', 540, 360, { size: 92, font: 'Russo', w: 400, fill: GOLD, lw: 14, sc: 1 + .03 * Math.sin(q(t) * 5) });
  sticker('НА МЕТАЛЛОЛОМ', 760, 1100, { size: 56, bg: RED, sc: pop12(t, .6), rot: .1 });
}
function s2(t, t0) {
  if (t < S(2, 1) - .05) { deco(t); cam(540, 960, 1.02, t); tower(540, 1500, .7, { c: GOLD2, bg: DECO }); T('ПАРИЖ', 540, 520, { size: 170, font: 'Russo', w: 400, fill: GOLD, lw: 0, sc: pop12(t, t0 + .1) }); tag('1925 ГОД', t, t0 + .05, 60, 160, GOLD); }
  else { screenRect('#d9cdb0'); cam(540, 960, 1.04, t, 2); reset(); translate(540, 1000); rotate(-.05); shape(rr(-400, -480, 800, 960, 10), { fill: CREAM, lw: 8 }); T('ГАЗЕТА', 0, -380, { size: 70, font: 'Russo', w: 400, fill: DECO, lw: 0 }); stroke([[-360, -320], [360, -320]], 6); for (let i = 0; i < 10; i++) stroke([[-360, 40 + i * 40], [i % 3 ? 360 : 120, 40 + i * 40]], 5, { line: '#8a8070' }); reset(); tower(380, 1200, .3, { bg: CREAM }); sticker('БАШНЯ ДОРОГО ОБХОДИТСЯ', 540, 860, { size: 50, bg: DECO, fill: GOLD, sc: pop12(t, S(2, 1) + .3), font: 'Rubik', w: 900, rot: -.04 }); }
}
function s3(t, t0) {
  if (t < 11.1) { deco(t, '#22242e', '#2b2e3a'); cam(540, 960, 1.04, t); conman(540, 1660, 1.05, t, { look: [1, 0] }); reset(); translate(850, 1180); rotate(.15); shape(rr(-110, -150, 220, 300, 10), { fill: CREAM, lw: 6 }); for (let i = 0; i < 5; i++) stroke([[-80, -90 + i * 40], [80, -90 + i * 40]], 4, { line: '#8a8070' }); fillOnly(ell(40, 100, 40, 40), RED, { boil: 0 }); reset(); sticker('«ЧИНОВНИК»', 540, 360, { size: 96, bg: GOLD, fill: DECO, sc: pop12(t, t0 + .2), rot: -.03 }); }
  else { deco(t, '#3a2a20', '#45322a'); cam(540, 960, 1.02, t); reset(); shape(rr(80, 1180, 920, 70, 16), { fill: '#6a4a2a', lw: 7 }); const cs = ['#4a6a8a', '#7a4a4a', '#4a7a5a', '#7a6a3a', '#5a4a7a']; for (let i = 0; i < 5; i++) dealer(150 + i * 195, 1230, .42, t, cs[i], { look: [i < 2 ? 1 : -1, 0], hair: ['#5a3a22', '#222', '#8a6a3a', '#ccc', '#3a2a1a'][i], glasses: i === 3 }); conman(540, 1660, .55, t, { look: [0, -1] }); sticker('ТАЙНО В ОТЕЛЬ', 540, 360, { size: 84, bg: TEAL, sc: pop12(t, 11.18), rot: .03 }); sticker('ТОРГОВЦЫ МЕТАЛЛОМ', 540, 510, { size: 56, bg: '#fff', fill: INK, sc: pop12(t, 11.7), rot: -.02 }); }
}
function s4(t, t0) {
  if (t < S(4, 1) - .05) { screenRect(SKY); cam(540, 960, 1.03, t); tower(400, 1560, .9); reset(); fillOnly(rect(-50, 1560, 1200, 400), '#c9a46c', { boil: 0 }); stroke([[800, 1560], [800, 500]], 14, { line: GOLD2 }); stroke([[700, 520], [1000, 520]], 12, { line: GOLD2 }); stroke([[760, 520], [760, 760 + 20 * Math.sin(t * 2)]], 4); shape(rr(735, 760 + 20 * Math.sin(t * 2), 50, 40, 8), { fill: '#555', lw: 4 }); sticker('РАЗБЕРУТ', 540, 330, { size: 96, bg: RED, sc: pop12(t, t0 + .2), rot: -.03 }); sticker('🤫 СЕКРЕТ', 540, 490, { size: 66, bg: DECO, fill: GOLD, sc: pop12(t, t0 + 1.8), font: 'Rubik', w: 900, rot: .03 }); }
  else { deco(t, '#3a2a20', '#45322a'); cam(540, 960, 1.06, t); dealer(330, 1660, .9, t, '#4a6a8a', { look: [1, 0], mouth: { o: .2, sm: .3 } }); conman(780, 1660, .9, t, { look: [-1, 0], mouth: { o: 0, sm: .8 } }); const k = ss(clamp((t - S(4, 1)) / 1.2)); reset(); const x = lerp(420, 690, k); shape(ell(x, 1180, 70, 80), { fill: GOLD, lw: 7 }); T('₣', x, 1210, { size: 80, font: 'Russo', w: 400, fill: DECO, lw: 0 }); sticker('ОДИН ПЛАТИТ', 540, 360, { size: 96, bg: GOLD, fill: DECO, sc: pop12(t, S(4, 1) + .1), rot: .03 }); }
}
function s5(t, t0) {
  if (t < S(5, 1) - .05) { screenRect('#e9dcc0'); cam(540, 960, 1.02, t); reset(); fillOnly(spline([[200, 700], [520, 600], [760, 760], [700, 1100], [380, 1200], [180, 1000]], true), '#cdbf9c', { boil: 0 }); fillOnly(spline([[700, 700], [980, 650], [1040, 900], [820, 1000]], true), '#b9cfa6', { boil: 0 }); T('ПАРИЖ', 380, 930, { size: 44, font: 'Rubik', w: 900, fill: DECO, lw: 0 }); T('АВСТРИЯ', 880, 830, { size: 44, font: 'Rubik', w: 900, fill: DECO, lw: 0 }); const k = ss(clamp((t - t0) / 1.8)); reset(); stroke(spline([[420, 880], [620, 700], [lerp(420, 860, k), lerp(880, 780, k)]], false), 10, { line: RED }); conman(lerp(320, 760, k), 1600, .6, t, { look: [1, 0] }); reset(); shape(rr(lerp(320, 760, k) + 70, 1410, 110, 80, 10), { fill: '#7a4a2a', lw: 6 }); sticker('СРАЗУ В АВСТРИЮ', 540, 330, { size: 80, bg: TEAL, sc: pop12(t, t0 + .1), rot: -.03 }); }
  else { screenRect('#ddd3c0'); cam(540, 960, 1.05, t); reset(); shape(rr(620, 700, 320, 900, 10), { fill: BLUE, lw: 8 }); T('ПОЛИЦИЯ', 780, 780, { size: 48, font: 'Russo', w: 400, fill: '#fff', lw: 0 }); fillOnly(ell(880, 1150, 18, 18), GOLD, { boil: 0 }); dealer(340, 1700, 1.0, t, '#4a6a8a', { look: [1, 0], mouth: { o: 0, sm: -.4 } }); reset(); for (const dx of [-60, 60]) fillOnly(ell(340 + dx, 1700 - 452 + 30, 34, 18), '#ff8a8a', { boil: 0, alpha: .7 }); sticker('СТЫДНО 😳', 540, 360, { size: 96, bg: RED, sc: pop12(t, S(5, 1) + .1), font: 'Rubik', w: 900, rot: .03 }); sticker('МОЛЧИТ', 540, 520, { size: 70, bg: '#fff', fill: INK, sc: pop12(t, S(5, 1) + .6), rot: -.03 }); }
}
function s6(t, t0) {
  if (t < 26.45) { deco(t); cam(540, 960, 1.03, t); conman(540, 1680, 1.0, t, { look: [0, 0], mouth: { o: 0, sm: .9 } }); sticker('ЧЕРЕЗ МЕСЯЦ', 540, 360, { size: 90, bg: GOLD, fill: DECO, sc: pop12(t, t0 + .1), rot: -.03 }); sticker('ОН ВЕРНУЛСЯ', 540, 510, { size: 66, bg: '#fff', fill: INK, sc: pop12(t, t0 + 1), rot: .03 }); }
  else if (t < S(6, 1) - .05) { screenRect(SKY); rays(540, 1500, 18, ['#f7e2b8', SKY], t * .3); cam(540, 960, 1.03, t); tower(540, 1560, 1.0); reset(); fillOnly(rect(-50, 1560, 1200, 400), '#c9a46c', { boil: 0 }); sticker('ПЫТАЕТСЯ СНОВА', 540, 360, { size: 90, bg: RED, sc: pop12(t, 26.5), rot: -.04 }); sticker('ПРОДАЁТСЯ', 760, 1050, { size: 50, bg: '#fff', fill: INK, sc: pop12(t, 27), rot: .12 }); }
  else { screenRect('#e9dcc0'); cam(540, 960, 1.03, t, 3); reset(); fillOnly(rect(-50, 1350, 1200, 600), '#2f6f9a', { boil: 0 }); for (let i = 0; i < 10; i++) { const x = (i * 130 + t * 40) % 1200 - 60; stroke(spline([[x, 1400], [x + 30, 1390], [x + 60, 1400]], false), 4, { line: '#cfe3ea' }); } const k = ss(clamp((t - S(6, 1)) / 3)); reset(); translate(lerp(560, 900, k), 1330); shape([[-200, -40], [200, -40], [150, 40], [-170, 40]], { fill: '#333', lw: 6 }); shape(rr(-60, -160, 120, 120, 10), { fill: CREAM, lw: 5 }); stroke([[0, -160], [0, -240]], 10, { line: RED }); reset(); fillOnly(rect(-50, 1330, 420, 700), '#8a6a4a', { boil: 0 }); stroke([[-50, 1330], [370, 1330]], 6); dealer(170, 1340, .55, t, BLUE, { look: [1, 0], mouth: { o: .5, sm: -.3 } }); T('🚨', 170, 840, { size: 90, font: 'Rubik', w: 900, fill: INK, lw: 0 }); sticker('УЗНАЛА ПОЛИЦИЯ', 540, 360, { size: 80, bg: BLUE, sc: pop12(t, S(6, 1) + .1), rot: -.03 }); if (t > S(6, 1) + 1.6) sticker('БЕГСТВО В АМЕРИКУ', 540, 510, { size: 66, bg: GOLD, fill: DECO, sc: pop12(t, S(6, 1) + 1.6), rot: .03 }); }
}
function s7(t, t0) {
  deco(t, '#20222b', '#2a2d38'); cam(540, 960, 1.02, t);
  reset(); translate(540, 1300); rotate(.06 * Math.sin(t * 14) * (t < S(7, 2) ? 1 : 0)); shape(rr(-170, -300, 340, 600, 44), { fill: '#111', lw: 8 }); shape(rr(-140, -250, 280, 470, 20), { fill: '#2f8f8a', lw: 4 }); reset();
  T('📞 «ИЗ БАНКА»', 540, 1240, { size: 44, font: 'Rubik', w: 900, fill: '#fff', lw: 0 });
  sticker('ТЕБЯ ПЫТАЛИСЬ РАЗВЕСТИ?', 540, 300, { size: 64, bg: '#fff', fill: INK, sc: pop12(t, t0 + .05), rot: -.03 });
  if (t > S(7, 1)) sticker('МЕНЯ — ПО ТЕЛЕФОНУ 😅', 540, 450, { size: 54, bg: GOLD, fill: DECO, sc: pop12(t, S(7, 1)), font: 'Rubik', w: 900, rot: .02 });
  if (t > S(7, 2)) sticker('💬 А ТЕБЯ? ПИШИ В КОММЕНТАРИЯХ', 540, 590, { size: 44, bg: RED, sc: pop12(t, S(7, 2)), font: 'Rubik', w: 900, rot: -.02 });
}
window.DUR = Math.min(TOTAL, 39.9);
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const F = [s1, s2, s3, s4, s5, s6, s7]; let k = 1; while (k < 7 && t >= B(k + 1) - .1) k++;
  F[k - 1](t, B(k) - .1); reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
