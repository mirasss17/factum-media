// Daily long story: Soyuz 23 (Oct 1976) — failed docking, night landing in a blizzard >100 km off target into icy Lake Tengiz (Kazakhstan); wet parachute tipped the capsule, hatch underwater; amphibians stuck in bogs; boat reached them by dawn; rescue took 9+ hours; both survived; the only splashdown of a Soviet/Russian crewed craft. Scifi-toon night style on lemo-opuscar. Generic cosmonauts (no likeness), no logos.
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { coder } from './chars.js';
import { q, pop12, cam, T, sticker, subs, rays, counter, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j];
const SKY1 = '#0b1030', SKY2 = '#23306b', LAKE = '#163f52', LAKE2 = '#1f5a70', ICE = '#d9eef7', ORANGE = '#ff8a3d', RED = '#e8453c', TEAL = '#38d1c0', HULL = '#b8b0a0', HULL2 = '#7d7466', SNOW = '#ffffff', YEL = '#ffd34d', MUD = '#5b4632';

function sky(t, a = SKY1, b = SKY2) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); for (let i = 0; i < 60; i++) { reset(); dot(hash(i * 11) * 1080, hash(i * 7) * 1100, 1.5 + hash(i) * 2.5 * (0.6 + .4 * Math.sin(t * 3 + i)), '#e8ecff'); } }
function blizzard(t, n = 70, k = 1) { for (let i = 0; i < n; i++) { const ph = (t * (.35 + hash(i) * .3) * k + hash(i * 3)) % 1; const x = ((hash(i * 7) * 1300 + ph * 700 * k) % 1300) - 110; reset(); dot(x, -40 + ph * 2000, 3 + hash(i * 5) * 5, 'rgba(255,255,255,.8)'); } }
function lake(y, t, col = LAKE) { reset(); fillOnly(rect(-60, y, 1200, 2000 - y), col, { boil: 0 }); for (let i = 0; i < 8; i++) { reset(); stroke(Array.from({ length: 13 }, (_, j) => [-60 + j * 100, y + 40 + i * 90 + Math.sin(t * 2 + j * .8 + i) * 10]), 5, { line: LAKE2, boil: 0 }); } for (let i = 0; i < 6; i++) { reset(); shape(ell(80 + hash(i) * 920, y + 60 + hash(i * 3) * 600 + Math.sin(t + i) * 6, 50 + hash(i * 5) * 50, 14), { fill: ICE, lw: 4 }); } }
function capsule(x, y, s, rot = 0, o = {}) { reset(); translate(x, y); rotate(rot); scale(s, s); shape([[-90, -110], [90, -110], [150, 80], [-150, 80]], { fill: HULL, lw: 7 }); shape(rr(-160, 70, 320, 40, 18), { fill: HULL2, lw: 6 }); shape(ell(-30, -30, 30, 30), { fill: o.lit ? YEL : '#2a3550', lw: 5 }); shape(rr(30, -70, 60, 90, 14), { fill: HULL2, lw: 5 }); fillOnly([[-150, 80], [-120, 10], [-60, 60]], 'rgba(60,40,30,.35)', { boil: 0 }); reset(); }
function chute(x, y, s, t, open = 1) { reset(); const w = 260 * s * open, h = 170 * s; shape(spline([[x - w, y], [x - w * .7, y - h], [x, y - h * 1.2], [x + w * .7, y - h], [x + w, y]]), { fill: ORANGE, lw: 6 }); for (let i = -2; i <= 2; i++) { reset(); stroke([[x + i * w * .45, y], [x, y + 240 * s]], 3, { line: '#f4e2c8' }); } reset(); for (let i = -1; i <= 1; i += 2) fillOnly([[x + i * w * .35, y - h * .9], [x + i * w * .55, y - h * .75], [x + i * w * .55, y]], '#fff', { boil: 0, alpha: .25 }); }
function cosmo(x, y, s, t, o = {}) { coder({ x, y, s, face: o.face ?? 1, hood: '#eef1f5', hoodS: '#c5ccd6', hair: '#3a2a20', skin: '#e6bf98', glasses: false, tie: null, jean: '#c5ccd6', look: o.look || [0, 0], mouth: o.mouth || { o: 0, sm: .4 }, blink: blinkAt(t + x * .01), armR: o.armR, armL: o.armL }); }
function splash(x, y, t, k) { for (let i = 0; i < 16; i++) { const a = -Math.PI * (i / 15), r = 60 + k * 260 * (0.6 + hash(i) * .6); reset(); dot(x + Math.cos(a) * r, y + Math.sin(a) * r * 1.2 + k * k * 200, 18 * (1 - k * .6), ICE); } }
function interior(t, tilt = 0, cold = 0) { screenRect('#1c2236'); reset(); translate(540, 980); rotate(tilt); shape(ell(0, 0, 520, 520), { fill: '#3a3f55', lw: 9 }); shape(ell(240, -260, 110, 110), { fill: cold > .5 ? '#0e3442' : '#0d1530', lw: 8 }); if (cold > .5) for (let i = 0; i < 6; i++) { reset(); translate(540, 980); rotate(tilt); dot(200 + hash(i) * 80, -300 + ((t * 30 + i * 30) % 90), 6, '#7cc6e0'); } reset();
  cosmo(400 + 0 * tilt, 1340, .62, t, { look: [1, -1], mouth: { o: 0, sm: 0 } }); cosmo(690, 1360, .62, t + 1, { face: -1, look: [-1, -1], mouth: { o: 0, sm: 0 } });
  if (cold) for (let i = 0; i < 14; i++) { reset(); stroke([[hash(i) * 1080, hash(i * 3) * 300 + 300], [hash(i) * 1080 + 20, hash(i * 3) * 300 + 330]], 4, { line: 'rgba(200,240,255,.5)', boil: 0 }); } }

function s1(t) {   // hook — visible on frame 0
  if (t < 2.6) { sky(t); blizzard(t, 50); cam(540, 960, 1.02 + .01 * t, t); lake(1250, t); const k = clamp(t / 2.4); const y = lerp(930, 1150, ss(k)); chute(540, y - 260, 1, t); capsule(540, y, .9, Math.sin(t * 2) * .08); if (k > .95) splash(540, 1250, t, clamp((t - 2.3) * 3)); }
  else { screenRect('#141a30'); cam(540, 960, 1.04, t); reset(); shape(ell(540, 1000, 400, 400), { fill: HULL, lw: 9 }); shape(ell(540, 1000, 300, 300), { fill: '#0d1530', lw: 8 }); g.save(); cosmo(440, 1240, .5, t, { look: [1, 0] }); cosmo(640, 1250, .5, t + 1, { face: -1, look: [-1, 0] }); g.restore(); blizzard(t, 40); }
  T('В ЭТО ОЗЕРО УПАЛ', 540, 300, { size: 76, font: 'Russo', w: 400, fill: SNOW, lw: 12, line: SKY1 }); T('КОСМИЧЕСКИЙ КОРАБЛЬ', 540, 395, { size: 64, font: 'Russo', w: 400, fill: ORANGE, lw: 12, line: SKY1 });
  sticker('…С ЛЮДЬМИ ВНУТРИ', 540, 530, { size: 62, bg: RED, rot: -.03 });
}
function station(x, y, s, t) { reset(); shape(rr(x - 200 * s, y - 50 * s, 400 * s, 100 * s, 30 * s), { fill: '#d5d0c4', lw: 6 }); for (const d of [-1, 1]) { reset(); shape(rect(x + d * 220 * s - (d > 0 ? 0 : 260 * s), y - 70 * s, 260 * s, 140 * s), { fill: '#2b4c8c', lw: 5 }); for (let i = 1; i < 4; i++) { reset(); stroke([[x + d * 220 * s - (d > 0 ? 0 : 260 * s) + i * 65 * s, y - 70 * s], [x + d * 220 * s - (d > 0 ? 0 : 260 * s) + i * 65 * s, y + 70 * s]], 3, { line: '#6f93d8', boil: 0 }); } } }
function s2(t, t0) {
  sky(t, '#05071a', '#101640'); cam(540, 960, 1.02, t); reset(); shape(ell(540, 2300, 1200, 600), { fill: '#2f6fb0', lw: 0 });
  station(540, 620, 1, t); const k = ss(clamp((t - t0) / 1.4)); capsule(540, lerp(1400, 900, k), .55, Math.PI);
  T('ОКТЯБРЬ 1976', 540, 280, { size: 80, font: 'Russo', w: 400, fill: YEL, lw: 10, line: SKY1, sc: pop12(t, t0 + .05) });
  if (t > t0 + 1.2 && t < S(2, 1)) { for (let i = 0; i < 8; i++) { reset(); stroke([[540, 790], [540 + Math.cos(i) * 80, 790 + Math.sin(i * 2) * 50]], 5, { line: YEL }); } T('✕', 540, 790, { size: 160, font: 'Russo', w: 400, fill: RED, lw: 10, line: SKY1, sc: pop12(t, t0 + 1.2) }); }
  if (t >= S(2, 1)) { for (let i = 0; i < 3; i++) { const r = 60 + ((t * 120 + i * 60) % 180); reset(); stroke(Array.from({ length: 13 }, (_, j) => { const a = Math.PI * .6 + j / 12 * Math.PI * .8; return [540 + Math.cos(a) * r, 1000 + Math.sin(a) * r]; }), 7, { line: TEAL, alpha: 1 - r / 260, boil: 0 }); } sticker('СТЫКОВКА СОРВАЛАСЬ', 540, 1300, { size: 60, bg: RED, sc: pop12(t, S(2, 1)), rot: -.02 }); sticker('ПРИКАЗ: ВОЗВРАЩАТЬСЯ', 540, 1430, { size: 56, bg: '#1b2550', fill: TEAL, sc: pop12(t, S(2, 1) + .5), rot: .02 }); }
}
function s3(t, t0) {
  if (t < S(3, 1) - .05) { sky(t, '#0a0d24', '#3a1d3a'); cam(540, 960, 1.02, t, 4); for (let i = 0; i < 12; i++) { reset(); stroke([[540 + (hash(i) - .5) * 160, 900], [540 + (hash(i) - .5) * 260, 300 - ((t * 900 + i * 90) % 400)]], 14 - i * .7, { line: i % 2 ? ORANGE : YEL, alpha: .8 }); } capsule(540, 980, .8, .2 + Math.sin(t * 9) * .04); reset(); shape(ell(560, 1080, 220, 70), { fill: 'rgba(255,138,61,.55)', lw: 0 }); blizzard(t, 30, 1.5);
    sticker('НОЧЬ · БУРАН', 540, 360, { size: 74, bg: '#1b2550', fill: SNOW, sc: pop12(t, t0 + .1), rot: -.03 }); }
  else { screenRect('#c9c3a8'); cam(540, 960, 1.02, t); for (let i = 0; i < 20; i++) { reset(); stroke([[hash(i) * 1080, hash(i * 3) * 1920], [hash(i) * 1080 + 60, hash(i * 3) * 1920 + 10]], 3, { line: '#a79f82', boil: 0 }); } reset(); shape(spline([[640, 1080], [760, 1020], [900, 1110], [860, 1260], [700, 1280], [600, 1190]]), { fill: LAKE2, lw: 7 });
    reset(); g.save(); g.setLineDash([16, 12]); shape(ell(300, 760, 90, 90), { fill: 'rgba(0,0,0,0)', line: RED, lw: 7, boil: 0 }); g.restore(); T('ПЛАН', 300, 640, { size: 52, font: 'Russo', w: 400, fill: RED, lw: 0 });
    const k = ss(clamp((t - S(3, 1)) / 1.4)); reset(); g.save(); g.setLineDash([22, 14]); stroke([[300, 760], [lerp(300, 740, k), lerp(760, 1150, k)]], 8, { line: SKY1, boil: 0 }); g.restore(); if (k > .95) { capsule(740, 1150, .3, 0); }
    sticker('ПРОМАХ > 100 КМ', 540, 360, { size: 74, bg: RED, sc: pop12(t, S(3, 1) + .1), rot: -.03 }); blizzard(t, 50, 1.5); }
}
function s4(t, t0) {
  sky(t); blizzard(t, 60, 1.3); cam(540, 960, 1.03, t, t - t0 < .5 ? 10 : 0); lake(1150, t); const k = clamp((t - t0) / .5); capsule(540, lerp(900, 1180, ss(k)), .95, .1); chute(540, lerp(640, 1100, ss(k)), 1, t, 1 - .5 * k); splash(540, 1160, t, clamp((t - t0 - .3) * 1.5));
  sticker('ЛЕДЯНОЕ ОЗЕРО ТЕНГИЗ', 540, 320, { size: 62, bg: '#1b2550', fill: TEAL, sc: pop12(t, t0 + .2), rot: -.03 }); sticker('А НЕ СТЕПЬ', 540, 450, { size: 60, bg: RED, sc: pop12(t, t0 + .8), rot: .03 });
}
function s5(t, t0) {
  if (t < S(5, 1) - .05) { sky(t); blizzard(t, 60, 1.3); cam(540, 960, 1.02, t); const tip = ss(clamp((t - t0) / 2)) * 1.25; lake(1050, t); reset(); fillOnly(spline([[700, 1080], [860, 1150], [1060, 1120], [1100, 1260], [780, 1240]]), ORANGE, { boil: 0, alpha: .9 }); capsule(520, 1060, .95, tip); reset(); fillOnly(rect(-60, 1110, 1200, 900), 'rgba(22,63,82,.85)', { boil: 0 }); reset(); stroke([[560, 1040], [760, 1120]], 4, { line: '#f4e2c8' }); sticker('МОКРЫЙ ПАРАШЮТ ТЯНЕТ', 540, 330, { size: 58, bg: ORANGE, sc: pop12(t, t0 + .1), rot: -.03 }); }
  else { interior(t, .5); reset(); sticker('ЛЮК — ПОД ВОДОЙ', 540, 330, { size: 70, bg: '#1b2550', fill: TEAL, sc: pop12(t, S(5, 1)), rot: -.03 }); if (t > S(5, 2) - .05) sticker('ВЫЙТИ НЕВОЗМОЖНО', 540, 460, { size: 66, bg: RED, sc: pop12(t, S(5, 2)), rot: .02 }); }
}
function s6(t, t0) {
  if (t < S(6, 1) - .05) { sky(t); blizzard(t, 50, 1.2); cam(540, 960, 1.02, t, 3); reset(); fillOnly(rect(-60, 1200, 1200, 800), MUD, { boil: 0 }); for (let i = 0; i < 9; i++) { reset(); shape(ell(hash(i) * 1080, 1260 + hash(i * 3) * 500, 80, 20), { fill: '#3e2f22', lw: 0 }); } reset(); shape(rr(260, 1000, 560, 200, 30), { fill: '#5d7a3a', lw: 7 }); shape(rr(560, 900, 220, 130, 20), { fill: '#6e8f45', lw: 6 }); fillOnly(rr(590, 925, 160, 70, 12), '#9fd3e6', { boil: 0 }); for (const wx of [360, 720]) { reset(); translate(wx, 1210); rotate(t * 12); shape(ell(0, 0, 80, 80), { fill: '#222', lw: 6 }); for (let k = 0; k < 6; k++) dot(Math.cos(k) * 50, Math.sin(k) * 50, 8, '#555'); reset(); for (let k = 0; k < 4; k++) dot(wx - 90 - ((t * 300 + k * 40) % 160), 1170 - k * 20, 14, '#7a5d40'); } reset(); fillOnly(rect(-60, 1240, 1200, 800), 'rgba(91,70,50,.92)', { boil: 0 }); sticker('АМФИБИИ ЗАСТРЯЛИ В БОЛОТАХ', 540, 340, { size: 52, bg: MUD, fill: YEL, sc: pop12(t, t0 + .1), rot: -.03 }); }
  else { interior(t, .3, 1); const hrs = 1 + Math.floor((t - S(6, 1)) * 2.2); reset(); shape(ell(540, 620, 110, 110), { fill: SNOW, lw: 7 }); stroke([[540, 620], [540 + Math.cos(t * 6) * 80, 620 + Math.sin(t * 6) * 80]], 9, { line: SKY1 }); stroke([[540, 620], [540 + Math.cos(t * .5) * 55, 620 + Math.sin(t * .5) * 55]], 12, { line: RED }); T(`${Math.min(hrs, 8)} Ч…`, 540, 790, { size: 70, font: 'Russo', w: 400, fill: TEAL, lw: 8, line: SKY1 }); sticker('ЧАС ЗА ЧАСОМ', 540, 330, { size: 70, bg: '#1b2550', fill: SNOW, sc: pop12(t, S(6, 1)), rot: -.02 }); }
}
function s7(t, t0) {
  sky(t, '#2b2f63', '#e7926b'); blizzard(t, 25, .8); cam(540, 960, 1.02, t); lake(1150, t, '#244b63'); capsule(820, 1160, .55, 1.25); reset(); fillOnly(rect(-60, 1190, 1200, 900), 'rgba(36,75,99,.85)', { boil: 0 });
  const bx = lerp(-100, 520, ss(clamp((t - t0) / 2.6))); reset(); shape([[bx - 160, 1190], [bx + 160, 1190], [bx + 110, 1250], [bx - 110, 1250]], { fill: '#c8432f', lw: 7 }); cosmo(bx - 50, 1200, .32, t, { face: 1, look: [1, 0] }); cosmo(bx + 60, 1200, .32, t + 2, { face: 1, look: [1, 0] }); reset(); stroke([[bx - 120, 1150], [bx - 200, 1240 + Math.sin(t * 6) * 20]], 7, { line: '#7a5d40' });
  sticker('ПОД УТРО…', 540, 340, { size: 80, bg: YEL, fill: SKY1, sc: pop12(t, t0 + .1), rot: -.03 }); sticker('ЛОДКА!', 540, 470, { size: 70, bg: RED, sc: pop12(t, t0 + 1.4), rot: .03 });
}
function s8(t, t0) {
  if (t < S(8, 1) - .05) { sky(t, '#3a4a8a', '#f0b27e'); cam(540, 960, 1.02, t); lake(1350, t, '#2d5a73'); const k = ss(clamp((t - t0) / 3)); const hy = lerp(700, 560, k); reset(); shape(rr(360, hy - 90, 360, 150, 70), { fill: '#3c6e47', lw: 7 }); shape(rect(700, hy - 40, 260, 30), { fill: '#3c6e47', lw: 6 }); fillOnly(rr(390, hy - 70, 120, 70, 20), '#9fd3e6', { boil: 0 }); reset(); stroke([[540 - 300 * Math.cos(t * 30), hy - 110], [540 + 300 * Math.cos(t * 30), hy - 110]], 10, { line: '#222' }); stroke([[540, hy + 60], [540, lerp(1300, 1000, k) - 110]], 5, { line: '#ddd' }); capsule(540, lerp(1300, 1000, k), .6, 0);
    T(`${Math.round(counter(t, t0 + .2, t0 + 2.6, 9, v => v))}+ ЧАСОВ`, 540, 320, { size: 110, font: 'Russo', w: 400, fill: SNOW, lw: 12, line: SKY1 }); }
  else { sky(t, '#f7c99a', '#f3e1c2'); rays(540, 1100, 18, ['rgba(255,255,255,.35)', 'rgba(255,255,255,0)'], t * .4); cam(540, 960, 1.02, t); cosmo(400, 1500, .7, t, { look: [1, 0], mouth: { o: .2, sm: 1 } }); cosmo(690, 1510, .7, t + 1, { face: -1, look: [-1, 0], mouth: { o: .2, sm: 1 } }); 
    sticker('ОБА ВЫЖИЛИ', 540, 380, { size: 96, bg: TEAL, fill: SKY1, sc: pop12(t, S(8, 1)), rot: -.03 }); }
}
function s9(t, t0) {
  sky(t, '#0d1238', '#30407a'); cam(540, 960, 1.02, t); reset(); shape(spline([[240, 900], [520, 760], [860, 860], [900, 1180], [600, 1300], [260, 1180]]), { fill: '#c9c3a8', lw: 7 }); shape(spline([[560, 1000], [660, 980], [700, 1060], [620, 1110], [540, 1070]]), { fill: LAKE2, lw: 5 }); const pulse = 1 + .15 * Math.sin(t * 5); reset(); shape(ell(620, 1040, 26 * pulse, 26 * pulse), { fill: YEL, lw: 5 }); capsule(620, 960, .22, 1.2);
  sticker('ЕДИНСТВЕННОЕ ПРИВОДНЕНИЕ', 540, 320, { size: 56, bg: TEAL, fill: SKY1, sc: pop12(t, t0 + .1), rot: -.03 }); { const al = clamp((t - t0 - .6) * 2); T('советского или российского', 540, 440, { size: 46, w: 900, fill: SNOW, lw: 8, line: SKY1, alpha: al }); T('корабля с экипажем', 540, 500, { size: 46, w: 900, fill: SNOW, lw: 8, line: SKY1, alpha: al }); }
  if (t > S(9, 1) - .05) sticker('В КАЗАХСТАНЕ', 540, 1480, { size: 90, bg: YEL, fill: SKY1, sc: pop12(t, S(9, 1)), rot: .02 });
}
function s10(t, t0) {
  interior(t, 0, 0); for (let i = 0; i < 8; i++) { const ph = ((t - t0) * .4 + i / 8) % 1; T(String(1 + Math.floor((t - t0) * 9) + i * 37), i % 2 ? 150 + hash(i) * 120 : 810 + hash(i) * 120, 1250 - ph * 500, { size: 50, font: 'Russo', w: 400, fill: TEAL, lw: 6, line: SKY1, alpha: 1 - ph }); }
  sticker('ЧТО БЫ ВЫ ДЕЛАЛИ', 540, 260, { size: 62, bg: SNOW, fill: SKY1, sc: pop12(t, t0 + .05), rot: -.03 }); sticker('9 ЧАСОВ В КАПСУЛЕ?', 540, 380, { size: 62, bg: SNOW, fill: SKY1, sc: pop12(t, t0 + .25), rot: .02 });
  if (t > S(10, 1)) sticker('Я БЫ СЧИТАЛ ДО ТЫСЯЧИ', 540, 520, { size: 50, bg: ORANGE, sc: pop12(t, S(10, 1)), font: 'Rubik', w: 900, rot: -.02 });
  if (t > S(10, 2)) sticker('💬 ПИШИТЕ СВОЁ', 540, 640, { size: 56, bg: TEAL, fill: SKY1, sc: pop12(t, S(10, 2)), font: 'Rubik', w: 900, rot: .02 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const F = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10]; let k = 1; while (k < 10 && t >= B(k + 1) - .1) k++;
  F[k - 1](t, B(k) - .1); reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
