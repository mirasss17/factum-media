// "Whole town lives in one building" (Whittier, Alaska — Begich Towers) — toon (lemo-opuscar engine), winter-night palette
import { clamp, lerp, ss, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { coder } from './chars.js';
import { q, pop12, cam, T, sticker, tag, subs, rays, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S2 = k => SH['b' + k][1];
const NIGHT = '#1c2a4a', NIGHT2 = '#2a3c64', SNOW = '#f2f6fb', WIN = '#ffd66b', TOWER = '#d9d3c4', TOWERS = '#bdb5a3', RED = '#d8402f', MINT = '#7fd1c1';

function snowfall(t, n = 40, wind = 40) { for (let i = 0; i < n; i++) { const ph = (t * (.12 + hash(i) * .1) + hash(i * 3)) % 1; const x = ((hash(i * 7) * 1180 + ph * wind * 6) % 1180) - 50, y = -40 + ph * 2000; reset(); dot(x, y, 5 + hash(i * 5) * 6, '#ffffff'); } }
function mountains(y0 = 1300) {
  reset(); fillOnly(spline([[-200, y0], [80, 820], [260, 1000], [430, 700], [640, 980], [860, 760], [1100, 960], [1300, y0]], true, 4), '#4a5f8a', { boil: 0 });
  fillOnly(spline([[0, 900], [80, 820], [160, 900], [120, 880]], true, 4), SNOW, { boil: 0 }); fillOnly(spline([[360, 790], [430, 700], [500, 790], [440, 770]], true, 4), SNOW, { boil: 0 }); fillOnly(spline([[790, 850], [860, 760], [930, 850], [870, 830]], true, 4), SNOW, { boil: 0 });
}
function ground(y0 = 1480) { reset(); fillOnly(rect(-100, y0, 1300, 700), SNOW, { boil: 0 }); stroke([[-100, y0], [1200, y0]], 6); }
// the 14-storey slab: x = center, y = ground, w/h px; lit = 0..1 fraction of windows on
function tower(x, y, w, h, t, { lit = 1, faces = 0 } = {}) {
  reset(); shape(rect(x - w / 2, y - h, w, h), { fill: TOWER, lw: 7, shade: () => fillOnly(rect(x + w * .25, y - h, w * .25, h), TOWERS, { boil: .2 }) });
  shape(rect(x - w / 2 - 10, y - h - 20, w + 20, 24), { fill: TOWERS, lw: 6 });
  const fl = 14, cols = 6, fh = (h - 40) / fl, cw = w / cols;
  for (let f = 0; f < fl; f++) for (let c = 0; c < cols; c++) {
    const idx = f * cols + c, on = hash(idx * 1.7) < lit;
    const wx = x - w / 2 + c * cw + cw * .2, wy = y - h + 20 + f * fh + fh * .22;
    reset(); shape(rect(wx, wy, cw * .6, fh * .56), { fill: on ? WIN : '#5a6a8a', lw: Math.max(2, w / 140) });
    if (faces && on && hash(idx * 3.1) < faces) { const cx = wx + cw * .3, cy = wy + fh * .34; dot(cx, cy, Math.min(cw, fh) * .16, '#e8b48a'); }
  }
}
function car(x, y, s, col = RED) { reset(); translate(x, y); scale(s); shape(rr(-150, -120, 300, 80, 24), { fill: col, lw: 6 }); shape(rr(-90, -180, 170, 70, 26), { fill: col, lw: 6 }); shape(rr(-74, -168, 64, 48, 10), { fill: '#bfe6ff', lw: 4 }); shape(rr(0, -168, 64, 48, 10), { fill: '#bfe6ff', lw: 4 }); reset(); for (const wx of [-90, 90]) { reset(); shape(ell(x + wx * s, y - 38 * s, 40 * s, 40 * s), { fill: '#222', lw: 6 }); dot(x + wx * s, y - 38 * s, 12 * s, '#bbb'); } }
function train(x, y, s) { reset(); translate(x, y); scale(s); shape(rr(-360, -260, 720, 220, 30), { fill: '#2f6ab0', lw: 7 }); shape(rect(-360, -120, 720, 30), { fill: WIN, lw: 5 }); for (let i = 0; i < 5; i++) shape(rr(-320 + i * 130, -230, 90, 80, 12), { fill: '#bfe6ff', lw: 4 }); shape(ell(330, -200, 22, 22), { fill: WIN, lw: 5 }); reset(); for (const wx of [-250, -120, 120, 250]) { reset(); shape(ell(x + wx * s, y - 30 * s, 32 * s, 32 * s), { fill: '#222', lw: 5 }); } }
function person(x, y, s, t, o = {}) { coder({ x, y, s, face: 1, hood: '#d8402f', hoodS: '#b8342a', hair: '#3a2a1c', glasses: false, tie: null, look: [0, 0], mouth: { o: 0, sm: .5 }, blink: blinkAt(t + x * .01), ...o }); }
function beanie(x, y, s, col = '#2f6ab0') { const hx = x, hy = y - 452 * s - 90 * s; reset(); shape(spline([[hx - 105 * s, hy + 40 * s], [hx - 90 * s, hy - 50 * s], [hx, hy - 80 * s], [hx + 90 * s, hy - 50 * s], [hx + 105 * s, hy + 40 * s]]), { fill: col, lw: 6 }); shape(ell(hx, hy - 86 * s, 22 * s, 22 * s), { fill: SNOW, lw: 5 }); }

// ---------- scenes ----------
function sHook(t) {
  screenRect(NIGHT); cam(540, 960, 1 + .02 * t, t);
  mountains(); ground(1500);
  tower(540, 1500, 420, 860, t, { lit: .85 });
  snowfall(t, 50);
  T('ЦЕЛЫЙ ГОРОД', 540, 210, { size: 120, font: 'Russo', w: 400, fill: WIN, lw: 18 });
  T('В ОДНОМ ДОМЕ', 540, 350, { size: 116, font: 'Russo', w: 400, fill: '#fff', lw: 18 });
}
function sTown(t, t0) {
  const b = S2(2);
  screenRect(NIGHT); cam(540, 960, 1.02 + .02 * (t - t0), t);
  mountains(); ground(1500);
  const lit = t < b ? .5 : lerp(.5, 1, ss(clamp((t - b) / 2)));
  tower(540, 1500, 420, 860, t, { lit, faces: t < b ? 0 : .5 });
  snowfall(t, 40);
  tag('УИТТИЕР · АЛЯСКА', t, t0 + .05, 60, 130, MINT);
  if (t > b - .05) { sticker('≈200 ЖИТЕЛЕЙ', 300, 300, { size: 64, bg: RED, sc: pop12(t, b), rot: -.05 }); sticker('14 ЭТАЖЕЙ', 790, 420, { size: 64, bg: '#fff', fill: INK, sc: pop12(t, b + .7), rot: .05 }); }
}
function room(x, y, w, h, label, icon, sc) {
  if (sc <= 0) return;
  reset(); translate(x, y); scale(sc); shape(rect(-w / 2, -h / 2, w, h), { fill: '#fff4dc', lw: 7 }); shape(rect(-w / 2, h / 2 - 22, w, 22), { fill: '#c9a878', lw: 5 }); reset();
  T(icon, x - w * .25 * sc, y + 4 * sc, { size: 96 * sc, font: 'Rubik', w: 400, lw: 0 });
  T(label, x + w * .16 * sc, y + 4 * sc, { size: 62 * sc, font: 'Russo', w: 400, fill: INK, lw: 0 });
}
function sInside(t, t0) {
  const b = S2(3);
  if (t < b - .05) {
    screenRect(NIGHT2); cam(540, 960, 1, t);
    reset(); shape(rect(150, 300, 780, 1260), { fill: TOWER, lw: 8 });
    const R = [['ПОЧТА', '📮'], ['МАГАЗИН', '🛒'], ['ПОЛИЦИЯ', '🚓'], ['ЦЕРКОВЬ', '⛪']];
    R.forEach(([l, ic], i) => room(540, 470 + i * 290, 700, 240, l, ic, pop12(t, t0 + .15 + i * .45)));
    sticker('ВСЁ В ОДНОМ ДОМЕ', 540, 210, { size: 64, bg: RED, sc: pop12(t, t0 + .05), rot: -.03 });
  } else {
    screenRect('#3a2c24'); cam(540, 960, 1.04, t);
    // cozy apartment: window with blizzard
    reset(); shape(rect(560, 360, 420, 520), { fill: '#24365e', lw: 8 }); push(); reset(); pop();
    for (let i = 0; i < 26; i++) { const ph = (t * .9 + hash(i)) % 1; reset(); dot(580 + hash(i * 3) * 380 + ph * 60, 370 + ph * 500, 6, '#fff'); }
    reset(); stroke([[770, 360], [770, 880]], 8); stroke([[560, 620], [980, 620]], 8);
    reset(); fillOnly(rect(-100, 1480, 1300, 700), '#8a5a3a', { boil: 0 }); stroke([[-100, 1480], [1200, 1480]], 6);
    reset(); shape(rr(80, 1180, 420, 300, 40), { fill: '#7a8fb0', lw: 7 }); // sofa
    person(330, 1610, 1.15, t, { hood: '#7fd1c1', hoodS: '#62b3a3', jean: '#6a7fa8', look: [1, -.3], mouth: { o: 0, sm: .9 }, lid: .35, armR: { h: [60, 10], bend: 60 } });
    reset(); shape(rr(430, 1150, 70, 90, 12), { fill: WIN, lw: 6 }); // mug
    for (let i = 0; i < 3; i++) { const ph = (t * .7 + i * .33) % 1; reset(); stroke(spline([[450 + i * 14, 1130 - ph * 120], [462 + i * 14, 1100 - ph * 120], [450 + i * 14, 1070 - ph * 120]], false), 4, { line: '#fff' }); }
    sticker('НА УЛИЦУ НЕ НАДО', 540, 220, { size: 70, bg: '#fff', fill: INK, sc: pop12(t, b + .1), rot: .04 });
    T('❄', 770, 960, { size: 90, font: 'Rubik', w: 400, fill: '#bfe6ff', lw: 0 });
  }
}
function sSchool(t, t0) {
  screenRect('#1a1a26'); cam(540, 960, 1.02, t);
  // tunnel arch
  reset(); fillOnly(rect(-100, 500, 1300, 1100), '#4a4a5e', { boil: 0 }); shape(spline([[-60, 1500], [-60, 700], [540, 480], [1140, 700], [1140, 1500]], true, 6), { fill: '#6a6a80', lw: 8 });
  for (let i = 0; i < 5; i++) { const x = ((i * 300 - t * 160) % 1500 + 1500) % 1500 - 200; reset(); shape(ell(x, 640, 40, 16), { fill: WIN, lw: 4 }); }
  reset(); fillOnly(rect(-100, 1480, 1300, 700), '#8a8a9a', { boil: 0 }); stroke([[-100, 1480], [1200, 1480]], 6);
  const k = (t - t0) * 90;
  [[0, '#e8553a', '#2f6ab0'], [1, '#ffd34d', '#2a8a5a'], [2, '#7fd1c1', '#8a3a5a']].forEach(([i, hood, bag]) => {
    const x = 160 + i * 250 + k, bob = -Math.abs(Math.sin(q(t) * 12 + i)) * 10;
    person(x, 1610, .9, t, { hood, hoodS: hood, bob, look: [1, 0], mouth: { o: .2, sm: .8 }, jean: '#3a4a6a' });
    reset(); shape(rr(x - 130 * .9, 1610 - 380 * .9 + bob, 60 * .9, 140 * .9, 14), { fill: bag, lw: 5 });
  });
  reset(); shape(rr(760, 820, 260, 110, 16), { fill: '#2a8a5a', lw: 7 }); T('ШКОЛА →', 890, 878, { size: 52, font: 'Russo', w: 400, fill: '#fff', lw: 0 });
  sticker('ИЗ ДОМА — ПОД ЗЕМЛЁЙ', 540, 260, { size: 62, bg: '#fff', fill: INK, sc: pop12(t, t0 + .2), rot: -.04 });
}
function portal(x, y, open = 1) {
  reset(); shape(spline([[x - 330, y], [x - 330, y - 380], [x, y - 520], [x + 330, y - 380], [x + 330, y]], true, 6), { fill: '#8a8a9a', lw: 8 });
  shape(spline([[x - 240, y], [x - 240, y - 320], [x, y - 430], [x + 240, y - 320], [x + 240, y]], true, 6), { fill: '#0e0e16', lw: 7 });
  if (open < 1) { const h = 430 * (1 - open); reset(); shape(rect(x - 240, y - 430, 480, h), { fill: '#e8b630', lw: 7 }); for (let i = 0; i < 5; i++) stroke([[x - 240 + i * 100, y - 430], [x - 200 + i * 100, y - 430 + h]], 6); }
}
function sTunnel(t, t0) {
  screenRect(NIGHT); cam(540, 960, 1.02, t);
  mountains(1400); ground(1480);
  portal(540, 1480);
  // single lane road
  reset(); fillOnly([[300, 1480], [780, 1480], [1100, 2000], [-20, 2000]], '#5a5a6a', { boil: 0 }); stroke([[540, 1500], [540, 1560]], 8, { line: WIN }); stroke([[540, 1620], [540, 1700]], 8, { line: WIN });
  const ph = (t - t0) / (B(6) - t0);
  // traffic light
  reset(); shape(rect(880, 1100, 20, 380), { fill: '#333', lw: 5 }); shape(rr(840, 980, 100, 160, 18), { fill: '#222', lw: 6 }); dot(890, 1020, 26, ph < .55 ? RED : '#552222'); dot(890, 1095, 26, ph >= .55 ? '#4ad36a' : '#225533');
  if (ph < .55) { const k = ss(clamp(ph / .5)); train(lerp(540, 540, k), 1480, lerp(.25, 1.0, k)); }
  else { const k = ss(clamp((ph - .55) / .4)); car(540, 1480 + lerp(260, -40, k), lerp(1.4, .5, k)); }
  sticker('1 ТОННЕЛЬ · 1 ПОЛОСА', 540, 230, { size: 66, bg: RED, sc: pop12(t, t0 + .1), rot: -.03 });
  sticker('МАШИНЫ ⇄ ПОЕЗДА', 540, 380, { size: 60, bg: '#fff', fill: INK, sc: pop12(t, t0 + 1.2), rot: .03 });
}
function sNight(t, t0) {
  const b = S2(6);
  screenRect('#121a30'); cam(540, 960, 1.02, t);
  reset(); shape(ell(860, 300, 80, 80), { fill: '#fff6c8', lw: 6 }); shape(ell(890, 280, 70, 70), { fill: '#121a30', lw: 0, stroke: false });
  mountains(1400); ground(1480);
  const close = t < b ? ss(clamp((t - t0 - .3) / 1.2)) : 1;
  portal(540, 1480, 1 - close);
  snowfall(t, 40, 80);
  if (t < b - .05) { sticker('НОЧЬЮ — ЗАКРЫТО', 540, 520, { size: 72, bg: RED, sc: pop12(t, t0 + 1.0), rot: -.04 }); }
  else {
    car(380, 1660, 1.1, '#7a8fb0');
    // driver head in window, sad
    person(860, 1700, 1.1, t, { hood: '#d8402f', look: [-1, -.3], mouth: { o: .1, sm: -.7 }, lid: .4, brow: -.5, armL: { h: [-40, 160], bend: -20 }, armR: { h: [40, 160], bend: 20 } });
    beanie(860, 1700, 1.1);
    const pile = clamp((t - b) / 3); reset(); fillOnly(ell(380, 1530 - pile * 30, 160, 20 + pile * 30), SNOW, { boil: 0 });
    sticker('ЖДИ УТРА', 540, 520, { size: 86, bg: '#fff', fill: INK, sc: pop12(t, b + .1), rot: .04 });
  }
}
function sCTA(t, t0) {
  screenRect(MINT); rays(540, 1000, 18, ['#8edccd', MINT], t * .5); cam(540, 960, 1, t);
  tower(540, 1560, 360, 760, t, { lit: .9, faces: .6 });
  sticker('СМОГ БЫ ЖИТЬ', 540, 290, { size: 84, bg: '#fff', fill: INK, sc: pop12(t, t0 + .1), rot: -.04 });
  sticker('ПОД ОДНОЙ КРЫШЕЙ?', 540, 440, { size: 76, bg: RED, sc: pop12(t, t0 + .5), rot: .04 });
  if (t > t0 + 1.4) sticker('💬 ПИШИ В КОММЕНТАРИЯХ', 540, 600, { size: 46, bg: '#fff', fill: INK, sc: pop12(t, t0 + 1.4), font: 'Rubik', w: 900, rot: .02 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  if (t < B(2) - .1) sHook(t); else if (t < B(3) - .1) sTown(t, B(2) - .1); else if (t < B(4) - .1) sInside(t, B(3) - .1);
  else if (t < B(5) - .1) sSchool(t, B(4) - .1); else if (t < B(6) - .1) sTunnel(t, B(5) - .1); else if (t < B(7) - .1) sNight(t, B(6) - .1); else sCTA(t, B(7) - .1);
  reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
