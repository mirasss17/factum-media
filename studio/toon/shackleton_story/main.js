// Long story: Shackleton's Endurance (1914–16) — toon (lemo-opuscar engine), icy cel-shade palette. Generic characters, no likeness.
import { clamp, lerp, ss, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, screenRect, reset } from './toon.js';
import { coder } from './chars.js';
import { q, pop12, cam, T, sticker, tag, subs, rays, counter, blinkAt } from './base.js';
import { SH, TOTAL, SUBS } from './tl.js';
init(document.getElementById('c'));
const B = k => SH['b' + k][0], S = (k, j) => SH['b' + k][j];
const SKY = '#9fc4e0', SKY2 = '#c9e2f2', ICE = '#eef6fb', ICE2 = '#cfe4f0', SEA = '#1f4f78', SEA2 = '#163a5a', WOOD = '#6a4a2a', RED = '#d8402e', YEL = '#ffd34d', NIGHT = '#14243a';

function sky(col = SKY) { screenRect(col); }
function iceField(y = 1350, t = 0) { reset(); fillOnly(rect(-100, y, 1300, 700), ICE, { boil: 0 }); for (let i = 0; i < 9; i++) { const x = hash(i) * 1100, yy = y + 60 + hash(i + 4) * 400; stroke([[x, yy], [x + 80 + hash(i + 2) * 120, yy + 20]], 4, { line: ICE2 }); } stroke([[-100, y], [1200, y]], 6); }
function berg(x, y, s) { reset(); shape([[x - 160 * s, y], [x - 90 * s, y - 200 * s], [x + 10 * s, y - 260 * s], [x + 120 * s, y - 150 * s], [x + 180 * s, y]], { fill: ICE, lw: 6 }); fillOnly([[x + 10 * s, y - 260 * s], [x + 120 * s, y - 150 * s], [x + 180 * s, y], [x + 40 * s, y]], ICE2, { boil: 0 }); }
function ship(x, y, s, t, { tilt = 0, crack = 0, sink = 0 } = {}) {
  reset(); translate(x, y + sink * 500 * s); rotate(tilt); scale(s);
  for (const mx of [-120, 20, 140]) { shape(rect(mx - 6, -440, 12, 440), { fill: WOOD, lw: 4 }); shape(rect(mx - 70, -380, 140, 10), { fill: WOOD, lw: 3 }); shape(rect(mx - 55, -260, 110, 10), { fill: WOOD, lw: 3 }); }
  shape([[-260, -60], [260, -60], [220, 40], [-230, 40]], { fill: '#2a2a30', lw: 7 }); fillOnly(rect(-250, -60, 500, 22), '#eee', { boil: 0 });
  if (crack > 0) for (let i = 0; i < 5; i++) { const cx = -180 + i * 90; stroke([[cx, -60], [cx + 20 * crack, -20], [cx - 10, 10 + 20 * crack]], 5, { line: YEL }); }
  reset();
}
function waves(t, y0, amp = 40, col = SEA) { reset(); const pts = []; for (let x = -100; x <= 1200; x += 60) pts.push([x, y0 + Math.sin(x * .01 + t * 2.4) * amp + Math.sin(x * .023 - t * 1.7) * amp * .5]); fillOnly([...pts, [1200, 2000], [-100, 2000]], col, { boil: 0 }); stroke(spline(pts, false), 6); for (let i = 0; i < 6; i++) { const x = (i * 210 + t * 80) % 1200; stroke(spline([[x, y0 + 30], [x + 30, y0 + 10], [x + 60, y0 + 30]], false), 5, { line: '#cfe9ff' }); } }
function boat(x, y, s, a = 0, n = 6) { reset(); translate(x, y); rotate(a); scale(s); shape([[-170, -20], [170, -20], [120, 40], [-120, 40]], { fill: WOOD, lw: 6 }); shape(rect(-5, -230, 10, 210), { fill: WOOD, lw: 4 }); shape([[5, -220], [120, -60], [5, -60]], { fill: '#f4efe0', lw: 5 }); for (let i = 0; i < n; i++) { const px = -130 + i * 50; shape(ell(px, -42, 16, 16), { fill: '#3a3a4a', lw: 4 }); } reset(); }
function mini(x, y, s, t, col = '#3a3a4a', wave = 0) { reset(); const bob = Math.sin(t * 6 + x) * 4 * wave; shape(rr(x - 22 * s, y - 70 * s + bob, 44 * s, 60 * s, 16 * s), { fill: col, lw: 4 }); shape(ell(x, y - 88 * s + bob, 18 * s, 18 * s), { fill: '#f0c8a0', lw: 4 }); shape(ell(x, y - 100 * s + bob, 20 * s, 10 * s), { fill: '#5a4a3a', lw: 3 }); if (wave) { stroke([[x + 18 * s, y - 60 * s + bob], [x + 34 * s, y - 110 * s + bob + Math.sin(t * 10 + x) * 8]], 5 * s); } }
function hero(x, y, s, t, o = {}) { coder({ x, y, s, face: 1, hood: '#4a3a2a', hoodS: '#3a2c20', hair: '#3a2a1c', glasses: false, tie: null, jean: '#3a3a4a', look: [1, 0], mouth: { o: 0, sm: .3 }, blink: blinkAt(t), ...o }); const top = y - 452 * s - 110 * s; reset(); shape(rr(x - 100 * s, top - 30 * s, 200 * s, 80 * s, 36 * s), { fill: '#8a6a4a', lw: 6 }); for (let i = 0; i < 6; i++) dot(x - 80 * s + i * 32 * s, top + 40 * s, 6 * s); }
function mapLine(t, k, label) {
  screenRect('#efe4c8'); reset();
  fillOnly(rect(0, 1100, 1080, 820), '#cfe0ea', { boil: 0 });
  shape(spline([[120, 760], [260, 700], [330, 780], [250, 860], [140, 840]], true, 3), { fill: '#f4f4f4', lw: 6 }); T('О. ЭЛЕФАНТ', 230, 920, { size: 40, font: 'Russo', w: 400, fill: INK, lw: 0 });
  shape(spline([[760, 420], [900, 380], [980, 450], [880, 520], [770, 500]], true, 3), { fill: '#d8e8c8', lw: 6 }); T('ЮЖНАЯ ГЕОРГИЯ', 860, 590, { size: 40, font: 'Russo', w: 400, fill: INK, lw: 0 });
  const P = [[300, 760], [800, 480]]; const ex = lerp(P[0][0], P[1][0], k), ey = lerp(P[0][1], P[1][1], k) + Math.sin(k * 9) * 20;
  for (let i = 0; i < 30; i++) { const u = i / 30; if (u > k) break; const px = lerp(P[0][0], P[1][0], u), py = lerp(P[0][1], P[1][1], u) + Math.sin(u * 9) * 20; dot(px, py, 6); }
  boat(ex, ey, .25, Math.sin(t * 3) * .2, 6);
  if (label) T(label, 540, 1250, { size: 130, font: 'Russo', w: 400, fill: RED, lw: 16 });
}

// ---------- scenes ----------
function s1(t) { // hook
  if (t < S(1, 1) - .05) {
    sky(SKY); cam(540, 960, 1.05 + .03 * t, t, t > 1.2 ? 6 : 0); berg(180, 1350, 1.2); iceField(1350, t);
    ship(560, 1360, 1.2, t, { tilt: -.08 * ss(clamp(t / 2)), crack: clamp((t - .5) / 1.5) });
    T('ЛЁД РАЗДАВИЛ КОРАБЛЬ', 540, 260, { size: 64, font: 'Russo', w: 400, fill: '#fff', lw: 16 });
    sticker('1915 · АНТАРКТИДА', 540, 400, { size: 54, bg: RED, sc: 1 + .03 * Math.sin(q(t) * 5), rot: -.03 });
  } else { mapLine(t, 0, null); reset(); for (let i = 0; i < 20; i++) dot(lerp(300, 800, i / 20), lerp(760, 480, i / 20) + Math.sin(i / 20 * 9) * 20, 5); T('1300 КМ', 540, 1250, { size: 140, font: 'Russo', w: 400, fill: RED, lw: 16 }); sticker('ДО БЛИЖАЙШИХ ЛЮДЕЙ', 540, 260, { size: 64, bg: '#fff', fill: INK, sc: pop12(t, S(1, 1)), rot: -.03 }); }
}
function s2(t, t0) {
  sky(SKY2); cam(540, 960, 1.02, t); iceField(1400, t);
  tag('АНТАРКТИДА · 1915', t, t0 + .05, 60, 130, YEL);
  if (t < S(2, 1) - .05) { berg(850, 1400, .9); ship(480, 1400, .9, t); sticker('ЭКСПЕДИЦИЯ ШЕКЛТОНА', 540, 400, { size: 62, bg: '#fff', fill: INK, sc: pop12(t, t0 + .2), rot: -.03 }); }
  else {
    const n = Math.floor(clamp((t - S(2, 1)) / 1.6) * 28);
    for (let i = 0; i < n; i++) mini(110 + (i % 10) * 95, 1560 + Math.floor(i / 10) * 110 - 120, 1, t, i % 3 ? '#3a3a4a' : '#5a3a2a');
    T(String(Math.max(1, n)), 540, 560, { size: 200, font: 'Russo', w: 400, fill: YEL, lw: 18 }); sticker('ЧЕЛОВЕК', 540, 740, { size: 64, bg: RED, sc: pop12(t, S(2, 1) + .2), rot: .03 });
  }
}
function s3(t, t0) {
  sky(t < S(3, 1) ? SKY2 : '#7a94ac'); iceField(1400, t);
  if (t < S(3, 1) - .05) { cam(540, 960, 1.04 + .02 * (t - t0), t); ship(540, 1400, 1.15, t); for (let i = 0; i < 4; i++) berg(100 + i * 300, 1420, .5); sticker('МЕСЯЦЫ ВО ЛЬДАХ', 540, 400, { size: 70, bg: '#fff', fill: INK, sc: pop12(t, t0 + .2), rot: -.03 }); }
  else { const k = ss(clamp((t - S(3, 1)) / 3.5)); cam(540, 960, 1.02, t, k < .5 ? 7 : 0); ship(540, 1400, 1.15, t, { tilt: -.35 * k, crack: 1, sink: k * .9 }); reset(); fillOnly(rect(-100, 1400, 1300, 600), ICE, { boil: 0 }); stroke([[-100, 1400], [1200, 1400]], 6); for (let i = 0; i < 4; i++) mini(140 + i * 70, 1560, 1, t); sticker('НОЯБРЬ: КОРАБЛЬ НА ДНЕ', 540, 400, { size: 60, bg: RED, sc: pop12(t, S(3, 1) + .3), rot: .03 }); }
}
function s4(t, t0) {
  if (t < S(4, 1) - .05) {
    sky(SKY2); cam(540, 960, 1.02, t); waves(t, 1500, 12, SEA2); reset(); shape(spline([[120, 1420], [940, 1400], [980, 1540], [100, 1560]], true, 3), { fill: ICE, lw: 6 });
    for (let i = 0; i < 3; i++) { reset(); shape([[300 + i * 200, 1420], [370 + i * 200, 1300], [440 + i * 200, 1420]], { fill: '#e8dcc0', lw: 5 }); }
    sticker('ЖИЗНЬ НА ЛЬДИНАХ', 540, 400, { size: 70, bg: '#fff', fill: INK, sc: pop12(t, t0 + .2), rot: -.03 });
  } else {
    sky('#8aa8c0'); cam(540, 960, 1.02, t); reset(); shape([[600, 1300], [760, 980], [900, 1060], [1100, 1300]], { fill: '#6a6a72', lw: 6 }); fillOnly([[760, 980], [820, 1040], [740, 1060]], ICE, { boil: 0 });
    waves(t, 1300, 24); for (let i = 0; i < 3; i++) boat(200 + i * 170 + (t - S(4, 1)) * 30, 1320 + Math.sin(t * 3 + i) * 10, .55, Math.sin(t * 2 + i) * .08, 5);
    sticker('ОСТРОВ ЭЛЕФАНТ', 540, 400, { size: 66, bg: YEL, fill: INK, sc: pop12(t, S(4, 1) + .3), rot: .03 }); sticker('НИКТО ТАМ НЕ ЖИВЁТ', 540, 540, { size: 46, bg: '#fff', fill: INK, sc: pop12(t, S(4, 1) + 1.2), rot: -.03 });
  }
}
function s5(t, t0) {
  if (t < S(5, 1) - .05) {
    sky('#6f8aa4'); cam(540, 960, 1.03, t); reset(); fillOnly(rect(-100, 1380, 1300, 700), '#5a5a62', { boil: 0 }); stroke([[-100, 1380], [1200, 1380]], 6);
    for (let i = 0; i < 12; i++) mini(180 + (i % 6) * 130, 1560 + Math.floor(i / 6) * 90 - 60, 1, t, '#3a3a4a');
    sticker('ЗДЕСЬ ИХ НЕ НАЙДУТ', 540, 400, { size: 70, bg: RED, sc: pop12(t, t0 + .1), rot: -.03 });
  } else {
    screenRect(NIGHT); rays(540, 1100, 16, ['#1c3050', NIGHT], t * .4); cam(540, 960, 1.06, t);
    hero(540, 1750, 1.35, t, { look: [0, 0], mouth: { o: 0, sm: -.1 }, brow: -.6, lid: .25 });
    sticker('БЕЗУМНЫЙ ПЛАН', 540, 400, { size: 90, bg: YEL, fill: INK, sc: pop12(t, S(5, 1) + .05), rot: .04 });
  }
}
function s6(t, t0) {
  const m6 = t0 + 3.3;
  if (t < m6) {
    sky('#4a5a70'); cam(540, 960, 1.02, t, 6); waves(t, 1250, 120, SEA2);
    const y = 1250 + Math.sin(540 * .01 + t * 2.4) * 120; boat(540, y - 20, .9, Math.sin(t * 2.4) * .25, 6);
    for (let i = 0; i < 25; i++) { reset(); stroke([[hash(i) * 1080, (hash(i + 3) * 1920 + t * 900) % 1920], [hash(i) * 1080 - 30, (hash(i + 3) * 1920 + t * 900) % 1920 + 60]], 3, { line: '#cfe0ff' }); }
    sticker('6 ЧЕЛОВЕК · 1 ШЛЮПКА', 540, 400, { size: 64, bg: '#fff', fill: INK, sc: pop12(t, t0 + .2), rot: -.03 });
  } else {
    const k = clamp((t - m6) / 1.9); mapLine(t, k, counter(t, m6, m6 + 1.9, 1300, x => Math.round(x) + ' КМ'));
    if (t > S(6, 1)) sticker('16 ДНЕЙ', 540, 330, { size: 100, bg: RED, sc: pop12(t, S(6, 1)), rot: .04 });
  }
}
function s7(t, t0) {
  if (t < S(7, 1) - .05) {
    sky(SKY); cam(540, 960, 1.02, t); waves(t, 1450, 20); reset(); shape([[-100, 1450], [200, 1100], [520, 1250], [800, 1000], [1200, 1450]], { fill: '#7a8a7a', lw: 6 });
    boat(380, 1440, .55, .2, 6); sticker('ЮЖНАЯ ГЕОРГИЯ!', 540, 400, { size: 80, bg: YEL, fill: INK, sc: pop12(t, t0 + .2), rot: -.04 });
  } else {
    sky('#8aa8c0'); cam(540, 960, 1.02, t);
    reset(); for (let i = 0; i < 4; i++) { const x = 80 + i * 260; shape([[x - 220, 1450], [x, 880 - hash(i) * 160], [x + 220, 1450]], { fill: '#7a8898', lw: 6 }); fillOnly([[x, 880 - hash(i) * 160], [x + 60, 1000 - hash(i) * 160], [x - 60, 1000 - hash(i) * 160]], ICE, { boil: 0 }); }
    reset(); fillOnly(rect(-100, 1450, 1300, 600), ICE2, { boil: 0 }); stroke([[-100, 1450], [1200, 1450]], 6);
    for (let i = 0; i < 3; i++) mini(140 + i * 60, 1600, 1.1, t); reset(); shape(rect(880, 1340, 140, 110), { fill: '#a07a5a', lw: 5 }); shape(rect(950, 1250, 26, 100), { fill: '#6a5a4a', lw: 4 }); T('?', 950, 1220, { size: 70, font: 'Russo', w: 400, fill: RED, lw: 10 });
    sticker('НЕ ТА СТОРОНА', 540, 400, { size: 76, bg: RED, sc: pop12(t, S(7, 1) + .05), rot: .03 }); sticker('СТАНЦИЯ — ЗА ГОРАМИ', 540, 560, { size: 52, bg: '#fff', fill: INK, sc: pop12(t, S(7, 1) + 1.0), rot: -.03 });
  }
}
function s8(t, t0) {
  if (t < S(8, 1) - .05) {
    screenRect(t < t0 + 2 ? '#3a4a6a' : SKY2); cam(540, 960, 1.02, t);
    reset(); shape(spline([[-100, 1500], [200, 1100], [500, 1300], [800, 950], [1200, 1300], [1200, 2000], [-100, 2000]], true, 3), { fill: ICE, lw: 6 });
    const k = clamp((t - t0) / (S(8, 1) - t0)); for (let i = 0; i < 3; i++) { const u = clamp(k - i * .04); mini(lerp(80, 760, u) - i * 50, lerp(1450, 1020, u) + 60, 1, t); }
    const h = counter(t, t0 + .2, S(8, 1) - .3, 36, x => Math.round(x) + ' Ч'); T(h, 540, 560, { size: 150, font: 'Russo', w: 400, fill: '#fff', lw: 18 });
    sticker('БЕЗ ОСТАНОВКИ', 540, 380, { size: 64, bg: RED, sc: pop12(t, t0 + .3), rot: -.03 });
  } else {
    sky(SKY); cam(540, 960, 1.02, t); iceField(1450, t);
    reset(); for (let i = 0; i < 3; i++) { shape(rect(520 + i * 160, 1200, 140, 250), { fill: '#a07a5a', lw: 6 }); shape(rect(560 + i * 160, 1080, 26, 130), { fill: '#5a4a3a', lw: 4 }); const ph = (t * .6 + i * .3) % 1; fillOnly(ell(573 + i * 160 + ph * 30, 1060 - ph * 200, 24 + ph * 30, 20 + ph * 24), '#d8dde4', { boil: 0 }); }
    for (let i = 0; i < 3; i++) mini(220 + i * 80, 1600, 1.2, t, '#3a3a4a', 1);
    sticker('К ЛЮДЯМ!', 540, 400, { size: 100, bg: YEL, fill: INK, sc: pop12(t, S(8, 1)), rot: .04 });
  }
}
function s9(t, t0) {
  if (t < S(9, 1) - .05) {
    sky('#9ab0c8'); cam(540, 960, 1.02, t); waves(t, 1350, 22);
    const x = lerp(1100, 640, ss(clamp((t - t0) / 2.6))); reset(); shape([[x - 200, 1340], [x + 200, 1340], [x + 160, 1400], [x - 170, 1400]], { fill: '#3a3a44', lw: 6 }); shape(rect(x - 80, 1240, 160, 100), { fill: '#eee', lw: 5 }); shape(rect(x - 10, 1130, 40, 110), { fill: RED, lw: 5 });
    const ph = (t * .7) % 1; fillOnly(ell(x + 10 + ph * 30, 1110 - ph * 160, 26 + ph * 30, 20 + ph * 24), '#d8dde4', { boil: 0 });
    tag('АВГУСТ 1916', t, t0 + .05, 60, 130, YEL); sticker('ШЕКЛТОН ВОЗВРАЩАЕТСЯ', 540, 400, { size: 60, bg: '#fff', fill: INK, sc: pop12(t, t0 + .2), rot: -.03 });
  } else {
    screenRect(YEL); rays(540, 1000, 18, ['#ffdd70', YEL], t * .5); cam(540, 960, 1, t);
    for (let i = 0; i < 28; i++) mini(90 + (i % 10) * 100, 1450 + Math.floor(i / 10) * 140, 1.05, t, i % 3 ? '#3a3a4a' : '#5a3a2a', 1);
    T('ЖИВЫ ВСЕ 28', 540, 560, { size: 130, font: 'Russo', w: 400, fill: RED, lw: 18 });
  }
}
function s10(t, t0) {
  if (t < S(10, 1) - .05) {
    sky(SKY2); cam(540, 960, 1.02, t); iceField(1400, t); ship(540, 1400, 1.0, t, { tilt: -.3, crack: 1, sink: .6 }); reset(); fillOnly(rect(-100, 1400, 1300, 600), ICE, { boil: 0 }); stroke([[-100, 1400], [1200, 1400]], 6);
    for (let i = 0; i < 6; i++) mini(220 + i * 110, 1600, 1.2, t, '#3a3a4a', 1);
    sticker('КОРАБЛЬ ПОГИБ', 540, 380, { size: 80, bg: '#fff', fill: INK, sc: pop12(t, t0 + .1), rot: -.03 }); if (t > t0 + 1) sticker('ЛЮДИ — НЕТ', 540, 530, { size: 80, bg: RED, sc: pop12(t, t0 + 1), rot: .03 });
  } else {
    sky('#4a5a70'); cam(540, 960, 1.02, t); waves(t, 1300, 70, SEA2); const y = 1300 + Math.sin(540 * .01 + t * 2.4) * 70; boat(540, y - 20, 1.0, Math.sin(t * 2.4) * .18, 6);
    sticker('А ТЫ БЫ СЕЛ', 540, 300, { size: 88, bg: '#fff', fill: INK, sc: pop12(t, S(10, 1) + .05), rot: -.04 });
    sticker('В ТУ ШЛЮПКУ?', 540, 450, { size: 88, bg: RED, sc: pop12(t, S(10, 1) + .4), rot: .04 });
    if (t > S(10, 2)) sticker('💬 ПИШИ В КОММЕНТАРИЯХ', 540, 610, { size: 46, bg: '#fff', fill: INK, sc: pop12(t, S(10, 2)), font: 'Rubik', w: 900, rot: .02 });
  }
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const F = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10]; let k = 1; while (k < 10 && t >= B(k + 1) - .1) k++;
  F[k - 1](t, B(k) - .1); reset(); subs(SUBS, t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
