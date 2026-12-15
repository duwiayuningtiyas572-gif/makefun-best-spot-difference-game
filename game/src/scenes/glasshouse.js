// Set 4 — Glasshouse (tricky). A Victorian dome full of ferns, orchids and
// one fountain. Ten lies among the leaves: a butterfly that left, a pane
// that lost its shine, a thermometer telling fibs about the warmth.
import { skyGrad, glow, circ, ell, rect, rr, poly, line, text, flower, butterfly, signBoard } from '../primitives.js';
import { scatter } from '../random.js';

function fern(c, x, y, s, col) {
  for (let i = -3; i <= 3; i++) {
    c.strokeStyle = col; c.lineWidth = 3.4 * s; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, y);
    c.quadraticCurveTo(x + i * 13 * s, y - 34 * s, x + i * 22 * s, y - (44 - Math.abs(i) * 6) * s);
    c.stroke();
    for (let j = 1; j <= 3; j++) {
      const px = x + i * (6 + j * 5) * s, py = y - j * 12 * s;
      line(c, px, py, px - 8 * s, py - 5 * s, col, 2 * s);
      line(c, px, py, px + 8 * s, py - 5 * s, col, 2 * s);
    }
  }
}
function pot(c, x, y, w, col, stripe) {
  poly(c, [[x, y], [x + w, y], [x + w - 8, y + 42], [x + 8, y + 42]], col);
  rect(c, x - 3, y - 9, w + 6, 12, col);
  if (stripe) rect(c, x + 4, y + 14, w - 8, 8, stripe);
}

export const glasshouse = {
  id: 'glasshouse', title: 'Glasshouse', subtitle: 'the ferns are keeping secrets',
  difficulty: 'Tricky', time: 210, accent: '#5ad98a',
  diffs: [
    { x: 128, y: 392, r: 42, kind: 'colour', label: 'orchid colour' },
    { x: 452, y: 210, r: 38, kind: 'missing', label: 'butterfly' },
    { x: 300, y: 470, r: 40, kind: 'colour', label: 'watering can' },
    { x: 196, y: 140, r: 42, kind: 'missing', label: 'pane shine' },
    { x: 492, y: 404, r: 42, kind: 'count', label: 'one leaf fewer' },
    { x: 300, y: 120, r: 44, kind: 'letter', label: 'sign letter' },
    { x: 96, y: 220, r: 36, kind: 'missing', label: 'the bee' },
    { x: 404, y: 478, r: 40, kind: 'stripe', label: 'pot stripe' },
    { x: 300, y: 330, r: 42, kind: 'missing', label: 'fountain jet' },
    { x: 540, y: 300, r: 36, kind: 'level', label: 'thermometer' },
  ],
  draw(c, lie, t) {
    skyGrad(c, 600, 560, [[0, '#bfe8d8'], [0.6, '#e2f5e4'], [1, '#cfe8c8']]);
    glow(c, 520, 64, 80, 'rgba(255,244,190,.85)');
    circ(c, 520, 64, 28, '#fff3b8');
    // glass dome
    c.strokeStyle = 'rgba(70,130,120,.75)'; c.lineWidth = 5;
    c.beginPath(); c.arc(300, 470, 292, Math.PI, 0); c.stroke();
    c.lineWidth = 3;
    for (const r of [238, 182, 124]) { c.beginPath(); c.arc(300, 470, r, Math.PI, 0); c.stroke(); }
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI + (i / 8) * Math.PI;
      line(c, 300 + Math.cos(a) * 60, 470 + Math.sin(a) * 60, 300 + Math.cos(a) * 292, 470 + Math.sin(a) * 292, 'rgba(70,130,120,.55)', 3);
    }
    circ(c, 300, 172, 13, '#2a7a6e'); line(c, 300, 178, 300, 196, '#2a7a6e', 5);
    // pane shine (lie 3: the bright diagonal vanishes)
    if (!lie(3)) {
      poly(c, [[150, 210], [196, 96], [228, 108], [188, 226]], 'rgba(255,255,255,.5)');
      poly(c, [[206, 230], [242, 128], [258, 136], [228, 240]], 'rgba(255,255,255,.35)');
    }
    signBoard(c, 214, 100, 172, 40, lie(5) ? 'FERMS' : 'FERNS', '#1e5c46', '#d8ffd8', 26); // lie 5
    // hanging baskets
    for (const [hx, hy] of [[108, 250], [492, 250], [300, 238]]) {
      line(c, hx, hy - 66, hx, hy - 12, '#5a6a55', 2.6);
      poly(c, [[hx - 30, hy], [hx + 30, hy], [hx + 18, hy + 24], [hx - 18, hy + 24]], '#8a5a3a');
      fern(c, hx, hy - 2, 0.62, '#2e8a5a');
      flower(c, hx - 18, hy - 16, 9, '#ff9ecb'); flower(c, hx + 16, hy - 20, 9, '#ffd34d');
    }
    if (!lie(1)) butterfly(c, 452, 210, 1.15, '#7a4fd9'); // lie 1
    butterfly(c, 168, 300, 0.9, '#f4842e');
    if (!lie(6)) { // lie 6: the bee
      ell(c, 96, 220, 13, 10, '#ffd34d');
      rect(c, 90, 211, 5, 18, '#33264d'); rect(c, 100, 211, 5, 18, '#33264d');
      ell(c, 92, 206, 10, 6, 'rgba(255,255,255,.8)', -0.5);
      ell(c, 104, 206, 10, 6, 'rgba(255,255,255,.8)', 0.5);
    }
    // back planting beds
    rect(c, 0, 440, 600, 120, '#7ab86a');
    for (const [x, y, u] of scatter(31, 60, 8, 452, 584, 96)) {
      line(c, x, y + 12, x - 4, y, '#4a8a4a', 2.4);
      line(c, x, y + 12, x + 4, y - 2, '#5aa85a', 2.4);
      if (u > 0.82) flower(c, x, y - 4, 7, ['#ff9ecb', '#ffffff', '#ffd34d'][Math.floor(u * 9) % 3]);
    }
    // path
    poly(c, [[262, 560], [338, 560], [318, 430], [282, 430]], '#e8dcc0');
    for (let i = 0; i < 5; i++) ell(c, 300, 452 + i * 24, 22 - i, 7, '#d8c8a4');
    // fountain (lie 8: the jet stops)
    ell(c, 300, 420, 86, 20, '#9ad8e8');
    ell(c, 300, 414, 86, 20, '#c9f0fa');
    poly(c, [[232, 414], [368, 414], [344, 448], [256, 448]], '#7ab8c9');
    rect(c, 290, 352, 20, 62, '#7ab8c9');
    ell(c, 300, 352, 40, 11, '#9ad8e8');
    circ(c, 300, 332, 12, '#7ab8c9');
    if (!lie(8)) {
      c.strokeStyle = 'rgba(90,180,230,.9)'; c.lineWidth = 4; c.lineCap = 'round';
      for (const dx of [-34, -16, 0, 16, 34]) {
        c.beginPath(); c.moveTo(300, 326);
        c.quadraticCurveTo(300 + dx, 292, 300 + dx * 1.7, 348); c.stroke();
      }
      for (const [x, y] of scatter(9, 16, 248, 300, 104, 60)) circ(c, x, y, 2.6, 'rgba(140,210,245,.9)');
    }
    // orchid bench left (lie 0: orchid colour)
    rect(c, 36, 430, 184, 14, '#8a5a3a'); rect(c, 48, 444, 12, 44, '#6e4530'); rect(c, 196, 444, 12, 44, '#6e4530');
    pot(c, 96, 388, 64, '#c96a4a', null);
    fern(c, 128, 386, 0.9, '#2e8a5a');
    const orchid = lie(0) ? '#f4842e' : '#d94f8e';
    for (const [fx, fy] of [[96, 340], [128, 322], [160, 340], [112, 362], [146, 362]]) flower(c, fx, fy, 15, orchid, '#fff3b8');
    pot(c, 36, 396, 48, '#2a7a6e', '#ffd34d'); fern(c, 60, 394, 0.7, '#3aa86a');
    flower(c, 60, 356, 11, '#ffffff');
    pot(c, 172, 396, 48, '#7a4fd9', null); fern(c, 196, 394, 0.7, '#2e8a5a');
    flower(c, 196, 354, 11, '#ffd34d');
    // monstera right (lie 4: one big leaf fewer)
    pot(c, 452, 446, 80, '#a85f4a', null);
    const leaves = [[452, 392, -0.7], [492, 368, 0], [532, 392, 0.7], [470, 420, -0.4], [516, 420, 0.4]];
    leaves.forEach(([lx2, ly2, rot], i) => {
      if (lie(4) && i === 1) return;
      line(c, 492, 448, lx2, ly2 + 16, '#2e7a4a', 4);
      ell(c, lx2, ly2, 30, 17, i % 2 ? '#3aa86a' : '#2e8a5a', rot);
      line(c, lx2 - 24, ly2 + 6, lx2 + 24, ly2 - 6, 'rgba(20,80,50,.6)', 2.4);
    });
    // watering can (lie 2: colour)
    const can = lie(2) ? '#d94f3d' : '#2a9d8f';
    rr(c, 272, 452, 56, 40, 9); c.fillStyle = can; c.fill();
    poly(c, [[272, 466], [238, 442], [232, 454], [272, 486]], can);
    ell(c, 234, 448, 10, 7, can, -0.7);
    c.strokeStyle = can; c.lineWidth = 6;
    c.beginPath(); c.arc(300, 452, 22, Math.PI, 0); c.stroke();
    circ(c, 300, 472, 8, 'rgba(255,255,255,.5)');
    // striped pot (lie 7: stripe vanishes)
    pot(c, 372, 460, 64, '#c96a4a', lie(7) ? null : '#ffd34d');
    fern(c, 404, 458, 0.85, '#2e8a5a');
    flower(c, 382, 420, 11, '#ff9ecb'); flower(c, 426, 420, 11, '#ff9ecb');
    // thermometer (lie 9: mercury level)
    rr(c, 530, 252, 20, 96, 9); c.fillStyle = '#fff6e3'; c.fill();
    c.strokeStyle = '#5a6a55'; c.lineWidth = 2.6; c.stroke();
    const level = lie(9) ? 30 : 66;
    rect(c, 536, 252 + 88 - level, 8, level, '#d94f3d');
    circ(c, 540, 344, 12, '#d94f3d');
    for (let i = 0; i < 5; i++) line(c, 530, 268 + i * 16, 538, 268 + i * 16, '#5a6a55', 2);
    text(c, 'EST. 1897', 540, 372, 13, '#1e5c46');
    text(c, 'GLASSHOUSE', 104, 532, 16, 'rgba(30,92,70,.85)');
  },
};
