// "First song in space: Jingle Bells on a harmonica (Gemini 6, 1965)" — toon (lemo-opuscar engine), retro 60s space-comic palette.
// Silent reel (TTS 429): big captions + synthesized public-domain melody. Generic astronauts, no likeness.
import { clamp, lerp, ss, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { coder } from './chars.js';
import { q, pop12, cam, T, sticker, tag, subs, rays, counter, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S2 = k => SH['b' + k][1];
const SPACE = '#1b1035', SPACE2 = '#2a1a52', PINK = '#ff5fa2', CYAN = '#4fd6e8', YEL = '#ffd34d', RED = '#e8443a', SUIT = '#eef0f4', SILVER = '#c8ccd6';

function space(t) {
  screenRect(SPACE); reset();
  for (let i = 0; i < 70; i++) { const tw = .6 + .4 * Math.sin(t * 3 + i); fillOnly(ell(hash(i) * 1080, hash(i + 70) * 1920, (2 + hash(i + 5) * 3) * tw, (2 + hash(i + 5) * 3) * tw), '#fff', { boil: 0 }); }
  // halftone dots band
  for (let y = 0; y < 8; y++) for (let x = 0; x < 18; x++) fillOnly(ell(x * 62 + (y % 2) * 31, 1700 + y * 30, 4 + y * .8, 4 + y * .8), SPACE2, { boil: 0 });
}
function earth(cy = 2350, r = 900, t = 0) { reset(); shape(ell(540, cy, r, r), { fill: '#2f7fd0', lw: 8 }); for (let i = 0; i < 5; i++) { const a = -2.2 + i * .45 + t * .02; fillOnly(ell(540 + Math.cos(a) * r * .8, cy + Math.sin(a) * r * .8, 120, 60), '#5ab06a', { boil: 0 }); } reset(); stroke(spline([[-100, cy - r + 40], [540, cy - r - 30], [1180, cy - r + 40]], false), 12, { line: CYAN }); }
function capsule(x, y, s, a = 0, t = 0) {
  reset(); translate(x, y); rotate(a); scale(s);
  shape([[-70, -170], [70, -170], [150, 110], [-150, 110]], { fill: '#3a3d48', lw: 7 });
  shape(rect(-70, -230, 140, 60), { fill: '#3a3d48', lw: 6 });
  shape(rr(-170, 110, 340, 110, 14), { fill: SUIT, lw: 7 });
  shape(rr(-60, -110, 50, 70, 16), { fill: CYAN, lw: 5 }); shape(rr(10, -110, 50, 70, 16), { fill: CYAN, lw: 5 });
  reset();
}
function astro(x, y, s, t, o = {}) {
  coder({ x, y, s, face: 1, hood: SUIT, hoodS: SILVER, hair: o.hair || '#6a4a2a', glasses: false, tie: null, jean: SILVER, look: [1, 0], mouth: { o: 0, sm: .6 }, blink: blinkAt(t + x * .01), ...o });
  const hy = y - 452 * s; reset(); shape(ell(x, hy - 20 * s, 175 * s, 175 * s), { fill: null, lw: 7, line: CYAN });
  fillOnly(ell(x - 80 * s, hy - 90 * s, 30 * s, 18 * s), 'rgba(255,255,255,.55)', { boil: 0 });
}
function harmonica(x, y, s, a = 0) { reset(); translate(x, y); rotate(a); scale(s); shape(rr(-90, -26, 180, 52, 8), { fill: SILVER, lw: 6 }); for (let i = 0; i < 8; i++) shape(rect(-78 + i * 20, -8, 12, 16), { fill: INK, lw: 2 }); reset(); }
function bells(x, y, s, t) { reset(); stroke(spline([[x - 90 * s, y], [x, y + 30 * s], [x + 90 * s, y]], false), 8 * s, { line: RED }); for (let i = 0; i < 4; i++) { const bx = x - 70 * s + i * 46 * s, by = y + 14 * s + Math.sin(t * 20 + i) * 6 * s; shape(ell(bx, by, 22 * s, 22 * s), { fill: YEL, lw: 5 }); dot(bx, by + 6 * s, 4 * s); } }
function note(x, y, s, a = 0, c = PINK) { reset(); translate(x, y); rotate(a); scale(s); shape(ell(-14, 18, 18, 13), { fill: c, lw: 4 }); shape(rect(0, -40, 7, 58), { fill: c, lw: 3 }); shape([[0, -40], [34, -26], [34, -10], [7, -22]], { fill: c, lw: 3 }); reset(); }

// ---------- scenes ----------
function sHook(t) {
  space(t); cam(540, 960, 1 + .02 * t, t); earth(2400, 900, t);
  capsule(540, 1180, 1.1, .12 * Math.sin(t), t);
  harmonica(540, 820, 1.6, -.1 + .05 * Math.sin(t * 4));
  for (let i = 0; i < 4; i++) { const ph = (t * .5 + i / 4) % 1; note(540 + Math.sin(ph * 7 + i) * 260, 760 - ph * 500, 1.1, Math.sin(t * 3 + i) * .4, i % 2 ? CYAN : PINK); }
  T('ПЕРВАЯ ПЕСНЯ', 540, 230, { size: 120, font: 'Russo', w: 400, fill: YEL, lw: 16 });
  T('В КОСМОСЕ', 540, 360, { size: 120, font: 'Russo', w: 400, fill: '#fff', lw: 16 });
  sticker('НА ГУБНОЙ ГАРМОШКЕ', 540, 520, { size: 62, bg: PINK, sc: 1 + .04 * Math.sin(q(t) * 5), rot: -.04 });
}
function sCrew(t, t0) {
  const b = S2(2);
  space(t); cam(540, 960, 1.02, t); earth(2500, 900, t);
  tag('ДЕКАБРЬ 1965', t, t0 + .05, 60, 130, YEL);
  if (t < b - .05) {
    capsule(540, 1100, 1.4, .05 * Math.sin(t), t);
    sticker('КОРАБЛЬ «ДЖЕМИНИ-6»', 540, 420, { size: 74, bg: '#fff', fill: INK, sc: pop12(t, t0 + .1), rot: -.03 });
  } else {
    astro(330, 1600, 1.0, t, { hair: '#5a3a24', mouth: { o: 0, sm: .7 } }); astro(750, 1600, 1.0, t, { hair: '#b8935a', look: [-1, 0], mouth: { o: 0, sm: .5 } });
    sticker('УОЛЛИ ШИРРА', 330, 600, { size: 54, bg: YEL, fill: INK, sc: pop12(t, b + .05), rot: -.04 });
    sticker('ТОМ СТАФФОРД', 750, 700, { size: 54, bg: CYAN, fill: INK, sc: pop12(t, b + .3), rot: .04 });
  }
}
function sUFO(t, t0) {
  const b = S2(3);
  space(t); cam(540, 960, 1.03, t, t > b && t < b + .4 ? 8 : 0);
  // radio console
  reset(); shape(rr(80, 1180, 920, 360, 30), { fill: '#3a3d48', lw: 7 }); shape(rr(140, 1230, 360, 240, 20), { fill: '#0c2a1c', lw: 6 });
  for (let i = 0; i < 6; i++) { const yy = 1350 + Math.sin(t * 14 + i) * 50 * (t > b ? 1 : .3); reset(); stroke([[160 + i * 55, 1350], [190 + i * 55, yy]], 6, { line: '#5aff8a' }); }
  for (let i = 0; i < 6; i++) shape(ell(600 + (i % 3) * 120, 1290 + Math.floor(i / 3) * 120, 38, 38), { fill: [RED, YEL, CYAN][i % 3], lw: 5 });
  astro(540, 1180, .75, t, { mouth: { o: .4, sm: .2 }, eyeBig: 1.15, look: [0, -.4], armR: { h: [120, -160], bend: 30 } });
  // blip in the sky
  const k = .6 + .4 * Math.sin(t * 8); reset(); fillOnly(ell(820, 520, 30 * k, 30 * k), RED, { boil: 0 }); stroke([[820, 520], [880, 470]], 3, { line: '#fff' });
  sticker('«ВИЖУ ОБЪЕКТ…»', 400, 420, { size: 68, bg: '#fff', fill: INK, sc: pop12(t, t0 + .1), rot: -.04 });
  if (t > b - .05) { sticker('ОН ПОДАЁТ СИГНАЛ?!', 540, 620, { size: 66, bg: PINK, sc: pop12(t, b), rot: .04 }); T('🛸', 820, 760, { size: 120, font: 'Rubik', w: 400, lw: 0 }); }
}
function sJingle(t, t0) {
  const b = S2(4);
  space(t); rays(540, 1100, 20, [SPACE2, SPACE], t * .6); cam(540, 960, 1 + .015 * Math.sin(t * 8), t);
  const beat = Math.floor((t - t0) / .38) % 2;
  astro(300, 1620, 1.0, t, { hair: '#5a3a24', mouth: { o: .3, sm: .8 }, lid: .3, armR: { h: [60, -130], bend: 40 } });
  harmonica(330, 1230, .55, -.05 + beat * .05);
  astro(720, 1620, 1.0, t, { hair: '#b8935a', look: [-1, 0], mouth: { o: .4, sm: 1 }, armR: { h: [160, -330 - beat * 20], bend: 30 } });
  bells(900, 880 - beat * 20, 1.0, t);
  for (let i = 0; i < 7; i++) { const ph = ((t - t0) * .45 + i / 7) % 1; note(540 + Math.sin(ph * 6 + i) * 380, 1000 - ph * 600, 1.2, Math.sin(t * 3 + i) * .4, [PINK, CYAN, YEL][i % 3]); }
  T('♪ JINGLE BELLS ♪', 540, 260, { size: 100, font: 'Russo', w: 400, fill: YEL, lw: 16 });
  if (t > b - .05) sticker('ПРОНЕСЛИ НА БОРТ ТАЙКОМ', 540, 420, { size: 58, bg: PINK, sc: pop12(t, b), rot: -.03 });
}
function sMuseum(t, t0) {
  const b = S2(5);
  screenRect(t < b - .05 ? SPACE : '#efe6d4'); cam(540, 960, 1.02, t);
  if (t < b - .05) {
    space(t); reset(); shape(rr(240, 900, 600, 420, 30), { fill: YEL, lw: 8 }); T('🏆', 540, 1080, { size: 150, font: 'Rubik', w: 400, lw: 0 }); T('ГИННЕСС', 540, 1240, { size: 70, font: 'Russo', w: 400, fill: INK, lw: 0 });
    sticker('ПЕРВАЯ ПЕСНЯ В КОСМОСЕ', 540, 420, { size: 66, bg: '#fff', fill: INK, sc: pop12(t, t0 + .1), rot: -.03 });
  } else {
    reset(); fillOnly(rect(-100, 1400, 1300, 600), '#b8a07a', { boil: 0 }); stroke([[-100, 1400], [1200, 1400]], 6);
    shape(rect(300, 1150, 480, 250), { fill: '#7a5a3a', lw: 7 }); shape(rr(280, 820, 520, 340, 16), { fill: 'rgba(200,235,255,.35)', lw: 6, line: '#7ac8e8' });
    harmonica(450, 1040, .8, .05); bells(660, 990, .8, 0);
    sticker('СМИТСОНОВСКИЙ МУЗЕЙ', 540, 420, { size: 62, bg: INK, fill: '#fff', sc: pop12(t, b + .05), rot: .03 });
    sticker('ГАРМОШКА + БУБЕНЦЫ', 540, 580, { size: 52, bg: YEL, fill: INK, sc: pop12(t, b + .5), rot: -.03 });
  }
}
function sCTA(t, t0) {
  space(t); rays(540, 1100, 18, [SPACE2, SPACE], t * .5); cam(540, 960, 1, t); earth(2450, 900, t);
  astro(540, 1650, 1.15, t, { mouth: { o: 0, sm: .9 }, look: [.4, -.3], lid: .3, armR: { h: [130, -220], bend: 30 } });
  harmonica(720, 1060, .7, .3);
  sticker('КАКУЮ ПЕСНЮ', 540, 290, { size: 88, bg: '#fff', fill: INK, sc: pop12(t, t0 + .1), rot: -.04 });
  sticker('ТЫ БЫ ВЗЯЛ В КОСМОС?', 540, 440, { size: 70, bg: PINK, sc: pop12(t, t0 + .5), rot: .04 });
  if (t > t0 + 1.4) sticker('💬 ПИШИ В КОММЕНТАРИЯХ', 540, 600, { size: 46, bg: '#fff', fill: INK, sc: pop12(t, t0 + 1.4), font: 'Rubik', w: 900, rot: .02 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  if (t < B(2) - .1) sHook(t); else if (t < B(3) - .1) sCrew(t, B(2) - .1); else if (t < B(4) - .1) sUFO(t, B(3) - .1);
  else if (t < B(5) - .1) sJingle(t, B(4) - .1); else if (t < B(6) - .1) sMuseum(t, B(5) - .1); else sCTA(t, B(6) - .1);
  reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
