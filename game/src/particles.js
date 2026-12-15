// Gold-ring celebration particles and floating score labels. A find should
// FEEL found: a burst of sparks on both panels, a rising "+150", and a ring
// that pulses before it settles into the permanent marker.
export class Particles {
  constructor() { this.bits = []; this.floaters = []; this.ripples = []; }
  burst(x, y, col = '#ffd34d', n = 26) {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + Math.random() * 0.4;
      const sp = 60 + Math.random() * 190;
      this.bits.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40, life: 0, ttl: 0.65 + Math.random() * 0.4, r: 2 + Math.random() * 3.4, col });
    }
  }
  missPuff(x, y) {
    for (let i = 0; i < 12; i++) {
      const a = Math.random() * Math.PI * 2, sp = 24 + Math.random() * 60;
      this.bits.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0, ttl: 0.45, r: 2.4, col: '#ff7a6e' });
    }
    this.ripples.push({ x, y, life: 0, col: '#ff5d47' });
  }
  ring(x, y, col = '#ffd34d') { this.ripples.push({ x, y, life: 0, col }); }
  float(x, y, str, col = '#ffd34d') { this.floaters.push({ x, y, str, col, life: 0 }); }
  update(dt) {
    for (const b of this.bits) { b.life += dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 260 * dt; b.vx *= 0.985; }
    this.bits = this.bits.filter(b => b.life < b.ttl);
    for (const f of this.floaters) { f.life += dt; f.y -= 44 * dt; }
    this.floaters = this.floaters.filter(f => f.life < 1.25);
    for (const r of this.ripples) r.life += dt;
    this.ripples = this.ripples.filter(r => r.life < 0.7);
  }
  draw(c) {
    for (const r of this.ripples) {
      const t = r.life / 0.7;
      c.strokeStyle = r.col; c.globalAlpha = (1 - t) * 0.95; c.lineWidth = 4 - t * 2;
      c.beginPath(); c.arc(r.x, r.y, 14 + t * 58, 0, Math.PI * 2); c.stroke();
    }
    c.globalAlpha = 1;
    for (const b of this.bits) {
      c.globalAlpha = 1 - b.life / b.ttl;
      c.fillStyle = b.col;
      c.beginPath(); c.arc(b.x, b.y, b.r, 0, Math.PI * 2); c.fill();
    }
    c.globalAlpha = 1;
    for (const f of this.floaters) {
      c.globalAlpha = Math.min(1, 2 - f.life * 1.4);
      c.font = '900 27px Verdana, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.lineWidth = 5; c.strokeStyle = 'rgba(16,23,54,.9)';
      c.strokeText(f.str, f.x, f.y);
      c.fillStyle = f.col; c.fillText(f.str, f.x, f.y);
    }
    c.globalAlpha = 1;
  }
  clear() { this.bits = []; this.floaters = []; this.ripples = []; }
}
