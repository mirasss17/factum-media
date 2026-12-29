// Director Abdulla Karsakbaev (1926–1983), "Меня зовут Кожа" (1963), noted at Cannes 1967; 100th anniversary on UNESCO list of anniversaries; 200-tenge collector coin, mintage 5,000 (Dec 2026). Sepia 60s-newsreel toon on lemo-opuscar. Generic characters (no likeness), generic coin, no logos.
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { coder } from './chars.js';
import { q, pop12, cam, T, sticker, subs, rays, counter, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j];
const CREAM = '#f3e6c8', SEPIA = '#d8bf8e', TAN = '#b8925e', BROWN = '#5a3e28', DARK = '#2a1d14', RED = '#b8322a', GOLD = '#e0ad4a', GOLD2 = '#b9852c', BLUE = '#3f6b8a';

function filmBG(t, col = CREAM) { screenRect(col); for (let i = 0; i < 70; i++) { reset(); dot(hash(i * 13 + Math.floor(t * 12)) * 1080, hash(i * 7 + Math.floor(t * 12) * 3) * 1920, 2 + hash(i) * 2.5, 'rgba(60,40,20,.18)'); }
  if (Math.floor(t * 12) % 7 === 0) { reset(); stroke([[300 + hash(Math.floor(t * 12)) * 500, 0], [310 + hash(Math.floor(t * 12)) * 500, 1920]], 2, { line: 'rgba(60,40,20,.25)', boil: 0 }); } }
function filmEdges(t) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = DARK; g.fillRect(0, 0, 70, H); g.fillRect(W - 70, 0, 70, H); g.fillStyle = CREAM; const off = (t * 220) % 110; for (let y = -110; y < H + 110; y += 110) { g.beginPath(); g.roundRect(18, y + off, 34, 54, 8); g.roundRect(W - 52, y + off, 34, 54, 8); g.fill(); } const v = g.createRadialGradient(W / 2, H / 2, 500, W / 2, H / 2, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(40,25,10,.45)'); g.fillStyle = v; g.fillRect(0, 0, W, H); g.restore(); }
function coin(x, y, r, t, spin = 1, lbl = '200') { const sx = spin ? .78 + .22 * Math.cos(t * 1.6) : 1; reset(); translate(x, y); scale(sx, 1);
  shape(ell(0, 0, r + 14, r + 14), { fill: GOLD2, lw: 8 }); shape(ell(0, 0, r, r), { fill: GOLD, lw: 5 }); for (let i = 0; i < 40; i++) { const a = i / 40 * TAU; reset(); translate(x, y); scale(sx, 1); dot(Math.cos(a) * (r - 20), Math.sin(a) * (r - 20), 4, GOLD2); }
  reset(); translate(x, y); scale(sx, 1); fillOnly(spline([[-r * .42, r * .25], [-r * .3, -r * .02], [0, -r * .08], [r * .3, -r * .02], [r * .42, r * .25]]), GOLD2, { boil: 0 }); fillOnly(ell(0, -r * .3, r * .2, r * .23), GOLD2, { boil: 0 }); fillOnly(ell(-r * .02, -r * .52, r * .24, r * .08), GOLD2, { boil: 0 }); fillOnly(ell(r * .1, -r * .58, r * .05, r * .05), GOLD2, { boil: 0 });
  if (sx > .5) T(lbl, x, y + r * .62, { size: r * .32, font: 'Russo', w: 400, fill: BROWN, lw: 0, sx }); }
function camera(x, y, s, t) { reset(); stroke([[x, y], [x - 70 * s, y + 260 * s]], 9 * s, { line: DARK }); stroke([[x, y], [x + 70 * s, y + 260 * s]], 9 * s, { line: DARK }); stroke([[x, y], [x, y + 260 * s]], 9 * s, { line: DARK }); shape(rr(x - 110 * s, y - 120 * s, 200 * s, 120 * s, 14 * s), { fill: BROWN, lw: 6 }); shape(rect(x + 90 * s, y - 90 * s, 60 * s, 60 * s), { fill: DARK, lw: 5 }); [[-50, -170], [40, -170]].forEach(([dx, dy], i) => { reset(); translate(x + dx * s, y + dy * s); rotate(t * 3 * (i ? -1 : 1)); shape(ell(0, 0, 55 * s, 55 * s), { fill: DARK, lw: 5 }); for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; dot(Math.cos(a) * 28 * s, Math.sin(a) * 28 * s, 9 * s, SEPIA); } }); reset(); }
function director(x, y, s, t, o = {}) { coder({ x, y, s, face: o.face ?? 1, hood: '#7a5a3a', hoodS: '#5a4028', hair: DARK, skin: '#e2b98f', glasses: false, tie: null, jean: '#3b3026', look: o.look || [1, 0], mouth: o.mouth || { o: 0, sm: .7 }, blink: blinkAt(t + 1), armR: o.armR, armL: o.armL }); const hy = y - 452 * s; reset(); shape(ell(x - 6 * s, hy - 92 * s, 120 * s, 40 * s), { fill: DARK, lw: 6 }); dot(x + 30 * s, hy - 128 * s, 12 * s, DARK); }
function boy(x, y, s, t, o = {}) { coder({ x, y, s, face: o.face ?? -1, hood: BLUE, hoodS: '#2c4e66', hair: DARK, skin: '#e8bf95', glasses: false, tie: null, jean: '#2f3b4a', look: o.look || [-1, 0], mouth: o.mouth || { o: .2, sm: 1 }, blink: blinkAt(t + 3), armR: o.armR, armL: o.armL }); }
function laurel(x, y, r, col = GOLD) { for (const side of [-1, 1]) for (let i = 0; i < 8; i++) { const a = Math.PI / 2 + side * (0.35 + i * .3); reset(); translate(x + Math.cos(a) * r, y + Math.sin(a) * r * 1.05); rotate(a + side * 1.2); shape(ell(0, 0, 34, 14), { fill: col, lw: 4 }); } }

function s1(t) {   // hook — visible on frame 0
  filmBG(t); cam(540, 960, 1.02 + .006 * t, t); rays(540, 960, 20, ['rgba(224,173,74,.22)', 'rgba(224,173,74,0)'], t * .4);
  coin(540, 960, 260, t * .25 + .4, 1);
  sticker('ФИЛЬМ — В КАННАХ', 540, 360, { size: 70, bg: RED, rot: -.03 }); sticker('РЕЖИССЁР — НА МОНЕТЕ', 540, 1440, { size: 64, bg: DARK, fill: GOLD, rot: .02 });
  filmEdges(t);
}
function s2(t, t0) {
  filmBG(t); cam(540, 960, 1.02, t);
  reset(); shape(rect(-60, 1400, 1200, 600), { fill: TAN, lw: 7 }); camera(400, 1150, 1, t); director(190, 1420, .62, t, { face: 1, look: [1, 0] });
  const bx = 780; boy(bx, 1420, .7, t, { face: 1, look: [-1, 0], armR: { h: [80 + 20 * Math.sin(t * 6), -160], bend: 10 } });
  for (let i = 0; i < 3; i++) { const k = ((t - t0) * .5 + i / 3) % 1; reset(); translate(lerp(bx - 60, 120, k), 900 - Math.sin(k * Math.PI) * 220 + i * 40); rotate(-.3 + k * .6); shape([[-50, 0], [50, -14], [0, 20]], { fill: '#fff', lw: 4 }); }
  const k = clamp((t - t0) * 3); reset(); translate(540, 420); rotate(-.06); shape(rect(-330, -60, 660, 210), { fill: DARK, lw: 6 }); reset(); translate(540, 420); rotate(-.06 - .4 * (1 - k)); shape(rect(-330, -120, 660, 60), { fill: CREAM, lw: 6 }); for (let i = 0; i < 6; i++) { reset(); translate(540, 420); rotate(-.06 - .4 * (1 - k)); fillOnly([[-310 + i * 110, -120], [-260 + i * 110, -120], [-300 + i * 110, -60], [-350 + i * 110, -60]], DARK, { boil: 0 }); }
  T('«МЕНЯ ЗОВУТ КОЖА»', 540, 470, { size: 52, font: 'Russo', w: 400, fill: CREAM, lw: 0, rot: -.06 }); T('КОМЕДИЯ · 1963', 540, 545, { size: 40, font: 'Russo', w: 400, fill: GOLD, lw: 0, rot: -.06 });
  filmEdges(t);
}
function s3(t, t0) {
  filmBG(t, '#efdcb6'); cam(540, 960, 1.02, t);
  for (let i = 0; i < 6; i++) { reset(); shape(rect(140 - i * 40, 1180 + i * 70, 800 + i * 80, 70), { fill: i % 2 ? '#a82c24' : RED, lw: 5 }); }
  laurel(540, 820, 230); reset(); shape(ell(540, 820, 170, 170), { fill: DARK, lw: 7 }); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + t; dot(540 + Math.cos(a) * 95, 820 + Math.sin(a) * 95, 30, CREAM); } dot(540, 820, 24, CREAM);
  T(String(Math.round(counter(t, t0 + .1, t0 + 1.4, 1967, v => Math.max(1900, v)))), 540, 420, { size: 170, font: 'Russo', w: 400, fill: DARK, lw: 0, sc: pop12(t, t0 + .05) });
  if (t > t0 + 1.6) sticker('КАННСКИЙ КИНОФЕСТИВАЛЬ', 540, 560, { size: 58, bg: RED, sc: pop12(t, t0 + 1.6), rot: -.02 });
  filmEdges(t);
}
function s4(t, t0) {
  filmBG(t); cam(540, 960, 1.02, t);
  reset(); stroke([[160, 760], [920, 760]], 12, { line: BROWN }); [[220, '1926'], [860, '2026']].forEach(([x, y], i) => { reset(); shape(ell(x, 760, 34, 34), { fill: i ? GOLD : CREAM, lw: 6 }); T(y, x, 680, { size: 64, font: 'Russo', w: 400, fill: DARK, lw: 0 }); });
  const k = clamp((t - t0 - .3) / 1.6); reset(); stroke([[220, 760], [lerp(220, 860, k), 760]], 14, { line: GOLD, boil: 0 });
  T('100 ЛЕТ', 540, 470, { size: 140, font: 'Russo', w: 400, fill: RED, lw: 0, sc: pop12(t, t0 + 1.8) });
  director(540, 1500, .62, t, { look: [0, 0], mouth: { o: 0, sm: .9 } });
  if (t > S(4, 1) - .05) { reset(); translate(830, 1120); rotate(.08); shape(rect(-120, -140, 240, 280), { fill: '#fff', lw: 6 }); fillOnly(rect(-120, -140, 240, 70), RED, { boil: 0 }); T('2026', 830, 1155, { size: 58, font: 'Russo', w: 400, fill: DARK, lw: 0 }); reset(); sticker('ЮНЕСКО: ПАМЯТНАЯ ДАТА', 540, 920, { size: 54, bg: BLUE, sc: pop12(t, S(4, 1)), rot: -.02 }); }
  filmEdges(t);
}
function s5(t, t0) {
  filmBG(t); cam(540, 960, 1.0 + .03 * clamp(t - t0), t); rays(540, 900, 20, ['rgba(224,173,74,.25)', 'rgba(224,173,74,0)'], t * .3);
  if (t < S(5, 1) - .05) { coin(540, 900, 300, 0, 0, '200'); T('200 ТЕНГЕ', 540, 1330, { size: 90, font: 'Russo', w: 400, fill: DARK, lw: 0, sc: pop12(t, t0 + .4) }); sticker('ДЕКАБРЬ 2026', 540, 340, { size: 66, bg: DARK, fill: GOLD, sc: pop12(t, t0 + .1), rot: -.03 }); }
  else { const n = 5; for (let r = 0; r < 4; r++) for (let c = 0; c < n; c++) { const i = r * n + c; if (clamp((t - S(5, 1)) * 10 - i * .3) <= 0) continue; coin(220 + c * 160, 720 + r * 170, 66, t + i, 0, ''); }
    T('ТИРАЖ', 540, 330, { size: 80, font: 'Russo', w: 400, fill: DARK, lw: 0 }); T(Math.round(counter(t, S(5, 1), S(5, 1) + 1.2, 5000, v => v)).toLocaleString('ru-RU'), 540, 470, { size: 150, font: 'Russo', w: 400, fill: RED, lw: 0 }); sticker('ВСЕГО', 540, 1450, { size: 70, bg: DARK, fill: GOLD, sc: pop12(t, S(5, 1) + .9), rot: .02 }); }
  filmEdges(t);
}
function s6(t, t0) {
  filmBG(t, '#e9d6ad'); cam(540, 960, 1.02, t);
  reset(); shape(rr(140, 760, 800, 560, 40), { fill: BROWN, lw: 8 }); shape(rr(190, 800, 600, 470, 30), { fill: '#cfd8cf', lw: 6 }); [[870, 900], [870, 1000]].forEach(([x, y]) => { reset(); shape(ell(x, y, 30, 30), { fill: GOLD, lw: 5 }); }); stroke([[360, 760], [280, 640]], 7, { line: DARK }); stroke([[620, 760], [700, 640]], 7, { line: DARK });
  g.save(); g.beginPath(); g.setTransform(1, 0, 0, 1, 0, 0); g.restore();
  boy(490, 1250, .42, t, { face: 1, look: [0, 0], mouth: { o: .3 * (Math.sin(t * 8) > 0 ? 1 : 0), sm: 1 }, armR: { h: [80, -150], bend: 10 } });
  reset(); shape([[380, 1500], [460, 1500], [450, 1640], [390, 1640]], { fill: RED, lw: 6 }); for (let i = 0; i < 7; i++) dot(390 + hash(i) * 70, 1490 - hash(i * 3) * 30, 16, CREAM);
  sticker('КАКОЙ КАЗАХСТАНСКИЙ ФИЛЬМ', 540, 260, { size: 54, bg: CREAM, fill: DARK, sc: pop12(t, t0 + .05), rot: -.03 }); sticker('ВЫ ПЕРЕСМАТРИВАЕТЕ?', 540, 375, { size: 60, bg: CREAM, fill: DARK, sc: pop12(t, t0 + .25), rot: .02 });
  if (t > S(6, 1)) { sticker('Я — «МЕНЯ ЗОВУТ КОЖА»', 540, 510, { size: 46, bg: RED, sc: pop12(t, S(6, 1)), font: 'Rubik', w: 900, rot: -.02 }); sticker('СМЕЮСЬ КАЖДЫЙ РАЗ', 540, 600, { size: 42, bg: RED, sc: pop12(t, S(6, 1) + .2), font: 'Rubik', w: 900, rot: .01 }); }
  if (t > S(6, 2)) sticker('💬 ПИШИТЕ СВОЙ', 540, 700, { size: 56, bg: DARK, fill: GOLD, sc: pop12(t, S(6, 2)), font: 'Rubik', w: 900, rot: .02 });
  filmEdges(t);
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const F = [s1, s2, s3, s4, s5, s6]; let k = 1; while (k < 6 && t >= B(k + 1) - .1) k++;
  F[k - 1](t, B(k) - .1); reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
