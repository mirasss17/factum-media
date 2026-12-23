// "1904 Olympic marathon: the 'winner' rode 16 km in a car" — toon (lemo-opuscar engine), sepia newsreel-toon palette
// Real people are drawn as generic characters, no likeness.
import { clamp, lerp, ss, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { coder, sweat } from './chars.js';
import { q, pop12, cam, T, sticker, tag, subs, rays, confetti, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0];
const S2 = k => SH['b' + k][1];
const CREAM = '#f3e4c4', SAND = '#d9b77e', SKY = '#f7ecd2', RED = '#c8432f', GOLD = '#e8b630', NAVY = '#24304f';

// ---------- props ----------
function road(t, speed = 600, y0 = 1480) {
  screenRect(SKY);
  // far hills
  reset(); fillOnly(spline([[-200, 1180], [150, 1080], [420, 1150], [700, 1060], [1000, 1140], [1300, 1090], [1300, 1500], [-200, 1500]]), '#e6cf9f', { boil: 0 });
  // trees scroll slow
  for (let i = 0; i < 6; i++) { const x = ((i * 260 - t * speed * .35) % 1560 + 1560) % 1560 - 240; reset(); shape(rect(x - 10, 1250, 20, 120), { fill: '#7a5a3a', lw: 5 }); shape(ell(x, 1210, 70, 80), { fill: '#9aa760', lw: 6 }); }
  reset(); fillOnly(rect(-100, y0, 1300, 700), SAND, { boil: 0 }); stroke([[-100, y0], [1200, y0]], 6);
  // ground ticks + dust scroll fast
  for (let i = 0; i < 10; i++) { const x = ((i * 160 - t * speed) % 1600 + 1600) % 1600 - 200; reset(); stroke([[x, y0 + 60 + (i % 3) * 30], [x + 60, y0 + 60 + (i % 3) * 30]], 5, { line: '#b8925a' }); }
}
function kmSign(x, y, label, sc = 1) {
  if (sc <= 0) return;
  reset(); translate(x, y); scale(sc); shape(rect(-8, -260, 16, 260), { fill: '#7a5a3a', lw: 5 }); shape(rr(-110, -340, 220, 110, 14), { fill: '#fbf7ec', lw: 7 }); reset();
  T(label, x, y - 285 * sc, { size: 64 * sc, font: 'Russo', w: 400, fill: INK, lw: 0 });
}
function wheel(x, y, r, a) { reset(); shape(ell(x, y, r, r), { fill: '#3a2a20', lw: 7 }); shape(ell(x, y, r * .72, r * .72), { fill: '#e8d6ae', lw: 5 }); for (let i = 0; i < 8; i++) { const b = a + i * TAU / 8; stroke([[x, y], [x + Math.cos(b) * r * .72, y + Math.sin(b) * r * .72]], 4); } dot(x, y, 10); }
// 1904 open car; passenger callback draws the character sitting in it
function car(x, y, t, { s = 1, roll = 1, broken = 0, passenger = null, driver = true } = {}) {
  const bump = roll ? Math.sin(q(t) * 22) * 4 : 0;
  push(); translate(x, y + bump); scale(s);
  if (driver) coder({ x: -60, y: -120, s: .62, face: 1, hood: '#5a4a3a', hoodS: '#463a2e', hair: '#4a3020', glasses: false, tie: null, look: [1, 0], mouth: { o: 0, sm: .2 }, blink: blinkAt(t), armR: { h: [120, 60], bend: 20 } });
  if (passenger) passenger();
  pop();
  reset(); translate(x, y + bump); scale(s);
  shape(rr(-270, -250, 540, 140, 30), { fill: RED, lw: 7, shade: () => fillOnly(rect(-280, -170, 560, 70), '#a8352a', { boil: .3 }) });
  shape(rr(170, -330, 110, 100, 16), { fill: '#a8352a', lw: 6 });  // hood/engine
  shape(ell(285, -280, 18, 18), { fill: GOLD, lw: 5 });             // lamp
  stroke([[-30, -250], [-10, -330]], 7); shape(ell(-4, -336, 34, 10), { fill: '#3a2a20', lw: 5 }); // steering wheel
  reset();
  const a = roll ? t * 9 : 0;
  wheel(x - 170 * s, y - 90 * s + bump, 92 * s, a); wheel(x + 170 * s, y - 90 * s + bump, 92 * s, a);
  if (broken) { for (let i = 0; i < 5; i++) { const ph = (t * .8 + i * .2) % 1; reset(); shape(ell(x + 260 * s + ph * 80, y - 360 * s - ph * 420, (40 + ph * 70) * s, (34 + ph * 60) * s), { fill: '#8c8478', lw: 5, alpha: 1 - ph }); } }
}
// runner: generic athlete (white vest, navy shorts), arm swing + bob
function runner(t, o = {}) {
  const run = o.run ?? 1, ph = q(t) * 14 + (o.ph || 0), sw = Math.sin(ph) * run;
  const P = { x: 540, y: 1600, s: 1.15, face: 1, hood: '#f4f1ea', hoodS: '#ddd6c6', hair: '#3a2a1c', jean: NAVY, glasses: false, tie: null,
    bob: -Math.abs(Math.sin(ph)) * 18 * run, look: [1, 0], mouth: { o: .3 * run, sm: .1 }, blink: blinkAt(t + (o.ph || 0)),
    armL: { h: [40 + sw * 70, 120], bend: -70, fist: true }, armR: { h: [40 - sw * 70, 120], bend: 70, fist: true }, ...o };
  coder(P);
}
function lady(x, y, s, t, o = {}) {   // generic early-1900s lady with big hat (no likeness)
  coder({ x, y, s, face: -1, hood: '#7d4a6a', hoodS: '#653a56', hair: '#3a2418', glasses: false, tie: null, look: [-1, 0], mouth: { o: 0, sm: .5 }, blink: blinkAt(t + .3), ...o });
  const hx = x, hy = y - 452 * s - 100 * s;
  reset(); shape(ell(hx, hy + 10 * s, 170 * s, 34 * s), { fill: '#e9dcc0', lw: 6 }); shape(rr(hx - 80 * s, hy - 70 * s, 160 * s, 80 * s, 30 * s), { fill: '#e9dcc0', lw: 6 }); shape(ell(hx + 70 * s, hy - 30 * s, 34 * s, 30 * s), { fill: RED, lw: 5 });
}
function medal(x, y, s = 1, a = 0) { reset(); translate(x, y); rotate(a); scale(s); shape([[-40, -160], [0, -40], [40, -160]], { fill: '#2f6ab0', lw: 6 }); shape(ell(0, 0, 70, 70), { fill: GOLD, lw: 7 }); shape(ell(0, 0, 44, 44), { fill: '#f2cf5c', lw: 4 }); reset(); T('1', x, y + 2, { size: 54 * s, font: 'Russo', w: 400, fill: '#8a6210', lw: 0 }); }
function bottle(x, y, s, label, col = '#6a3a1a', a = 0) { reset(); translate(x, y); rotate(a); scale(s); shape(rr(-40, -120, 80, 160, 18), { fill: col, lw: 6 }); shape(rr(-16, -170, 32, 56, 8), { fill: col, lw: 6 }); shape(rr(-38, -80, 76, 60, 6), { fill: '#fbf7ec', lw: 4 }); reset(); T(label, x, y - 50 * s, { size: 12 * s, font: 'Rubik', w: 900, fill: INK, lw: 0, rot: a }); }
function stadium(t) {
  screenRect('#cfe0e8');
  reset(); fillOnly(rect(-100, 900, 1300, 600), '#b08a5e', { boil: 0 });  // stands
  for (let r = 0; r < 5; r++) for (let i = 0; i < 12; i++) { const x = 40 + i * 92 + (r % 2) * 46, y = 960 + r * 100, j = Math.sin(q(t) * 10 + i + r) * 6; reset(); shape(ell(x, y + j, 26, 30), { fill: ['#e8c9a0', '#c99a70', '#f0d6b0'][(i + r) % 3], lw: 4 }); shape(ell(x, y - 26 + j, 36, 10), { fill: ['#3a2a20', '#e9dcc0', NAVY][(i * 3 + r) % 3], lw: 3 }); }
  reset(); fillOnly(rect(-100, 1480, 1300, 700), '#c97a4a', { boil: 0 }); stroke([[-100, 1480], [1200, 1480]], 6);
  for (let i = 0; i < 4; i++) { reset(); stroke([[-100, 1540 + i * 70], [1200, 1540 + i * 70]], 4, { line: '#f3e4c4' }); }
}

// ---------- scenes ----------
function sHook(t) {
  road(t, 900); cam(540, 960, 1 + .02 * t, t);
  car(540, 1640, t, { s: 1.5, passenger: () => runner(t, { x: 120, y: -140, s: .62, run: 0, bob: 0, look: [1, -.2], mouth: { o: 0, sm: .9 }, armL: { h: [-60, -260], bend: -20 }, armR: { h: [90, 60], bend: 30 } }) });
  // speed lines
  for (let i = 0; i < 5; i++) { reset(); stroke([[40 + hash(i) * 60, 1250 + i * 50], [200 + hash(i + 9) * 80, 1250 + i * 50]], 6, { line: '#b8925a' }); }
  T('ОЛИМПИЙСКИЙ', 540, 200, { size: 108, font: 'Russo', w: 400, fill: GOLD, lw: 16 });
  T('МАРАФОН', 540, 330, { size: 130, font: 'Russo', w: 400, fill: '#fff', lw: 18 });
  sticker('16 КМ НА МАШИНЕ', 540, 520, { size: 80, bg: RED, sc: 1 + .04 * Math.sin(q(t) * 5), rot: -.04 });
}
function sStart(t, t0) {
  const b = S2(2);
  if (t < b - .05) {
    road(t, 500); cam(540, 960, 1.02, t);
    runner(t, { x: 260, y: 1560, s: .85, ph: 1.3, hood: '#e9dcc0', jean: '#5a3a2a', hair: '#1e1a16' });
    runner(t, { x: 800, y: 1560, s: .85, ph: 2.1, hood: '#d6e2ea', jean: '#3a4a3a', hair: '#6a4a2a' });
    runner(t, { x: 540, y: 1620, s: 1.12, sweat: t * 2 });
    tag('СЕНТ-ЛУИС · 1904', t, t0 + .1, 60, 130, GOLD);
    sticker('ЖАРА · ПЫЛЬ · 40 КМ', 540, 330, { size: 58, bg: '#fbf7ec', fill: INK, sc: pop12(t, t0 + .6), rot: .03 });
  } else {
    road(t, 0); cam(540, 960, 1.06 + .02 * (t - b), t);
    kmSign(860, 1480, '15 КМ', pop12(t, b + .1));
    runner(t, { x: 470, y: 1610, run: 0, bob: 10, s: 1.18, sq: .94, headTilt: .25, look: [0, .6], lid: .5, mouth: { o: .5, sm: -.6 }, sweat: t * 3,
      armL: { h: [60, 200], bend: 30 }, armR: { h: [-10, 210], bend: -30 } });
    sticker('ВСЁ, НЕ МОГУ', 470, 520, { size: 70, bg: '#fbf7ec', fill: INK, sc: pop12(t, b + .4), rot: -.04 });
  }
}
function sCar(t, t0) {
  const b = S2(3);
  if (t < b - .05) {
    const k = ss(clamp((t - t0) / 1.0));
    road(t, 300 * k); cam(540, 960, 1.03, t);
    car(lerp(1400, 560, k), 1600, t, { s: 1.15, roll: k < 1, passenger: () => runner(t, { x: 120, y: -140, s: .62, run: 0, bob: 0, look: [1, 0], mouth: { o: 0, sm: .9 }, armL: { h: [-60, 120], bend: -20 }, armR: { h: [90, 60], bend: 30 } }) });
    sticker('ПОДВЕЗТИ?', 540, 420, { size: 80, bg: GOLD, fill: INK, sc: pop12(t, t0 + .4), rot: .04 });
  } else {
    road(t, 0); cam(540, 960, 1.04, t, t < b + .6 ? 10 : 0);
    kmSign(150, 1480, '30 КМ', pop12(t, b + .1));
    car(600, 1600, t, { s: 1.0, roll: 0, broken: 1 });
    sticker('ПФФ-БАХ!', 760, 620, { size: 86, bg: '#fbf7ec', fill: RED, sc: pop12(t, b), rot: .1 });
    const k = ss(clamp((t - b - 1.0) / 1.6));
    if (t > b + .8) runner(t, { x: lerp(560, 260, k), y: 1640, s: 1.05, face: -1, look: [-1, 0], mouth: { o: .2, sm: .7 } });
    if (t > b + 1.6) sticker('БЕЖИМ ДАЛЬШЕ', 340, 900, { size: 60, bg: NAVY, fill: '#fff', sc: pop12(t, b + 1.6), rot: -.05 });
  }
}
function sStadium(t, t0) {
  const b = S2(4);
  stadium(t);
  if (t < b - .05) {
    cam(540, 960, 1.02, t);
    const k = ss(clamp((t - t0) / 1.2));
    // finish tape
    reset(); stroke([[700, 1280], [700, 1640]], 8); stroke([[1000, 1280], [1000, 1640]], 8);
    if (k < .9) { reset(); stroke([[700, 1360], [1000, 1360]], 8, { line: RED }); } else { reset(); stroke([[700, 1360], [760, 1440]], 8, { line: RED }); stroke([[1000, 1360], [950, 1440]], 8, { line: RED }); }
    runner(t, { x: lerp(200, 760, k), y: 1620, s: 1.12, mouth: { o: .5, sm: .9 }, ...(k >= 1 ? { run: 0, bob: 0, armL: { h: [-80, -260], bend: -20, fist: true }, armR: { h: [80, -260], bend: 20, fist: true } } : {}) });
    sticker('ФИНИШ ПЕРВЫМ', 540, 330, { size: 84, bg: GOLD, fill: INK, sc: pop12(t, t0 + 1.0), rot: -.04 });
    if (k >= 1) confetti(t, 22);
  } else {
    cam(540, 960, 1.05, t);
    runner(t, { x: 330, y: 1620, s: 1.12, run: 0, bob: 0, look: [1, -.2], mouth: { o: 0, sm: .9 }, armL: { h: [40, 160], bend: -20 }, armR: { h: [-30, 160], bend: 20 } });
    lady(760, 1620, 1.05, t, { armL: { h: [-120, -60], bend: -30 } });
    medal(560, 1170 + Math.sin(q(t) * 4) * 8, 1.0, .1);
    sticker('ДОЧЬ ПРЕЗИДЕНТА США', 540, 330, { size: 58, bg: '#fbf7ec', fill: INK, sc: pop12(t, b + .2), rot: .03 });
  }
}
function sCaught(t, t0) {
  const b = S2(5), c = SH.b5[2];
  stadium(t);
  if (t < b - .05) {
    cam(540, 960, 1.08, t);
    coder({ x: 680, y: 1640, s: 1.18, face: -1, hood: '#5a6a4a', hoodS: '#4a5a3c', hair: '#6a4a2a', glasses: false, tie: null, look: [-1, 0], angry: 1, mouth: { o: .7, sm: -.4 }, blink: blinkAt(t), armL: { h: [-260, -120], bend: -10 } });
    sticker('ОН ЕХАЛ НА МАШИНЕ!', 540, 360, { size: 64, bg: RED, sc: pop12(t, t0 + .1), rot: -.04 });
  } else if (t < c - .05) {
    cam(540, 960, 1.08, t);
    runner(t, { x: 540, y: 1620, s: 1.18, run: 0, bob: 0, look: [0, 0], mouth: { o: .2, sm: .8, skew: .3 }, brow: 1, armL: { h: [-130, -40], bend: -70 }, armR: { h: [130, -40], bend: 70 } });
    sticker('ЭТО БЫЛА ШУТКА', 540, 400, { size: 76, bg: '#fbf7ec', fill: INK, sc: pop12(t, b + .2), rot: .04 });
  } else {
    cam(540, 960, 1.08, t, t < c + .4 ? 12 : 0);
    runner(t, { x: 540, y: 1620, s: 1.18, run: 0, bob: 0, look: [0, .3], lid: .4, mouth: { o: .4, sm: -.8 }, sweat: t * 2 });
    const sc = t < c ? 0 : back(clamp((t - c) / .25), 2.2);
    if (sc > 0) { reset(); translate(540, 820); rotate(-.12); scale(sc); shape(rr(-460, -80, 920, 160, 20), { fill: null, lw: 12, line: RED }); reset(); T('ДИСКВАЛИФИКАЦИЯ', 540, 822, { size: 70, font: 'Russo', w: 400, fill: RED, lw: 0, rot: -.12, sc }); }
  }
}
function sHicks(t, t0) {
  const b = S2(6);
  road(t, 250); cam(540, 960, 1.03, t);
  // real winner: generic tired runner, grey vest; helper with bottle (no likeness)
  runner(t, { x: 440, y: 1620, s: 1.12, run: .5, hood: '#c9c9c0', hoodS: '#b0b0a6', jean: '#4a2a2a', hair: '#8a6a3a', lid: .55, mouth: { o: .6, sm: -.3 }, headTilt: .12, sweat: t * 2, ph: .5 });
  coder({ x: 820, y: 1620, s: 1.0, face: -1, hood: '#3a3a4a', hoodS: '#2c2c3a', hair: '#2a1e16', glasses: false, tie: null, look: [-1, -.2], mouth: { o: .3, sm: .4 }, blink: blinkAt(t + .7) });
  const kb = pop12(t, t0 + .5), ks = pop12(t, t0 + 1.2);
  if (kb > 0) bottle(330, 820, 1.7 * kb, 'БРЕНДИ', '#7a4a1e', -.12);
  if (ks > 0) { T('+', 540, 760, { size: 120, font: 'Russo', w: 400, fill: RED, lw: 12 }); bottle(750, 820, 1.7 * ks, 'СТРИХНИН', '#4a6a5a', .12); }
  tag('НАСТОЯЩИЙ ПОБЕДИТЕЛЬ', t, t0 + .1, 60, 130, GOLD);
  if (t > b - .05) sticker('ТОГДА — ЗАКОННО', 540, 420, { size: 80, bg: NAVY, fill: '#fff', sc: pop12(t, b), rot: -.05 });
}
function sCTA(t, t0) {
  screenRect(GOLD); rays(540, 1000, 18, ['#f0c440', GOLD], t * .5); cam(540, 960, 1, t);
  car(300, 1600, t, { s: .78, roll: 0, driver: false, passenger: () => runner(t, { x: 40, y: -140, s: .7, run: 0, bob: 0, look: [1, 0], mouth: { o: 0, sm: .9, skew: .3 }, armL: { h: [-60, 120], bend: -20 }, armR: { h: [90, 60], bend: 30 } }) });
  coder({ x: 820, y: 1620, s: 1.0, face: -1, hood: '#3a3a4a', hoodS: '#2c2c3a', hair: '#2a1e16', glasses: false, tie: null, look: [-1, 0], mouth: { o: 0, sm: .6 }, blink: blinkAt(t + .7), armL: { h: [-150, -120], bend: -20 } });
  bottle(630, 1450, .8, 'СТРИХНИН', '#4a6a5a', -.15);
  sticker('КТО БОЛЬШИЙ ЖУЛИК?', 540, 320, { size: 76, bg: '#fff', fill: INK, sc: pop12(t, t0 + .1), rot: -.04 });
  sticker('ЛОРЦ', 300, 520, { size: 72, bg: RED, sc: pop12(t, t0 + .7), rot: -.06 });
  sticker('ТРЕНЕРЫ ХИКСА', 760, 520, { size: 56, bg: NAVY, sc: pop12(t, t0 + 1.1), rot: .05 });
  if (t > t0 + 1.8) sticker('💬 ПИШИ В КОММЕНТАРИЯХ', 540, 700, { size: 46, bg: '#fff', fill: INK, sc: pop12(t, t0 + 1.8), font: 'Rubik', w: 900, rot: .02 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  if (t < B(2) - .1) sHook(t); else if (t < B(3) - .1) sStart(t, B(2) - .1); else if (t < B(4) - .1) sCar(t, B(3) - .1);
  else if (t < B(5) - .1) sStadium(t, B(4) - .1); else if (t < B(6) - .1) sCaught(t, B(5) - .1); else if (t < B(7) - .1) sHicks(t, B(6) - .1); else sCTA(t, B(7) - .1);
  reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
