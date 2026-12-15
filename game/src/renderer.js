// Renderer: paints the twin panels from offscreen scene canvases, rings
// every found lie in gold on BOTH pictures with its kind label, draws the
// hint ring, keyboard crosshair, lens and particles, and frames it all.
import { W, H, PANEL_X, PANEL_Y, PANEL_W, PANEL_H, GOLD, PAPER } from './config.js';
import { rr, text, circ, line } from './primitives.js';
import { kindLabel } from './diff-catalog.js';
import { drawHud, drawFooter } from './hud.js';

export function makePanelCanvas() {
  const cv = document.createElement('canvas');
  cv.width = PANEL_W; cv.height = PANEL_H;
  return cv;
}

// Paint one twin: variant 0 is the truth, variant 1 tells the lies.
export function paintPanel(cv, set, variant, t) {
  const c = cv.getContext('2d');
  c.clearRect(0, 0, PANEL_W, PANEL_H);
  set.draw(c, (i) => variant === 1, t);
}

export function drawBackdrop(c, now) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#141a3d'); g.addColorStop(0.6, '#1d2456'); g.addColorStop(1, '#101736');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  // faint twin-wave motif
  c.strokeStyle = 'rgba(122,201,232,.13)'; c.lineWidth = 3;
  for (let row = 0; row < 3; row++) {
    c.beginPath();
    for (let x = 0; x <= W; x += 16) {
      const y = 668 + row * 16 + Math.sin(x / 90 + now * 0.7 + row) * 5;
      x === 0 ? c.moveTo(x, y) : c.lineTo(x, y);
    }
    c.stroke();
  }
}

function drawMarker(c, x, y, d, now, fresh) {
  const pulse = fresh ? 1 + Math.sin(now * 9) * 0.08 : 1 + Math.sin(now * 2.4 + d.x) * 0.03;
  const r = d.r * pulse;
  c.strokeStyle = 'rgba(16,23,54,.85)'; c.lineWidth = 9;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = GOLD; c.lineWidth = 5.5;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
  // check badge at the ring's shoulder
  const bx = x + r * 0.72, by = y - r * 0.72;
  circ(c, bx, by, 13, GOLD);
  c.strokeStyle = '#101736'; c.lineWidth = 2.6;
  c.beginPath(); c.arc(bx, by, 13, 0, Math.PI * 2); c.stroke();
  text(c, '✓', bx, by + 1, 16, '#101736', 'center', 900);
  // kind label under the ring
  const label = kindLabel(d.kind);
  c.font = '900 13px Verdana, sans-serif';
  const w = c.measureText(label).width + 16;
  const lx = Math.max(6, Math.min(PANEL_W - w - 6, d.x - w / 2));
  return { label, w, lx, ly: (y - PANEL_Y) + r + 6 };
}
function drawMarkerLabel(c, panelX, m) {
  const y = Math.min(PANEL_Y + PANEL_H - 26, PANEL_Y + m.ly);
  rr(c, panelX + m.lx, y, m.w, 22, 11);
  c.fillStyle = '#101736'; c.fill();
  c.strokeStyle = GOLD; c.lineWidth = 2; c.stroke();
  text(c, m.label, panelX + m.lx + m.w / 2, y + 12, 13, GOLD, 'center', 900);
}

export function drawPlay(c, g, panels) {
  drawBackdrop(c, g.now);
  const shakeX = g.shake > 0 ? Math.sin(g.now * 70) * 7 * g.shake : 0;
  c.save(); c.translate(shakeX, 0);
  for (let p = 0; p < 2; p++) {
    const x = PANEL_X[p];
    // frame + shadow
    rr(c, x - 5, PANEL_Y - 5, PANEL_W + 10, PANEL_H + 10, 16);
    c.fillStyle = p === 0 ? '#2a9d8f' : '#d94f8e'; c.fill();
    c.save();
    rr(c, x, PANEL_Y, PANEL_W, PANEL_H, 12); c.clip();
    c.drawImage(panels[p], x, PANEL_Y);
    c.restore();
    // panel tag: TRUTH vs LIES
    const tag = p === 0 ? '① THE TRUTH' : '② THE LIES';
    c.font = '900 16px Verdana, sans-serif';
    const w = c.measureText(tag).width + 24;
    rr(c, x + 12, PANEL_Y + 12, w, 30, 15);
    c.fillStyle = 'rgba(16,23,54,.88)'; c.fill();
    c.strokeStyle = p === 0 ? '#2a9d8f' : '#ff9ecb'; c.lineWidth = 2.4; c.stroke();
    text(c, tag, x + 12 + w / 2, PANEL_Y + 28, 16, PAPER, 'center', 900);
  }
  // centre seam badge
  circ(c, W / 2, PANEL_Y + PANEL_H / 2, 27, GOLD);
  c.strokeStyle = '#101736'; c.lineWidth = 4;
  c.beginPath(); c.arc(W / 2, PANEL_Y + PANEL_H / 2, 27, 0, Math.PI * 2); c.stroke();
  text(c, 'VS', W / 2, PANEL_Y + PANEL_H / 2 + 1, 21, '#101736', 'center', 900);
  // markers on both twins
  const labels = [[], []];
  g.found.forEach((i) => {
    const d = g.set.diffs[i];
    for (let p = 0; p < 2; p++) {
      const m = drawMarker(c, PANEL_X[p] + d.x, PANEL_Y + d.y, d, g.now, i === g.lastFind);
      labels[p].push(m);
    }
  });
  for (let p = 0; p < 2; p++) for (const m of labels[p]) drawMarkerLabel(c, PANEL_X[p], m);
  // hint ring on both twins
  if (g.hint.active) {
    const d = g.set.diffs[g.hint.target];
    for (let p = 0; p < 2; p++) g.hint.draw(c, PANEL_X[p] + d.x, PANEL_Y + d.y, d.r, g.now);
  }
  // keyboard crosshair
  if (g.cursor.visible && g.mode === 'play') {
    const { x, y } = g.cursor;
    c.strokeStyle = GOLD; c.lineWidth = 3.4;
    c.beginPath(); c.arc(x, y, 26, 0, Math.PI * 2); c.stroke();
    line(c, x - 38, y, x - 14, y, GOLD, 3.4); line(c, x + 14, y, x + 38, y, GOLD, 3.4);
    line(c, x, y - 38, x, y - 14, GOLD, 3.4); line(c, x, y + 14, x, y + 38, GOLD, 3.4);
    circ(c, x, y, 3.4, GOLD);
  }
  c.restore();
  drawHud(c, g);
  drawFooter(c, g);
  g.particles.draw(c);
  // lens last, above everything except toasts
  const markers = [...g.found].map(i => g.set.diffs[i]);
  g.lens.draw(c, panels, markers, (lc, cx, cy, z, sx, sy) => {
    if (!g.hint.active) return;
    const d = g.set.diffs[g.hint.target];
    g.hint.draw(lc, cx + (d.x - sx) * z, cy + (d.y - sy) * z, d.r * z, g.now);
  });
  if (g.toastT > 0) drawToast(c, g.toast);
}

export function drawToast(c, msg) {
  c.font = '900 24px Verdana, sans-serif';
  const w = c.measureText(msg).width + 52;
  rr(c, W / 2 - w / 2, 596, w, 52, 26);
  c.fillStyle = 'rgba(16,23,54,.94)'; c.fill();
  c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
  text(c, msg, W / 2, 623, 24, PAPER, 'center', 900);
}
