// "Pitch drop experiment: ~100 years, 9 drops" — toon (lemo-opuscar engine), chalkboard-lab palette. Generic characters, no likeness.
import { clamp, lerp, ss, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { coder } from './chars.js';
import { q, pop12, cam, T, sticker, tag, subs, rays, counter, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S2 = k => SH['b' + k][1];
const BOARD = '#24433a', BOARD2 = '#2e5548', CHALK = '#eef3e8', YEL = '#ffd34d', RED = '#e8553a', PITCH = '#151017';

function board(t) { screenRect(BOARD); reset(); for (let i = 0; i < 14; i++) { const x = hash(i) * 1080, y = hash(i + 50) * 1300; stroke([[x, y], [x + 80 + hash(i + 9) * 120, y + 10]], 3, { line: '#3a6152' }); } reset(); fillOnly(rect(-100, 1500, 1300, 600), '#8a6a4a', { boil: 0 }); stroke([[-100, 1500], [1200, 1500]], 6); }
// funnel on stand with bell jar; drop = 0..1 growth of hanging drop; beaker below with n drops
function rig(x, y, s, t, { drop = .5, jar = 1, n = 8, fall = 0 } = {}) {
  reset(); translate(x, y); scale(s);
  shape(rr(-200, -40, 400, 40, 10), { fill: '#7a5a3a', lw: 7 });               // base
  shape(rect(-170, -560, 22, 520), { fill: '#888', lw: 5 });                     // stand rod
  shape(rect(-170, -560, 200, 18), { fill: '#888', lw: 5 });                     // arm
  shape(rr(-90, -200, 180, 160, 20), { fill: 'rgba(200,230,255,.35)', lw: 6 });  // beaker
  for (let i = 0; i < n; i++) { const bx = -60 + (i % 4) * 40, by = -70 - Math.floor(i / 4) * 34; shape(ell(bx, by, 20, 16), { fill: PITCH, lw: 3 }); }
  shape([[-110, -620], [110, -620], [14, -470], [-14, -470]], { fill: '#c8d8e8', lw: 6 }); // funnel cone
  shape([[-100, -612], [100, -612], [12, -490], [-12, -490]], { fill: PITCH, lw: 0, stroke: false });
  shape(rect(-14, -470, 28, 50), { fill: '#c8d8e8', lw: 5 });                    // stem
  // hanging drop
  const L = 40 + drop * 120; shape(spline([[-14, -420], [14, -420], [18, -420 + L * .7], [0, -420 + L], [-18, -420 + L * .7]], true, 6), { fill: PITCH, lw: 4 });
  if (fall > 0) { const fy = -420 + L + fall * 180; shape(ell(0, fy, 22, 26), { fill: PITCH, lw: 4 }); }
  if (jar) shape(spline([[-260, -20], [-260, -640], [-200, -740], [0, -770], [200, -740], [260, -640], [260, -20]], false, 6), { fill: null, lw: 6, line: '#bfe6ff' });
  reset();
}
function prof(x, y, s, t, o = {}) {  // generic professor, lab coat
  coder({ x, y, s, face: 1, hood: '#f4f1ea', hoodS: '#ddd6c6', hair: o.hair || '#6a5a4a', beard: o.beard ?? '#6a5a4a', glasses: true, tie: '#2f6ab0', jean: '#3a3a4a', look: [1, 0], mouth: { o: 0, sm: .5 }, blink: blinkAt(t + x * .01), ...o });
}

// ---------- scenes ----------
function sHook(t) {
  const b = S2(1);
  board(t); cam(540, 960, 1 + .02 * t, t);
  rig(540, 1500, 1.25, t, { drop: .7 + .02 * Math.sin(t), n: 8 });
  T('ЭКСПЕРИМЕНТ', 540, 200, { size: 112, font: 'Russo', w: 400, fill: YEL, lw: 16 });
  T('ПОЧТИ 100 ЛЕТ', 540, 330, { size: 92, font: 'Russo', w: 400, fill: '#fff', lw: 16 });
  if (t > b - .05) { sticker('9 КАПЕЛЬ', 820, 620, { size: 80, bg: RED, sc: pop12(t, b), rot: .06 }); }
}
function sStart(t, t0) {
  const b = S2(2);
  board(t); cam(540, 960, 1.02, t);
  tag('АВСТРАЛИЯ · 1927', t, t0 + .05, 60, 130, YEL);
  if (t < b - .05) {
    rig(680, 1500, 1.0, t, { drop: 0, jar: 0, n: 0 });
    prof(300, 1600, 1.15, t, { armR: { h: [200, -160], bend: 30 }, mouth: { o: .2, sm: .7 } });
    // pot pouring pitch
    reset(); translate(560, 820); rotate(.7); shape(rr(-70, -60, 140, 120, 20), { fill: '#666', lw: 6 }); reset();
    const k = (t * 3) % 1; reset(); shape(spline([[610, 860], [640, 900], [660, 940 + k * 10], [650, 960]], false, 6), { fill: null, lw: 14, line: PITCH });
    sticker('БИТУМ', 760, 640, { size: 70, bg: '#fff', fill: INK, sc: pop12(t, t0 + .5), rot: .05 });
  } else {
    rig(540, 1500, 1.2, t, { drop: 0, jar: 1, n: 0 });
    sticker('НАКРЫЛ КОЛПАКОМ', 540, 420, { size: 64, bg: '#fff', fill: INK, sc: pop12(t, b + .1), rot: -.03 });
  }
}
function sHammer(t, t0) {
  const b = S2(3);
  board(t); cam(540, 960, 1.03, t, t > t0 + .9 && t < t0 + 1.3 ? 12 : 0);
  if (t < b - .05) {
    const hit = t > t0 + .9;
    // block of pitch on table
    reset(); shape(rr(560, 1360, 360, 140, 10), { fill: '#7a5a3a', lw: 6 });
    if (!hit) { reset(); shape(rr(640, 1240, 200, 120, 14), { fill: PITCH, lw: 6 }); }
    else { for (let i = 0; i < 7; i++) { const a = hash(i) * TAU, d = ss(clamp((t - t0 - .9) / .5)) * (60 + hash(i + 3) * 80); reset(); translate(740 + Math.cos(a) * d, 1300 + Math.sin(a) * d * .4 - d * .3); rotate(a); shape([[-30, -20], [34, -26], [20, 28], [-26, 22]], { fill: PITCH, lw: 5 }); reset(); } }
    prof(300, 1600, 1.15, t, { armR: { h: hit ? [260, 40] : [160, -260], bend: 20, fist: true }, mouth: hit ? { o: .7, sm: .3 } : { o: 0, sm: .6 }, look: [1, .3] });
    // hammer
    reset(); translate(hit ? 640 : 560, hit ? 1180 : 860); rotate(hit ? 1.2 : -.3); shape(rr(-12, -10, 24, 200, 8), { fill: '#9a6a3a', lw: 5 }); shape(rr(-60, -50, 120, 60, 10), { fill: '#777', lw: 6 }); reset();
    if (hit) sticker('КРАК!', 760, 820, { size: 100, bg: YEL, fill: INK, sc: pop12(t, t0 + .9), rot: .1 });
  } else {
    rig(540, 1500, 1.2, t, { drop: ss(clamp((t - b) / 2.5)) * .6, jar: 1, n: 0 });
    sticker('А ЭТО — ЖИДКОСТЬ', 540, 400, { size: 72, bg: RED, sc: pop12(t, b + .1), rot: -.04 });
  }
}
function sWait(t, t0) {
  const b = S2(4);
  board(t); cam(540, 960, 1.02, t);
  if (t < b - .05) {
    rig(540, 1500, 1.2, t, { drop: .2, jar: 1, n: 0 });
    sticker('1930 · ВОРОНКУ ОТКРЫЛИ', 540, 400, { size: 60, bg: '#fff', fill: INK, sc: pop12(t, t0 + .1), rot: .03 });
  } else {
    // calendar pages flying + year counter
    for (let i = 0; i < 10; i++) { const ph = ((t - b) * .9 + hash(i)) % 1; reset(); translate(540 + (hash(i * 3) - .5) * 700 * ph, 900 - ph * 700); rotate(ph * 3 * (hash(i) - .5)); shape(rect(-60, -70, 120, 140), { fill: '#fbf7ec', lw: 5, alpha: 1 - ph }); reset(); }
    rig(540, 1500, 1.0, t, { drop: .3 + ss(clamp((t - b) / 2)) * .4, jar: 1, n: 1 });
    const y = counter(t, b, b + 1.9, 30, x => String(1930 + Math.round(x)));
    T(y, 540, 400, { size: 150, font: 'Russo', w: 400, fill: YEL, lw: 16 });
    sticker('ЖДЁМ…', 540, 560, { size: 70, bg: RED, sc: pop12(t, b + .2), rot: -.04 });
  }
}
function sKeeper(t, t0) {
  board(t); cam(540, 960, 1.02, t);
  const k = ss(clamp((t - t0) / 6));
  rig(760, 1500, .9, t, { drop: .4 + k * .5, jar: 1, n: 8 });
  // keeper ages: hair darkens to grey
  const hair = k < .5 ? '#5a4a3a' : '#c8c8c8';
  reset(); shape(rr(140, 1300, 240, 30, 8), { fill: '#7a5a3a', lw: 5 }); shape(rect(160, 1330, 20, 170), { fill: '#7a5a3a', lw: 5 }); shape(rect(340, 1330, 20, 170), { fill: '#7a5a3a', lw: 5 });
  prof(260, 1560, 1.05, t, { hair, beard: hair, look: [1, -.2], lid: .2 + k * .4, mouth: { o: 0, sm: -.2 + (1 - k) * .4 }, sq: .96 });
  const yrs = counter(t, t0 + .5, t0 + 6, 52, x => Math.round(x) + ' ' + (Math.round(x) % 10 === 1 && Math.round(x) !== 11 ? 'ГОД' : [2, 3, 4].includes(Math.round(x) % 10) && ![12, 13, 14].includes(Math.round(x)) ? 'ГОДА' : 'ЛЕТ'));
  T(yrs, 540, 330, { size: 130, font: 'Russo', w: 400, fill: YEL, lw: 16 });
  if (t > t0 + 4.5) sticker('НИ РАЗУ НЕ УВИДЕЛ', 540, 500, { size: 66, bg: RED, sc: pop12(t, t0 + 4.5), rot: -.04 });
  if (t > t0 + 4.5) T('😩', 260 + 120, 1000, { size: 80, font: 'Rubik', w: 400, lw: 0 });
}
function sCTA(t, t0) {
  screenRect(YEL); rays(540, 1000, 18, ['#ffdd70', YEL], t * .5); cam(540, 960, 1, t);
  rig(760, 1560, .75, t, { drop: .8, jar: 1, n: 9 });
  coder({ x: 320, y: 1620, s: 1.1, face: 1, hood: '#2f6ab0', hoodS: '#22589a', hair: '#3a2a1c', glasses: false, tie: null, look: [1, 0], mouth: { o: 0, sm: .3 }, lid: .3, blink: blinkAt(t), armR: { h: [60, 40], bend: 40 } });
  sticker('ЖДАЛ БЫ РЕЗУЛЬТАТ', 540, 290, { size: 72, bg: '#fff', fill: INK, sc: pop12(t, t0 + .1), rot: -.04 });
  sticker('ВСЮ ЖИЗНЬ?', 540, 430, { size: 88, bg: RED, sc: pop12(t, t0 + .5), rot: .04 });
  if (t > t0 + 1.4) sticker('💬 ПИШИ В КОММЕНТАРИЯХ', 540, 590, { size: 46, bg: '#fff', fill: INK, sc: pop12(t, t0 + 1.4), font: 'Rubik', w: 900, rot: .02 });
  if (t > t0 + 2.2) sticker('🏆 РЕКОРД ГИННЕССА', 760, 760, { size: 40, bg: INK, fill: YEL, sc: pop12(t, t0 + 2.2), font: 'Rubik', w: 900, rot: -.03 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  if (t < B(2) - .1) sHook(t); else if (t < B(3) - .1) sStart(t, B(2) - .1); else if (t < B(4) - .1) sHammer(t, B(3) - .1);
  else if (t < B(5) - .1) sWait(t, B(4) - .1); else if (t < B(6) - .1) sKeeper(t, B(5) - .1); else sCTA(t, B(6) - .1);
  reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
