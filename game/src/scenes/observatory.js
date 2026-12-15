// Set 6 — Observatory (expert). Twelve lies under a dense starfield: a
// telescope nudged, a constellation redrawn, a planet that lost its ring.
// The finale asks for the lens, the hint, and a steady eye.
import { skyGrad, glow, circ, ell, rect, rr, poly, line, text, stars, moon, signBoard, lantern, flag, person, windows } from '../primitives.js';
import { scatter } from '../random.js';

export const observatory = {
  id: 'observatory', title: 'Observatory', subtitle: 'the stars are lying too',
  difficulty: 'Expert', time: 240, accent: '#b8a8ff',
  diffs: [
    { x: 300, y: 238, r: 48, kind: 'turned', label: 'telescope angle' },
    { x: 206, y: 300, r: 44, kind: 'moved', label: 'dome slit' },
    { x: 104, y: 96, r: 38, kind: 'missing', label: 'bright star' },
    { x: 492, y: 110, r: 44, kind: 'missing', label: 'planet ring' },
    { x: 150, y: 252, r: 42, kind: 'moved', label: 'constellation' },
    { x: 300, y: 430, r: 44, kind: 'number', label: 'dome number' },
    { x: 140, y: 452, r: 40, kind: 'colour', label: 'window colour' },
    { x: 448, y: 250, r: 38, kind: 'flipped', label: 'flag direction' },
    { x: 516, y: 430, r: 42, kind: 'colour', label: 'rocket colour' },
    { x: 386, y: 84, r: 38, kind: 'missing', label: 'moon crater' },
    { x: 84, y: 360, r: 42, kind: 'turned', label: 'dish angle' },
    { x: 452, y: 478, r: 40, kind: 'letter', label: 'chart letter' },
  ],
  draw(c, lie, t) {
    skyGrad(c, 600, 560, [[0, '#0d1233'], [0.6, '#1d2456'], [1, '#33306e']]);
    stars(c, 101, 190, 600, 340);
    // milky way band
    c.save(); c.translate(300, 150); c.rotate(-0.42);
    for (const [x, y, u] of scatter(55, 130, -340, -34, 680, 68)) {
      c.globalAlpha = 0.12 + u * 0.4;
      circ(c, x, y, 1.6 + u * 2.4, '#d8e2ff');
    }
    c.restore(); c.globalAlpha = 1;
    // bright star (lie 2: gone)
    if (!lie(2)) {
      glow(c, 104, 96, 40, 'rgba(255,240,190,.8)');
      circ(c, 104, 96, 6, '#fff3b8');
      line(c, 104, 66, 104, 126, 'rgba(255,243,184,.85)', 3);
      line(c, 74, 96, 134, 96, 'rgba(255,243,184,.85)', 3);
    }
    // moon with craters (lie 9: one crater filled)
    circ(c, 386, 84, 36, '#f2ead8');
    circ(c, 372, 70, 8, '#d8cdb2'); circ(c, 398, 96, 6, '#d8cdb2');
    if (!lie(9)) circ(c, 386, 84, 10, '#d8cdb2');
    circ(c, 402, 64, 5, '#d8cdb2');
    glow(c, 386, 84, 76, 'rgba(242,234,216,.28)');
    // ringed planet (lie 3: ring gone)
    glow(c, 492, 110, 62, 'rgba(255,190,140,.4)');
    if (!lie(3)) {
      c.strokeStyle = '#e8c88a'; c.lineWidth = 7;
      c.beginPath(); c.ellipse(492, 110, 52, 15, -0.32, 0, Math.PI * 2); c.stroke();
    }
    circ(c, 492, 110, 27, '#f4a259');
    ell(c, 492, 100, 27, 8, '#ffb87a'); ell(c, 492, 118, 27, 7, '#d97e3d');
    if (!lie(3)) {
      c.strokeStyle = '#f4dcA8'; c.lineWidth = 5;
      c.beginPath(); c.ellipse(492, 110, 52, 15, -0.32, 0.15, Math.PI - 0.4); c.stroke();
    }
    // constellation (lie 4: one star moved, lines redrawn)
    const cons = [[96, 226], [132, 196], [168, 220], [196, 184], [228, 214]];
    if (lie(4)) cons[2] = [168, 252];
    c.strokeStyle = 'rgba(160,190,255,.75)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(cons[0][0], cons[0][1]);
    for (let i = 1; i < cons.length; i++) c.lineTo(cons[i][0], cons[i][1]);
    c.stroke();
    for (const [x, y] of cons) { glow(c, x, y, 15, 'rgba(190,215,255,.7)'); circ(c, x, y, 4, '#ffffff'); }
    text(c, 'THE KITE', 128, 282, 13, 'rgba(190,215,255,.9)');
    // shooting star
    line(c, 250, 60, 306, 92, 'rgba(255,255,255,.85)', 3);
    line(c, 258, 52, 306, 84, 'rgba(255,255,255,.4)', 2);
    circ(c, 308, 93, 4, '#ffffff');
    // hills
    poly(c, [[0, 470], [140, 400], [300, 452], [460, 396], [600, 460], [600, 560], [0, 560]], '#1c2048');
    poly(c, [[0, 520], [200, 470], [420, 512], [600, 478], [600, 560], [0, 560]], '#141736');
    // dome building (lie 1: slit moved, lie 5: number, lie 6: window)
    rect(c, 196, 356, 208, 150, '#3d4470');
    rect(c, 196, 356, 208, 14, '#2c3358');
    c.fillStyle = '#8a93c9';
    c.beginPath(); c.arc(300, 356, 118, Math.PI, 0); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(30,36,80,.6)'; c.lineWidth = 3;
    for (const r of [92, 64]) { c.beginPath(); c.arc(300, 356, r, Math.PI, 0); c.stroke(); }
    const slitX = lie(1) ? 236 : 196;
    poly(c, [[slitX - 15, 356], [slitX + 15, 356], [slitX + 4, 252], [slitX - 26, 262]], '#141736');
    // telescope (lie 0: angle nudged)
    const ang = lie(0) ? -0.62 : -0.95;
    c.save(); c.translate(300, 300); c.rotate(ang);
    rr(c, -14, -118, 28, 128, 10); c.fillStyle = '#e8ecfa'; c.fill();
    c.strokeStyle = '#8a93c9'; c.lineWidth = 3; c.stroke();
    rect(c, -18, -122, 36, 18, '#d94f3d');
    rect(c, -14, -58, 28, 12, '#b8a8ff');
    rr(c, -8, 8, 16, 30, 5); c.fillStyle = '#5a6280'; c.fill();
    c.restore();
    circ(c, 300, 306, 15, '#2c3358'); circ(c, 300, 306, 7, '#ffd34d');
    line(c, 300, 318, 272, 368, '#2c3358', 7); line(c, 300, 318, 328, 368, '#2c3358', 7);
    signBoard(c, 244, 408, 112, 44, lie(5) ? 'DOME 3' : 'DOME 2', '#141736', '#ffd34d', 24);
    // annex windows (lie 6: one window colour)
    rect(c, 92, 420, 96, 86, '#333a66');
    poly(c, [[84, 422], [140, 388], [196, 422]], '#232a52');
    rr(c, 116, 436, 48, 36, 5); c.fillStyle = lie(6) ? '#7ae0c3' : '#ffd98a'; c.fill();
    c.strokeStyle = '#141736'; c.lineWidth = 3; c.stroke();
    line(c, 140, 436, 140, 472, '#141736', 3);
    rect(c, 126, 482, 28, 24, '#232a52');
    // satellite dish (lie 10: angle)
    line(c, 84, 452, 84, 392, '#5a6280', 7);
    c.save(); c.translate(84, 378); c.rotate(lie(10) ? 0.55 : -0.35);
    c.fillStyle = '#c9d2e8';
    c.beginPath(); c.arc(0, 0, 42, Math.PI * 0.15, Math.PI * 0.85); c.closePath(); c.fill();
    c.strokeStyle = '#8a93ad'; c.lineWidth = 3; c.stroke();
    line(c, 0, 6, 0, 34, '#5a6280', 4); circ(c, 0, 38, 6, '#d94f3d');
    c.restore();
    // flag (lie 7: direction)
    flag(c, 448, 300, 38, 17, '#b8a8ff', lie(7) ? -1 : 1);
    rect(c, 424, 300, 52, 40, '#333a66');
    windows(c, 434, 308, 2, 1, 14, 18, 8, 0, 77, '#ffd98a', '#232a52');
    // model rocket (lie 8: colour)
    const rocket = lie(8) ? '#2a9d8f' : '#d94f3d';
    poly(c, [[516, 382], [538, 430], [494, 430]], rocket);
    rect(c, 498, 430, 36, 44, '#e8ecfa');
    circ(c, 516, 448, 9, '#7ac9e8');
    c.strokeStyle = '#8a93ad'; c.lineWidth = 2.4; c.beginPath(); c.arc(516, 448, 9, 0, Math.PI * 2); c.stroke();
    poly(c, [[498, 452], [478, 486], [498, 486]], rocket);
    poly(c, [[534, 452], [554, 486], [534, 486]], rocket);
    rect(c, 504, 474, 24, 12, '#5a6280');
    // star chart easel (lie 11: letter)
    line(c, 430, 526, 452, 462, '#6e4a33', 5); line(c, 474, 526, 452, 462, '#6e4a33', 5);
    rr(c, 414, 442, 76, 62, 5); c.fillStyle = '#fff6e3'; c.fill();
    c.strokeStyle = '#8a5a3a'; c.lineWidth = 3; c.stroke();
    text(c, lie(11) ? 'ORlON' : 'ORION', 452, 460, 16, '#22304f');
    for (const [x, y] of [[432, 478], [446, 470], [452, 484], [464, 472], [474, 482]]) circ(c, x, y, 3, '#7a4fd9');
    line(c, 432, 478, 446, 470, 'rgba(122,79,217,.6)', 1.8);
    line(c, 446, 470, 452, 484, 'rgba(122,79,217,.6)', 1.8);
    line(c, 452, 484, 464, 472, 'rgba(122,79,217,.6)', 1.8);
    // astronomer + lantern path
    person(c, 356, 522, 1.2, '#7a4fd9', '#ffd34d');
    lantern(c, 238, 500, 14, '#ffb84d');
    lantern(c, 300, 522, 14, '#ff9ecb');
    line(c, 238, 486, 238, 462, '#3a3f55', 3); line(c, 300, 508, 300, 484, '#3a3f55', 3);
    for (const [x, y] of scatter(21, 26, 10, 500, 580, 52)) ell(c, x, y, 14, 4, 'rgba(170,190,255,.16)');
    text(c, 'OBSERVATORY', 118, 538, 16, 'rgba(216,226,255,.9)');
  },
};
