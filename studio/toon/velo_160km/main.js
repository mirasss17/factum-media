// 160 km by bike at −20 °C around Astana (14.12.2026). Winter-night flat toon (navy/ice/orange) on lemo-opuscar. Generic rider, no names/logos.
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { q, pop12, cam, T, sticker, subs, rays, counter } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j];
const NIGHT = '#12203f', NIGHT2 = '#1c2f5a', ICE = '#8fd3ff', SNOW = '#eef6ff', ORANGE = '#ff7a2f', YEL = '#ffd34d', RED = '#e0443a', SKIN = '#e8c09a', DARK = '#26222e', GOLD = '#f2b632';

function snow(t, n = 70, sp = 1, wind = 0) { for (let i = 0; i < n; i++) { const ph = (t * .12 * sp * (0.6 + hash(i)) + hash(i * 3)) % 1; const x = ((hash(i * 7) * 1180 + Math.sin(t * 1.3 + i) * 18 + wind * ph * 600) % 1180 + 1180) % 1180 - 50; reset(); dot(x, -30 + ph * 2000, 4 + hash(i * 5) * 7, SNOW); } }
function sky(top = NIGHT, mid = NIGHT2) { screenRect(top); reset(); fillOnly(rect(-50, 900, 1200, 1100), mid, { boil: 0 }); for (let i = 0; i < 40; i++) { reset(); dot(hash(i * 11) * 1080, hash(i * 13) * 800, 2 + hash(i) * 3, '#c9dcff'); } }
function ground(y = 1460, col = SNOW) { reset(); shape(spline([[-100, y + 30], [200, y - 10], [540, y + 20], [880, y - 15], [1180, y + 25], [1180, 2100], [-100, 2100]]), { fill: col, lw: 7 }); }
function city(y = 1460, col = '#24396b') { reset(); for (let i = 0; i < 9; i++) { const x = i * 130 - 20, h = 180 + hash(i * 9) * 260; shape(rect(x, y - h, 110, h), { fill: col, lw: 5 }); for (let r = 0; r < 5; r++) for (let c = 0; c < 2; c++) if (hash(i * 31 + r * 7 + c) > .45) fillOnly(rect(x + 18 + c * 45, y - h + 30 + r * 48, 26, 26), YEL, { boil: 0, alpha: .85 }); } }
function lamp(x, y) { reset(); stroke([[x, y], [x, y - 380]], 12, { line: DARK }); shape(rr(x - 40, y - 410, 80, 40, 12), { fill: DARK, lw: 5 }); fillOnly([[x - 30, y - 372], [x + 30, y - 372], [x + 150, y], [x - 150, y]], YEL, { boil: 0, alpha: .18 }); }

function ik(h, p, L1, L2, dir = 1) { const dx = p[0] - h[0], dy = p[1] - h[1]; let d = Math.hypot(dx, dy); d = Math.min(d, L1 + L2 - 1); const a = Math.atan2(dy, dx), c = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)); return [h[0] + Math.cos(a - c * dir) * L1, h[1] + Math.sin(a - c * dir) * L1]; }
function limb(a, b, c, w, col) { stroke([a, b, c], w + 12, { line: INK }); stroke([a, b, c], w, { line: col }); }
function wheel(cx, cy, r, ang) { reset(); shape(ell(cx, cy, r, r), { fill: 'rgba(0,0,0,0)', lw: 14 }); for (let i = 0; i < 6; i++) { const a = ang + i / 6 * Math.PI; stroke([[cx - Math.cos(a) * r, cy - Math.sin(a) * r], [cx + Math.cos(a) * r, cy + Math.sin(a) * r]], 3, { line: '#5a5a6a' }); } dot(cx, cy, 10, INK); }
// rider: x,y = ground point between wheels; s scale; ped = pedal angle; o.face mouth, o.strain, o.wave
function rider(x, y, s, t, ped, o = {}) {
  const r = 95 * s, R = [x - 150 * s, y - r], F = [x + 150 * s, y - r], C = [x - 5 * s, y - r + 8 * s], Sd = [x - 70 * s, y - 280 * s], Hd = [x + 115 * s, y - 295 * s];
  wheel(R[0], R[1], r, -ped * .8); wheel(F[0], F[1], r, -ped * .8);
  const pe = a => [C[0] + Math.cos(a) * 48 * s, C[1] + Math.sin(a) * 48 * s];
  const hip = [Sd[0] + 5 * s, Sd[1] - 20 * s], p1 = pe(ped), p2 = pe(ped + Math.PI);
  limb(hip, ik(hip, p2, 140 * s, 140 * s, 1), p2, 34 * s, '#1f2a44');               // far leg
  reset(); stroke([R, C, Sd, R], 14 * s, { line: RED }); stroke([Sd, Hd, C], 14 * s, { line: RED }); stroke([Hd, F], 14 * s, { line: RED });
  stroke([[Sd[0] - 35 * s, Sd[1] - 8 * s], [Sd[0] + 30 * s, Sd[1] - 8 * s]], 16 * s, { line: INK }); stroke([Hd, [Hd[0] - 20 * s, Hd[1] - 45 * s]], 12 * s, { line: INK });
  const bob = Math.sin(ped * 2) * 4 * s, lean = o.strain ? 30 * s : 0;
  const sh = [x + 25 * s + lean, y - 470 * s + bob + lean * .6], hb = [Hd[0] - 20 * s, Hd[1] - 45 * s];
  reset(); shape(spline([[hip[0] - 45 * s, hip[1] + 15 * s], [hip[0] + 35 * s, hip[1] + 10 * s], [sh[0] + 50 * s, sh[1] + 20 * s], [sh[0] - 10 * s, sh[1] - 40 * s], [sh[0] - 60 * s, sh[1] + 10 * s]]), { fill: ORANGE, lw: 7 });   // jacket torso
  limb(hip, ik(hip, p1, 140 * s, 140 * s, 1), p1, 38 * s, '#2b3a5e');               // near leg
  reset(); shape(rr(p1[0] - 26 * s, p1[1] - 10 * s, 52 * s, 22 * s, 8 * s), { fill: DARK, lw: 5 });
  const armTo = h => { limb(sh, ik(sh, h, 115 * s, 110 * s, 1), h, 30 * s, ORANGE); reset(); shape(ell(h[0], h[1], 22 * s, 20 * s), { fill: DARK, lw: 5 }); };
  if (!o.wave) armTo(hb);
  const hx = sh[0] + 45 * s, hy = sh[1] - 85 * s;                                       // head
  reset(); shape(ell(hx, hy, 58 * s, 62 * s), { fill: SKIN, lw: 7 });
  shape(spline([[hx - 64 * s, hy - 5 * s], [hx - 50 * s, hy - 60 * s], [hx + 10 * s, hy - 82 * s], [hx + 66 * s, hy - 35 * s], [hx + 62 * s, hy - 12 * s]]), { fill: ICE, lw: 7 });   // helmet
  shape(rr(hx - 5 * s, hy - 25 * s, 64 * s, 26 * s, 12 * s), { fill: '#3a4a7a', lw: 5 });  // goggles
  shape(rr(hx - 58 * s, hy + 22 * s, 122 * s, 40 * s, 18 * s), { fill: '#d8402f', lw: 6 }); // scarf over mouth
  const tail = Math.sin(t * 8) * 10 * s; shape(spline([[hx - 50 * s, hy + 35 * s], [hx - 120 * s, hy + 25 * s + tail], [hx - 170 * s, hy + 45 * s - tail], [hx - 115 * s, hy + 55 * s], [hx - 50 * s, hy + 55 * s]]), { fill: '#d8402f', lw: 6 });
  if (o.wave) armTo([sh[0] + 190 * s + Math.sin(q(t) * 9) * 25 * s, sh[1] - 170 * s]);
  if (o.frost) for (let i = 0; i < 3; i++) { reset(); dot(hx + 70 * s + i * 22 * s + ((t * 30) % 22) * s, hy + 30 * s - i * 6 * s, (8 - i * 2) * s, 'rgba(238,246,255,.8)'); }
}
function clockFace(x, y, rr0, hh, mm, label) { reset(); shape(ell(x, y, rr0, rr0), { fill: SNOW, lw: 10 }); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; stroke([[x + Math.cos(a) * rr0 * .82, y + Math.sin(a) * rr0 * .82], [x + Math.cos(a) * rr0 * .92, y + Math.sin(a) * rr0 * .92]], 8, { line: INK }); } const ah = (hh % 12 + mm / 60) / 12 * TAU - Math.PI / 2, am = mm / 60 * TAU - Math.PI / 2; stroke([[x, y], [x + Math.cos(ah) * rr0 * .5, y + Math.sin(ah) * rr0 * .5]], 18, { line: INK }); stroke([[x, y], [x + Math.cos(am) * rr0 * .75, y + Math.sin(am) * rr0 * .75]], 11, { line: RED }); dot(x, y, 14, INK); if (label) T(label, x, y + rr0 + 80, { size: 70, font: 'Russo', w: 400, fill: YEL, lw: 10 }); }
function thermo(x, y, s, k) { reset(); shape(rr(x - 34 * s, y - 330 * s, 68 * s, 360 * s, 34 * s), { fill: SNOW, lw: 7 }); shape(ell(x, y + 40 * s, 62 * s, 62 * s), { fill: ICE, lw: 7 }); fillOnly(rr(x - 18 * s, y - 300 * s * k, 36 * s, 320 * s * k + 10 * s, 18 * s), ICE, { boil: 0 }); }
function house(x, by, s, door) { reset(); shape(rect(x - 230 * s, by - 330 * s, 460 * s, 330 * s), { fill: '#3b4f86', lw: 8 }); shape([[x - 280 * s, by - 330 * s], [x, by - 520 * s], [x + 280 * s, by - 330 * s]], { fill: SNOW, lw: 8 }); shape(rect(x - 70 * s, by - 230 * s, 140 * s, 230 * s), { fill: door ? YEL : DARK, lw: 7 }); fillOnly([[x - 70 * s, by], [x + 70 * s, by], [x + 220 * s, by + 120 * s], [x - 220 * s, by + 120 * s]], YEL, { boil: 0, alpha: door ? .3 : 0 }); shape(rr(x + 110 * s, by - 250 * s, 90 * s, 90 * s, 8 * s), { fill: YEL, lw: 6 }); }
function tower(x, by, s) { reset(); for (const d of [-1, 1]) for (let i = 0; i < 5; i++) stroke([[x + d * 20 * s, by - 640 * s], [x + d * (95 - i * 18) * s, by]], 9 * s, { line: SNOW }); shape(rect(x - 30 * s, by - 640 * s, 60 * s, 640 * s), { fill: SNOW, lw: 7 }); shape([[x - 30 * s, by - 640 * s], [x - 150 * s, by - 760 * s], [x + 150 * s, by - 760 * s], [x + 30 * s, by - 640 * s]], { fill: SNOW, lw: 7 }); shape(ell(x, by - 860 * s, 130 * s, 130 * s), { fill: GOLD, lw: 8 }); reset(); fillOnly(ell(x - 45 * s, by - 900 * s, 30 * s, 22 * s), '#fff2b8', { boil: 0 }); }
function book(x, y, s, title1, title2) { reset(); shape(rr(x - 230 * s, y - 300 * s, 460 * s, 600 * s, 24 * s), { fill: '#1f8f72', lw: 9 }); shape(rect(x - 200 * s, y - 300 * s, 30 * s, 600 * s), { fill: '#156b55', lw: 5 }); T(title1, x + 15 * s, y - 80 * s, { size: 58 * s, font: 'Russo', w: 400, fill: GOLD, lw: 0 }); T(title2, x + 15 * s, y + 10 * s, { size: 48 * s, font: 'Russo', w: 400, fill: GOLD, lw: 0 }); reset(); shape(ell(x + 15 * s, y + 160 * s, 70 * s, 70 * s), { fill: GOLD, lw: 6 }); T('★', x + 15 * s, y + 165 * s, { size: 80 * s, fill: '#1f8f72', lw: 0 }); }
const ped = (t, sp = 7) => q(t) * sp;

function s1(t) {     // hook — fully visible on frame 0
  sky(); cam(540, 960, 1.02 + .006 * t, t); city(1440); lamp(160, 1470); lamp(920, 1470); ground(1460);
  rider(540, 1600, 1.15, t, ped(t), { frost: true }); snow(t, 80, 1.4, .3);
  T('160 КМ', 540, 260, { size: 210, font: 'Russo', w: 400, fill: YEL, lw: 16, sc: 1 + .02 * Math.sin(q(t) * 5) });
  sticker('НА ВЕЛОСИПЕДЕ В −20°', 540, 450, { size: 66, bg: ICE, fill: NIGHT, rot: -.03 });
  thermo(950, 900, .8, .15 + .05 * Math.sin(t)); T('−20°', 950, 1010, { size: 54, font: 'Russo', w: 400, fill: '#fff', lw: 10 });
}
function s2(t, t0) {
  if (t < S(2, 1) - .05) { sky('#0b1530', '#12203f'); cam(540, 960, 1.03 + .01 * (t - t0), t); clockFace(540, 900, 300, 3, 0, '3:00 НОЧИ'); sticker('14 ДЕКАБРЯ', 540, 330, { size: 84, bg: YEL, fill: NIGHT, sc: pop12(t, t0 + .05), rot: -.03 }); snow(t, 40, .8); }
  else { sky(); cam(540, 960, 1.02, t); city(1440, '#1d2f5c'); ground(1460); house(330, 1470, 1, true); const k = ss(clamp((t - S(2, 1)) / 2.2)); rider(lerp(560, 800, k), 1620, .8, t, ped(t, 3)); snow(t, 60); sticker('АСТАНА', 540, 330, { size: 80, bg: ICE, fill: NIGHT, sc: pop12(t, S(2, 1) + .1), rot: .03 }); }
}
function s3(t, t0) {
  screenRect(ICE); rays(540, 980, 16, ['#a7ddff', ICE], t * .4); cam(540, 960, 1.02, t);
  reset(); shape(rr(250, 620, 580, 720, 26), { fill: SNOW, lw: 9 }); shape(rr(430, 590, 220, 70, 16), { fill: DARK, lw: 6 });
  T('ПЛАН', 540, 730, { size: 80, font: 'Russo', w: 400, fill: NIGHT, lw: 0 });
  T('160 КМ', 540, 880, { size: 96, font: 'Russo', w: 400, fill: ORANGE, lw: 8, sc: pop12(t, t0 + .2) });
  T('14 ЧАСОВ', 540, 1060, { size: 110, font: 'Russo', w: 400, fill: NIGHT, lw: 0, sc: pop12(t, t0 + .7) });
  if (t > t0 + 1.2) { reset(); stroke([[330, 1200], [400, 1270], [520, 1150]], 22, { line: '#1f8f72' }); }
  rider(820, 1720, .55, t, ped(t, 4));
}
function s4(t, t0) {
  if (t < S(4, 1) - .05) { sky(); cam(540, 960, 1.04, t, 6); ground(1420); for (let i = 0; i < 4; i++) { const x = ((i * 380 - t * 160) % 1500 + 1500) % 1500 - 200; reset(); shape(spline([[x - 160, 1450], [x - 60, 1330], [x + 70, 1350], [x + 170, 1450]]), { fill: SNOW, lw: 7 }); }
    rider(540, 1600, 1.05, t, ped(t, 4), { strain: true, frost: true }); snow(t, 140, 2.6, -1.2); sticker('ПОМЕХИ НА ТРАССЕ', 540, 330, { size: 72, bg: RED, sc: pop12(t, t0 + .05), rot: -.04 }); }
  else { sky('#0b1530', '#12203f'); cam(540, 960, 1.03, t); const hh = counter(t, S(4, 1) + .1, S(4, 1) + 2.0, 1, k => k); const H0 = 14 + 3 * hh; clockFace(540, 880, 280, Math.floor(H0), (H0 % 1) * 60 + t * 40 % 60, null);
    T(`${Math.round(H0)} ЧАСОВ`, 540, 1300, { size: 120, font: 'Russo', w: 400, fill: H0 > 16.5 ? RED : YEL, lw: 12 }); if (t > S(4, 1) + 2.0) sticker('ПОЧТИ 17 ЧАСОВ', 540, 330, { size: 78, bg: RED, sc: pop12(t, S(4, 1) + 2.0), rot: -.03 }); snow(t, 40); }
}
function s5(t, t0) {
  if (t < S(5, 1) - .05) { sky(); cam(540, 960, 1.02, t); city(1440, '#1d2f5c'); ground(1460); tower(540, 1470, 1.05); const k = ss(clamp((t - t0) / 1.0)); rider(lerp(-150, 330, k), 1640, .75, t, ped(t, 6)); reset(); stroke([[560, 1460], [560, 1700]], 10, { line: DARK }); sticker('ФИНИШ', 540, 330, { size: 92, bg: YEL, fill: NIGHT, sc: pop12(t, t0 + .1), rot: -.03 }); snow(t, 50); }
  else { screenRect(NIGHT); rays(540, 1000, 18, [NIGHT2, NIGHT], t * .5); cam(540, 960, 1.02, t);
    reset(); shape([[400, 760], [680, 760], [650, 1000], [430, 1000]], { fill: GOLD, lw: 9 }); shape(rect(500, 1000, 80, 120), { fill: GOLD, lw: 7 }); shape(rr(400, 1110, 280, 70, 14), { fill: '#b88418', lw: 7 }); T('160 КМ', 540, 870, { size: 58, font: 'Russo', w: 400, fill: NIGHT, lw: 0, sc: pop12(t, S(5, 1) + .1) });
    sticker('БОЛЬШЕ ПРЕЖНЕГО РЕКОРДА', 540, 330, { size: 60, bg: YEL, fill: NIGHT, sc: pop12(t, S(5, 1) + .3), rot: -.03 });
    if (t > S(5, 1) + 2.2) sticker('ПРЕЖНИЙ — В БРИТАНИИ', 540, 1360, { size: 62, bg: ICE, fill: NIGHT, sc: pop12(t, S(5, 1) + 2.2), rot: .03 });
    if (t > S(5, 1) + 1.0) T('по словам представителя реестра', 540, 470, { size: 40, w: 700, fill: SNOW, lw: 8 }); snow(t, 30); }
}
function s6(t, t0) {
  screenRect('#e7f3ff'); cam(540, 960, 1.02, t); snow(t, 40, .8);
  const k = ss(clamp((t - t0 - 2.6) / .8));
  if (t < t0 + 2.6) { T('2022', 540, 820, { size: 230, font: 'Russo', w: 400, fill: NIGHT, lw: 0, sc: pop12(t, t0 + .1) }); sticker('НЕ ПЕРВЫЙ МОРОЗ', 540, 330, { size: 74, bg: ORANGE, sc: pop12(t, t0 + .05), rot: -.03 }); rider(540, 1520, .7, t, ped(t, 5), { frost: true }); }
  else { T('150 КМ ЗИМОЙ', 540, 330, { size: 96, font: 'Russo', w: 400, fill: ORANGE, lw: 12, sc: pop12(t, t0 + 2.6) }); book(540, 1000, 1.05 * (0.6 + .4 * k), 'КНИГА', 'РЕКОРДОВ'); T('КАЗАХСТАНА', 540, 1430, { size: 70, font: 'Russo', w: 400, fill: '#1f8f72', lw: 0, sc: pop12(t, t0 + 3.2) }); }
}
function s7(t, t0) {
  sky(); cam(540, 960, 1.02, t); city(1440); ground(1460); rider(540, 1620, .95, t, ped(t, 2), { wave: true, frost: true }); snow(t, 60);
  sticker('А СКОЛЬКО ПРОЕХАЛИ БЫ ВЫ?', 540, 280, { size: 58, bg: SNOW, fill: NIGHT, sc: pop12(t, t0 + .05), rot: -.03 });
  if (t > S(7, 1)) sticker('Я — 3 КМ, ДО КАФЕ ☕', 540, 430, { size: 60, bg: ORANGE, sc: pop12(t, S(7, 1)), font: 'Rubik', w: 900, rot: .02 });
  if (t > S(7, 2)) sticker('💬 ПИШИТЕ СВОЙ ОТВЕТ', 540, 580, { size: 54, bg: ICE, fill: NIGHT, sc: pop12(t, S(7, 2)), font: 'Rubik', w: 900, rot: -.02 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const F = [s1, s2, s3, s4, s5, s6, s7]; let k = 1; while (k < 7 && t >= B(k + 1) - .1) k++;
  F[k - 1](t, B(k) - .1); reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
