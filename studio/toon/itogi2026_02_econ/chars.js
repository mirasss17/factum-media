// chars.js — original cast for "Pizza for 10 000 BTC": the Coder (orange hoodie, square glasses), the Buyer (tall, green cap), Slice (non-verbal pizza creature)
import { clamp, lerp, hash, TAU } from '/core/lib.js';
import { INK, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, spline, rr, rect, noodle, quad, dot, text, S, tx, zoom } from './toon.js';
export const PAL = {
  skinV: '#f0c49a', skinVs: '#d29f74', white: '#ffffff', mouthIn: '#4a1a2a', tongue: '#e8637a',
  hood: '#f08a24', hoodS: '#c7661a', jean: '#3f5fa8', jeanS: '#2d467f', shoe: '#2b2b33', hair: '#4a2f22', frame: '#2a2230',
  bskin: '#9c6a44', bskinS: '#7a4e30', jacket: '#2f9e7a', jacketS: '#227559', cap: '#e0453a', capS: '#b0302a', pants: '#5a4a6a',
  box: '#e9d3a6', boxS: '#c9ab74', boxR: '#d8402f', crust: '#e7a94a', crustS: '#c2832c', cheese: '#ffd34d', cheeseS: '#f0b52e', pep: '#d2382c',
  coin: '#ffc83a', coinS: '#e09a12',
};
// —— face parts ——
// Eyes: big white eye + small pupil; lid = fraction covered by the upper eyelid; closed = contented closed eye (arc)
export function eye(cx, cy, rx, ry, { lid = 0, look = [0, 0], pupil = 4.5, skin = PAL.skinV, closed = false, lw = 6, jitter = 0, lower = 0 } = {}) {
  if (closed) { stroke(arc(cx, cy + ry * .15, rx * .8, ry * .45, Math.PI * .1, Math.PI * .9, 14), lw); return; }
  const E = ell(cx, cy, rx, ry, 36);
  shape(E, {
    fill: PAL.white, lw, shade: () => {
      const px = cx + look[0] * rx * .55 + jitter, py = cy + look[1] * ry * .5;
      dot(px, py, pupil);
      if (lid > 0) {   // upper eyelid
        const yl = cy - ry + lid * 2 * ry;
        fillOnly([[cx - rx * 1.3, cy - ry * 1.4], [cx + rx * 1.3, cy - ry * 1.4], [cx + rx * 1.3, yl], [cx - rx * 1.3, yl + ry * .08]], skin, { boil: .5 });
        stroke([[cx - rx * 1.2, yl + ry * .08], [cx + rx * 1.2, yl]], lw);
      }
      if (lower > 0) { const yb = cy + ry - lower * 2 * ry; fillOnly([[cx - rx * 1.3, yb], [cx + rx * 1.3, yb], [cx + rx * 1.3, cy + ry * 1.4], [cx - rx * 1.3, cy + ry * 1.4]], skin, { boil: .5 }); stroke([[cx - rx * 1.2, yb], [cx + rx * 1.2, yb]], lw * .8); }
    }
  });
}
// Mouth: o open 0..1, w width multiplier, sm mouth corners (+ smile, − frown), skew lopsided mouth
export function mouth(cx, cy, mw, { o = 0, w = 1, sm = 0, skew = 0, lw = 6, teeth = true, tongue = true } = {}) {
  const hw = mw * w / 2, k = mw * .22, lc = [cx - hw, cy - sm * k + skew * k], rc = [cx + hw, cy - sm * k - skew * k];
  if (o < .07) {
    stroke(quad(lc, [cx, cy + sm * k * 1.2], rc, 12), lw);
    stroke([[lc[0] - 4, lc[1] - 5 * Math.sign(sm || 1)], [lc[0] + 3, lc[1] + 3]], lw * .7);
    return;
  }
  const h = o * mw * .62;
  const up = quad(lc, [cx, cy - h * .25 + sm * k * .4], rc, 12), dn = quad(rc, [cx, cy + h + sm * k * .6], lc, 14);
  const P = [...up, ...dn];
  shape(P, {
    fill: PAL.mouthIn, lw, shade: () => {
      if (teeth && o > .22) fillOnly(rect(cx - hw * 1.2, cy - h, hw * 2.4, h * .32 + (cy - Math.min(lc[1], rc[1])) * .2 + 6), PAL.white, { boil: .3 });
      if (tongue) fillOnly(ell(cx + hw * .15, cy + h * .95, hw * .6, h * .45, 20), PAL.tongue, { boil: .3 });
    }
  });
}
export function hand(x, y, ang, r = 21, col = PAL.skinV, { fist = false, lw = 6 } = {}) {
  push(); translate(x, y); rotate(ang);
  const pts = fist ? spline([[-r * .6, -r * .8], [r * .7, -r * .9], [r * 1.1, -r * .1], [r * .8, r * .8], [-r * .5, r * .9], [-r * .9, 0]])
    : spline([[-r * .5, -r * .85], [r * .5, -r * 1.05], [r * 1.35, -r * .75], [r * 1.05, -r * .3], [r * 1.5, -r * .1], [r * 1.1, r * .3], [r * 1.35, r * .7], [r * .6, r * .95], [-r * .6, r * .8], [-r * .95, 0]]);
  shape(pts, { fill: col, lw });
  stroke([[r * .2, -r * .15], [r * .75, -r * .45]], lw * .6);   // thumb crease
  pop();
}
export const sweat = (x, y, s = 1) => shape(spline([[x, y - 16 * s], [x + 9 * s, y + 4 * s], [x, y + 12 * s], [x - 9 * s, y + 4 * s]]), { fill: '#bfe9ff', lw: 5 });

// —— props ——
export function pizza(x, y, r, { bites = 0 } = {}) {
  shape(ell(x, y, r, r * .62, 40), { fill: PAL.crust, lw: 6, shade: () => fillOnly(ell(x + r * .1, y + r * .12, r, r * .6, 30), PAL.crustS, { boil: .3 }) });
  shape(ell(x, y - r * .04, r * .84, r * .5, 40), { fill: PAL.cheese, lw: 5, shade: () => fillOnly(ell(x + r * .3, y + r * .1, r * .5, r * .3, 20), PAL.cheeseS, { boil: .3 }) });
  for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + .4, d = (i % 2 ? .5 : .25) * r; shape(ell(x + Math.cos(a) * d, y - r * .04 + Math.sin(a) * d * .58, r * .11, r * .07, 14), { fill: PAL.pep, lw: 4 }); }
}
export function box(x, y, w, { open = 0, label = true, rot = 0 } = {}) {
  push(); translate(x, y); rotate(rot);
  const h = w * .16;
  if (open > 0) {   // lid swings up
    const lh = w * .9 * open;
    shape([[-w / 2, -h], [w / 2, -h], [w / 2 - w * .05, -h - lh], [-w / 2 + w * .05, -h - lh]], { fill: PAL.box, lw: 6, shade: () => fillOnly(rect(-w, -h - lh, 2 * w, lh * .25), PAL.boxS, { boil: .3 }) });
  }
  shape(rect(-w / 2, -h, w, h), { fill: PAL.box, lw: 6, shade: () => fillOnly(rect(-w / 2, -h * .35, w, h), PAL.boxS, { boil: .3 }) });
  if (open > .5) pizza(0, -h - w * .08, w * .36);
  if (open < .2) { shape([[-w / 2, -h], [w / 2, -h], [w / 2 - 14, -h - 14], [-w / 2 + 14, -h - 14]], { fill: PAL.box, lw: 6 }); if (label) { shape(ell(0, -h * .5, w * .16, h * .32, 20), { fill: PAL.boxR, lw: 4 }); text('PIZZA', 0, -h * .48, { font: `900 ${Math.round(h * .38)}px Rubik`, fill: '#fff' }); } }
  pop();
}
export function slice(x, y, a, s = 1, { eyes = 0, look = [0, 0], blink = false, bite = 0 } = {}) {
  push(); translate(x, y); rotate(a); scale(s);
  shape([[-34, -8], [34, -8], [4, 120], [-4, 120]], { fill: PAL.cheese, lw: 6, shade: () => { fillOnly([[10, -8], [34, -8], [6, 120]], PAL.cheeseS, { boil: .3 }); for (const [px, py] of [[-8, 22], [8, 58], [-2, 90]]) shape(ell(px, py, 9, 7, 12), { fill: PAL.pep, lw: 4 }); } });
  shape(rr(-42, -26, 84, 26, 13), { fill: PAL.crust, lw: 6 });
  if (eyes > 0) { for (const ex of [-12, 12]) { if (blink) stroke([[ex - 8, 34], [ex + 8, 34]], 5); else { shape(ell(ex, 34, 10 * eyes, 12 * eyes, 16), { fill: '#fff', lw: 4 }); dot(ex + look[0] * 4, 35 + look[1] * 4, 3.2); } } }
  pop();
}
export function coin(x, y, r, spin = 0) {
  const sx = Math.max(.12, Math.abs(Math.cos(spin)));
  push(); translate(x, y); scale(sx, 1);
  shape(ell(0, 0, r, r, 28), { fill: PAL.coin, lw: 5, shade: () => fillOnly(ell(r * .25, r * .25, r, r, 20), PAL.coinS, { boil: .2 }) });
  shape(ell(0, 0, r * .72, r * .72, 24), { fill: null, lw: 4 });
  if (sx > .45) text('₿', 0, r * .04, { font: `900 ${Math.round(r * 1.05)}px Rubik`, fill: '#7a4a00' });
  pop();
}
export function crt(x, y, s, { lines = [], glow = '#9ff7a4', on = 1 } = {}) {
  push(); translate(x, y); scale(s);
  shape(rr(-170, -300, 340, 280, 26), { fill: '#d8ceb6', lw: 7, shade: () => fillOnly(rr(-170, -110, 340, 120, 20), '#b9ad92', { boil: .3 }) });
  shape(rr(-140, -272, 280, 200, 18), { fill: on ? '#12251a' : '#2a2a2a', lw: 6 });
  shape(rect(-60, -20, 120, 30), { fill: '#b9ad92', lw: 6 });
  shape(rr(-110, 8, 220, 24, 8), { fill: '#cfc4aa', lw: 6 });
  pop();
  // screen text in screen space (stays crisp)
  return { x, y, s };
}
// —— the Coder (origin at the feet) ——
export function coder(P) {
  const f = P.face ?? 1, s = P.s ?? 1; const HO = P.hood || PAL.hood, HS = P.hoodS || PAL.hoodS, HA = P.hair || PAL.hair, SK = P.skin || PAL.skinV, SKS = P.skinS || PAL.skinVs, JE = P.jean || PAL.jean;
  push(); translate(P.x + (P.jit || 0), P.y + (P.bob || 0)); scale(s * f, s * (P.sq ?? 1));
  for (const sx of [-1, 1]) {   // legs + shoes
    const hip = [sx * 42, -150], ank = [sx * 48, -28];
    shape(noodle(hip, ank, sx * -4, 50, 42), { fill: JE, lw: 7, shade: () => fillOnly(rect(sx > 0 ? 0 : -200, -160, 200, 150), sx > 0 ? PAL.jeanS : PAL.jean, { boil: .3 }) });
    shape(spline([[ank[0] - 34, ank[1] + 26], [ank[0] - 28, ank[1] - 2], [ank[0] + 14, ank[1] - 4], [ank[0] + 50, ank[1] + 12], [ank[0] + 44, ank[1] + 28]]), { fill: PAL.shoe, lw: 7 });
  }
  const shB = [-96, -300], shF = [96, -300];
  const armL = P.armL || { h: [-40, 170], bend: -20 }, armR = P.armR || { h: [40, 170], bend: 20 };
  const arm = (sh, A, side) => {
    const hp = [sh[0] + A.h[0], sh[1] + A.h[1]];
    shape(noodle(sh, hp, A.bend ?? 0, 54, 44), { fill: HO, lw: 7 });
    const ang = Math.atan2(hp[1] - sh[1], hp[0] - sh[0]);
    if (A.slice) slice(hp[0] + 6, hp[1] - 10, A.slice.a ?? -.3, A.slice.s ?? .9, A.slice);
    hand(hp[0], hp[1], ang, 24, SK, { fist: !!A.fist });
    if (A.coin) coin(hp[0] + 10, hp[1] - 40, 30, A.coin);
  };
  arm(shB, armL, -1);
  // hoodie body (pear)
  shape(spline([[-64, -336], [-118, -286], [-132, -170], [-118, -112], [0, -102], [118, -112], [132, -170], [118, -286], [64, -336]]), {
    fill: HO, lw: 7, shade: () => { fillOnly(spline([[30, -340], [140, -300], [150, -100], [60, -100], [90, -220]]), HS, { boil: .4 }); }
  });
  if (!P.tie) { stroke(spline([[-60, -190], [0, -178], [60, -190]], false), 5); stroke([[-62, -190], [-70, -140]], 5); stroke([[62, -190], [70, -140]], 5); }
  if (P.tie) { shape([[-26, -336], [26, -336], [0, -300]], { fill: '#f4f1ea', lw: 5 }); shape([[-10, -312], [10, -312], [16, -200], [0, -180], [-16, -200]], { fill: P.tie, lw: 5 }); } else { stroke([[-18, -326], [-22, -268]], 4); stroke([[18, -326], [22, -268]], 4); }   // tie or hood strings
  // head
  push(); translate(0, -452); rotate(P.headTilt ?? 0);
  const HD = spline([[0, -118], [70, -104], [104, -40], [106, 30], [80, 92], [10, 116], [-62, 100], [-102, 40], [-104, -40], [-72, -100]]);
  shape(HD, { fill: SK, lw: 7, shade: () => fillOnly(spline([[60, -120], [130, -40], [120, 80], [50, 130], [90, 20]]), SKS, { boil: .4 }) });
  // messy hair cap (brown, flat tuft, not spiky)
  shape(spline([[-104, -34], [-96, -96], [-40, -134], [30, -138], [92, -104], [110, -46], [70, -70], [30, -58], [-10, -80], [-50, -60]]), { fill: HA, lw: 6 });
  stroke(spline([[-6, -132], [4, -160], [24, -168]], false), 6);
  // ears
  shape(ell(-108, 10, 16, 24, 16), { fill: SK, lw: 6 });
  // eyes behind square glasses
  const lid = P.blink ? 1 : clamp(P.lid ?? .12, 0, 1), look = P.look || [0, 0];
  const tw = P.twitch ? (Math.floor(P.twitch * 12) % 2 ? .25 : 0) : 0;
  const er = P.eyeBig ?? 1;
  eye(-34, -6, 30 * er, 34 * er, { lid: lid + tw, look, pupil: P.pupil ?? 5, jitter: P.pj || 0 });
  eye(40, -6, 28 * er, 32 * er, { lid, look, pupil: P.pupil ?? 5, jitter: P.pj || 0 });
  if (P.glasses !== false) { for (const ex of [-34, 40]) shape(rr(ex - 42, -46, 84, 80, 16), { fill: null, lw: 7, line: PAL.frame }); stroke([[-2, -10], [8, -10]], 7); }
  // brows
  const br = P.brow ?? 0;
  for (const [ex, d] of [[-34, 1], [40, -1]]) stroke([[ex - 26, -62 - br * 14 + d * (P.angry || 0) * -8], [ex + 26, -66 - br * 14 - d * (P.angry || 0) * -8]], 8);
  if (P.beard) shape(spline([[-96, 30], [-60, 110], [10, 130], [80, 100], [104, 30], [70, 60], [10, 70], [-60, 60]]), { fill: P.beard, lw: 6 });
  // nose + mouth
  shape(spline([[6, 18], [18, 40], [8, 52], [-8, 46]]), { fill: SK, lw: 5 });
  const m = P.mouth || {};
  mouth(4, 76, 60, { o: m.o || 0, w: m.w ?? 1, sm: m.sm ?? .2, skew: m.skew || 0, lw: 6 });
  pop();
  arm(shF, armR, 1);
  if (P.sweat != null) { sweat(130, -560 + (P.sweat % 1) * 30, 1.3); sweat(-140, -520 + ((P.sweat + .5) % 1) * 30, 1.0); }
  pop();
}
// —— the Buyer (tall, cap, carries two boxes) ——
export function buyer(P) {
  const f = P.face ?? 1, s = P.s ?? 1;
  push(); translate(P.x, P.y + (P.bob || 0)); scale(s * f, s);
  const lg = P.legs || [[0, 0], [0, 0]];
  for (const [i, sx] of [[0, -1], [1, 1]]) { const hip = [sx * 30, -200], ank = [sx * 34 + lg[i][0], -26 + lg[i][1]]; shape(noodle(hip, ank, 0, 40, 34), { fill: PAL.pants, lw: 7 }); shape(ell(ank[0] + 14, ank[1] + 12, 34, 16, 16), { fill: PAL.shoe, lw: 6 }); }
  shape(spline([[-50, -420], [-90, -380], [-86, -200], [0, -190], [86, -200], [90, -380], [50, -420]]), { fill: PAL.jacket, lw: 7, shade: () => fillOnly(rect(20, -430, 100, 260), PAL.jacketS, { boil: .4 }) });
  stroke([[0, -420], [0, -196]], 5);
  push(); translate(10, -520);
  shape(spline([[0, -84], [60, -70], [80, -10], [70, 56], [10, 84], [-56, 64], [-78, 0], [-62, -60]]), { fill: PAL.bskin, lw: 7, shade: () => fillOnly(spline([[40, -90], [100, 0], [40, 100], [60, 0]]), PAL.bskinS, { boil: .4 }) });
  shape(spline([[-78, -20], [-70, -86], [0, -112], [70, -90], [84, -24], [150, -18], [150, -2], [-80, -4]]), { fill: PAL.cap, lw: 7, shade: () => fillOnly(rect(-100, -20, 300, 30), PAL.capS, { boil: .3 }) });
  const look = P.look || [0, 0];
  eye(-6, 18, 20, 24, { lid: P.lid ?? .45, look, pupil: 4, skin: PAL.bskin }); eye(38, 18, 18, 22, { lid: P.lid ?? .45, look, pupil: 4, skin: PAL.bskin });
  const m = P.mouth || {}; mouth(20, 60, 40, { o: m.o || 0, sm: m.sm ?? .4, lw: 5 });
  pop();
  // arms holding boxes in front
  if (P.boxes) { box(40, -300, 230, { label: true }); box(40, -340, 230, { label: true }); }
  for (const sx of [-1, 1]) { const sh = [sx * 70, -400], hp = [sx * 120 + 40, -300]; shape(noodle(sh, hp, sx * 20, 40, 34), { fill: PAL.jacket, lw: 7 }); hand(hp[0], hp[1], sx > 0 ? 0 : Math.PI, 20, PAL.bskin, { fist: true }); }
  pop();
}

export function banana(x, y, a = 0, s = 1, { tape = true, peeled = 0 } = {}) {
  push(); translate(x, y); rotate(a); scale(s);
  shape(spline([[-120, -10], [-60, -46], [20, -52], [100, -30], [130, -6], [104, 8], [30, -8], [-50, 0], [-110, 18]]), { fill: '#ffd93b', lw: 7, shade: () => fillOnly(spline([[-120, 10], [-40, -10], [60, -14], [130, 4], [60, 30], [-80, 30]]), '#e8b820', { boil: .3 }) });
  shape(rr(-138, -6, 26, 22, 8), { fill: '#6b4a2a', lw: 5 }); shape(ell(132, -4, 8, 7, 10), { fill: '#3a2a1a', lw: 4 });
  if (tape) { push(); rotate(-.5); shape(rr(-30, -70, 60, 140, 6), { fill: '#d9d4c3', lw: 5, alpha: .92 }); pop(); }
  pop();
}
export function paper(x, y, w, h, a = 0, lines = 5, { title = '', stamp = '' } = {}) {
  push(); translate(x, y); rotate(a);
  shape(rect(-w / 2, -h / 2, w, h), { fill: '#fbf7ec', lw: 6 });
  for (let i = 0; i < lines; i++) stroke([[-w / 2 + 30, -h / 2 + 70 + i * 34], [w / 2 - 30 - (i % 2) * 60, -h / 2 + 70 + i * 34]], 3);
  if (title) text(title, 0, -h / 2 + 36, { font: '900 30px Rubik', fill: INK });
  pop();
}
export function monitor(x, y, w, h, { col = '#0d1b2a', glow = '#58f29a' } = {}) {
  shape(rr(x - w / 2, y - h, w, h, 14), { fill: '#2b2f3a', lw: 6 });
  shape(rr(x - w / 2 + 16, y - h + 16, w - 32, h - 32, 8), { fill: col, lw: 5 });
  shape(rect(x - 20, y, 40, 40), { fill: '#2b2f3a', lw: 5 });
}
