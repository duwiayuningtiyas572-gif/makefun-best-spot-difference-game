// Shared drawing primitives for the six procedural scenes. Every scene is
// painted from these shapes at runtime — no image files, no network — so the
// two panels can be exact twins with only the planted lies changed.
import { scatter } from './random.js';

export function rr(c, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
export function rect(c, x, y, w, h, fill) { c.fillStyle = fill; c.fillRect(x, y, w, h); }
export function circ(c, x, y, r, fill) {
  c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}
export function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.fillStyle = fill; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); c.fill();
}
export function poly(c, pts, fill) {
  c.fillStyle = fill; c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.fill();
}
export function line(c, x1, y1, x2, y2, stroke, w = 2) {
  c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}
export function text(c, str, x, y, size, fill, align = 'center', weight = 800, font = 'Verdana, sans-serif') {
  c.fillStyle = fill; c.textAlign = align; c.textBaseline = 'middle';
  c.font = `${weight} ${size}px ${font}`;
  c.fillText(str, x, y);
}
export function skyGrad(c, w, h, stops) {
  const g = c.createLinearGradient(0, 0, 0, h);
  for (const [t, col] of stops) g.addColorStop(t, col);
  c.fillStyle = g; c.fillRect(0, 0, w, h);
}
export function glow(c, x, y, r, inner, outer = 'rgba(255,210,90,0)') {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, inner); g.addColorStop(1, outer);
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}
export function cloud(c, x, y, s, fill) {
  ell(c, x, y, 46 * s, 16 * s, fill);
  ell(c, x - 30 * s, y + 5 * s, 30 * s, 12 * s, fill);
  ell(c, x + 32 * s, y + 5 * s, 32 * s, 13 * s, fill);
  ell(c, x + 4 * s, y - 11 * s, 28 * s, 14 * s, fill);
}
export function stars(c, seed, n, w, h, alpha = 1) {
  for (const [x, y, t] of scatter(seed, n, 6, 6, w - 12, h)) {
    c.globalAlpha = (0.35 + t * 0.65) * alpha;
    circ(c, x, y, t > 0.92 ? 2.4 : 1.4, '#ffffff');
    if (t > 0.96) { line(c, x - 6, y, x + 6, y, 'rgba(255,255,255,.7)', 1); line(c, x, y - 6, x, y + 6, 'rgba(255,255,255,.7)', 1); }
  }
  c.globalAlpha = 1;
}
export function moon(c, x, y, r, flip = false, col = '#ffeeb8', sky = '#1b2450') {
  glow(c, x, y, r * 2.4, 'rgba(255,238,184,.35)');
  circ(c, x, y, r, col);
  circ(c, x + (flip ? -r * 0.5 : r * 0.5), y - r * 0.2, r * 0.8, sky);
}
export function bird(c, x, y, s, col) {
  c.strokeStyle = col; c.lineWidth = 2.4 * s; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - 11 * s, y); c.quadraticCurveTo(x - 4 * s, y - 7 * s, x, y);
  c.quadraticCurveTo(x + 4 * s, y - 7 * s, x + 11 * s, y);
  c.stroke();
}
export function windows(c, x, y, cols, rows, ww, wh, gapX, gapY, litSeed, litCol, darkCol, darkAt = -1) {
  const pts = scatter(litSeed, cols * rows, 0, 0, 1, 1);
  let i = 0;
  for (let r2 = 0; r2 < rows; r2++) for (let c2 = 0; c2 < cols; c2++, i++) {
    const lit = pts[i][2] > 0.45 && i !== darkAt;
    rect(c, x + c2 * (ww + gapX), y + r2 * (wh + gapY), ww, wh, lit ? litCol : darkCol);
  }
}
export function lampPost(c, x, y, h, lit = true, pole = '#22304f') {
  line(c, x, y, x, y - h, pole, 5);
  line(c, x, y - h, x + 16, y - h - 4, pole, 4);
  if (lit) glow(c, x + 20, y - h - 2, 34, 'rgba(255,214,110,.85)');
  circ(c, x + 20, y - h - 2, 7, lit ? '#ffe29a' : '#5a6a86');
}
export function pine(c, x, y, s, col = '#1e5c46', snow = '#eaf6ff') {
  rect(c, x - 3 * s, y - 14 * s, 6 * s, 14 * s, '#5a3d26');
  for (let i = 0; i < 3; i++) {
    const w = (34 - i * 8) * s, yy = y - 12 * s - i * 22 * s;
    poly(c, [[x - w / 2, yy], [x + w / 2, yy], [x, yy - 30 * s]], col);
    poly(c, [[x - w / 4, yy - 14 * s], [x + w / 4, yy - 14 * s], [x, yy - 30 * s]], snow);
  }
}
export function awning(c, x, y, w, h, colA, colB, stripes = 7) {
  for (let i = 0; i < stripes; i++) {
    const sx = x + (w / stripes) * i;
    poly(c, [[sx, y], [sx + w / stripes, y], [sx + w / stripes - 3, y + h], [sx + 3, y + h]], i % 2 ? colA : colB);
  }
  for (let i = 0; i < stripes; i++) circ(c, x + (w / stripes) * (i + 0.5), y + h, w / stripes / 2, i % 2 ? colA : colB);
}
export function lantern(c, x, y, r, col, lit = true) {
  if (lit) glow(c, x, y, r * 2.6, 'rgba(255,190,90,.55)');
  ell(c, x, y, r * 0.82, r, col);
  c.strokeStyle = 'rgba(60,20,10,.45)'; c.lineWidth = 1.4;
  for (const t of [-0.5, 0, 0.5]) { c.beginPath(); c.ellipse(x, y, r * 0.82 * Math.cos(t), r, 0, 0, Math.PI * 2); c.stroke(); }
  rect(c, x - r * 0.4, y - r - 4, r * 0.8, 5, '#7a2d1d');
  line(c, x, y + r, x, y + r + 9, '#e8b64c', 2);
}
export function stringLights(c, x1, y1, x2, y2, sag, n, cols, darkAt = -1) {
  c.strokeStyle = 'rgba(20,16,40,.8)'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2); c.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * (x1 + x2) / 2 + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    if (i === darkAt) { circ(c, x, y + 7, 5, '#3c4260'); continue; }
    glow(c, x, y + 7, 17, 'rgba(255,205,100,.5)');
    circ(c, x, y + 7, 5, cols[i % cols.length]);
  }
}
export function signBoard(c, x, y, w, h, label, bg, fg, size = 20) {
  rr(c, x, y, w, h, 7); c.fillStyle = bg; c.fill();
  c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 2; c.stroke();
  text(c, label, x + w / 2, y + h / 2 + 1, size, fg);
}
export function cat(c, x, y, s, col = '#2b2340', tailUp = true) {
  ell(c, x, y, 17 * s, 11 * s, col);
  circ(c, x + 16 * s, y - 9 * s, 9 * s, col);
  poly(c, [[x + 9 * s, y - 15 * s], [x + 12 * s, y - 24 * s], [x + 16 * s, y - 16 * s]], col);
  poly(c, [[x + 18 * s, y - 16 * s], [x + 23 * s, y - 24 * s], [x + 25 * s, y - 14 * s]], col);
  c.strokeStyle = col; c.lineWidth = 4.5 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 15 * s, y - 2 * s);
  c.quadraticCurveTo(x - 28 * s, y - (tailUp ? 20 : 2) * s, x - 22 * s, y - (tailUp ? 30 : -4) * s);
  c.stroke();
  circ(c, x + 19 * s, y - 10 * s, 1.8 * s, '#ffd34d');
}
export function person(c, x, y, s, coat, hat = null) {
  circ(c, x, y - 34 * s, 8 * s, '#f2c49b');
  if (hat) { ell(c, x, y - 40 * s, 13 * s, 4 * s, hat); rr(c, x - 8 * s, y - 52 * s, 16 * s, 13 * s, 4 * s); c.fillStyle = hat; c.fill(); }
  poly(c, [[x - 11 * s, y], [x + 11 * s, y], [x + 8 * s, y - 27 * s], [x - 8 * s, y - 27 * s]], coat);
}
export function flag(c, x, y, w, h, col, dir = 1) {
  line(c, x, y, x, y - h - 26, '#3a3f55', 3);
  poly(c, [[x, y - h - 26], [x + dir * w, y - h - 18], [x, y - h - 9]], col);
}
export function sparkleWater(c, seed, x, y, w, h, col, t = 0) {
  const pts = scatter(seed, 46, x, y, w, h);
  c.strokeStyle = col; c.lineWidth = 2.4; c.lineCap = 'round';
  pts.forEach(([px, py, u], i) => {
    const len = 8 + u * 22, off = Math.sin(t * 1.6 + i) * 3;
    c.globalAlpha = 0.25 + u * 0.55;
    c.beginPath(); c.moveTo(px + off, py); c.lineTo(px + off + len, py); c.stroke();
  });
  c.globalAlpha = 1;
}
export function brickWall(c, x, y, w, h, base, mortar) {
  rect(c, x, y, w, h, base);
  c.strokeStyle = mortar; c.lineWidth = 1.6;
  for (let yy = y + 14; yy < y + h; yy += 14) line(c, x, yy, x + w, yy, mortar, 1.4);
  for (let row = 0; row < h / 14; row++)
    for (let xx = x + (row % 2) * 22; xx < x + w; xx += 44)
      line(c, xx, y + row * 14, xx, Math.min(y + h, y + row * 14 + 14), mortar, 1.4);
}
export function flower(c, x, y, r, petal, center = '#ffd34d') {
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ell(c, x + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75, r * 0.62, r * 0.42, petal, a);
  }
  circ(c, x, y, r * 0.45, center);
}
export function butterfly(c, x, y, s, col) {
  ell(c, x - 9 * s, y - 5 * s, 10 * s, 6 * s, col, -0.6);
  ell(c, x + 9 * s, y - 5 * s, 10 * s, 6 * s, col, 0.6);
  ell(c, x - 7 * s, y + 6 * s, 8 * s, 5 * s, col, 0.5);
  ell(c, x + 7 * s, y + 6 * s, 8 * s, 5 * s, col, -0.5);
  ell(c, x, y, 2.6 * s, 9 * s, '#33264d');
}
export function clockFace(c, x, y, r, hourAngle, minAngle) {
  circ(c, x, y, r, '#fff6e3');
  c.strokeStyle = '#22304f'; c.lineWidth = 4; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(c, x + Math.sin(a) * r * 0.8, y - Math.cos(a) * r * 0.8, x + Math.sin(a) * r * 0.92, y - Math.cos(a) * r * 0.92, '#22304f', 2.4);
  }
  line(c, x, y, x + Math.sin(hourAngle) * r * 0.52, y - Math.cos(hourAngle) * r * 0.52, '#22304f', 5);
  line(c, x, y, x + Math.sin(minAngle) * r * 0.78, y - Math.cos(minAngle) * r * 0.78, '#c7432e', 3.4);
  circ(c, x, y, 4, '#22304f');
}
