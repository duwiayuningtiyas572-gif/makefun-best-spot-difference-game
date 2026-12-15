// Set 2 — Night Market (easy). Lanterns, noodle stalls, jars of pickles and
// one very smug cat. Nine lies hide in the glow: a flipped moon, a misspelt
// sign, a dark bulb on the string, a hat that changed its mind.
import { skyGrad, glow, circ, ell, rect, rr, poly, line, text, stars, moon, awning, lantern, stringLights, signBoard, cat, person } from '../primitives.js';

export const market = {
  id: 'market', title: 'Night Market', subtitle: 'lanterns lie in colour',
  difficulty: 'Easy', time: 180, accent: '#ff7a59',
  diffs: [
    { x: 516, y: 78, r: 40, kind: 'flipped', label: 'moon flipped' },
    { x: 150, y: 196, r: 44, kind: 'letter', label: 'sign letter' },
    { x: 330, y: 128, r: 36, kind: 'dark', label: 'dark bulb' },
    { x: 92, y: 330, r: 40, kind: 'colour', label: 'lantern colour' },
    { x: 452, y: 300, r: 42, kind: 'colour', label: 'awning colour' },
    { x: 250, y: 478, r: 40, kind: 'missing', label: 'the cat' },
    { x: 392, y: 420, r: 38, kind: 'count', label: 'one jar fewer' },
    { x: 150, y: 428, r: 40, kind: 'colour', label: 'vendor hat' },
    { x: 540, y: 452, r: 40, kind: 'colour', label: 'umbrella colour' },
  ],
  draw(c, lie, t) {
    skyGrad(c, 600, 560, [[0, '#141b3d'], [0.55, '#2c2456'], [1, '#4a2c5a']]);
    stars(c, 23, 90, 600, 220);
    moon(c, 516, 78, 34, lie(0), '#ffeeb8', '#1c2150'); // lie 0: crescent flips
    // rooftops silhouette
    poly(c, [[0, 210], [70, 160], [150, 196], [240, 150], [330, 196], [430, 158], [520, 200], [600, 168], [600, 300], [0, 300]], '#1d1a3d');
    for (let i = 0; i < 26; i++) rect(c, 18 + (i * 53) % 560, 196 + ((i * 37) % 70), 12, 16, i % 3 ? '#ffd98a' : '#3a3f6e');
    // string lights (lie 2: one bulb dark)
    stringLights(c, 8, 96, 300, 78, 62, 11, ['#ffd34d', '#ff7a59', '#7ae0c3', '#ff9ecb'], lie(2) ? 6 : -1);
    stringLights(c, 300, 78, 592, 108, 58, 11, ['#ff9ecb', '#ffd34d', '#7ae0c3', '#ff7a59']);
    // left noodle stall (lie 1: RAMEN -> RAMEM)
    rect(c, 34, 252, 232, 190, '#5a3350');
    awning(c, 22, 214, 256, 42, '#d94f3d', '#fff1d6', 8);
    signBoard(c, 66, 172, 168, 42, lie(1) ? 'RAMEM' : 'RAMEN', '#ffd34d', '#7a2d1d', 30);
    rect(c, 48, 356, 204, 16, '#8a5a3a');
    rect(c, 48, 372, 204, 70, '#6e4530');
    for (let i = 0; i < 5; i++) { // bowls with steam
      const bx = 76 + i * 42;
      ell(c, bx, 350, 17, 8, '#fff6e3'); ell(c, bx, 347, 13, 5, '#f4a259');
      c.strokeStyle = 'rgba(255,255,255,.65)'; c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(bx - 4, 336); c.quadraticCurveTo(bx + 4, 326, bx - 2, 316); c.stroke();
    }
    lantern(c, 92, 330, 21, lie(3) ? '#7ae0c3' : '#ff5d47'); // lie 3
    lantern(c, 216, 330, 21, '#ffb84d');
    person(c, 150, 452, 1.25, '#2a9d8f', lie(7) ? '#7a4fd9' : '#ffd34d'); // lie 7: hat
    // centre pickle stall (lie 6: a jar goes missing)
    rect(c, 300, 300, 168, 142, '#3d3a6e');
    awning(c, 290, 264, 188, 38, '#2a9d8f', '#fff1d6', 7);
    signBoard(c, 322, 224, 124, 36, 'PICKLES', '#2a9d8f', '#ffffff', 21);
    rect(c, 306, 442, 156, 14, '#8a5a3a');
    const jarCols = ['#a8d95a', '#f4a259', '#d94f8e', '#ffd34d', '#7ae0c3'];
    for (let i = 0; i < 5; i++) {
      if (lie(6) && i === 2) continue;
      const jx = 326 + i * 32;
      rr(c, jx, 398, 26, 44, 6); c.fillStyle = 'rgba(220,240,255,.35)'; c.fill();
      rr(c, jx + 3, 412, 20, 27, 5); c.fillStyle = jarCols[i]; c.fill();
      rect(c, jx + 2, 392, 22, 8, '#c7432e');
      circ(c, jx + 10, 424, 4, 'rgba(255,255,255,.6)'); circ(c, jx + 17, 432, 3.4, 'rgba(255,255,255,.6)');
    }
    for (let i = 0; i < 4; i++) lantern(c, 322 + i * 42, 330, 14, ['#ff9ecb', '#ffd34d', '#7ae0c3', '#ff7a59'][i]);
    // right fruit stall (lie 4: awning turns violet)
    rect(c, 478, 286, 112, 156, '#6e3350');
    awning(c, 466, 250, 128, 40, lie(4) ? '#7a4fd9' : '#f4a259', '#fff1d6', 6);
    signBoard(c, 484, 212, 100, 34, 'FRUIT', '#f4a259', '#5c2d12', 21);
    for (let row = 0; row < 3; row++) for (let i = 0; i < 4; i++) {
      const fx = 498 + i * 26, fy = 330 + row * 34;
      circ(c, fx, fy, 12, ['#ff5d47', '#ffb84d', '#a8d95a', '#d94f8e'][(i + row) % 4]);
      line(c, fx, fy - 12, fx + 4, fy - 18, '#3d7a3a', 2.4);
    }
    rect(c, 478, 442, 112, 14, '#8a5a3a');
    // street
    rect(c, 0, 456, 600, 104, '#2c2450');
    for (let x = 0; x < 600; x += 60) ell(c, x + 30, 512, 26, 7, 'rgba(255,200,130,.16)');
    glow(c, 150, 480, 120, 'rgba(255,170,90,.20)');
    glow(c, 470, 480, 110, 'rgba(255,150,110,.18)');
    if (!lie(5)) cat(c, 250, 478, 1.15, '#191430', true); // lie 5: cat vanishes
    person(c, 356, 520, 1.15, '#d94f8e', null);
    person(c, 416, 528, 1.05, '#3d7ac9', '#ff7a59');
    // umbrella stall edge (lie 8: umbrella colour)
    line(c, 540, 520, 540, 452, '#3a3f55', 4);
    poly(c, [[486, 452], [594, 452], [566, 414], [514, 414]], lie(8) ? '#2a9d8f' : '#d94f3d');
    poly(c, [[514, 414], [540, 452], [566, 414]], 'rgba(255,255,255,.28)');
    circ(c, 540, 410, 5, '#ffd34d');
    text(c, 'NIGHT MARKET', 112, 532, 16, 'rgba(255,246,227,.8)');
  },
};
