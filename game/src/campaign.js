// Campaign progress: stars per set, best score, total lies caught. Stored
// locally only (localStorage, no network). Sets unlock in order; a finished
// set can always be replayed to chase the third star.
import { SETS, TOTAL_LIES } from './scenes/index.js';

const KEY = 'twin-tide-campaign-v1';
const blank = () => ({ stars: SETS.map(() => 0), best: SETS.map(() => 0), caught: 0, plays: 0 });

export class Campaign {
  constructor() {
    this.data = blank();
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.stars)) this.data = { ...blank(), ...parsed };
      }
    } catch { /* private mode: play without saving */ }
    this.demoOverride = null; // screenshot staging only, never persisted
  }
  save() {
    if (this.demoOverride) return;
    try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch { /* ignore */ }
  }
  get stars() { return this.demoOverride ? this.demoOverride.stars : this.data.stars; }
  get best() { return this.demoOverride ? this.demoOverride.best : this.data.best; }
  get totalStars() { return this.stars.reduce((a, b) => a + b, 0); }
  get maxStars() { return SETS.length * 3; }
  unlocked(i) { return i === 0 || this.stars[i - 1] > 0 || !!this.demoOverride; }
  record(i, stars, score, caught) {
    if (this.demoOverride) return;
    this.data.stars[i] = Math.max(this.data.stars[i], stars);
    this.data.best[i] = Math.max(this.data.best[i], score);
    this.data.caught += caught;
    this.data.plays += 1;
    this.save();
  }
  summary() {
    return `${this.totalStars}/${this.maxStars} stars · ${TOTAL_LIES} lies planted`;
  }
}

// Star rules, shown on the results card so the chase is legible:
// 3 stars needs a clean-ish hunt, 2 forgives a few slips.
export function starsFor({ mistakes, hintsUsed, timeLeft, timeTotal, zen }) {
  if (mistakes === 0 && hintsUsed === 0) return 3;
  if (mistakes <= 2 && hintsUsed <= 1 && (zen || timeLeft > timeTotal * 0.18)) return 3;
  if (mistakes <= 5 && hintsUsed <= 2) return 2;
  return 1;
}
