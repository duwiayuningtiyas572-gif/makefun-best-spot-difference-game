// Procedural WebAudio: no audio files. A find chimes higher with every
// streak step, a miss thuds, a hint sweeps, a finished set arpeggiates.
// Everything is created lazily on the first user gesture (browser policy).
let ctx = null, muted = false, unlocked = false;

function ac() {
  if (!unlocked) return null; // never create a context before a user gesture
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, t0, dur, type = 'sine', gain = 0.16, slideTo = null) {
  const a = ac(); if (!a || muted) return;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, a.currentTime + t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, a.currentTime + t0 + dur);
  g.gain.setValueAtTime(0, a.currentTime + t0);
  g.gain.linearRampToValueAtTime(gain, a.currentTime + t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + t0 + dur);
  o.connect(g).connect(a.destination);
  o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + dur + 0.05);
}
const PENTA = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.7, 1318.5, 1568];

export const audio = {
  unlock() { unlocked = true; ac(); },
  toggleMute() { muted = !muted; return muted; },
  get muted() { return muted; },
  find(streak) {
    const base = PENTA[Math.min(streak, PENTA.length - 1)];
    tone(base, 0, 0.34, 'sine', 0.2);
    tone(base * 2, 0.02, 0.22, 'triangle', 0.07);
    tone(base * 1.5, 0.07, 0.3, 'sine', 0.1);
  },
  miss() { tone(150, 0, 0.22, 'triangle', 0.2, 82); tone(96, 0.02, 0.26, 'sine', 0.16, 64); },
  hint() { tone(720, 0, 0.5, 'sine', 0.1, 1440); tone(1080, 0.18, 0.4, 'sine', 0.07, 1800); },
  tick() { tone(1180, 0, 0.07, 'square', 0.045); },
  complete(stars) {
    [0, 1, 2, 4, 5].forEach((n, i) => tone(PENTA[n], i * 0.11, 0.5, 'triangle', 0.16));
    if (stars === 3) tone(PENTA[8], 0.58, 0.7, 'sine', 0.16);
  },
  fail() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.4, 'triangle', 0.14)); },
  ui() { tone(660, 0, 0.09, 'triangle', 0.08); },
};
