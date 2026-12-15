# TWIN TIDE — every harbor lies twice

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/duwiayuningtiyas572-gif/makefun-best-spot-difference-game/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/duwiayuningtiyas572-gif/makefun-best-spot-difference-game/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A spot-the-difference campaign where the right-hand picture always lies a
little: **6 procedural scenes, 57 planted lies, 18 stars to earn.** Two
near-identical pictures sit side by side — ① THE TRUTH vs ② THE LIES — under
a huge counter of how many lies remain. Click a lie in *either* picture and
it is ringed in gold on both, stamped with what kind of lie it was
(COLOUR, MISSING, LETTER, DARK, FLIPPED…).

## The six sets

| # | Scene | Lies | Clock | The flavour of the lies |
|---|-------|------|-------|-------------------------|
| 1 | Harbor Dawn | 7 | 2:30 | a pink sun, a dark lighthouse, PIER 9 → PIER 8 |
| 2 | Night Market | 9 | 3:00 | RAMEN → RAMEM, a flipped moon, a vanishing cat |
| 3 | Alpine Station | 9 | 3:00 | a clock telling two times, a signal that changed its mind |
| 4 | Glasshouse | 10 | 3:30 | FERNS → FERMS, a bee that left, a fountain gone quiet |
| 5 | Rooftop Dusk | 10 | 3:30 | SOUP! → S0UP!, count the pigeons twice |
| 6 | Observatory | 12 | 4:00 | a nudged telescope, a planet that lost its ring |

## How it plays

- **Streak scoring** — each find pays 100 + 25 per streak step; a wrong
  click costs 5 seconds and the streak; time left converts to bonus points,
  and a flawless set earns +500.
- **Hint that behaves** — 3 per set, −150 points, a shrinking dashed ring
  on both panels around one unfound lie (never one you already caught).
- **Magnifying lens ×1.9** — hold Space, hold right-click, or toggle with L;
  markers and the hint ring render inside the glass too.
- **Zen mode (Z)** — no clock, no time penalty, just looking.
- **Keyboard + mouse** — arrows move a crosshair, Enter marks, H hints,
  M mutes, Esc returns to the campaign map, 1–6 pick a set.
- **Campaign memory** — stars, best scores and unlocks persist locally;
  sets unlock in order and can be replayed for the third star.
- **Procedural everything** — every scene is painted from canvas shapes at
  runtime (seeded, so the twins match exactly except for the lies), and
  every sound is WebAudio: finds chime up a pentatonic ladder with the
  streak, misses thud, hints sweep. No image files, no audio files, no
  network requests.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
```

Or open `game/index.html` in a desktop browser. Headless checks:
`?selftest=1` cold-plays all six sets through the real click path;
`?shot=1..4` stages the four screenshots deterministically.

## Structure

- `game/src/scenes/` — one file per set, each declaring its lies with
  coordinates, kind and label, and painting both twins from one draw call
- `game/src/renderer.js` / `hud.js` / `menu.js` — twin panels + gold
  markers, the remaining-lies counter, campaign map and results
- `game/src/hint.js` / `lens.js` / `particles.js` / `audio.js` — the
  shrinking-ring hint, magnifier, celebration bursts, procedural sound
- `game/src/campaign.js` / `diff-catalog.js` / `input.js` /
  `autopilot.js` — stars & unlocks, the lie catalogue, mouse+keyboard,
  screenshot staging and the cold-play self-test
- `main.ts` hands the game in (copies `game/` + `screenshots/`, writes
  `dossier.json` via the vendored make.fun library)

<sub>Entered on [make.fun](https://make.fun/?ref=duwi-ayuningtiyas&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
