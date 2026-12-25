// Ghost ship of 1872 (abandoned brigantine): moonlit-noir sea toon on lemo-opuscar. Generic characters, no likeness.
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { coder } from './chars.js';
import { q, pop12, cam, T, sticker, tag, subs, rays, counter, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j];
const NIGHT = '#132a3a', NIGHT2 = '#0c1d29', SEA = '#1f4a5c', SEA2 = '#163a4a', FOAM = '#a9d6dc', MOON = '#f3ecc8', AMB = '#ffb547', WOOD = '#7a4f2e', WOOD2 = '#5a3a22', SAIL = '#efe6cf', RED = '#d8402e', CREAM = '#f4ead5', TEAL = '#2fa7b8';

function sky(t, c = NIGHT) { screenRect(c); reset(); fillOnly(ell(820, 300, 90, 90), MOON, { boil: 0 }); for (let i = 0; i < 26; i++) dot(hash(i) * 1080, hash(i + 7) * 700, 3 + hash(i + 2) * 3); }
function sea(t, y = 1250, c = SEA) { reset(); fillOnly(rect(-60, y, 1200, 900), c, { boil: 0 }); for (let r = 0; r < 6; r++) for (let i = 0; i < 7; i++) { const x = ((i * 190 + r * 80 + t * (20 + r * 8)) % 1300) - 100, yy = y + 30 + r * 90; stroke(spline([[x, yy], [x + 40, yy - 12], [x + 80, yy]], false), 5, { line: r % 2 ? FOAM : '#6fa9b3' }); } }
function ship(x, y, s, t, o = {}) { // side view brigantine
  const bob = Math.sin(t * 1.3) * 10 * s, rot = Math.sin(t * 1.1) * .03; reset(); translate(x, y + bob); rotate(rot); scale(s, s);
  shape([[-300, -40], [300, -40], [240, 70], [-250, 70]], { fill: WOOD, lw: 7 }); stroke([[-290, -10], [285, -10]], 5, { line: WOOD2 });
  for (const mx of [-110, 120]) { stroke([[mx, -40], [mx, -470]], 12, { line: WOOD2 }); }
  const torn = o.torn ?? 1;
  shape([[-200, -430], [-20, -430], [-30, -250], [-190, -250]], { fill: SAIL, lw: 6 }); shape([[-190, -230], [-30, -230], [-40, -90], [-180, -90]], { fill: SAIL, lw: 6 });
  shape([[30, -440], [210, -440], [200 - 30 * torn, -300], [40, -300]], { fill: SAIL, lw: 6 }); if (!o.furled) shape([[130, -260], [270, -110], [130, -110]], { fill: SAIL, lw: 6 });
  stroke([[300, -40], [400, -160]], 7, { line: WOOD2 }); stroke([[400, -160], [-110, -470]], 3); stroke([[-300, -40], [-110, -470]], 3);
  if (o.boat) { shape(rr(-80, -80, 160, 34, 16), { fill: '#a06a3a', lw: 5 }); }
  else if (o.davits !== false) { stroke([[-60, -40], [-60, -110], [-20, -110]], 6); stroke([[60, -40], [60, -110], [20, -110]], 6); }
  reset();
}
function sailor(x, y, s, t, o = {}) { coder({ x, y, s, face: 1, hood: o.coat || '#2c4a7a', hoodS: '#1d3357', hair: o.hair || '#2a1d14', skin: o.skin || '#e8c09a', glasses: !!o.glasses, tie: null, jean: '#2a2a3a', look: o.look || [0, 0], mouth: o.mouth || { o: 0, sm: .2 }, blink: blinkAt(t + (o.ph || 0)) }); if (o.cap !== false) { const top = y - 452 * s - 112 * s; reset(); shape(rr(x - 90 * s, top - 26 * s, 180 * s, 60 * s, 24 * s), { fill: o.capC || '#1d2a44', lw: 6 }); shape(rr(x - 110 * s, top + 22 * s, 220 * s, 18 * s, 8 * s), { fill: '#111', lw: 4 }); } }
function lantern(x, y, s, t) { reset(); fillOnly(ell(x, y, 160 * s, 160 * s), AMB, { boil: 0, alpha: .18 + .04 * Math.sin(t * 7) }); stroke([[x, y - 70 * s], [x, y - 110 * s]], 5); shape(rr(x - 30 * s, y - 70 * s, 60 * s, 100 * s, 12 * s), { fill: AMB, lw: 6 }); }
function barrel(x, y, s, empty, t) { reset(); shape(rr(x - 50 * s, y - 70 * s, 100 * s, 140 * s, 40 * s), { fill: empty ? '#9b7a5a' : WOOD, lw: 6 }); for (const dy of [-40, 40]) stroke([[x - 50 * s, y + dy * s], [x + 50 * s, y + dy * s]], 5, { line: '#3a2a1a' }); if (empty) { stroke([[x - 10 * s, y - 70 * s], [x + 6 * s, y - 20 * s], [x - 8 * s, y + 20 * s]], 4, { line: '#222' }); for (let i = 0; i < 3; i++) { const ph = (t * .6 + i / 3) % 1; fillOnly(ell(x + Math.sin(ph * 6 + i) * 20 * s, y - 90 * s - ph * 140 * s, (16 + ph * 26) * s, (10 + ph * 14) * s), '#cfe9c4', { boil: 0, alpha: .5 * (1 - ph) }); } } }
function room(c1 = '#3b2a1e', c2 = '#2a1d14') { screenRect(c1); reset(); for (let i = 0; i < 9; i++) stroke([[i * 130, 0], [i * 130, 1920]], 4, { line: c2 }); fillOnly(rect(-50, 1400, 1200, 600), c2, { boil: 0 }); }

function s1(t, t0) {
  if (t < S(1, 1) - .05) { sky(t); cam(540, 960, 1.02 + .01 * t, t); sea(t, 1250); ship(540, 1240, 1.05, t); T('КОРАБЛЬ ПЛЫВЁТ', 540, 470, { size: 108, font: 'Russo', w: 400, fill: MOON, lw: 0 }); T('А НА БОРТУ НИ ДУШИ', 540, 610, { size: 82, font: 'Russo', w: 400, fill: AMB, lw: 12, sc: 1 + .03 * Math.sin(q(t) * 5) }); }
  else if (t < S(1, 2) - .05) { sky(t); cam(540, 900, 1.6, t); sea(t, 1500); ship(540, 1640, 1.6, t); sticker('ПАРУСА НА МЕСТЕ', 540, 330, { size: 74, bg: TEAL, sc: pop12(t, S(1, 1)), rot: -.03 }); }
  else { screenRect('#20384a'); cam(540, 960, 1.04, t); reset(); fillOnly(rect(-50, 1150, 1200, 800), WOOD, { boil: 0 }); for (let i = 0; i < 8; i++) stroke([[-50, 1150 + i * 90], [1150, 1150 + i * 90]], 4, { line: WOOD2 }); stroke([[200, 1150], [200, 300]], 16, { line: WOOD2 }); lantern(760, 900, 1, t); for (let i = 0; i < 3; i++) { const ph = (t * .3 + i / 3) % 1; fillOnly(ell(100 + ph * 900, 1050 - i * 60, 220, 40), '#9fb6c2', { boil: 0, alpha: .25 }); } sticker('ЛЮДЕЙ — НЕТ', 540, 400, { size: 96, bg: RED, sc: pop12(t, S(1, 2)), rot: .03 }); }
}
function s2(t, t0) {
  if (t < S(2, 1) - .05) { sky(t, '#1b3446'); cam(540, 960, 1.0, t); sea(t, 1250); ship(760, 1230, .7, t, {}); ship(220 + (t - t0) * 25, 1280, .55, t + 2, { davits: false }); T('ДЕКАБРЬ', 540, 520, { size: 120, font: 'Russo', w: 400, fill: MOON, lw: 0, sc: pop12(t, t0 + .1) }); tag('1872 ГОД', t, t0 + .05, 60, 160, AMB); }
  else { sky(t); cam(540, 960, 1.05, t); reset(); fillOnly(rect(250, 700, 700, 1300), WOOD, { boil: 0 }); stroke([[250, 700], [950, 700]], 8); for (let i = 0; i < 9; i++) { stroke([[150, 820 + i * 120], [230, 820 + i * 120]], 6, { line: '#c9a46c' }); } stroke([[150, 760], [150, 1920]], 6, { line: '#c9a46c' }); stroke([[230, 760], [230, 1920]], 6, { line: '#c9a46c' }); const k = ss(clamp((t - S(2, 1)) / 2)); sailor(190, lerp(1600, 1380, k), .55, t, { look: [1, -1] }); sailor(560, 1480, .7, t, { look: [-1, 0], coat: '#5a3a5a', mouth: { o: .4, sm: -.2 }, ph: 1 }); sticker('ПОДНИМАЮТСЯ НА БОРТ', 540, 400, { size: 62, bg: TEAL, sc: pop12(t, S(2, 1)), rot: -.03 }); }
}
function s3(t, t0) {
  if (t < S(3, 1) - .05) { room(); cam(540, 960, 1.04, t); lantern(540, 500, 1, t); reset(); shape(rr(140, 1120, 800, 60, 14), { fill: WOOD, lw: 7 }); stroke([[220, 1180], [220, 1420]], 14, { line: WOOD2 }); stroke([[860, 1180], [860, 1420]], 14, { line: WOOD2 }); shape(ell(360, 1100, 110, 30), { fill: '#eee', lw: 5 }); shape(ell(360, 1085, 60, 22), { fill: '#c98a4a', lw: 4 }); shape(rr(620, 960, 110, 150, 30), { fill: '#7fa6b8', lw: 6 }); shape(rr(780, 1010, 70, 100, 16), { fill: '#d9c9a0', lw: 5 }); sticker('ЕДА И ВОДА — НА МЕСТЕ', 540, 330, { size: 62, bg: AMB, fill: INK, sc: pop12(t, t0 + .1), rot: -.03 }); }
  else if (t < S(3, 2) - .05) { room('#33261c'); cam(540, 960, 1.05, t); lantern(860, 520, .8, t); reset(); shape(rr(160, 1150, 380, 250, 20), { fill: WOOD, lw: 7 }); shape(rr(140, 1100, 420, 80, 20), { fill: WOOD2, lw: 7 }); shape(rr(620, 1200, 300, 200, 20), { fill: '#6b4a6a', lw: 6 }); stroke([[700, 900], [700, 1120]], 6); shape([[620, 1120], [700, 900], [780, 1120]], { fill: '#2c4a7a', lw: 6 }); shape(rr(250, 1020, 200, 60, 10), { fill: '#c94a3a', lw: 5 }); sticker('ВЕЩИ — НА МЕСТЕ', 540, 330, { size: 72, bg: TEAL, sc: pop12(t, S(3, 1)), rot: .03 }); }
  else { sky(t); cam(540, 900, 1.5, t); sea(t, 1500); ship(540, 1640, 1.6, t, { davits: true }); reset(); stroke(spline([[480, 1440], [500, 1560], [520, 1500]], false), 4, { line: '#d9c9a0' }); sticker('НЕТ ШЛЮПКИ', 540, 330, { size: 96, bg: RED, sc: pop12(t, S(3, 2)), rot: -.03 }); }
}
function s4(t, t0) {
  screenRect(NIGHT2); cam(540, 960, 1.0, t); reset(); fillOnly(ell(540, 1250, 620, 200), '#1b3446', { boil: 0 });
  const n = Math.min(10, Math.floor(clamp((t - t0) / 3.5) * 10) + 1);
  for (let i = 0; i < n; i++) { const big = i < 3, x = big ? 300 + i * 240 : 120 + (i - 3) * 140, y = big ? 1060 : 1350, sc = big ? (i === 2 ? .55 : .85) : .7, a = .55 + .3 * Math.sin(t * 2 + i); reset(); fillOnly(ell(x, y - 170 * sc, 52 * sc, 52 * sc), '#cfe3ea', { boil: 0, alpha: a }); fillOnly(rr(x - 60 * sc, y - 110 * sc, 120 * sc, 200 * sc, 40 * sc), '#cfe3ea', { boil: 0, alpha: a }); }
  const v = counter(t, t0 + .1, t0 + 3.4, 10, x => String(Math.max(1, Math.round(x)))); T(v, 540, 560, { size: 220, font: 'Russo', w: 400, fill: MOON, lw: 16 }); sticker('ПРОПАЛИ', 540, 330, { size: 80, bg: RED, sc: pop12(t, t0 + .1), rot: -.03 });
  if (t > S(4, 0) + 2.4) sticker('КАПИТАН · ЖЕНА · ДОЧЬ · 7 МАТРОСОВ', 540, 1620, { size: 40, bg: '#fff', fill: INK, sc: pop12(t, S(4, 0) + 2.4), font: 'Rubik', w: 900, rot: .02 });
}
function s5(t, t0) {
  room('#2b2018'); cam(540, 960, 1.04 + .02 * (t - t0), t); lantern(860, 450, .8, t);
  reset(); shape([[140, 820], [540, 860], [540, 1460], [140, 1420]], { fill: CREAM, lw: 7 }); shape([[540, 860], [940, 820], [940, 1420], [540, 1460]], { fill: '#efe3c6', lw: 7 });
  for (let i = 0; i < 9; i++) { stroke([[190, 920 + i * 52], [500, 950 + i * 52]], 4, { line: '#7a6a5a' }); if (i < 3) stroke([[580, 950 + i * 52], [880, 920 + i * 52]], 4, { line: '#7a6a5a' }); }
  T('ПОСЛЕДНЯЯ ЗАПИСЬ', 740, 1220, { size: 34, font: 'Rubik', w: 900, fill: RED, lw: 0 });
  const v = counter(t, t0 + .3, t0 + 2.6, 10, x => '−' + Math.round(x) + ' ДНЕЙ'); T(v, 540, 500, { size: 120, font: 'Russo', w: 400, fill: AMB, lw: 14 });
}
function s6(t, t0) {
  if (t < 32.69 - .05) { screenRect('#3a2c3e'); cam(540, 960, 1.04, t); lantern(200, 600, .8, t); sailor(540, 1600, .9, t, { cap: false, coat: '#3e5a3a', hair: '#6a4a2a', look: [0, 1], mouth: { o: 0, sm: .5 } }); reset(); shape(rr(100, 1420, 880, 70, 14), { fill: WOOD, lw: 7 }); stroke([[200, 1490], [200, 1620]], 14, { line: WOOD2 }); stroke([[880, 1490], [880, 1620]], 14, { line: WOOD2 }); shape([[640, 1420], [820, 1420], [840, 1370], [660, 1370]], { fill: CREAM, lw: 5 }); stroke([[760, 1380], [840 + 10 * Math.sin(t * 9), 1240]], 6, { line: '#ddd' }); T('1884', 540, 420, { size: 150, font: 'Russo', w: 400, fill: MOON, lw: 14, sc: pop12(t, t0 + .1) }); if (t > 31.03) sticker('БУДУЩИЙ АВТОР ШЕРЛОКА ХОЛМСА', 540, 580, { size: 46, bg: AMB, fill: INK, sc: pop12(t, 31.03), font: 'Rubik', w: 900, rot: -.02 }); }
  else { screenRect(CREAM); cam(540, 960, 1.02, t); reset(); shape(rr(260, 700, 560, 760, 20), { fill: '#7a2e2e', lw: 8 }); shape(rr(300, 740, 480, 680, 14), { fill: '#8f3a3a', lw: 4 }); T('РАССКАЗ', 540, 960, { size: 70, font: 'Russo', w: 400, fill: '#f3d9a0', lw: 0 }); if (t > 33.0) sticker('ВЫДУМКИ', 560, 1220, { size: 90, bg: RED, sc: pop12(t, 33.0), rot: -.18 }); if (t > 33.77) sticker('ДО СИХ ПОР ПРИНИМАЮТ ЗА ПРАВДУ', 540, 400, { size: 46, bg: INK, sc: pop12(t, 33.77), font: 'Rubik', w: 900, rot: .02 }); }
}
function s7(t, t0) {
  room('#1e1712', '#140f0b'); cam(540, 960, 1.03, t);
  if (t < S(7, 1) - .05) { lantern(540, 700, 1.2, t); for (let i = 0; i < 5; i++) barrel(150 + i * 195, 1300, 1.3, false, t); sticker('ОДНА НАСТОЯЩАЯ ЗАЦЕПКА', 540, 330, { size: 58, bg: AMB, fill: INK, sc: pop12(t, t0 + .1), rot: -.03 }); }
  else if (t < S(7, 2) - .05) { lantern(860, 520, .9, t); for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) barrel(150 + i * 195, 1050 + r * 260, 1.2, false, t); sticker('СПИРТ', 540, 400, { size: 130, bg: TEAL, sc: pop12(t, S(7, 1)), rot: .03 }); }
  else { lantern(860, 520, .9, t); let e = 0; for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) { const emp = (r * 5 + i) !== 4 && t > S(7, 2) + .2 + (r * 5 + i) * .12; barrel(150 + i * 195, 1050 + r * 260, 1.2, emp, t); } T('9', 540, 560, { size: 240, font: 'Russo', w: 400, fill: RED, lw: 16, sc: pop12(t, S(7, 2) + .2) }); sticker('БОЧЕК ПУСТЫ', 540, 740, { size: 70, bg: '#fff', fill: INK, sc: pop12(t, S(7, 2) + .5), rot: -.02 }); }
}
function s8(t, t0) {
  screenRect('#e9f1f2'); cam(540, 960, 1.03, t); reset(); fillOnly(rect(-50, 1400, 1200, 600), '#c9d6d8', { boil: 0 }); stroke([[-50, 1400], [1150, 1400]], 6);
  if (t < 46.92 - .05) { sailor(540, 1760, 1.0, t, { cap: false, coat: '#f4f4f4', hair: '#3a2a1c', glasses: true, look: [0, 0], mouth: { o: 0, sm: .5 } }); T('2006', 540, 380, { size: 160, font: 'Russo', w: 400, fill: TEAL, lw: 14, sc: pop12(t, t0 + .1) }); sticker('ХИМИК · ЛОНДОН', 540, 540, { size: 60, bg: INK, sc: pop12(t, t0 + .4), rot: -.03 }); }
  else { reset(); shape(rect(140, 900, 800, 480), { fill: 'rgba(180,220,230,0.35)', lw: 8 }); for (let i = 0; i < 6; i++) shape(rect(200 + i * 120, 1240, 90, 90), { fill: CREAM, lw: 5 }); const k = clamp((t - 46.92 - 1.4) / .6); stroke([[940, 1300], [1020, 1300]], 6); fillOnly(ell(1030, 1290, 18 + 10 * Math.sin(t * 20), 26), AMB, { boil: 0 }); sticker('КОПИЯ ТРЮМА', 540, 380, { size: 76, bg: TEAL, sc: pop12(t, 46.92), rot: .03 }); sticker('ПОДЖИГАЕТ ГАЗ', 540, 530, { size: 60, bg: AMB, fill: INK, sc: pop12(t, 46.92 + 1), rot: -.03 }); }
}
function s9(t, t0) {
  screenRect('#e9f1f2'); cam(540, 960, t < S(9, 1) ? 1.06 : 1.02, t, t < S(9, 1) ? 6 : 0); reset(); fillOnly(rect(-50, 1400, 1200, 600), '#c9d6d8', { boil: 0 });
  reset(); shape(rect(140, 900, 800, 480), { fill: 'rgba(180,220,230,0.35)', lw: 8 }); for (let i = 0; i < 6; i++) shape(rect(200 + i * 120, 1240, 90, 90), { fill: CREAM, lw: 5 });
  if (t < S(9, 1) - .05) { const k = clamp((t - t0) / 1.2); reset(); for (let i = 0; i < 7; i++) { const x = 160 + k * 760 - i * 40, h = 300 + 80 * Math.sin(t * 14 + i); fillOnly(ell(x, 1150, 70, h / 2), i % 2 ? AMB : '#ff7a3d', { boil: 0, alpha: .85 }); } fillOnly(rect(140, 900, Math.max(0, k * 760 - 220), 480), '#bfe3ff', { boil: 0, alpha: .45 }); sticker('СТЕНА ОГНЯ', 540, 380, { size: 90, bg: RED, sc: pop12(t, t0 + .1), rot: -.03 }); sticker('…НО ХОЛОДНОГО', 540, 540, { size: 66, bg: TEAL, sc: pop12(t, t0 + 1.7), rot: .03 }); }
  else { sticker('НИ КОПОТИ', 540, 380, { size: 90, bg: INK, sc: pop12(t, S(9, 1)), rot: -.03 }); sticker('НИ ГАРИ', 540, 540, { size: 90, bg: TEAL, sc: pop12(t, S(9, 1) + 1), rot: .03 }); reset(); for (let i = 0; i < 6; i++) { const x = 245 + i * 120; stroke([[x - 20, 1210], [x - 4, 1226], [x + 22, 1196]], 8, { line: '#2f9a5a' }); } }
}
function s10(t, t0) {
  if (t < S(10, 1) - .05) { sky(t); cam(540, 960, 1.03, t); sea(t, 1250); ship(820 + (t - t0) * 10, 1220, .6, t); const k = ss(clamp((t - t0) / 3.2)); reset(); translate(lerp(560, 180, k), 1420); shape([[-130, -30], [130, -30], [100, 30], [-110, 30]], { fill: '#a06a3a', lw: 6 }); for (let i = 0; i < 6; i++) fillOnly(ell(-90 + i * 36, -60, 14, 22), '#cfe3ea', { boil: 0, alpha: .7 }); reset(); stroke(spline([[lerp(560, 180, k) + 130, 1400], [600, 1380 + 30 * k], [760, 1250]], false), 4, { line: '#d9c9a0' }); sticker('ВОЗМОЖНО: ИСПУГАЛИСЬ ВЗРЫВА', 540, 400, { size: 50, bg: AMB, fill: INK, sc: pop12(t, t0 + .1), font: 'Rubik', w: 900, rot: -.02 }); }
  else if (t < S(10, 2) - .05) { sky(t); cam(540, 960, 1.1, t); sea(t, 1300); ship(540, 1290, .95, t); sticker('КОРАБЛЬ ЦЕЛ', 540, 400, { size: 90, bg: TEAL, sc: pop12(t, S(10, 1)), rot: .03 }); }
  else { sky(t, '#0a1620'); cam(540, 960, 1.0, t); sea(t, 1300, SEA2); for (let i = 0; i < 4; i++) { const ph = (t * .2 + i / 4) % 1; reset(); fillOnly(ell(-200 + ph * 1500, 1200 + i * 50, 380, 70), '#9fb6c2', { boil: 0, alpha: .3 }); } sticker('ЛЮДЕЙ НЕ НАШЛИ', 540, 520, { size: 90, bg: RED, sc: pop12(t, S(10, 2)), rot: -.02 }); T('НИКОГДА', 540, 720, { size: 110, font: 'Russo', w: 400, fill: MOON, lw: 0 }); }
}
function s11(t, t0) {
  sky(t); cam(540, 960, 1.02, t); sea(t, 1350); ship(540, 1340, .75, t);
  sticker('ЧТО ТАМ СЛУЧИЛОСЬ?', 540, 300, { size: 78, bg: '#fff', fill: INK, sc: pop12(t, t0 + .05), rot: -.03 });
  if (t > S(11, 1)) sticker('Я ВЕРЮ В ВЕРСИЮ СО СПИРТОМ', 540, 460, { size: 50, bg: AMB, fill: INK, sc: pop12(t, S(11, 1)), font: 'Rubik', w: 900, rot: .02 });
  if (t > S(11, 2)) sticker('💬 А ТЫ? ПИШИ В КОММЕНТАРИЯХ', 540, 600, { size: 46, bg: TEAL, sc: pop12(t, S(11, 2)), font: 'Rubik', w: 900, rot: -.02 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const F = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11]; let k = 1; while (k < 11 && t >= B(k + 1) - .1) k++;
  F[k - 1](t, B(k) - .1); reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
