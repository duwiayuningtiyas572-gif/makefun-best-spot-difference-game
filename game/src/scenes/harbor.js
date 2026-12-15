// Set 1 — Harbor Dawn (gentle). Sunrise over a working pier: lighthouse,
// warehouses, two boats, gulls and a buoy. Seven lies, all big enough to
// learn the hunt on: a colour, a missing light, a number, a missing bird.
import { skyGrad, glow, circ, ell, rect, rr, poly, line, text, cloud, bird, windows, signBoard, sparkleWater, flag } from '../primitives.js';

export const harbor = {
  id: 'harbor', title: 'Harbor Dawn', subtitle: 'every harbor lies twice',
  difficulty: 'Gentle', time: 150, accent: '#ff9d5c',
  diffs: [
    { x: 128, y: 108, r: 44, kind: 'colour', label: 'sun colour' },
    { x: 512, y: 150, r: 40, kind: 'missing', label: 'lighthouse light' },
    { x: 300, y: 330, r: 46, kind: 'colour', label: 'sail stripe' },
    { x: 96, y: 452, r: 42, kind: 'number', label: 'pier number' },
    { x: 428, y: 96, r: 34, kind: 'missing', label: 'one gull' },
    { x: 470, y: 462, r: 38, kind: 'colour', label: 'buoy colour' },
    { x: 150, y: 268, r: 40, kind: 'dark', label: 'dark window' },
  ],
  draw(c, lie, t) {
    skyGrad(c, 600, 560, [[0, '#2c3e70'], [0.42, '#7a5a8e'], [0.68, '#f08a5d'], [0.78, '#ffc46b'], [1, '#2e6f8e']]);
    // sun (lie 0: gold dawn -> pale pink)
    glow(c, 128, 108, 96, lie(0) ? 'rgba(255,170,200,.55)' : 'rgba(255,205,90,.65)');
    circ(c, 128, 108, 40, lie(0) ? '#ffb7c9' : '#ffd34d');
    circ(c, 128, 108, 31, lie(0) ? '#ffd3de' : '#ffe9a3');
    cloud(c, 268, 74, 0.9, 'rgba(255,205,190,.85)');
    cloud(c, 430, 128, 0.7, 'rgba(255,190,175,.7)');
    cloud(c, 70, 196, 0.65, 'rgba(240,180,190,.6)');
    // gulls (lie 4: the lead gull vanishes)
    bird(c, 330, 92, 1, '#2c2c4a'); bird(c, 372, 116, 0.8, '#2c2c4a');
    if (!lie(4)) bird(c, 428, 96, 1.1, '#2c2c4a');
    bird(c, 472, 130, 0.75, '#2c2c4a'); bird(c, 238, 140, 0.7, '#2c2c4a');
    // distant hills + headland
    poly(c, [[0, 330], [120, 258], [250, 318], [380, 268], [600, 340], [600, 400], [0, 400]], '#4a4a7a');
    poly(c, [[420, 560], [470, 330], [545, 300], [600, 330], [600, 560]], '#33355e');
    // lighthouse (lie 1: lamp goes dark)
    const lx = 512;
    poly(c, [[lx - 26, 340], [lx + 26, 340], [lx + 17, 190], [lx - 17, 190]], '#f4ead8');
    poly(c, [[lx - 23, 292], [lx + 23, 292], [lx + 20, 252], [lx - 20, 252]], '#d94f3d');
    poly(c, [[lx - 19, 226], [lx + 19, 226], [lx + 17, 196], [lx - 17, 196]], '#d94f3d');
    rect(c, lx - 24, 176, 48, 12, '#2c2c4a');
    if (!lie(1)) {
      glow(c, lx, 150, 74, 'rgba(255,226,140,.9)');
      poly(c, [[lx - 8, 150], [lx - 190, 108], [lx - 190, 196]], 'rgba(255,230,150,.30)');
    }
    rr(c, lx - 15, 132, 30, 40, 4); c.fillStyle = lie(1) ? '#46506e' : '#ffe9a3'; c.fill();
    c.strokeStyle = '#2c2c4a'; c.lineWidth = 3; c.stroke();
    line(c, lx, 132, lx, 172, '#2c2c4a', 2.4);
    poly(c, [[lx - 20, 132], [lx + 20, 132], [lx, 108]], '#2c2c4a');
    circ(c, lx, 104, 5, '#d94f3d');
    rect(c, lx - 8, 306, 16, 34, '#2c2c4a');
    // warehouses left (lie 6: one lit window goes dark)
    rect(c, 24, 300, 150, 118, '#8a4a52');
    poly(c, [[14, 302], [99, 252], [184, 302]], '#5c3247');
    windows(c, 44, 322, 3, 2, 26, 30, 16, 14, 41, '#ffd98a', '#3a3558', lie(6) ? 1 : -1);
    rect(c, 82, 380, 34, 38, '#4a2c3a');
    rect(c, 196, 330, 104, 88, '#a85f4a');
    poly(c, [[188, 332], [248, 292], [308, 332]], '#6e3a44');
    windows(c, 214, 350, 2, 1, 24, 28, 18, 0, 97, '#ffd98a', '#3a3558');
    flag(c, 99, 252, 34, 16, '#ffd34d', 1);
    // sea
    rect(c, 0, 404, 600, 156, '#2e6f8e');
    skyGrad(c, 600, 0, [[0, '#000']]);
    const g = c.createLinearGradient(0, 404, 0, 560);
    g.addColorStop(0, 'rgba(255,180,100,.45)'); g.addColorStop(0.35, 'rgba(46,111,142,0)');
    c.fillStyle = g; c.fillRect(0, 404, 600, 156);
    ell(c, 128, 446, 70, 10, 'rgba(255,205,90,.35)');
    sparkleWater(c, 7, 8, 420, 560, 120, '#ffe2a8', t);
    // big sailboat (lie 2: sail stripe teal -> magenta)
    line(c, 300, 268, 300, 408, '#4a3226', 5);
    poly(c, [[306, 276], [306, 392], [372, 392]], '#fff6e3');
    poly(c, [[306, 330], [306, 366], [348, 366]], lie(2) ? '#d94f8e' : '#2a9d8f');
    poly(c, [[294, 292], [294, 392], [238, 392]], '#f2e3c8');
    poly(c, [[294, 344], [294, 368], [262, 368]], '#e76f51');
    flag(c, 300, 292, 26, 12, '#d94f3d', 1);
    poly(c, [[226, 404], [384, 404], [356, 438], [252, 438]], '#7a3b2e');
    rect(c, 226, 396, 158, 10, '#a85f4a');
    circ(c, 272, 420, 7, '#ffd98a'); circ(c, 305, 420, 7, '#ffd98a'); circ(c, 338, 420, 7, '#ffd98a');
    ell(c, 305, 450, 84, 9, 'rgba(20,50,80,.35)');
    // small fishing boat
    line(c, 128, 392, 128, 462, '#4a3226', 4);
    poly(c, [[133, 398], [133, 452], [172, 452]], '#ffe9c9');
    poly(c, [[86, 458], [182, 458], [164, 484], [102, 484]], '#2a6f77');
    rect(c, 86, 450, 96, 9, '#d94f3d');
    // buoy (lie 5: red -> teal)
    ell(c, 470, 492, 34, 8, 'rgba(20,50,80,.4)');
    poly(c, [[448, 488], [492, 488], [482, 448], [458, 448]], lie(5) ? '#2a9d8f' : '#d94f3d');
    rect(c, 454, 462, 32, 9, '#fff6e3');
    circ(c, 470, 440, 8, '#ffd34d');
    line(c, 470, 448, 470, 440, '#2c2c4a', 3);
    // pier foreground + sign (lie 3: PIER 9 -> PIER 8)
    rect(c, 0, 500, 600, 60, '#5c4033');
    for (let x = 6; x < 600; x += 46) line(c, x, 500, x, 560, 'rgba(0,0,0,.3)', 3);
    rect(c, 0, 494, 600, 10, '#7a5540');
    for (const px of [40, 210, 390, 552]) { rect(c, px, 470, 12, 34, '#4a3226'); circ(c, px + 6, 468, 8, '#6e4a33'); }
    signBoard(c, 44, 428, 104, 42, lie(3) ? 'PIER 8' : 'PIER 9', '#22304f', '#ffd34d', 24);
    rect(c, 88, 470, 10, 30, '#4a3226');
    // crates & barrels
    rect(c, 516, 452, 44, 44, '#a8763e'); c.strokeStyle = '#6e4a22'; c.lineWidth = 3; c.strokeRect(516, 452, 44, 44);
    line(c, 516, 452, 560, 496, '#6e4a22', 3); line(c, 560, 452, 516, 496, '#6e4a22', 3);
    rr(c, 566, 458, 30, 42, 8); c.fillStyle = '#2a6f77'; c.fill();
    rect(c, 566, 470, 30, 6, '#1d4e54'); rect(c, 566, 486, 30, 6, '#1d4e54');
    text(c, 'TWIN TIDE', 305, 530, 17, 'rgba(255,246,227,.75)');
  },
};
