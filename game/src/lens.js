// The magnifying lens: hold Space, hold the right mouse button, or toggle
// with L. It re-draws the panel beneath it at 1.9x inside a brass ring, so
// the expert set's small lies are fair. Markers and the hint ring are drawn
// inside the lens too — what you see magnified is exactly what is there.
import { PANEL_X, PANEL_Y, PANEL_W, PANEL_H, GOLD } from './config.js';

export class Lens {
  constructor() {
    this.x = 640; this.y = 380; this.held = false; this.toggled = false;
    this.radius = 106; this.zoom = 1.9;
  }
  get active() { return this.held || this.toggled; }
  panelAt(x, y) {
    for (let p = 0; p < 2; p++) {
      if (x >= PANEL_X[p] && x <= PANEL_X[p] + PANEL_W && y >= PANEL_Y && y <= PANEL_Y + PANEL_H) return p;
    }
    return -1;
  }
  draw(c, panelCanvases, markers, hintDraw) {
    if (!this.active) return;
    const p = this.panelAt(this.x, this.y);
    if (p < 0) return;
    const sx = this.x - PANEL_X[p], sy = this.y - PANEL_Y;
    const r = this.radius, z = this.zoom;
    c.save();
    // handle
    c.strokeStyle = '#8a5a2e'; c.lineWidth = 17; c.lineCap = 'round';
    c.beginPath(); c.moveTo(this.x + r * 0.68, this.y + r * 0.68);
    c.lineTo(this.x + r * 0.68 + 58, this.y + r * 0.68 + 58); c.stroke();
    c.strokeStyle = '#c98a4a'; c.lineWidth = 11;
    c.beginPath(); c.moveTo(this.x + r * 0.68, this.y + r * 0.68);
    c.lineTo(this.x + r * 0.68 + 58, this.y + r * 0.68 + 58); c.stroke();
    // glass
    c.beginPath(); c.arc(this.x, this.y, r, 0, Math.PI * 2); c.clip();
    c.fillStyle = '#101736'; c.fillRect(this.x - r, this.y - r, r * 2, r * 2);
    const src = r / z;
    c.drawImage(panelCanvases[p], sx - src, sy - src, src * 2, src * 2, this.x - r, this.y - r, r * 2, r * 2);
    // markers magnified
    for (const m of markers) {
      const mx = this.x + (m.x - sx) * z, my = this.y + (m.y - sy) * z;
      c.strokeStyle = GOLD; c.lineWidth = 5;
      c.beginPath(); c.arc(mx, my, m.r * z, 0, Math.PI * 2); c.stroke();
    }
    if (hintDraw) hintDraw(c, this.x, this.y, z, sx, sy);
    // glass shine
    const g = c.createLinearGradient(this.x - r, this.y - r, this.x + r, this.y + r);
    g.addColorStop(0, 'rgba(255,255,255,.20)'); g.addColorStop(0.45, 'rgba(255,255,255,0)');
    c.fillStyle = g; c.fillRect(this.x - r, this.y - r, r * 2, r * 2);
    c.restore();
    c.strokeStyle = '#c98a4a'; c.lineWidth = 9;
    c.beginPath(); c.arc(this.x, this.y, r, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = '#7a4a22'; c.lineWidth = 2.4;
    c.beginPath(); c.arc(this.x, this.y, r + 5, 0, Math.PI * 2); c.stroke();
    c.fillStyle = '#101736';
    c.font = '900 15px Verdana, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    const label = 'LENS ×1.9';
    const w = c.measureText(label).width + 20;
    c.beginPath(); c.roundRect(this.x - w / 2, this.y - r - 30, w, 24, 12);
    c.fillStyle = GOLD; c.fill();
    c.fillStyle = '#101736'; c.fillText(label, this.x, this.y - r - 17);
  }
}
