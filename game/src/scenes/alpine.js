// Set 3 — Alpine Station (medium). A clock that tells two times, a train
// with one window asleep, a snowman whose scarf changes, and a signal that
// cannot decide. Nine lies, smaller and further apart than the market's.
import { skyGrad, glow, circ, ell, rect, rr, poly, line, text, cloud, pine, signBoard, clockFace, flag, person, windows } from '../primitives.js';

export const alpine = {
  id: 'alpine', title: 'Alpine Station', subtitle: 'the 4:10 lies about the time',
  difficulty: 'Medium', time: 180, accent: '#7ac9e8',
  diffs: [
    { x: 150, y: 208, r: 42, kind: 'time', label: 'clock time' },
    { x: 150, y: 292, r: 44, kind: 'letter', label: 'station sign' },
    { x: 430, y: 372, r: 42, kind: 'dark', label: 'dark carriage window' },
    { x: 92, y: 452, r: 42, kind: 'colour', label: 'snowman scarf' },
    { x: 540, y: 300, r: 40, kind: 'missing', label: 'one pine' },
    { x: 330, y: 300, r: 36, kind: 'colour', label: 'signal light' },
    { x: 238, y: 470, r: 40, kind: 'colour', label: 'skis colour' },
    { x: 452, y: 128, r: 38, kind: 'flipped', label: 'peak flag' },
    { x: 356, y: 478, r: 40, kind: 'missing', label: 'suitcase' },
  ],
  draw(c, lie, t) {
    skyGrad(c, 600, 560, [[0, '#7ab8e8'], [0.5, '#bfe3f5'], [1, '#eaf6ff']]);
    glow(c, 72, 70, 70, 'rgba(255,240,190,.8)');
    circ(c, 72, 70, 30, '#fff3b8');
    cloud(c, 240, 66, 0.85, 'rgba(255,255,255,.92)');
    cloud(c, 470, 96, 0.7, 'rgba(255,255,255,.85)');
    // peaks (lie 7: summit flag flips)
    poly(c, [[-20, 330], [150, 110], [320, 330]], '#6e8ab5');
    poly(c, [[96, 182], [150, 110], [206, 184], [172, 168], [150, 190], [126, 166]], '#ffffff');
    poly(c, [[250, 340], [452, 96], [620, 340]], '#5a7aa8');
    poly(c, [[392, 172], [452, 96], [514, 174], [478, 156], [452, 182], [424, 154]], '#ffffff');
    flag(c, 452, 128, 30, 14, '#d94f3d', lie(7) ? -1 : 1);
    poly(c, [[120, 350], [300, 190], [470, 350]], '#87a8cc');
    poly(c, [[252, 248], [300, 190], [350, 250], [322, 236], [300, 256], [278, 234]], '#f4faff');
    // station building (lie 0 clock, lie 1 sign letter)
    rect(c, 44, 300, 212, 132, '#a85f4a');
    poly(c, [[30, 304], [150, 238], [270, 304]], '#5c3a4a');
    poly(c, [[30, 304], [150, 238], [270, 304], [252, 304], [150, 252], [48, 304]], '#ffffff');
    clockFace(c, 150, 208, 34, lie(0) ? 2.6 : 1.05, lie(0) ? 5.2 : 0.55);
    rect(c, 144, 240, 12, 14, '#5c3a4a');
    signBoard(c, 62, 274, 176, 36, lie(1) ? 'ALP1NE STN' : 'ALPINE STN', '#22304f', '#ffd34d', 22);
    windows(c, 62, 330, 3, 1, 34, 44, 22, 0, 55, '#ffe9a3', '#3a4a6e');
    rect(c, 196, 348, 40, 84, '#4a2c3a');
    circ(c, 228, 392, 4, '#ffd34d');
    // pines (lie 4: one pine missing)
    pine(c, 292, 420, 1.15); pine(c, 316, 438, 0.9);
    if (!lie(4)) pine(c, 540, 330, 1.5);
    pine(c, 574, 392, 1.1); pine(c, 508, 398, 0.85);
    pine(c, 26, 452, 1.0);
    // signal (lie 5: red <-> green)
    line(c, 330, 420, 330, 318, '#3a3f55', 6);
    rr(c, 316, 272, 28, 56, 7); c.fillStyle = '#22304f'; c.fill();
    circ(c, 330, 288, 9, lie(5) ? '#3a4a6e' : '#ff5d47');
    circ(c, 330, 312, 9, lie(5) ? '#5ad95a' : '#3a4a6e');
    if (lie(5)) glow(c, 330, 312, 26, 'rgba(90,217,90,.6)'); else glow(c, 330, 288, 26, 'rgba(255,93,71,.6)');
    // train (lie 2: one window dark)
    rect(c, 356, 330, 232, 84, '#c7432e');
    rect(c, 356, 330, 232, 16, '#8e2f20');
    rect(c, 356, 392, 232, 10, '#ffd34d');
    for (let i = 0; i < 5; i++) {
      const wx = 372 + i * 44;
      rr(c, wx, 354, 32, 32, 5);
      c.fillStyle = (lie(2) && i === 1) ? '#3a3558' : '#ffe9a3'; c.fill();
      c.strokeStyle = '#7a2d1d'; c.lineWidth = 2.4; c.stroke();
    }
    text(c, 'TWIN LINE', 472, 338, 13, '#fff6e3');
    for (const wx of [392, 452, 512, 562]) { circ(c, wx, 428, 15, '#2c2c4a'); circ(c, wx, 428, 6, '#8a93ad'); }
    rect(c, 340, 440, 260, 7, '#5a6a86');
    for (let x = 346; x < 600; x += 26) rect(c, x, 447, 16, 6, '#6e4a33');
    // platform snow
    rect(c, 0, 432, 356, 128, '#f4faff');
    rect(c, 0, 500, 600, 60, '#e8f2fc');
    ell(c, 150, 452, 190, 16, 'rgba(160,195,230,.45)');
    // snowman (lie 3: scarf colour)
    circ(c, 92, 478, 30, '#ffffff'); circ(c, 92, 428, 21, '#ffffff');
    c.strokeStyle = '#c9dcef'; c.lineWidth = 2;
    c.beginPath(); c.arc(92, 478, 30, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.arc(92, 428, 21, 0, Math.PI * 2); c.stroke();
    rect(c, 72, 444, 40, 11, lie(3) ? '#2a9d8f' : '#d94f3d');
    rect(c, 102, 452, 11, 30, lie(3) ? '#2a9d8f' : '#d94f3d');
    circ(c, 85, 424, 3, '#22304f'); circ(c, 99, 424, 3, '#22304f');
    poly(c, [[92, 430], [112, 434], [92, 437]], '#f4842e');
    line(c, 66, 462, 38, 438, '#6e4a33', 4); line(c, 118, 462, 146, 440, '#6e4a33', 4);
    circ(c, 92, 470, 3.4, '#22304f'); circ(c, 92, 486, 3.4, '#22304f');
    // skis leaning (lie 6: colour)
    const ski = lie(6) ? '#7a4fd9' : '#e76f51';
    line(c, 222, 512, 244, 428, ski, 7); line(c, 240, 512, 262, 428, ski, 7);
    line(c, 244, 428, 252, 416, ski, 6); line(c, 262, 428, 270, 416, ski, 6);
    line(c, 206, 512, 220, 446, '#8a93ad', 3); line(c, 276, 512, 264, 446, '#8a93ad', 3);
    // traveller + suitcase (lie 8: suitcase missing)
    person(c, 300, 512, 1.3, '#2a6f77', '#d94f3d');
    if (!lie(8)) {
      rr(c, 330, 462, 52, 40, 7); c.fillStyle = '#8a5a3a'; c.fill();
      c.strokeStyle = '#5c3a22'; c.lineWidth = 3; c.stroke();
      rect(c, 330, 478, 52, 7, '#ffd34d');
      line(c, 344, 462, 344, 450, '#5c3a22', 4); line(c, 368, 462, 368, 450, '#5c3a22', 4);
      line(c, 344, 450, 368, 450, '#5c3a22', 4);
    }
    person(c, 452, 520, 1.15, '#7a4fd9', null);
    person(c, 502, 526, 1.0, '#d94f8e', '#ffd34d');
    text(c, 'PLATFORM 2', 92, 538, 15, '#5a7aa8');
  },
};
