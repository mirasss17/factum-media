// «Итоги-2026 · Спорт» — motion-design data reel (series template). Facts: Shaidorov Olympic gold, figure skating, Milan 13.02.2026, 291.58 (24.kg, digitalbusiness.kz, Meduza, The Star); Asian Games 2026 Japan: 84 medals = 12/24/48, 8th place (olympic.kz, 24.kz, liter.kz, bes.media); Degtyarev world para powerlifting title, Dec 2026, Bahrain (paralympic.org, bes.media). Generic silhouettes, no logos.
import { clamp, lerp, ss, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { q, pop12, cam, T, sticker, subs, rays, counter, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j];
const NAVY = '#0b1638', NAVY2 = '#16275e', SKY = '#00afca', GOLD = '#fec50c', SILV = '#c9d3df', BRZ = '#d98b4a', WHITE = '#ffffff', ICE = '#dff6ff', RED = '#ff4d5a';
const eo = x => 1 - Math.pow(1 - clamp(x), 3), eb = x => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };

function bgGrad(t, a = NAVY, b = NAVY2) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.globalAlpha = .07; g.strokeStyle = WHITE; g.lineWidth = 2; for (let x = -200; x < W + 400; x += 90) { g.beginPath(); g.moveTo(x + (t * 30) % 90, 0); g.lineTo(x - 400 + (t * 30) % 90, H); g.stroke(); } g.globalAlpha = 1;
  for (let i = 0; i < 26; i++) { const y = (hash(i * 3) * H - t * (20 + hash(i) * 40)) % H; g.globalAlpha = .25 + .25 * Math.sin(t * 2 + i); g.fillStyle = i % 3 ? SKY : GOLD; g.beginPath(); g.arc(hash(i * 7) * W, y < 0 ? y + H : y, 3 + hash(i * 5) * 4, 0, TAU); g.fill(); } g.restore(); }
function header(t) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, 0, W, 120); g.fillStyle = GOLD; g.fillRect(0, 116, W * clamp(t / TOTAL), 6); g.restore();
  T('ИТОГИ 2026', 210, 64, { size: 40, font: 'Russo', w: 400, fill: WHITE, lw: 0 }); reset(); shape(rr(430, 34, 210, 60, 30), { fill: SKY, lw: 0, boil: 0 }); T('01 · СПОРТ', 535, 66, { size: 34, font: 'Russo', w: 400, fill: NAVY, lw: 0 }); T('factum.today', 900, 64, { size: 30, font: 'Rubik', w: 400, fill: 'rgba(255,255,255,.6)', lw: 0 }); }
function wipe(t, at, col = GOLD) { const k = (t - at) / .45; if (k < 0 || k > 1) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const x0 = lerp(-1400, W + 200, ss(k)); g.fillStyle = col; g.beginPath(); g.moveTo(x0, 0); g.lineTo(x0 + 700, 0); g.lineTo(x0 + 300, H); g.lineTo(x0 - 400, H); g.fill(); g.fillStyle = SKY; g.beginPath(); g.moveTo(x0 + 700, 0); g.lineTo(x0 + 760, 0); g.lineTo(x0 + 360, H); g.lineTo(x0 + 300, H); g.fill(); g.restore(); }
function medal(x, y, r, col, t, txt = '1', spin = 1) { const sx = spin ? .82 + .18 * Math.cos(t * 1.6) : 1; reset(); stroke([[x - r * .55, y - r * 2.1], [x, y - r * .9]], 26, { line: SKY, boil: 0 }); stroke([[x + r * .55, y - r * 2.1], [x, y - r * .9]], 26, { line: '#0089a0', boil: 0 }); reset(); translate(x, y); scale(sx, 1); shape(ell(0, 0, r, r), { fill: col, lw: 8, boil: 0 }); shape(ell(0, 0, r * .74, r * .74), { fill: 'rgba(255,255,255,.18)', lw: 5, boil: 0 }); reset(); if (sx > .6) T(txt, x, y + r * .22, { size: r * .8, font: 'Russo', w: 400, fill: NAVY, lw: 0 }); g.save(); g.globalAlpha = .5; reset(); fillOnly(ell(x - r * .35, y - r * .4, r * .18, r * .1), WHITE, { boil: 0 }); g.restore(); }
function plate(name, sub, y, t, at, col = SKY) { const k = eo((t - at) / .5); if (k <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = k; const x = lerp(-700, 80, k); g.fillStyle = col; g.fillRect(x, y - 70, 18, 140); g.fillStyle = 'rgba(11,22,56,.88)'; g.fillRect(x + 18, y - 70, 860, 140); g.restore(); T(name, lerp(-400, 510, k), y - 12, { size: 58, font: 'Russo', w: 400, fill: WHITE, lw: 0 }); T(sub, lerp(-400, 510, k), y + 44, { size: 34, font: 'Rubik', w: 900, fill: col, lw: 0 }); }
function skater(x, y, s, t) { reset(); translate(x, y); rotate(Math.sin(t * 2) * .05); scale(s, s); const col = WHITE; shape(ell(0, -260, 38, 38), { fill: col, lw: 0, boil: 0 }); fillOnly(spline([[-30, -215], [35, -215], [50, -60], [0, -40], [-45, -60]]), col, { boil: 0 }); stroke([[30, -200], [170, -250 + Math.sin(t * 3) * 20]], 22, { line: col, boil: 0 }); stroke([[-30, -200], [-160, -160]], 22, { line: col, boil: 0 }); stroke([[0, -60], [10, 80]], 26, { line: col, boil: 0 }); stroke([[-10, -60], [-170, -10]], 24, { line: col, boil: 0 }); stroke([[-30, 85], [50, 85]], 8, { line: GOLD, boil: 0 }); reset(); }
function lifter(x, y, s, t, k) { reset(); translate(x, y); scale(s, s); shape(rr(-260, 40, 520, 40, 14), { fill: '#2c3f7a', lw: 0, boil: 0 }); stroke([[-200, 80], [-200, 170]], 16, { line: '#2c3f7a', boil: 0 }); stroke([[200, 80], [200, 170]], 16, { line: '#2c3f7a', boil: 0 }); fillOnly(ell(-180, 10, 40, 40), WHITE, { boil: 0 }); fillOnly(rr(-150, -10, 280, 50, 25), WHITE, { boil: 0 }); const by = lerp(-60, -230, k); stroke([[-80, 0], [-60, by]], 18, { line: WHITE, boil: 0 }); stroke([[60, 0], [40, by]], 18, { line: WHITE, boil: 0 }); stroke([[-300, by], [300, by]], 12, { line: SILV, boil: 0 }); for (const d of [-1, 1]) for (let i = 0; i < 3; i++) shape(rr(d * (230 + i * 26) - 12, by - (70 - i * 10), 24, (140 - i * 20), 6), { fill: [RED, SKY, GOLD][i], lw: 0, boil: 0 }); reset(); }

function s1(t) { // hook on frame 0
  bgGrad(t); cam(540, 960, 1.0 + .006 * t, t); const k = (t - S(1, 1)) ;
  if (t < S(1, 1) - .05) { rays(540, 1120, 20, ['rgba(254,197,12,.22)', 'rgba(254,197,12,0)'], t * .25); medal(540, 1150, 190, GOLD, t, '1');
    T('ВПЕРВЫЕ', 540, 330, { size: 92, font: 'Russo', w: 400, fill: GOLD, lw: 0 }); T('В ИСТОРИИ', 540, 430, { size: 92, font: 'Russo', w: 400, fill: WHITE, lw: 0 });
    sticker('ОЛИМПИЙСКОЕ ЗОЛОТО', 540, 560, { size: 60, bg: SKY, fill: NAVY, rot: -.02, sc: 1 }); sticker('В ФИГУРНОМ КАТАНИИ', 540, 670, { size: 56, bg: WHITE, fill: NAVY, rot: .02, sc: 1 }); }
  else { const a = eb((t - S(1, 1)) / .6); T('2026', 540, 900, { size: 300 * a, font: 'Russo', w: 400, fill: GOLD, lw: 0 }); T('ИТОГИ ГОДА', 540, 1100, { size: 96, font: 'Russo', w: 400, fill: WHITE, lw: 0, alpha: clamp((t - S(1, 1) - .2) * 3) }); reset(); const bw = 520 * eo((t - S(1, 1) - .4) / .5); shape(rr(540 - bw / 2, 1170, bw, 90, 45), { fill: SKY, lw: 0, boil: 0 }); if (bw > 400) T('СПОРТ', 540, 1232, { size: 64, font: 'Russo', w: 400, fill: NAVY, lw: 0 }); }
}
function s2(t, t0) {
  bgGrad(t, '#0a2a4a', '#0d4f73'); cam(540, 960, 1.01, t); reset(); fillOnly(ell(540, 1380, 620, 170), 'rgba(223,246,255,.9)', { boil: 0 }); for (let i = 0; i < 5; i++) { reset(); g.save(); g.globalAlpha = .4; stroke(Array.from({ length: 24 }, (_, j) => { const a = j / 23 * TAU + t * (1 + i * .2); return [540 + Math.cos(a) * (120 + i * 70), 1380 + Math.sin(a) * (30 + i * 22)]; }), 4, { line: '#9fd3e6', boil: 0 }); g.restore(); }
  skater(540, 1330, 1.15, t);
  const ka = eo((t - t0) / .5); T('ФЕВРАЛЬ', 540, 290, { size: 70, font: 'Russo', w: 400, fill: SKY, lw: 0, alpha: ka }); T('МИЛАН', 540, 380, { size: 110, font: 'Russo', w: 400, fill: WHITE, lw: 0, alpha: ka });
  if (t > S(2, 1) - .1) { const v = counter(t, S(2, 1) + .6, S(2, 1) + 3.2, 291.58, x => x); T(v.toFixed(2).replace('.', ','), 540, 600, { size: 150, font: 'Russo', w: 400, fill: GOLD, lw: 0 }); T('БАЛЛА · 1 МЕСТО', 540, 690, { size: 48, font: 'Russo', w: 400, fill: WHITE, lw: 0, alpha: clamp((t - S(2, 1) - 2.6) * 3) }); plate('МИХАИЛ ШАЙДОРОВ', 'олимпийский чемпион · фигурное катание', 1520, t, S(2, 1), GOLD); }
}
function s3(t, t0) {
  bgGrad(t, '#3b0d24', '#7a1838'); cam(540, 960, 1.01, t); reset(); const sk = eo((t - t0) / .7); fillOnly(ell(540, 1050, 330 * sk, 330 * sk), '#ff5a5f', { boil: 0, alpha: .85 });
  for (let i = 0; i < 40; i++) { const ph = ((t - t0) * (.5 + hash(i) * .4) + hash(i * 3)) % 1; const col = [GOLD, SILV, BRZ][i % 3]; reset(); translate(hash(i * 7) * W, -60 + ph * 2000); rotate(t * 3 + i); shape(ell(0, 0, 22, 22 * Math.abs(Math.cos(t * 4 + i))), { fill: col, lw: 3, boil: 0 }); }
  T('АЗИАТСКИЕ ИГРЫ', 540, 300, { size: 76, font: 'Russo', w: 400, fill: WHITE, lw: 0, alpha: sk }); T('ЯПОНИЯ', 540, 395, { size: 64, font: 'Russo', w: 400, fill: GOLD, lw: 0, alpha: sk });
  if (t > S(3, 1) - .1) { const v = Math.round(counter(t, S(3, 1), S(3, 1) + 1.8, 84, x => x)); T(String(v), 540, 1130, { size: 330, font: 'Russo', w: 400, fill: WHITE, lw: 0 }); T('МЕДАЛИ', 540, 1290, { size: 90, font: 'Russo', w: 400, fill: GOLD, lw: 0 }); }
}
function s4(t, t0) {
  bgGrad(t); cam(540, 960, 1.0, t); const cols = [[12, GOLD, 'ЗОЛОТО'], [24, SILV, 'СЕРЕБРО'], [48, BRZ, 'БРОНЗА']]; let n = 0; const dt = t - t0;
  const N = Math.floor(clamp(dt / 4.2) * 84);
  for (let i = 0; i < 84; i++) { const c = i < 12 ? GOLD : i < 36 ? SILV : BRZ; const col = i % 7, row = Math.floor(i / 7); const x = 180 + col * 120, y = 360 + row * 76; const on = i < N; reset(); if (on) { const a = eb(clamp((dt - i * 4.2 / 84) / .3)); shape(ell(x, y, 30 * a, 30 * a), { fill: c, lw: 4, boil: 0 }); } else shape(ell(x, y, 30, 30), { fill: 'rgba(255,255,255,.06)', lw: 0, boil: 0 }); }
  cols.forEach(([v, c, name], j) => { const y = 1560 + j * 0; const x = 200 + j * 340; const show = dt > [0.2, 1.4, 2.8][j]; if (!show) return; const a = eb(clamp((dt - [0.2, 1.4, 2.8][j]) / .4)); reset(); shape(rr(x - 140, 1270, 280, 170, 30), { fill: 'rgba(255,255,255,.08)', lw: 0, boil: 0 }); T(String(v), x, 1360, { size: 100 * a, font: 'Russo', w: 400, fill: c, lw: 0 }); T(name, x, 1415, { size: 34, font: 'Russo', w: 400, fill: WHITE, lw: 0 }); });
  if (dt > 4.5) { const a = eb((dt - 4.5) / .5); reset(); translate(540, 1540); rotate(-.04); scale(a, a); shape(rr(-300, -60, 600, 120, 60), { fill: GOLD, lw: 0, boil: 0 }); reset(); if (a > .5) T('8 МЕСТО В ЗАЧЁТЕ', 540, 1555, { size: 52, font: 'Russo', w: 400, fill: NAVY, lw: 0 }); }
  T('84 = 12 + 24 + 48', 540, 250, { size: 64, font: 'Russo', w: 400, fill: WHITE, lw: 0, alpha: eo(dt / .5) });
}
function s5(t, t0) {
  bgGrad(t, '#10233f', '#1f4d6e'); cam(540, 960, 1.01, t); const k = clamp(Math.sin(Math.max(0, t - t0 - .4) * 2.2) * .5 + .5); lifter(540, 1050, 1.35, t, k);
  T('ДЕКАБРЬ', 540, 300, { size: 70, font: 'Russo', w: 400, fill: SKY, lw: 0, alpha: eo((t - t0) / .5) }); T('СНОВА ЧЕМПИОН', 540, 400, { size: 96, font: 'Russo', w: 400, fill: WHITE, lw: 0, alpha: eo((t - t0 - .2) / .5) }); T('МИРА', 540, 510, { size: 120, font: 'Russo', w: 400, fill: GOLD, lw: 0, alpha: eo((t - t0 - .4) / .5) });
  plate('ДАВИД ДЕГТЯРЕВ', 'пара-пауэрлифтинг · до 54 кг', 1520, t, t0 + .6, SKY);
}
function s6(t, t0) {
  bgGrad(t); cam(540, 960, 1.0, t); const items = [['ФЕВ', 'Олимпийское золото', 'фигурное катание', GOLD], ['АЗИАДА', '84 медали', '8 место в зачёте', SKY], ['ДЕК', 'Чемпион мира', 'пара-пауэрлифтинг', WHITE]];
  reset(); stroke([[150, 1000], [150, 1000 + 520 * eo((t - t0) / 1)]], 6, { line: 'rgba(255,255,255,.35)', boil: 0 });
  items.forEach(([d, a, b, c], i) => { const at = t0 + .2 + i * .35; const k = eo((t - at) / .5); if (k <= 0) return; const y = 1020 + i * 180; reset(); shape(ell(150, y, 22, 22), { fill: c, lw: 0, boil: 0 }); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = k; g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(lerp(600, 200, k), y - 70, 800, 140); g.restore(); T(d, lerp(800, 300, k), y + 12, { size: 38, font: 'Russo', w: 400, fill: c, lw: 0, alpha: k }); T(a, lerp(1100, 670, k), y - 10, { size: 46, font: 'Russo', w: 400, fill: WHITE, lw: 0, alpha: k }); T(b, lerp(1100, 670, k), y + 42, { size: 32, font: 'Rubik', w: 900, fill: 'rgba(255,255,255,.7)', lw: 0, alpha: k }); });
  sticker('КАКАЯ ПОБЕДА ГОДА', 540, 330, { size: 62, bg: WHITE, fill: NAVY, sc: pop12(t, t0 + .05), rot: -.02 }); sticker('ДЛЯ ВАС ГЛАВНАЯ?', 540, 450, { size: 62, bg: WHITE, fill: NAVY, sc: pop12(t, t0 + .25), rot: .02 });
  if (t > S(6, 1)) sticker('У МЕНЯ — ЗОЛОТО НА ЛЬДУ', 540, 600, { size: 50, bg: GOLD, fill: NAVY, sc: pop12(t, S(6, 1)), rot: -.02 });
  if (t > S(6, 2)) sticker('💬 ПИШИТЕ СВОЮ', 540, 730, { size: 54, bg: SKY, fill: NAVY, sc: pop12(t, S(6, 2)), font: 'Rubik', w: 900, rot: .02 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const F = [s1, s2, s3, s4, s5, s6]; let k = 1; while (k < 6 && t >= B(k + 1) - .1) k++;
  F[k - 1](t, B(k) - .1); reset(); header(t); for (let j = 2; j <= 6; j++) wipe(t, B(j) - .32, j % 2 ? SKY : GOLD); if (t > S(1, 1) - .3 && t < S(1, 1) + .2) wipe(t, S(1, 1) - .3, SKY); reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
