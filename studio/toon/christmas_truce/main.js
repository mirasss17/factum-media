// "Christmas truce 1914" — toon (lemo-opuscar engine), snowy night storybook palette with warm candle glow.
// Generic soldiers (no insignia, no weapons), no likeness.
import { clamp, lerp, ss, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { coder } from './chars.js';
import { q, pop12, cam, T, sticker, tag, subs, rays, counter, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S2 = k => SH['b' + k][1];
const NIGHT = '#16213e', NIGHT2 = '#22305a', SNOW = '#eef4fb', MUD = '#5a4532', MUD2 = '#46362a', AMB = '#ffc65a', RED = '#d8402e', GREY = '#6f7680', GREYS = '#5a6068', KHAKI = '#8a7a4a', KHAKIS = '#6f6238', DAWN = '#f0b48a';

function sky(t, dawn = 0) {
  screenRect(dawn > 0 ? DAWN : NIGHT); reset();
  if (dawn > 0) fillOnly(rect(-100, -100, 1300, 900), '#9ab0d8', { boil: 0 });
  else for (let i = 0; i < 40; i++) dot(hash(i) * 1080, hash(i + 9) * 900, 2 + hash(i + 3) * 3);
}
function snow(t, n = 70) { reset(); for (let i = 0; i < n; i++) { const x = (hash(i) * 1200 + Math.sin(t + i) * 30) % 1100, y = (hash(i + 40) * 1920 + t * (60 + hash(i + 7) * 60)) % 1920; fillOnly(ell(x, y, 5 + hash(i) * 4, 5 + hash(i) * 4), SNOW, { boil: 0 }); } }
function ground(y = 1380) {
  reset(); fillOnly(rect(-100, y, 1300, 800), SNOW, { boil: 0 }); stroke([[-100, y], [1200, y]], 6);
  // two trench lines: dark slots with sandbags
  for (const tx of [0, 1]) { const x0 = tx ? 760 : -60, x1 = tx ? 1140 : 320; fillOnly(rect(x0, y + 60, x1 - x0, 90), MUD2, { boil: 0 }); for (let i = 0; i < 6; i++) shape(rr(x0 + i * 64, y + 20, 70, 44, 18), { fill: '#b9a27a', lw: 4 }); }
  // barbed wire posts in the middle
  for (let i = 0; i < 3; i++) { const x = 400 + i * 140; stroke([[x, y + 20], [x, y - 70]], 6); } stroke(spline([[380, y - 50], [450, y - 30], [540, y - 60], [620, y - 30], [700, y - 50]], false), 3, { line: '#444' });
}
function tree(x, y, s, t) {
  reset(); translate(x, y); scale(s);
  for (let i = 0; i < 3; i++) shape([[-80 + i * 18, -i * 70], [0, -110 - i * 70], [80 - i * 18, -i * 70]], { fill: '#2f6a4a', lw: 5 });
  shape(rect(-12, 0, 24, 30), { fill: '#6a4a2a', lw: 4 }); reset();
  for (let i = 0; i < 5; i++) { const cx = x + (hash(i) - .5) * 110 * s, cy = y - (30 + hash(i + 5) * 170) * s, f = .7 + .3 * Math.sin(t * 9 + i * 2); reset(); fillOnly(ell(cx, cy, 26 * s * f, 26 * s * f), 'rgba(255,198,90,.35)', { boil: 0 }); fillOnly(ell(cx, cy, 7 * s, 10 * s), AMB, { boil: 0 }); }
}
function soldier(x, y, s, side, t, o = {}) {
  const coat = side ? KHAKI : GREY, cs = side ? KHAKIS : GREYS;
  coder({ x, y, s, face: 1, hood: coat, hoodS: cs, hair: side ? '#7a4a2a' : '#c8a878', glasses: false, tie: null, jean: cs, look: [side ? -1 : 1, 0], mouth: { o: 0, sm: .6 }, blink: blinkAt(t + x * .013), ...o });
  const top = y - 452 * s - 110 * s; reset();
  if (side) { shape(rr(x - 92 * s, top - 30 * s, 184 * s, 70 * s, 22 * s), { fill: KHAKIS, lw: 6 }); shape(ell(x + 10 * s, top + 36 * s, 120 * s, 18 * s), { fill: KHAKIS, lw: 5 }); }
  else { shape(spline([[x - 96 * s, top + 40 * s], [x - 90 * s, top - 40 * s], [x, top - 66 * s], [x + 90 * s, top - 40 * s], [x + 96 * s, top + 40 * s]], true, 4), { fill: GREYS, lw: 6 }); shape(rect(x - 8 * s, top - 110 * s, 16 * s, 50 * s), { fill: GREYS, lw: 4 }); }
}
function note(x, y, s, a = 0) { reset(); translate(x, y); rotate(a); scale(s); shape(ell(-14, 18, 18, 13), { fill: AMB, lw: 4 }); shape(rect(0, -40, 7, 58), { fill: AMB, lw: 3 }); shape([[0, -40], [34, -26], [34, -10], [7, -22]], { fill: AMB, lw: 3 }); reset(); }
function ball(x, y, s, a) { reset(); translate(x, y); rotate(a); scale(s); shape(ell(0, 0, 44, 44), { fill: '#f4efe0', lw: 6 }); shape([[-12, -14], [12, -14], [18, 8], [0, 20], [-18, 8]], { fill: INK, lw: 2 }); reset(); }
function loaf(x, y, s) { reset(); shape(rr(x - 60 * s, y - 30 * s, 120 * s, 60 * s, 28 * s), { fill: '#d8a05a', lw: 5 }); for (let i = 0; i < 3; i++) stroke([[x - 30 * s + i * 30 * s, y - 22 * s], [x - 20 * s + i * 30 * s, y + 4 * s]], 4); }
function pack(x, y, s) { reset(); shape(rr(x - 40 * s, y - 56 * s, 80 * s, 112 * s, 8 * s), { fill: '#e8e0c8', lw: 5 }); fillOnly(rect(x - 40 * s, y - 20 * s, 80 * s, 30 * s), RED, { boil: 0 }); }

// ---------- scenes ----------
function sHook(t) {
  sky(t); cam(540, 960, 1 + .02 * t, t); ground();
  tree(170, 1390, 1.1, t); tree(940, 1390, .9, t);
  T('СОЧЕЛЬНИК 1914', 540, 260, { size: 110, font: 'Russo', w: 400, fill: AMB, lw: 16 });
  sticker('НА ФРОНТЕ ПЕРЕСТАЛИ СТРЕЛЯТЬ', 540, 430, { size: 56, bg: RED, sc: 1 + .04 * Math.sin(q(t) * 5), rot: -.03 });
  if (t > 1.2) sticker('112 ЛЕТ НАЗАД', 540, 580, { size: 52, bg: '#fff', fill: INK, sc: pop12(t, 1.2), rot: .03 });
  snow(t);
}
function sGerman(t, t0) {
  const b = S2(2);
  sky(t); cam(540, 960, 1.04, t, 0); ground();
  tag('ЗАПАДНЫЙ ФРОНТ · 1914', t, t0 + .05, 60, 130, AMB);
  soldier(380, 1560, 1.05, 0, t, { mouth: { o: .5 + .3 * Math.sin(t * 6), sm: .7 }, lid: .4, look: [1, -.3] });
  soldier(200, 1560, .9, 0, t, { mouth: { o: .4 + .3 * Math.sin(t * 6 + 1), sm: .7 }, lid: .4 });
  const k = pop12(t, b - .2); if (k > 0) { tree(600, 1390, 1.0 * k, t); tree(740, 1400, .7 * k, t); }
  if (t > b) for (let i = 0; i < 5; i++) { const ph = ((t - b) * .5 + i / 5) % 1; note(460 + ph * 450, 1000 - ph * 400 + Math.sin(ph * 9) * 30, 1.2, Math.sin(t * 3 + i) * .3); }
  sticker(t < b ? 'НЕМЕЦКИЕ ОКОПЫ' : '♪ ЁЛКИ, СВЕЧИ, ПЕСНИ', 540, 420, { size: 64, bg: '#fff', fill: INK, sc: pop12(t, t < b ? t0 + .3 : b), rot: -.03 });
  snow(t, 50);
}
function sReply(t, t0) {
  const b = S2(3), dawn = t > b - .05 ? 1 : 0;
  sky(t, dawn); cam(540, 960, 1.02, t); ground();
  tree(120, 1390, .8, t);
  if (!dawn) {
    soldier(720, 1560, 1.05, 1, t, { mouth: { o: .5 + .3 * Math.sin(t * 6 + 2), sm: .7 }, lid: .4, look: [-1, -.3] });
    soldier(890, 1560, .9, 1, t, { mouth: { o: .4 + .3 * Math.sin(t * 6 + 3), sm: .7 }, lid: .4 });
    for (let i = 0; i < 5; i++) { const ph = ((t - t0) * .5 + i / 5) % 1; note(640 - ph * 450, 1000 - ph * 400 + Math.sin(ph * 9) * 30, 1.2, Math.sin(t * 3 + i) * .3); }
    sticker('БРИТАНЦЫ ПОЮТ В ОТВЕТ', 540, 420, { size: 64, bg: '#fff', fill: INK, sc: pop12(t, t0 + .2), rot: .03 });
  } else {
    const k = ss(clamp((t - b) / 2.2));
    soldier(lerp(150, 380, k), 1600, .95, 0, t, { look: [1, 0], mouth: { o: .2, sm: .8 }, armR: { h: [120, -60], bend: 20 } });
    soldier(lerp(930, 700, k), 1600, .95, 1, t, { look: [-1, 0], mouth: { o: .2, sm: .8 }, armL: { h: [-120, -60], bend: 20 } });
    sticker('УТРОМ — НА НЕЙТРАЛЬНУЮ ПОЛОСУ', 540, 420, { size: 52, bg: RED, sc: pop12(t, b + .1), rot: -.03 });
  }
}
function sMeet(t, t0) {
  const b = S2(4);
  sky(t, 1); cam(540, 960, 1.03, t); ground();
  if (t < b - .05) {
    soldier(360, 1600, 1.0, 0, t, { look: [1, 0], mouth: { o: .2, sm: 1 }, armR: { h: [150, -90], bend: 10 } });
    soldier(720, 1600, 1.0, 1, t, { look: [-1, 0], mouth: { o: .2, sm: 1 }, armL: { h: [-150, -90], bend: 10 } });
    const k = ss(clamp((t - t0 - .4) / 1.2)); loaf(lerp(470, 600, k), 1080, 1); pack(lerp(620, 480, k), 1000, .9);
    sticker('ЕДА И СИГАРЕТЫ', 540, 360, { size: 74, bg: '#fff', fill: INK, sc: pop12(t, t0 + .1), rot: -.03 });
    sticker('ХОРОНИЛИ ПОГИБШИХ', 540, 510, { size: 60, bg: INK, fill: '#fff', sc: pop12(t, t0 + 1.2), rot: .03 });
  } else {
    const ph = ((t - b) * .9) % 1, side = Math.floor((t - b) * .9) % 2, bx = side ? lerp(760, 320, ph) : lerp(320, 760, ph);
    soldier(200, 1620, .9, 0, t, { look: [1, .2], mouth: { o: .5, sm: 1 }, eyeBig: 1.1 });
    soldier(880, 1620, .9, 1, t, { look: [-1, .2], mouth: { o: .5, sm: 1 }, eyeBig: 1.1 });
    ball(bx, 1560 - Math.sin(ph * Math.PI) * 220, 1.0, t * 8);
    sticker('⚽ ГОНЯЛИ МЯЧ', 540, 380, { size: 80, bg: AMB, fill: INK, sc: pop12(t, b + .05), rot: -.04 });
    if (t > b + .5) sticker('ПО ПИСЬМАМ СОЛДАТ', 540, 530, { size: 44, bg: '#fff', fill: INK, sc: pop12(t, b + .5), rot: .03 });
  }
}
function sScale(t, t0) {
  const b = S2(5);
  if (t < b - .05) {
    sky(t, 1); cam(540, 960, 1.02, t); ground(1500);
    const n = Math.floor(clamp((t - t0) / 1.6) * 60);
    for (let i = 0; i < n; i++) { const x = 60 + (i % 12) * 88, y = 1500 - Math.floor(i / 12) * 70 + 30; reset(); fillOnly(ell(x, y - 70, 22, 22), i % 2 ? KHAKI : GREY, { boil: 0 }); fillOnly(rr(x - 26, y - 46, 52, 60, 18), i % 2 ? KHAKI : GREY, { boil: 0 }); }
    const v = counter(t, t0 + .1, t0 + 1.7, 100000, x => '≈' + (Math.round(x / 1000) * 1000).toLocaleString('ru-RU').replace(/\u00a0/g, ' '));
    T(v, 540, 520, { size: 140, font: 'Russo', w: 400, fill: '#fff', lw: 18 });
    sticker('ЧЕЛОВЕК В ПЕРЕМИРИИ', 540, 680, { size: 60, bg: RED, sc: pop12(t, t0 + .4), rot: -.03 });
  } else {
    const k = ss(clamp((t - b) / 1.5)); screenRect(k > .5 ? '#2a1414' : NIGHT); cam(540, 960, 1, t, t < b + .6 ? 8 : 0); ground();
    soldier(300, 1580, 1.0, 0, t, { look: [-1, 0], mouth: { o: 0, sm: -.6 }, brow: -.6 }); soldier(780, 1580, 1.0, 1, t, { look: [1, 0], mouth: { o: 0, sm: -.6 }, brow: -.6 });
    reset(); fillOnly(rect(530, 1000, 20, 600), RED, { boil: 0 });
    sticker('КОМАНДОВАНИЕ В ЯРОСТИ', 540, 380, { size: 64, bg: RED, sc: pop12(t, b + .05), rot: -.04 });
    if (t > b + 1.2) sticker('ВОЙНА ПРОДОЛЖИЛАСЬ', 540, 530, { size: 60, bg: '#fff', fill: INK, sc: pop12(t, b + 1.2), rot: .03 });
  }
}
function sCTA(t, t0) {
  sky(t); cam(540, 960, 1, t); ground();
  tree(180, 1390, 1.0, t); tree(900, 1390, .8, t);
  // ladder out of trench + soldier peeking
  reset(); for (const dx of [-60, 60]) stroke([[540 + dx, 1560], [540 + dx * .9, 1240]], 10, { line: '#7a5a3a' }); for (let i = 0; i < 4; i++) stroke([[480, 1520 - i * 80], [600, 1520 - i * 80]], 8, { line: '#7a5a3a' });
  soldier(540, 1720, 1.0, (Math.floor((t - t0) / 1.6) % 2), t, { look: [0, -.5], mouth: { o: 0, sm: .4 }, eyeBig: 1.1, armR: { h: [80, -260], bend: 20 } });
  sticker('А ТЫ БЫ ВЫШЕЛ', 540, 300, { size: 84, bg: '#fff', fill: INK, sc: pop12(t, t0 + .1), rot: -.04 });
  sticker('ИЗ ОКОПА ПЕРВЫМ?', 540, 450, { size: 84, bg: RED, sc: pop12(t, t0 + .5), rot: .04 });
  if (t > t0 + 1.4) sticker('💬 ПИШИ В КОММЕНТАРИЯХ', 540, 610, { size: 46, bg: '#fff', fill: INK, sc: pop12(t, t0 + 1.4), font: 'Rubik', w: 900, rot: .02 });
  snow(t, 60);
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  if (t < B(2) - .1) sHook(t); else if (t < B(3) - .1) sGerman(t, B(2) - .1); else if (t < B(4) - .1) sReply(t, B(3) - .1);
  else if (t < B(5) - .1) sMeet(t, B(4) - .1); else if (t < B(6) - .1) sScale(t, B(5) - .1); else sCTA(t, B(6) - .1);
  reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
