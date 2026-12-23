// "Monopoly was invented to criticise monopolies" — toon (lemo-opuscar engine), 1930s rubber-hose / cream-paper palette.
// Generic characters, no likeness; no game logos or mascots drawn.
import { clamp, lerp, ss, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { coder } from './chars.js';
import { q, pop12, cam, T, sticker, tag, subs, rays, counter, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S2 = k => SH['b' + k][1];
const CREAM = '#f3e6c4', CREAM2 = '#e9d6a8', RED = '#d8402e', GRN = '#cfe3c0', GRN2 = '#2f7a4a', YEL = '#ffd34d', GOLD = '#f2b632', BLUE = '#2f6ab0';

function paperBg(t, col = CREAM) {
  screenRect(col); reset();
  for (let i = 0; i < 40; i++) { const x = hash(i + Math.floor(t * 8) * 7) * 1080, y = hash(i * 3 + Math.floor(t * 8)) * 1920; dot(x, y, 2 + hash(i) * 2); }
}
function floor(y = 1500, col = CREAM2) { reset(); fillOnly(rect(-100, y, 1300, 700), col, { boil: 0 }); stroke([[-100, y], [1200, y]], 6); }
function house(x, y, s, col = GRN2) { reset(); translate(x, y); scale(s); shape(rect(-30, -40, 60, 40), { fill: col, lw: 5 }); shape([[-38, -40], [0, -72], [38, -40]], { fill: col, lw: 5 }); reset(); }
function hotel(x, y, s) { reset(); translate(x, y); scale(s); shape(rect(-50, -60, 100, 60), { fill: RED, lw: 5 }); shape([[-58, -60], [0, -96], [58, -60]], { fill: RED, lw: 5 }); reset(); }
function coin(x, y, s) { reset(); shape(ell(x, y, 34 * s, 34 * s), { fill: GOLD, lw: 5 }); T('$', x, y + 14 * s, { size: 30 * s, font: 'Russo', w: 400, fill: INK, lw: 0 }); }
function die(x, y, s, a, n) {
  reset(); translate(x, y); rotate(a); scale(s); shape(rr(-70, -70, 140, 140, 24), { fill: '#fff', lw: 7 });
  const P = { 1: [[0, 0]], 2: [[-30, -30], [30, 30]], 3: [[-30, -30], [0, 0], [30, 30]], 4: [[-30, -30], [30, -30], [-30, 30], [30, 30]], 5: [[-30, -30], [30, -30], [0, 0], [-30, 30], [30, 30]], 6: [[-30, -32], [30, -32], [-30, 0], [30, 0], [-30, 32], [30, 32]] }[n];
  for (const [px, py] of P) dot(px, py, 13); reset();
}
// square game board seen at an angle: ring of tiles
function board(cx, cy, s, t, { hl = -1 } = {}) {
  reset(); translate(cx, cy); scale(s);
  shape(rr(-320, -320, 640, 640, 16), { fill: GRN, lw: 8 }); shape(rect(-210, -210, 420, 420), { fill: '#e4efd8', lw: 6 });
  const cols = [RED, YEL, BLUE, GRN2, '#9a5ab0', '#e88a2a', '#4ab0c8', '#8a5a3a'];
  for (let side = 0; side < 4; side++) for (let i = 0; i < 4; i++) {
    const u = -210 + i * 105; let rx, ry, w, h;
    if (side === 0) { rx = u; ry = -320; w = 105; h = 110; } else if (side === 1) { rx = 210; ry = u; w = 110; h = 105; } else if (side === 2) { rx = -u - 105; ry = 210; w = 105; h = 110; } else { rx = -320; ry = -u - 105; w = 110; h = 105; }
    const k = side * 4 + i; shape(rect(rx, ry, w, h), { fill: k === hl ? YEL : '#f8f4e6', lw: 4 });
    const bc = cols[(k * 3) % 8]; if (side === 0) fillOnly(rect(rx, ry + h - 26, w, 26), bc, { boil: 0 }); else if (side === 2) fillOnly(rect(rx, ry, w, 26), bc, { boil: 0 }); else if (side === 1) fillOnly(rect(rx, ry, 26, h), bc, { boil: 0 }); else fillOnly(rect(rx + w - 26, ry, 26, h), bc, { boil: 0 });
  }
  reset();
}
function woman(x, y, s, t, o = {}) {
  const hy = y - 452 * s; reset(); shape(ell(x, hy - 140 * s, 56 * s, 46 * s), { fill: '#5a3a24', lw: 6 }); // bun behind
  coder({ x, y, s, face: 1, hood: '#7a3a5a', hoodS: '#5e2c46', hair: '#5a3a24', glasses: false, tie: null, jean: '#3a2a3a', look: [1, 0], mouth: { o: 0, sm: .5 }, blink: blinkAt(t + 1.3), ...o });
}
function landlord(x, y, s, t, o = {}) {
  coder({ x, y, s, face: 1, hood: '#2a2a30', hoodS: '#1c1c22', hair: '#d8d8d8', beard: '#d8d8d8', glasses: false, tie: RED, jean: '#2a2a30', look: [-1, 0], mouth: { o: 0, sm: .9 }, sq: 1.1, blink: blinkAt(t), ...o });
  const hy = y - 452 * s - 115 * s; reset(); shape(rr(x - 70 * s, hy - 130 * s, 140 * s, 140 * s, 10 * s), { fill: '#1c1c22', lw: 6 }); shape(ell(x, hy + 10 * s, 120 * s, 20 * s), { fill: '#1c1c22', lw: 6 });
}
function man(x, y, s, t, o = {}) { coder({ x, y, s, face: 1, hood: '#6a5a3a', hoodS: '#54482e', hair: '#2a1c12', glasses: false, tie: '#2f6ab0', jean: '#3a3a4a', look: [1, 0], mouth: { o: 0, sm: .6 }, blink: blinkAt(t + .7), ...o }); }
function gamebox(x, y, s, a = 0, label = 'МОНОПОЛИЯ') { reset(); translate(x, y); rotate(a); scale(s); shape(rr(-150, -90, 300, 180, 12), { fill: RED, lw: 7 }); shape(rr(-130, -40, 260, 80, 8), { fill: '#fff', lw: 5 }); reset(); if (s > .05) T(label, x, y + 14 * s, { size: 30 * s, font: 'Russo', w: 400, fill: INK, lw: 0 }); }

// ---------- scenes ----------
function sHook(t) {
  paperBg(t); rays(540, 1150, 20, ['#f7edd2', CREAM], t * .3); cam(540, 960, 1 + .02 * t, t);
  board(540, 1180, 1.05, t, { hl: Math.floor(t * 4) % 16 });
  for (let i = 0; i < 5; i++) house(330 + i * 95, 1180, 1.1, GRN2); hotel(540, 1290, 1.2);
  die(250, 820, 1, t * 4, 1 + Math.floor(t * 6) % 6); die(840, 860, 1, -t * 3.5, 1 + Math.floor(t * 5 + 3) % 6);
  T('«МОНОПОЛИЯ»', 540, 250, { size: 120, font: 'Russo', w: 400, fill: RED, lw: 16 });
  sticker('ИГРА ПРОТИВ МОНОПОЛИЙ', 540, 430, { size: 66, bg: INK, fill: '#fff', sc: 1 + .04 * Math.sin(q(t) * 5), rot: -.04 });
}
function sMagie(t, t0) {
  const b = S2(2);
  paperBg(t); floor(); cam(540, 960, 1.02, t);
  tag('США · 1904', t, t0 + .05, 60, 130, RED);
  woman(280, 1600, 1.15, t, { armR: { h: [170, -150], bend: 30 }, mouth: { o: .15, sm: .8 } });
  if (t < b - .05) { sticker('ЛИЗЗИ МЭГИ', 300, 520, { size: 66, bg: '#fff', fill: INK, sc: pop12(t, t0 + .3), rot: -.03 }); board(760, 1260, .5, t); }
  else {
    // patent sheet + board
    const k = pop12(t, b); reset(); translate(760, 980); rotate(.06); scale(k); shape(rect(-170, -230, 340, 460), { fill: '#fbf7ec', lw: 6 });
    reset(); T('ПАТЕНТ', 760 + 9, 980 - 150 * k + 20, { size: 56 * k, font: 'Russo', w: 400, fill: INK, lw: 0 }); for (let i = 0; i < 6; i++) { reset(); translate(760, 980); rotate(.06); scale(k); stroke([[-130, -80 + i * 44], [130 - (i % 2) * 60, -80 + i * 44]], 5, { line: '#9a8a6a' }); }
    reset(); translate(760, 980); rotate(.06); scale(k); shape(ell(90, 170, 46, 46), { fill: RED, lw: 5 }); reset();
    board(760, 1400, .3, t);
    sticker('«ИГРА ДОМОВЛАДЕЛЬЦА»', 540, 360, { size: 64, bg: RED, sc: pop12(t, b + .3), rot: .03 });
  }
}
function sIdea(t, t0) {
  paperBg(t); floor(); cam(540, 960, 1.02, t);
  landlord(760, 1600, 1.2 - .0 * t, t, { armL: { h: [-160, -60], bend: 30 }, mouth: { o: .3, sm: 1 } });
  man(250, 1620, .95, t, { mouth: { o: .2, sm: -.6 }, brow: -.5, look: [1, .2], sweat: t > t0 + 3 ? 1 : 0 });
  // coins flow tenant -> landlord, landlord pile grows
  const n = Math.min(14, Math.floor((t - t0) * 3));
  for (let i = 0; i < n; i++) coin(900 + (i % 3) * 50 - 50, 1480 - Math.floor(i / 3) * 34, .8);
  for (let i = 0; i < 3; i++) { const ph = ((t - t0) * 1.2 + i / 3) % 1; coin(lerp(330, 820, ph), 1200 - Math.sin(ph * Math.PI) * 260, .9); }
  sticker('АРЕНДА →', 540, 900, { size: 56, bg: '#fff', fill: INK, sc: pop12(t, t0 + .3), rot: -.03 });
  sticker('ВЛАДЕЛЕЦ БОГАТЕЕТ', 540, 330, { size: 66, bg: GRN2, sc: pop12(t, t0 + .4), rot: -.03 });
  if (t > t0 + 3.4) sticker('ОСТАЛЬНЫЕ РАЗОРЯЮТСЯ', 540, 480, { size: 62, bg: RED, sc: pop12(t, t0 + 3.4), rot: .03 });
}
function sDarrow(t, t0) {
  const b = S2(4);
  paperBg(t); floor(); cam(540, 960, 1.02, t);
  tag('1935', t, t0 + .05, 60, 130, RED);
  if (t < b - .05) {
    // company building + man handing box
    reset(); shape(rect(560, 900, 440, 600), { fill: '#c8b48a', lw: 7 }); shape(rect(600, 820, 360, 90), { fill: '#fbf7ec', lw: 6 }); T('ИЗДАТЕЛЬ ИГР', 780, 880, { size: 40, font: 'Russo', w: 400, fill: INK, lw: 0 });
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) shape(rr(600 + c * 130, 960 + r * 150, 90, 100, 8), { fill: YEL, lw: 5 }); shape(rr(720, 1360, 120, 140, 8), { fill: '#6a4a2a', lw: 5 });
    man(250, 1620, 1.1, t, { armR: { h: [190, -60], bend: 10 }, mouth: { o: .1, sm: .9 } });
    gamebox(460, 1180, .75 * pop12(t, t0 + .4), -.08);
    sticker('ЧАРЛЬЗ ДЭРРОУ', 340, 520, { size: 64, bg: '#fff', fill: INK, sc: pop12(t, t0 + .2), rot: -.03 });
  } else {
    man(540, 1620, 1.3, t, { armR: { h: [120, -220], bend: 30 }, armL: { h: [-60, -40], bend: 30 }, mouth: { o: .6, sm: 1 }, look: [0, -.2], lid: .3 });
    gamebox(780, 1000, .8, .1);
    // speech bubble
    const k = pop12(t, b + .1); reset(); translate(540, 470); scale(k); shape(rr(-330, -100, 660, 200, 60), { fill: '#fff', lw: 7 }); shape([[-40, 96], [20, 96], [-60, 170]], { fill: '#fff', lw: 7 }); reset(); if (k > .05) T('«Я САМ ПРИДУМАЛ!»', 540, 470 + 22 * k, { size: 58 * k, font: 'Russo', w: 400, fill: INK, lw: 0 });
    if (t > b + .9) sticker('ХМ…', 200, 760, { size: 70, bg: YEL, fill: INK, sc: pop12(t, b + .9), rot: -.1 });
  }
}
function sMoney(t, t0) {
  const b = S2(5);
  paperBg(t); floor(); cam(540, 960, 1.02, t);
  if (t < b - .05) {
    woman(330, 1600, 1.15, t, { mouth: { o: 0, sm: -.4 }, brow: -.4, look: [1, -.3], armR: { h: [150, -120], bend: 30 } });
    const k = pop12(t, t0 + .3); reset(); translate(560, 1080); rotate(-.1); scale(k); shape(rr(-150, -70, 300, 140, 10), { fill: '#9be37a', lw: 6 }); shape(ell(0, 0, 50, 50), { fill: '#c8f0b0', lw: 4 }); reset(); if (k > .05) T('$500', 560, 1080 + 20 * k, { size: 60 * k, font: 'Russo', w: 400, fill: INK, lw: 0 });
    // vs huge pile on the right
    const np = Math.min(28, Math.floor(clamp((t - t0 - .8) / 1.5) * 28)); for (let i = 0; i < np; i++) coin(760 + (i % 4) * 66, 1470 - Math.floor(i / 4) * 40, .9); if (np > 20) sticker('ПРОДАЖИ ИГРЫ', 860, 1060, { size: 40, bg: '#fff', fill: INK, sc: pop12(t, t0 + 2.2), rot: .04 });
    sticker('ЗА ПАТЕНТ — $500', 540, 400, { size: 70, bg: RED, sc: pop12(t, t0 + .2), rot: -.03 });
  } else {
    // newspaper reveal
    const k = ss(clamp((t - b) / .6)); reset(); translate(540, 1050); rotate((1 - k) * 4); scale(.2 + .8 * k); shape(rect(-340, -420, 680, 840), { fill: '#f4efe0', lw: 7 });
    for (let i = 0; i < 7; i++) stroke([[-300, 40 + i * 44], [i % 3 ? 300 : 120, 40 + i * 44]], 5, { line: '#9a8a6a' }); stroke([[-300, -280], [300, -280]], 5); reset();
    if (k > .95) { T('ИСТОРИЯ', 540, 1050 - 320 + 24, { size: 70, font: 'Russo', w: 400, fill: INK, lw: 0 }); T('НАСТОЯЩИЙ АВТОР', 540, 1050 - 190 + 18, { size: 52, font: 'Russo', w: 400, fill: RED, lw: 0 }); T('«МОНОПОЛИИ» —', 540, 1050 - 120 + 18, { size: 52, font: 'Russo', w: 400, fill: RED, lw: 0 }); T('ЖЕНЩИНА', 540, 1050 - 50 + 18, { size: 52, font: 'Russo', w: 400, fill: RED, lw: 0 }); }
    sticker('1970-е', 540, 400, { size: 90, bg: INK, fill: YEL, sc: pop12(t, b + .4), rot: .04 });
  }
}
function sCTA(t, t0) {
  paperBg(t, YEL); rays(540, 1100, 18, ['#ffdd70', YEL], t * .5); cam(540, 960, 1, t);
  board(540, 1330, .55, t);
  // two players arguing
  man(220, 1640, 1.0, t, { look: [1, 0], mouth: { o: .6, sm: -.8 }, angry: 1, brow: -.8, armR: { h: [140, -100], bend: 20, fist: true } });
  woman(860, 1640, 1.0, t, { look: [-1, 0], mouth: { o: .6, sm: -.8 }, angry: 1, brow: -.8, armL: { h: [-140, -100], bend: 20, fist: true } });
  for (let i = 0; i < 3; i++) { const ph = ((t - t0) * 1.4 + i / 3) % 1; coin(540 + (hash(i) - .5) * 300, 1220 - ph * 400, .7); }
  sticker('С КЕМ ТЫ ПОРУГАЛСЯ', 540, 290, { size: 72, bg: '#fff', fill: INK, sc: pop12(t, t0 + .1), rot: -.04 });
  sticker('ИЗ-ЗА МОНОПОЛИИ?', 540, 430, { size: 82, bg: RED, sc: pop12(t, t0 + .5), rot: .04 });
  if (t > t0 + 1.4) sticker('💬 ПИШИ В КОММЕНТАРИЯХ', 540, 590, { size: 46, bg: '#fff', fill: INK, sc: pop12(t, t0 + 1.4), font: 'Rubik', w: 900, rot: .02 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  if (t < B(2) - .1) sHook(t); else if (t < B(3) - .1) sMagie(t, B(2) - .1); else if (t < B(4) - .1) sIdea(t, B(3) - .1);
  else if (t < B(5) - .1) sDarrow(t, B(4) - .1); else if (t < B(6) - .1) sMoney(t, B(5) - .1); else sCTA(t, B(6) - .1);
  reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
