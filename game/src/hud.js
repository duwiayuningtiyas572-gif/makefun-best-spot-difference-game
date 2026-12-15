// The HUD: the frame must tell the hunt at a glance, even as a thumbnail —
// a huge remaining-lies counter in the centre, the clock breathing down on
// the right, score and streak beside it, the set name on the left.
import { W, GOLD, PAPER, fmtTime } from './config.js';
import { rr, text, circ } from './primitives.js';

export function drawHud(c, g) {
  const set = g.set;
  const left = set.diffs.length - g.found.size;
  // left: brand + set
  text(c, 'TWIN TIDE', 24, 30, 30, GOLD, 'left', 900);
  text(c, `${g.setIndex + 1}/6 · ${set.title} · ${set.difficulty}`, 24, 62, 17, PAPER, 'left', 700);
  text(c, set.subtitle, 24, 82, 13, 'rgba(255,246,227,.65)', 'left', 600);
  // centre: the counter that decides criterion 1
  const pulse = 1 + Math.sin(g.now * 3.2) * 0.015;
  c.save(); c.translate(W / 2, 46); c.scale(pulse, pulse);
  rr(c, -158, -40, 316, 80, 20);
  c.fillStyle = left === 0 ? '#2a9d6e' : '#ffd34d'; c.fill();
  c.strokeStyle = '#101736'; c.lineWidth = 4; c.stroke();
  text(c, left === 0 ? 'ALL FOUND!' : `${left} LEFT`, 0, -10, 46, '#101736', 'center', 900);
  // pips: gold = found, hollow = still lying
  const n = set.diffs.length, spacing = Math.min(24, 260 / n);
  for (let i = 0; i < n; i++) {
    const x = -((n - 1) * spacing) / 2 + i * spacing;
    circ(c, x, 24, 7, g.found.has(i) ? '#101736' : 'rgba(16,23,54,.28)');
    if (g.found.has(i)) text(c, '✓', x, 24, 10, GOLD);
  }
  c.restore();
  // right: clock, score, streak, hints
  const urgent = !g.zen && g.timeLeft <= 30 && g.mode === 'play';
  if (urgent) {
    rr(c, 852, 6, 150, 58, 14);
    c.fillStyle = Math.floor(g.now * 2) % 2 ? '#d94f3d' : '#a83226'; c.fill();
  }
  text(c, g.zen ? 'ZEN ∞' : fmtTime(g.timeLeft), 927, 30, 38, urgent ? '#ffffff' : PAPER, 'center', 900);
  text(c, g.zen ? 'no clock, just looking' : 'time left', 927, 58, 13, 'rgba(255,246,227,.7)');
  text(c, `SCORE ${g.score}`, 1216, 24, 21, GOLD, 'right', 900);
  const flame = g.streak >= 3 ? '🔥'.repeat(Math.min(3, Math.floor(g.streak / 3))) : '';
  text(c, `STREAK ×${g.streak} ${flame}`, 1216, 50, 17, g.streak >= 3 ? '#ffb84d' : PAPER, 'right', 800);
  text(c, `HINTS ${'●'.repeat(g.hint.left)}${'○'.repeat(Math.max(0, 3 - g.hint.left))}`, 1216, 74, 15, '#7ae0c3', 'right', 800);
  // time bar under the HUD
  if (!g.zen) {
    const frac = Math.max(0, g.timeLeft / set.time);
    rect2(c, 20, 92, 1240, 5, 'rgba(255,246,227,.18)');
    rect2(c, 20, 92, 1240 * frac, 5, urgent ? '#ff5d47' : '#7ae0c3');
  }
}
function rect2(c, x, y, w, h, fill) { c.fillStyle = fill; c.fillRect(x, y, w, h); }

export const FOOTER_BUTTONS = [
  { id: 'hint', label: '💡 HINT  (H)', x: 20, y: 676, w: 168, h: 38 },
  { id: 'lens', label: '🔍 LENS  (hold Space)', x: 200, y: 676, w: 252, h: 38 },
  { id: 'zen', label: '☯ ZEN  (Z)', x: 464, y: 676, w: 140, h: 38 },
  { id: 'map', label: '▦ MAP  (Esc)', x: 616, y: 676, w: 168, h: 38 },
];

export function drawFooter(c, g) {
  for (const b of FOOTER_BUTTONS) {
    const active = (b.id === 'zen' && g.zen) || (b.id === 'lens' && g.lens.active) || (b.id === 'hint' && g.hint.active);
    const disabled = b.id === 'hint' && g.hint.left <= 0;
    rr(c, b.x, b.y, b.w, b.h, 12);
    c.fillStyle = active ? GOLD : disabled ? 'rgba(255,246,227,.10)' : 'rgba(255,246,227,.16)';
    c.fill();
    c.strokeStyle = 'rgba(255,246,227,.4)'; c.lineWidth = 2; c.stroke();
    text(c, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, 16, active ? '#101736' : disabled ? 'rgba(255,246,227,.4)' : PAPER);
  }
  text(c, 'Click either picture · wrong −5s · arrows + Enter',
    1260, 696, 16, 'rgba(255,246,227,.85)', 'right', 700);
}
