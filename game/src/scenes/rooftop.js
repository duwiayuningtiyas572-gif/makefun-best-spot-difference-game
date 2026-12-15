// Set 5 — Rooftop Dusk (hard). Laundry, pigeons, a water tower and a
// billboard selling soup. Ten lies at dusk, when everything is already
// half a silhouette: count the pigeons, watch the antenna light.
import { skyGrad, glow, circ, ell, rect, rr, poly, line, text, stars, moon, windows, stringLights, cat, brickWall } from '../primitives.js';
import { scatter } from '../random.js';

function pigeon(c, x, y, s, col = '#8a93b8') {
  ell(c, x, y, 15 * s, 10 * s, col, -0.25);
  circ(c, x + 14 * s, y - 9 * s, 7 * s, col);
  poly(c, [[x + 20 * s, y - 9 * s], [x + 28 * s, y - 6 * s], [x + 20 * s, y - 4 * s]], '#f4842e');
  poly(c, [[x - 13 * s, y - 2 * s], [x - 27 * s, y - 9 * s], [x - 25 * s, y + 3 * s]], '#6e7699');
  ell(c, x - 1 * s, y - 2 * s, 10 * s, 6 * s, '#aab3d4', -0.3);
  circ(c, x + 16 * s, y - 11 * s, 1.8 * s, '#191430');
  line(c, x - 3 * s, y + 9 * s, x - 3 * s, y + 15 * s, '#d94f3d', 2.2 * s);
  line(c, x + 5 * s, y + 9 * s, x + 5 * s, y + 15 * s, '#d94f3d', 2.2 * s);
}

export const rooftop = {
  id: 'rooftop', title: 'Rooftop Dusk', subtitle: 'count the pigeons twice',
  difficulty: 'Hard', time: 210, accent: '#ff9ecb',
  diffs: [
    { x: 96, y: 128, r: 36, kind: 'dark', label: 'antenna light' },
    { x: 400, y: 180, r: 46, kind: 'letter', label: 'billboard letter' },
    { x: 196, y: 300, r: 38, kind: 'dark', label: 'dark window' },
    { x: 330, y: 428, r: 40, kind: 'missing', label: 'one pigeon' },
    { x: 150, y: 420, r: 42, kind: 'colour', label: 'laundry shirt' },
    { x: 516, y: 330, r: 42, kind: 'stripe', label: 'tower stripe' },
    { x: 452, y: 452, r: 40, kind: 'flipped', label: 'cat tail' },
    { x: 262, y: 478, r: 40, kind: 'turned', label: 'fan turned' },
    { x: 470, y: 96, r: 38, kind: 'missing', label: 'smoke puff' },
    { x: 540, y: 150, r: 36, kind: 'dark', label: 'string bulb' },
  ],
  draw(c, lie, t) {
    skyGrad(c, 600, 560, [[0, '#2c2a5e'], [0.45, '#7a4a7e'], [0.72, '#e8765a'], [1, '#f4a259']]);
    stars(c, 47, 70, 600, 170, 0.8);
    moon(c, 66, 62, 24, false, '#ffeeb8', '#35306a');
    glow(c, 300, 360, 190, 'rgba(244,162,89,.4)');
    circ(c, 300, 368, 44, '#ffb84d');
    // far skyline
    const far = [[0, 300, 70], [66, 258, 56], [118, 316, 64], [196, 272, 52], [330, 292, 66], [404, 252, 58], [470, 306, 60], [538, 268, 62]];
    for (const [x, y, w] of far) {
      rect(c, x, y, w, 420 - y, '#3d3568');
      windows(c, x + 8, y + 14, Math.floor(w / 20), 4, 10, 13, 9, 12, x * 3 + 5, '#ffd98a', '#2c2a52');
    }
    // antenna tower (lie 0: beacon dark)
    line(c, 96, 300, 96, 128, '#232046', 5);
    line(c, 70, 176, 122, 176, '#232046', 4);
    line(c, 78, 216, 114, 216, '#232046', 4);
    line(c, 96, 300, 70, 176, '#232046', 2.4);
    line(c, 96, 300, 122, 176, '#232046', 2.4);
    if (!lie(0)) glow(c, 96, 128, 34, 'rgba(255,80,80,.75)');
    circ(c, 96, 128, 8, lie(0) ? '#4a4468' : '#ff5d47');
    // billboard (lie 1: SOUP -> S0UP)
    rect(c, 316, 138, 168, 84, '#fff1d6');
    c.strokeStyle = '#7a2d1d'; c.lineWidth = 5; c.strokeRect(316, 138, 168, 84);
    text(c, lie(1) ? 'S0UP!' : 'SOUP!', 400, 168, 40, '#d94f3d');
    text(c, 'HOT · 24 HRS', 400, 204, 17, '#5c3a4a');
    ell(c, 352, 196, 20, 9, '#f4a259'); ell(c, 352, 192, 16, 6, '#ffd98a');
    line(c, 340, 222, 340, 300, '#3a3560', 6); line(c, 460, 222, 460, 300, '#3a3560', 6);
    // chimney smoke (lie 8: top puff missing)
    rect(c, 452, 210, 36, 90, '#6e3a44');
    rect(c, 446, 200, 48, 14, '#8a4a52');
    ell(c, 470, 176, 20, 13, 'rgba(240,235,250,.85)');
    ell(c, 482, 146, 26, 16, 'rgba(240,235,250,.7)');
    if (!lie(8)) ell(c, 470, 112, 32, 19, 'rgba(240,235,250,.55)');
    ell(c, 500, 84, 24, 14, 'rgba(240,235,250,.4)');
    // string lights across (lie 9: one bulb dark)
    stringLights(c, 496, 118, 596, 168, 44, 6, ['#ffd34d', '#ff9ecb', '#7ae0c3'], lie(9) ? 2 : -1);
    // near rooftops
    brickWall(c, 0, 392, 600, 168, '#5a3a52', 'rgba(30,18,40,.55)');
    rect(c, 0, 384, 600, 14, '#3d2a44');
    // left building windows (lie 2: one dark)
    rect(c, 24, 300, 150, 92, '#6e4460');
    windows(c, 42, 318, 3, 2, 28, 30, 16, 12, 71, '#ffd98a', '#33264d', lie(2) ? 4 : -1);
    // laundry line (lie 4: shirt colour)
    line(c, 56, 398, 252, 384, '#e8dcc0', 2.6);
    const shirt = lie(4) ? '#5ad98a' : '#ff7a59';
    poly(c, [[126, 392], [176, 390], [188, 410], [172, 418], [172, 452], [130, 452], [130, 418], [114, 410]], shirt);
    rect(c, 88, 394, 30, 44, '#7ac9e8');
    rect(c, 196, 388, 34, 40, '#fff1d6');
    rect(c, 196, 400, 34, 7, '#d94f8e'); rect(c, 196, 414, 34, 7, '#d94f8e');
    for (const px of [100, 140, 164, 206, 222]) rect(c, px, 386, 5, 12, '#ffd34d');
    // water tower (lie 5: stripe vanishes)
    line(c, 486, 452, 500, 376, '#4a3226', 6); line(c, 546, 452, 532, 376, '#4a3226', 6);
    line(c, 490, 420, 542, 420, '#4a3226', 4);
    poly(c, [[474, 376], [558, 376], [546, 296], [486, 296]], '#8a5a3a');
    if (!lie(5)) rect(c, 481, 330, 70, 13, '#d94f3d');
    poly(c, [[478, 298], [554, 298], [516, 262]], '#5c3a4a');
    line(c, 516, 262, 516, 244, '#3a3f55', 3); circ(c, 516, 240, 5, '#ffd34d');
    text(c, 'TWIN', 516, 362, 15, '#fff1d6');
    // pigeons on the ledge (lie 3: one missing)
    rect(c, 286, 446, 150, 10, '#3d2a44');
    pigeon(c, 312, 430, 1);
    if (!lie(3)) pigeon(c, 356, 428, 1.08, '#9aa3c9');
    pigeon(c, 402, 431, 0.92, '#7a84ad');
    // AC unit fan (lie 7: blades turned)
    rr(c, 222, 446, 80, 64, 8); c.fillStyle = '#8a93ad'; c.fill();
    c.strokeStyle = '#5a6280'; c.lineWidth = 3; c.stroke();
    circ(c, 262, 478, 24, '#3d4460');
    const base = lie(7) ? 0.9 : 0.15;
    for (let i = 0; i < 4; i++) {
      const a = base + (i / 4) * Math.PI * 2;
      ell(c, 262 + Math.cos(a) * 12, 478 + Math.sin(a) * 12, 13, 6, '#c9d2e8', a + 0.6);
    }
    circ(c, 262, 478, 5, '#8a93ad');
    // cat on the parapet (lie 6: tail down)
    rect(c, 420, 478, 120, 12, '#3d2a44');
    cat(c, 472, 462, 1.1, '#191430', !lie(6));
    // foreground details
    for (const [x, y] of scatter(13, 22, 10, 500, 580, 48)) ell(c, x, y, 16, 5, 'rgba(255,200,160,.14)');
    rr(c, 40, 492, 64, 46, 6); c.fillStyle = '#2a7a6e'; c.fill();
    text(c, 'SEEDS', 72, 516, 14, '#d8ffd8');
    rr(c, 548, 496, 40, 42, 6); c.fillStyle = '#c96a4a'; c.fill();
    ell(c, 568, 492, 22, 10, '#3aa86a');
    text(c, 'ROOFTOP DUSK', 300, 538, 16, 'rgba(255,241,214,.85)');
  },
};
