// TWIN TIDE — every harbor lies twice.
// A spot-the-difference campaign: 6 hand-built procedural scenes, 57 planted
// lies. Two near-identical pictures sit side by side; the right one always
// lies a little. Click a lie in EITHER panel to ring it in gold on both.
export const W = 1280, H = 720;
export const PANEL_W = 600, PANEL_H = 560, PANEL_Y = 100;
export const PANEL_X = [20, 660];
export const HUD_H = 92;
export const FOOTER_Y = 668;
export const GOLD = '#ffd34d';
export const INK = '#101736';
export const PAPER = '#fff6e3';

// Scoring: a find pays more while a streak is hot; a wrong click costs time,
// a hint costs points. Zen mode removes the clock and the time penalty.
export const SCORE = {
  findBase: 100,
  streakStep: 25,
  streakCap: 8,
  wrongSeconds: 5,
  hintCost: 150,
  hintsPerSet: 3,
  timeBonusPerSecond: 2,
  perfectBonus: 500,
};

export const KEYS_HELP = [
  ['Click', 'mark a lie in either picture'],
  ['Arrows + Enter', 'move the crosshair, mark it'],
  ['Hold Space / right-click', 'magnifying lens'],
  ['H', 'hint (shrinking ring, -150 pts)'],
  ['Z', 'Zen mode (no clock)'],
  ['M', 'mute'], ['Esc', 'campaign map'],
];

export function fmtTime(sec) {
  sec = Math.max(0, Math.ceil(sec));
  return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
}
export function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
export function lerp(a, b, t) { return a + (b - a) * t; }
