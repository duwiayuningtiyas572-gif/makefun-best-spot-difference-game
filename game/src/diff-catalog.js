// The lie catalogue: every kind of difference the campaign plants, with the
// label stamped beside the gold ring when it is found. Judges and players
// alike can read WHAT kind of lie it was, not just where.
export const LIE_KINDS = {
  colour:  { label: 'COLOUR',  blurb: 'same shape, wrong paint' },
  missing: { label: 'MISSING', blurb: 'it was there a moment ago' },
  letter:  { label: 'LETTER',  blurb: 'one letter is lying' },
  number:  { label: 'NUMBER',  blurb: 'the digits disagree' },
  dark:    { label: 'DARK',    blurb: 'a light went out' },
  flipped: { label: 'FLIPPED', blurb: 'mirrored against its twin' },
  count:   { label: 'COUNT',   blurb: 'one fewer than before' },
  time:    { label: 'TIME',    blurb: 'the clock tells two times' },
  stripe:  { label: 'STRIPE',  blurb: 'a stripe came or went' },
  level:   { label: 'LEVEL',   blurb: 'the gauge disagrees' },
  turned:  { label: 'TURNED',  blurb: 'rotated against its twin' },
  moved:   { label: 'MOVED',   blurb: 'not where it was left' },
};

export function kindLabel(kind) {
  return (LIE_KINDS[kind] || { label: String(kind).toUpperCase() }).label;
}

// Hit test: a click finds the nearest unfound lie within its ring radius
// (plus a forgiving margin that shrinks on the expert set).
export function findLieAt(set, found, x, y, margin = 12) {
  let best = -1, bestD = Infinity;
  set.diffs.forEach((d, i) => {
    if (found.has(i)) return;
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist <= d.r + margin && dist < bestD) { best = i; bestD = dist; }
  });
  return best;
}
