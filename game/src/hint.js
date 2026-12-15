// The hint: a shrinking dashed ring on BOTH panels around one unfound lie.
// It behaves — it never points at a found lie, it costs points, it is
// limited per set, and it prefers the lie the player has stared past longest
// (the one nearest their last clicks is saved for last).
import { SCORE } from './config.js';

export class Hint {
  constructor() { this.reset(); }
  reset() { this.left = SCORE.hintsPerSet; this.target = -1; this.t = 0; this.used = 0; }
  get active() { return this.target >= 0 && this.t < 3.2; }
  // Pick the unfound lie furthest from the player's recent attention.
  fire(set, found, lastClick) {
    if (this.left <= 0) return -1;
    let best = -1, bestScore = -Infinity;
    set.diffs.forEach((d, i) => {
      if (found.has(i)) return;
      const dist = lastClick ? Math.hypot(d.x - lastClick.x, d.y - lastClick.y) : 300;
      const score = dist + (i * 37 % 90); // deterministic variety, no repeats bias
      if (score > bestScore) { bestScore = score; best = i; }
    });
    if (best < 0) return -1;
    this.left -= 1; this.used += 1;
    this.target = best; this.t = 0;
    return best;
  }
  update(dt) { if (this.target >= 0) this.t += dt; }
  // Ring radius eases from wide search circle down to a tight embrace.
  radius(diffR) {
    const t = Math.min(1, this.t / 2.2);
    const ease = 1 - Math.pow(1 - t, 3);
    return 150 - ease * (150 - (diffR + 16));
  }
  draw(c, x, y, diffR, now) {
    if (!this.active) return;
    const r = this.radius(diffR);
    c.save();
    c.strokeStyle = '#7ae0c3'; c.lineWidth = 4;
    c.setLineDash([14, 10]); c.lineDashOffset = -now * 40;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
    c.setLineDash([]);
    c.strokeStyle = 'rgba(122,224,195,.45)'; c.lineWidth = 2;
    c.beginPath(); c.arc(x, y, r + 12 + Math.sin(now * 6) * 3, 0, Math.PI * 2); c.stroke();
    c.restore();
  }
}
