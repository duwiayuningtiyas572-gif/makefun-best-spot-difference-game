// Autopilot: deterministic staging for screenshots (?shot=1..4) and a
// headless cold-play self-test (?selftest=1). Shots are real renders of the
// real game mid-hunt — found lies ringed, unfound lies still hiding, the
// counter telling the truth — never edited images.
import { SETS, TOTAL_LIES } from './scenes/index.js';

export function shotMode() {
  const q = new URLSearchParams(location.search);
  return { shot: q.get('shot'), selftest: q.has('selftest') };
}

export function stageShot(g, api, shot) {
  g.frozen = true;
  g.now = 12.34;
  if (shot === '1') {
    api.startSet(0, true);
    api.debugFind([0, 2, 5]);
    g.score = 425; g.streak = 3; g.bestStreak = 3; g.timeLeft = 98; g.elapsed = 52;
    g.toast = '✓ Sail stripe caught — 4 lies still hiding'; g.toastT = 99;
  } else if (shot === '2') {
    api.startSet(1, true);
    api.debugFind([0, 1, 3, 7]);
    g.score = 780; g.streak = 4; g.bestStreak = 4; g.timeLeft = 121; g.elapsed = 59;
    g.hint.left = 2; g.hint.used = 1; g.hint.target = 6; g.hint.t = 1.15;
    g.lens.toggled = true; g.lens.x = 1052; g.lens.y = 520;
    g.toast = 'Hint ring + lens: count the pickle jars…'; g.toastT = 99;
  } else if (shot === '3') {
    api.startSet(5, true);
    api.debugFind([2, 3, 5, 8]);
    g.score = 640; g.streak = 2; g.bestStreak = 5; g.timeLeft = 167; g.elapsed = 73;
    g.mistakes = 1;
    g.toast = 'Expert set — 8 lies still among the stars'; g.toastT = 99;
  } else if (shot === '4') {
    g.campaign.demoOverride = {
      stars: [3, 3, 2, 2, 1, 0],
      best: [1240, 1410, 1185, 1320, 990, 0],
    };
    g.mode = 'map'; g.hoverCard = 5;
    g.toast = ''; g.toastT = 0;
  }
  g.particles.clear();
  api.repaint();
}

// Cold-play gate: menu -> set -> find every lie through the real click path
// -> results -> next set, for all six sets, plus hint/zen/wrong-click checks.
export function runSelfTest(g, api) {
  const log = [];
  const check = (name, ok) => log.push(`${ok ? 'ok' : 'FAIL'} ${name}`);
  api.toMap();
  check('starts on campaign map', g.mode === 'map');
  check('57 lies planted', TOTAL_LIES === 57);
  api.startSet(0, true);
  check('set 1 starts', g.mode === 'play' && g.setIndex === 0);
  const before = g.timeLeft;
  api.markAt(20 + 300, 100 + 500); // empty pier: a wrong click
  check('wrong click costs 5s', Math.abs((before - g.timeLeft) - 5) < 0.01 && g.mistakes === 1);
  const hinted = api.useHint();
  check('hint targets an unfound lie', hinted >= 0 && !g.found.has(hinted) && g.hint.left === 2);
  api.toggleZen();
  check('zen on', g.zen === true);
  api.toggleZen();
  check('zen off', g.zen === false);
  for (let s = 0; s < SETS.length; s++) {
    if (s > 0) api.startSet(s);
    const set = SETS[s];
    set.diffs.forEach((d, i) => {
      // alternate panels: lies must be catchable from either twin
      const px = i % 2 === 0 ? 20 + d.x : 660 + d.x;
      api.markAt(px, 100 + d.y);
    });
    check(`set ${s + 1} ${set.title} solved (${set.diffs.length} lies)`,
      g.mode === 'results' && g.found.size === set.diffs.length && !g.completeInfo.failed);
    if (s < SETS.length - 1) {
      api.nextSet();
      check(`next set ${s + 2} begins`, g.mode === 'play' && g.setIndex === s + 1);
    }
  }
  check('campaign recorded stars', g.campaign.totalStars > 0);
  const failed = log.filter(l => l.startsWith('FAIL'));
  const verdict = failed.length === 0
    ? `SELFTEST PASS ${log.length}/${log.length} — ${log.join(' · ')}`
    : `SELFTEST FAIL ${failed.length} — ${log.join(' · ')}`;
  document.title = verdict;
  const status = document.getElementById('status');
  if (status) status.textContent = verdict;
  window.__twinTideSelfTest = verdict;
  console.log(verdict);
  return verdict;
}
