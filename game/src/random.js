// Deterministic seeded randomness: both panels must scatter their stars,
// windows and sparkles in EXACTLY the same places, or the twin would lie
// everywhere. Every scene seeds its own stream per draw, so left and right
// panels are pixel-twins except for the planted differences.
export function rng(seed) {
  let s = (seed >>> 0) || 1;
  return function next() {
    s ^= s << 13; s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}
export function scatter(seed, n, x, y, w, h) {
  const r = rng(seed), out = [];
  for (let i = 0; i < n; i++) out.push([x + r() * w, y + r() * h, r()]);
  return out;
}
export function pick(r, arr) { return arr[Math.floor(r() * arr.length) % arr.length]; }
