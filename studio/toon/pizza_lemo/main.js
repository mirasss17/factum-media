// Pizza for 10 000 BTC — Sci-Fi Sitcom Toon look (lemo-opuscar), vertical 1080×1920
import { clamp, lerp, seg, ss, eo, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, screenRect, bands, S as TS, reset } from './toon.js';
import { coder, buyer, box, pizza, slice, coin, crt, PAL, sweat } from './chars.js';
import { SH, TOTAL, SUBS } from './tl.js';

init(document.getElementById('c'));
const B = k => SH['b' + k][0];
const q = t => Math.floor(t * 12) / 12;                 // characters on twos
const pop12 = (t, t0, d = .3) => t < t0 ? 0 : back(clamp((q(t) - t0) / d), 2.2);
function cam(cx, cy, z, t = 0, shake = 0) { reset(); translate(W / 2, H / 2); if (shake) { const f = Math.floor(t * 24); translate((hash(f) - .5) * shake * 2, (hash(f + 77) - .5) * shake * 2); } scale(z); translate(-cx, -cy); }
// screen-space text with outline
function T(str, x, y, { size = 60, font = 'Rubik', w = 900, fill = '#fff', line = INK, lw = 12, align = 'center', rot = 0, sc = 1, alpha = 1 } = {}) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = alpha; g.translate(x, y); if (rot) g.rotate(rot); if (sc !== 1) g.scale(sc, sc);
  g.font = `${w} ${size}px ${font}`; g.textAlign = align; g.textBaseline = 'middle';
  if (lw) { g.lineWidth = lw; g.lineJoin = 'round'; g.strokeStyle = line; g.strokeText(str, 0, 0); }
  g.fillStyle = fill; g.fillText(str, 0, 0); g.restore();
}
function wrap(str, maxW, size, font = 'Rubik', w = 900) { g.font = `${w} ${size}px ${font}`; const out = []; let cur = ''; for (const wd of str.split(' ')) { const t = cur ? cur + ' ' + wd : wd; if (g.measureText(t).width > maxW && cur) { out.push(cur); cur = wd; } else cur = t; } if (cur) out.push(cur); return out; }
// boiling flat panel in screen space
function panel(x, y, w, h, fill, r = 26, lw = 7) { reset(); shape(rr(x, y, w, h, r), { fill, lw }); }
function sticker(str, x, y, { size = 70, fill = '#fff', bg = '#d8402f', rot = -.06, sc = 1, font = 'Russo', w = 400, padX = 34, padY = 20 } = {}) {
  if (sc <= 0) return; g.font = `${w} ${size}px ${font}`; const tw = g.measureText(str).width;
  reset(); translate(x, y); rotate(rot); scale(sc); shape(rr(-tw / 2 - padX, -size / 2 - padY, tw + padX * 2, size + padY * 2, 22), { fill: bg, lw: 7 });
  T(str, x, y, { size, font, w, fill, lw: 0, rot, sc });
  reset();
}
function tag(str, t, t0, x = 70, y = 150, col = '#9ff7a4') {   // world tag typed in mono
  const n = Math.floor(clamp((t - t0) * 22, 0, str.length)); if (n <= 0) return;
  const s = str.slice(0, n); g.font = '700 46px PTMono'; const tw = g.measureText(str).width;
  reset(); shape(rr(x - 22, y - 42, tw + 44, 84, 14), { fill: '#141018', lw: 6 });
  T(s + (Math.floor(t * 4) % 2 && n < str.length ? '▌' : ''), x, y + 2, { size: 46, font: 'PTMono', w: 700, fill: col, lw: 0, align: 'left' });
}
function subs(t) {
  const s = SUBS.find(u => t >= u.t0 && t < u.t1); if (!s) return;
  const lines = wrap(s.text, 920, 58); const y0 = 1440 - (lines.length - 1) * 36;
  lines.forEach((l, i) => T(l, W / 2, y0 + i * 72, { size: 58, lw: 13 }));
}
// —— backgrounds ——
function rays(cx, cy, n, cols, t) { reset(); for (let i = 0; i < n; i++) { const a0 = i / n * TAU + t * .15, a1 = a0 + TAU / n / 2; fillOnly([[cx, cy], [cx + Math.cos(a0) * 2600, cy + Math.sin(a0) * 2600], [cx + Math.cos(a1) * 2600, cy + Math.sin(a1) * 2600]], cols[i % cols.length], { boil: 0 }); } }
function room2010(t) {
  bands(['#e8dbb8', '#e2d3ae', '#dccba3'], -400, 1250);
  fillOnly(rect(-2000, 1250, 5000, 1200), '#b08d5a', { boil: 0 }); stroke([[-2000, 1250], [3000, 1250]], 6);
  shape(rr(640, 420, 300, 360, 12), { fill: '#bfe3f2', lw: 7, shade: () => fillOnly(rect(640, 640, 300, 200), '#a6d3e6', { boil: .3 }) });   // window
  stroke([[790, 420], [790, 780]], 6); stroke([[640, 600], [940, 600]], 6);
  shape(rr(120, 300, 180, 130, 8), { fill: '#f4efe2', lw: 6 }); text('2010', 210, 368, { font: '900 52px Russo', fill: '#b0302a' });   // wall calendar
}
function desk(x, y) { shape(rect(x - 300, y - 30, 600, 34), { fill: '#8a5f36', lw: 7 }); shape(rect(x - 270, y, 30, 300), { fill: '#6e4a28', lw: 6 }); shape(rect(x + 240, y, 30, 300), { fill: '#6e4a28', lw: 6 }); }
function world2026() { bands(['#251a52', '#2f2163', '#3b2a7a', '#4a3893'], -600, 2400); }
function portal(cx, cy, r, t, open) {   // the only thing that glows (time jump)
  if (open <= 0) return; const R = r * open;
  reset(); screenRect('#5ef2e0', .16 * open);
  translate(cx, cy);
  shape(spline(Array.from({ length: 14 }, (_, i) => { const a = i / 14 * TAU; const k = 1 + .08 * Math.sin(i * 2.3 + q(t) * 9); return [Math.cos(a) * R * k, Math.sin(a) * R * k * 1.1]; })), { fill: '#5ef2e0', lw: 8 });
  for (let j = 0; j < 4; j++) { const a0 = j / 4 * TAU - t * 3; stroke(Array.from({ length: 18 }, (_, i) => { const u = i / 17, a = a0 + u * 3.2; return [Math.cos(a) * R * .85 * (1 - u), Math.sin(a) * R * .95 * (1 - u)]; }), 7, { line: '#1b7d74' }); }
  shape(ell(0, 0, R * .28, R * .3, 20), { fill: '#e8fffb', lw: 5 });
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + t * 2; dot(Math.cos(a) * R * 1.25, Math.sin(a) * R * 1.35, 7, '#bffaf3'); }
}
// —— helpers for the coder's default pose ——
const idle = (t, o = {}) => ({ x: 540, y: 1250, s: 1, face: 1, sq: 1 + .01 * Math.sin(q(t) * 3), look: [0, 0], mouth: { o: 0, sm: .3 }, blink: Math.floor(t * 12) % 40 === 0, ...o });

function sceneHook(t) {
  screenRect('#ff7a3d'); rays(540, 820, 18, ['#ff9a4d', '#ff7a3d'], t);
  cam(540, 960, 1 + .04 * t, t);
  shape(ell(540, 1372, 300, 40, 30), { fill: '#e0602a', lw: 0, line: null });
  const lift = Math.sin(q(t) * 3) * 6;
  coder(idle(t, { y: 1360, armL: { h: [40, -330 + lift], bend: -30 }, armR: { h: [-40, -330 + lift], bend: 30 }, look: [0, -.8], eyeBig: 1.15, mouth: { o: .35, sm: .9 } }));
  box(540, 750 + lift, 280, { open: 1 });
  // flying coins
  for (let i = 0; i < 9; i++) { const ph = (t * .5 + hash(i)) % 1; coin(120 + hash(i * 3) * 840, 1300 - ph * 1100, 26 + hash(i * 5) * 16, t * 4 + i); }
  T('10 000 ₿', 540, 200, { size: 170, font: 'Russo', w: 400, fill: '#ffd34d', lw: 20, sc: 1 + .05 * Math.sin(q(t) * 6) });
  T('ЗА ДВЕ ПИЦЦЫ', 540, 345, { size: 104, font: 'Russo', w: 400, fill: '#fff', lw: 18 });
}
function sceneForum(t, t0) {
  cam(540, 960, 1.02 + .03 * (t - t0), t); room2010(t); desk(540, 1080);
  crt(470, 1056, 1.4);
  coder(idle(t, { x: 850, y: 1300, s: .95, face: -1, look: [.8, -.4], armL: { h: [60, 30], bend: -30, fist: true }, armR: { h: [-80, 40], bend: 30, fist: true }, bob: Math.abs(Math.sin(q(t) * 14)) * 4, mouth: { o: 0, sm: .6, skew: .4 } }));
  // monitor text (screen space, in front)
  const msg = ['ОТДАМ', '10 000 BTC', 'ЗА 2 ПИЦЦЫ'], start = SH.b2[1] + 2.0;
  const n = Math.floor(clamp((t - start) * 14, 0, 40)); let left = n;
  msg.forEach((m, i) => { const s = m.slice(0, Math.max(0, left)); left -= m.length; T(s, 300, 735 + i * 62, { size: 44, font: 'PTMono', w: 700, fill: '#9ff7a4', lw: 0, align: 'left' }); });
  tag('ФОРУМ · МАЙ 2010', t, t0 + .1);
}
function sceneBuyer(t, t0) {
  const u = t - t0;
  cam(540, 960, 1, t); room2010(t);
  shape(rr(40, 520, 260, 740, 10), { fill: '#9c6b3e', lw: 7 }); dot(260, 900, 12, '#f2c14e');   // door
  const bx = lerp(-120, 300, ss(seg(u, 0, 1.0)));
  const walk = u < 1 ? [[Math.sin(u * 14) * 18, -Math.max(0, Math.cos(u * 14)) * 12], [-Math.sin(u * 14) * 18, -Math.max(0, -Math.cos(u * 14)) * 12]] : [[0, 0], [0, 0]];
  const handed = u > 1.3;
  buyer({ x: bx, y: 1260, s: .95, face: 1, boxes: !handed, legs: walk, look: [.6, 0], mouth: { sm: .5 } });
  coder(idle(t, { x: 760, y: 1260, face: -1, look: [.6, 0], eyeBig: handed ? 1.15 : 1, mouth: { o: handed ? .35 : 0, sm: .9 }, armL: { h: [60, 40], bend: -30 }, armR: { h: [-30, 60], bend: 30 } }));
  if (handed) { box(700, 1010, 230); box(700, 970, 230); }
  // coins fly from coder to buyer
  if (u > 1.0) for (let i = 0; i < 10; i++) { const k = clamp((u - 1.0 - i * .08) / .7); if (k <= 0 || k >= 1) continue; coin(lerp(700, bx + 40, k), lerp(900, 860, k) - Math.sin(k * Math.PI) * 220, 22, u * 8 + i); }
  const s41 = SH.b3[1];
  sticker('≈ $41', 540, 400, { size: 110, bg: '#2f9e7a', sc: pop12(t, s41 - .1), rot: -.08 });
  if (t > s41) T('стоили 10 000 ₿ тогда', 540, 540, { size: 46, w: 800, fill: '#fff', lw: 10, alpha: clamp((t - s41) * 3) });
  tag('ПРОДАНО', t, t0 + .2, 70, 150, '#ffd34d');
}
function sceneRecord(t, t0) {
  const u = t - t0;
  screenRect('#2f9e7a'); rays(540, 900, 16, ['#36ad87', '#2f9e7a'], t);
  cam(540, 960, 1.05 - .03 * clamp(u / 3), t);
  coder(idle(t, { x: 540, y: 1300, look: [.3, -.3], mouth: { o: Math.abs(Math.sin(q(t) * 8)) * .4, sm: .9 }, armR: { h: [-40, -120], bend: 40, slice: { a: -.5, s: 1.0 } }, armL: { h: [-30, 160], bend: -10 } }));
  // record certificate stamp
  const k = pop12(t, t0 + .25, .25);
  if (k > 0) {
    reset(); translate(540, 420); rotate(-.07); scale(k * (1 + .9 * (1 - clamp((t - t0 - .25) / .16))));
    shape(rr(-420, -150, 840, 300, 30), { fill: '#ffd34d', lw: 9, shade: () => fillOnly(rr(-420, 60, 840, 120, 30), '#f0b52e', { boil: .3 }) });
    shape(rr(-392, -124, 784, 248, 22), { fill: null, lw: 5 });
    reset();
    T('ПЕРВАЯ ПОКУПКА', 540, 372, { size: 78, font: 'Russo', w: 400, fill: INK, lw: 0, rot: -.07, sc: k });
    T('ЗА БИТКОИНЫ', 540, 462, { size: 78, font: 'Russo', w: 400, fill: '#b0302a', lw: 0, rot: -.07, sc: k });
  }
  if (t > SH.b4[1]) sticker('КНИГА РЕКОРДОВ ГИННЕССА', 540, 650, { size: 50, bg: '#141018', fill: '#ffd34d', sc: pop12(t, SH.b4[1]), rot: .04, font: 'Rubik', w: 900 });
}
function sceneToday(t, t0) {
  const u = t - t0, n0 = SH.b5[1], n1 = B(6), mid = lerp(n0, n1, .42);
  if (u < 1.1) {   // jump through the time portal out of 2010
    cam(540, 900, 1 + u * .12, t); room2010(t);
    portal(540, 860, 300, t, back(clamp(u / .32), 1.7));
    cam(540, 900, 1 + u * .12, t);
    const k = clamp((u - .45) / .5);
    coder(idle(t, { x: 540, y: 1250 - k * 300, s: 1 - k * .8, sq: 1 + k * .6, look: [0, -.8], eyeBig: 1.25, mouth: { o: .7, sm: -.2 } }));
    tag('2010 → 2026', t, t0, 70, 150, '#5ef2e0');
    return;
  }
  world2026();
  cam(540, 960, 1, t, t > n1 - 2.2 && t < n1 - 1.6 ? 10 : 0);
  // chart: from record high, drop more than 60%
  const cx0 = 110, cx1 = 970, cy0 = 300, cy1 = 590, kc = clamp((t - n0 + .2) / 1.6);
  reset(); shape(rr(70, 220, 940, 420, 26), { fill: '#1a1240', lw: 7 });
  const pts = []; const N = 24;
  for (let i = 0; i <= N * kc; i++) { const x = i / N; const y = x < .35 ? .15 + (1 - x / .35) * .25 - .02 * Math.sin(i) : .15 + (x - .35) / .65 * .68 + .03 * Math.sin(i * 1.7); pts.push([lerp(cx0, cx1, x), lerp(cy0, cy1, clamp(y))]); }
  if (pts.length > 1) { stroke(pts, 9, { line: '#ff5b6e' }); const e = pts[pts.length - 1]; dot(e[0], e[1], 12, '#ff5b6e'); }
  T('РЕКОРД', 250, 270, { size: 34, w: 900, fill: '#ffd34d', lw: 0 });
  if (kc > .8) sticker('−60%', 820, 470, { size: 84, bg: '#ff5b6e', sc: pop12(t, n0 + 1.2), rot: .07 });
  // counter
  const kk = ss(clamp((t - mid) / Math.max(.6, (n1 - mid) - .9)));
  if (t > mid - .1) {
    const v = Math.round(460 * kk);
    T('$' + v + ' 000 000', 540, 750, { size: 112, font: 'Russo', w: 400, fill: '#ffd34d', lw: 16, sc: 1 + (kk >= 1 ? .06 * Math.exp(-(t - mid - 1.2) * 4) : 0) });
    T('≈ стоят эти 10 000 ₿ сегодня', 540, 855, { size: 44, w: 800, fill: '#fff', lw: 10 });
  }
  reset();
  const panic = clamp((t - mid) / 1.5);
  coder(idle(t, { x: 540, y: 1350, s: .74, look: [0, -1], eyeBig: 1 + panic * .35, pupil: 5 - panic * 2, pj: (hash(Math.floor(t * 12)) - .5) * 6 * panic, jit: (hash(Math.floor(t * 12) + 9) - .5) * 8 * panic, twitch: panic > .5 ? t : 0, mouth: { o: .2 + panic * .7, sm: -.6 }, sweat: panic > .3 ? t * 1.5 : null, armR: { h: [-50, 60], bend: 30, slice: { a: -.3, s: .9 } }, brow: panic }));
}
function scenePizzaDay(t, t0) {
  const u = t - t0;
  screenRect('#7fd8b0'); rays(540, 780, 14, ['#ff8f7a', '#7fd8b0'], t);
  cam(540, 960, 1, t);
  // calendar page
  const k = pop12(t, t0 + .1, .3);
  reset(); translate(540, 640); rotate(.04 * Math.sin(q(t) * 2)); scale(k);
  shape(rr(-260, -300, 520, 560, 30), { fill: '#fff', lw: 8, shade: () => fillOnly(rect(-300, -320, 600, 160), '#d8402f', { boil: .3 }) });
  for (const x of [-140, 140]) shape(rr(x - 14, -330, 28, 70, 12), { fill: '#7a7a85', lw: 5 });
  reset();
  if (k > 0) { T('МАЙ', 540, 420, { size: 70, font: 'Russo', w: 400, fill: '#fff', lw: 0, sc: k }); T('22', 540, 650, { size: 260, font: 'Russo', w: 400, fill: INK, lw: 0, sc: k }); }
  if (t > t0 + .6) sticker('ДЕНЬ БИТКОИН-ПИЦЦЫ', 540, 1020, { size: 62, bg: '#141018', fill: '#ffd34d', sc: pop12(t, t0 + .6), font: 'Rubik', w: 900 });
  for (let i = 0; i < 26; i++) { const ph = (u * .6 + hash(i * 2)) % 1; reset(); fillOnly(rect(80 + hash(i) * 920, -40 + ph * 1500, 18, 30), ['#ffd34d', '#d8402f', '#5b7cff', '#fff'][i % 4], { boil: 0 }); }
  slice(300, 1120, -.2 + .1 * Math.sin(q(t) * 4), 1.35, { eyes: 1, look: [1, 0], blink: Math.floor(t * 12) % 30 === 0 });
  slice(780, 1130, .25 - .1 * Math.sin(q(t) * 4), 1.35, { eyes: 1, look: [-1, 0], blink: Math.floor(t * 12) % 34 === 3 });
}
function sceneCTA(t, t0) {
  screenRect('#ff7a3d'); rays(540, 900, 18, ['#ff9a4d', '#ff7a3d'], t * .5);
  cam(540, 960, 1, t);
  coder(idle(t, { x: 540, y: 1300, look: [0, .15], eyeBig: 1.1, mouth: { o: 0, sm: .6, skew: .3 }, armR: { h: [-30, -110], bend: 40, slice: { a: -.4, s: 1.0, eyes: 1, look: [-1, 0] } }, brow: .4 }));
  sticker('А ТЫ БЫ ОТДАЛ?', 540, 300, { size: 100, bg: '#141018', fill: '#ffd34d', sc: pop12(t, t0 + .05), font: 'Russo', w: 400, rot: -.04 });
  if (t > SH.b7[1]) sticker('💬 ПИШИ В КОММЕНТАРИЯХ', 540, 470, { size: 50, bg: '#fff', fill: INK, sc: pop12(t, SH.b7[1]), font: 'Rubik', w: 900, rot: .03 });
}
window.DUR = TOTAL;
window.render = (t) => {
  frame(t);
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  if (t < B(2) - .1) sceneHook(t);
  else if (t < B(3) - .1) sceneForum(t, B(2) - .1);
  else if (t < B(4) - .1) sceneBuyer(t, B(3) - .1);
  else if (t < B(5) - .1) sceneRecord(t, B(4) - .1);
  else if (t < B(6) - .1) sceneToday(t, B(5) - .1);
  else if (t < B(7) - .1) scenePizzaDay(t, B(6) - .1);
  else sceneCTA(t, B(7) - .1);
  reset(); subs(t);
};
await document.fonts.load('900 60px Rubik'); await document.fonts.load('60px RubikMono'); await document.fonts.load('60px Russo'); await document.fonts.load('700 40px PTMono');
window.READY = true;
