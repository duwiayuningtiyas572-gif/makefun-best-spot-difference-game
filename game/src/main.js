// TWIN TIDE — every harbor lies twice.
// Boot + game state machine: campaign map -> twin-panel hunt -> results ->
// next set. Scoring rewards hot streaks, wrong clicks cost clock, hints
// cost points, Zen removes the clock. All art is procedural canvas, all
// sound is WebAudio, nothing is fetched.
import { W, H, PANEL_X, PANEL_Y, PANEL_W, PANEL_H, SCORE, clamp } from './config.js';
import { SETS } from './scenes/index.js';
import { findLieAt, kindLabel } from './diff-catalog.js';
import { Campaign, starsFor } from './campaign.js';
import { Hint } from './hint.js';
import { Lens } from './lens.js';
import { Particles } from './particles.js';
import { audio } from './audio.js';
import { makePanelCanvas, paintPanel, drawPlay } from './renderer.js';
import { drawMap, drawResults, cardRect, RESULT_BUTTONS } from './menu.js';
import { FOOTER_BUTTONS } from './hud.js';
import { attachInput } from './input.js';
import { shotMode, stageShot, runSelfTest } from './autopilot.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

const g = {
  mode: 'map', // map | play | results
  setIndex: 0,
  set: SETS[0],
  found: new Set(),
  score: 0, streak: 0, bestStreak: 0, mistakes: 0,
  timeLeft: SETS[0].time, elapsed: 0, zen: false,
  hint: new Hint(), lens: new Lens(), particles: new Particles(),
  campaign: new Campaign(),
  cursor: { x: 320, y: 380, visible: false },
  mouse: { x: 640, y: 380 },
  hoverCard: -1, lastClick: null, lastFind: -1, lastTickSecond: -1,
  toast: '', toastT: 0, shake: 0, now: 0, frozen: false,
  completeInfo: null, completeAt: 0,
};

const panels = [makePanelCanvas(), makePanelCanvas()];
const thumbs = SETS.map((set) => {
  const cv = makePanelCanvas();
  paintPanel(cv, set, 0, 4);
  return cv;
});

function repaint() {
  paintPanel(panels[0], g.set, 0, g.now);
  paintPanel(panels[1], g.set, 1, g.now);
}
function toast(msg, secs = 2.4) { g.toast = msg; g.toastT = secs; }
function announce(msg) { if (statusEl) statusEl.textContent = msg; }

const api = {
  repaint,
  toMap() { g.mode = 'map'; g.lens.toggled = false; g.lens.held = false; },
  startSet(i, force = false) {
    if (!force && !g.campaign.unlocked(i)) {
      toast(`🔒 Finish ${SETS[i - 1].title} first`);
      audio.miss();
      return false;
    }
    g.setIndex = i; g.set = SETS[i];
    g.found = new Set();
    g.score = 0; g.streak = 0; g.bestStreak = 0; g.mistakes = 0;
    g.timeLeft = g.set.time; g.elapsed = 0;
    g.hint.reset(); g.particles.clear();
    g.lastFind = -1; g.lastClick = null; g.lastTickSecond = -1;
    g.lens.toggled = false; g.lens.held = false;
    g.cursor = { x: PANEL_X[0] + 300, y: PANEL_Y + 280, visible: false };
    g.mode = 'play';
    repaint();
    toast(`${g.set.title}: find ${g.set.diffs.length} lies!`, 2.2);
    announce(`${g.set.title}. Find ${g.set.diffs.length} differences.`);
    return true;
  },
  nextSet() {
    if (g.setIndex < SETS.length - 1) return api.startSet(g.setIndex + 1, true);
    api.toMap(); return false;
  },
  debugFind(indices) {
    for (const i of indices) g.found.add(i);
    g.lastFind = indices[indices.length - 1];
  },
  toggleZen() {
    g.zen = !g.zen;
    toast(g.zen ? '☯ Zen mode — no clock, just looking' : '⏱ Clock is back on');
    audio.ui();
  },
  useHint() {
    if (g.mode !== 'play') return -1;
    if (g.hint.left <= 0) { toast('No hints left this set'); audio.miss(); return -1; }
    const target = g.hint.fire(g.set, g.found, g.lastClick);
    if (target >= 0) {
      g.score = Math.max(0, g.score - SCORE.hintCost);
      toast(`💡 Hint (−${SCORE.hintCost} pts): follow the shrinking ring`);
      audio.hint();
    }
    return target;
  },
  // The one true click path: stage coordinates in, verdict out. Mouse,
  // touch, keyboard crosshair and the self-test all come through here.
  markAt(x, y) {
    if (g.mode !== 'play') return 'idle';
    let panel = -1;
    for (let p = 0; p < 2; p++) {
      if (x >= PANEL_X[p] && x <= PANEL_X[p] + PANEL_W && y >= PANEL_Y && y <= PANEL_Y + PANEL_H) panel = p;
    }
    if (panel < 0) return 'outside';
    const sx = x - PANEL_X[panel], sy = y - PANEL_Y;
    g.lastClick = { x: sx, y: sy };
    const margin = g.setIndex >= 4 ? 8 : 13;
    const idx = findLieAt(g.set, g.found, sx, sy, margin);
    if (idx >= 0) {
      const d = g.set.diffs[idx];
      g.found.add(idx);
      g.lastFind = idx;
      g.streak += 1;
      g.bestStreak = Math.max(g.bestStreak, g.streak);
      const gained = SCORE.findBase + Math.min(g.streak - 1, SCORE.streakCap) * SCORE.streakStep;
      g.score += gained;
      if (g.hint.target === idx) g.hint.target = -1;
      for (let p = 0; p < 2; p++) {
        g.particles.burst(PANEL_X[p] + d.x, PANEL_Y + d.y);
        g.particles.ring(PANEL_X[p] + d.x, PANEL_Y + d.y);
      }
      g.particles.float(x, y - d.r - 18, `+${gained}`);
      const left = g.set.diffs.length - g.found.size;
      toast(left === 0 ? '🎉 Every lie caught!' :
        `✓ ${kindLabel(d.kind)} — ${d.label}! ${left} left`, 1.9);
      announce(`Found: ${d.label}. ${left} remaining.`);
      audio.find(g.streak - 1);
      if (left === 0) api.completeSet(false);
      return 'found';
    }
    // already-found ring? forgive, don't punish curiosity
    for (const i of g.found) {
      const d = g.set.diffs[i];
      if (Math.hypot(d.x - sx, d.y - sy) <= d.r + margin) {
        toast(`Already caught: ${d.label}`);
        return 'again';
      }
    }
    g.mistakes += 1;
    g.streak = 0;
    if (!g.zen) g.timeLeft = Math.max(0, g.timeLeft - SCORE.wrongSeconds);
    g.shake = 1;
    g.particles.missPuff(x, y);
    g.particles.float(x, y - 30, g.zen ? '✗ not a lie' : `✗ −${SCORE.wrongSeconds}s`, '#ff9a8a');
    toast(g.zen ? '✗ That part is telling the truth' : `✗ Wrong — the clock takes ${SCORE.wrongSeconds}s`);
    audio.miss();
    if (!g.zen && g.timeLeft <= 0) api.completeSet(true);
    return 'miss';
  },
  completeSet(failed) {
    const left = g.set.diffs.length - g.found.size;
    let stars = 0;
    if (!failed) {
      if (!g.zen) g.score += Math.floor(g.timeLeft) * SCORE.timeBonusPerSecond;
      if (g.mistakes === 0 && g.hint.used === 0) g.score += SCORE.perfectBonus;
      stars = starsFor({
        mistakes: g.mistakes, hintsUsed: g.hint.used,
        timeLeft: g.timeLeft, timeTotal: g.set.time, zen: g.zen,
      });
      g.campaign.record(g.setIndex, stars, g.score, g.found.size);
      audio.complete(stars);
    } else {
      audio.fail();
    }
    g.completeInfo = { failed, stars, left, elapsed: g.elapsed };
    g.completeAt = g.now;
    g.mode = 'results';
    g.lens.toggled = false; g.lens.held = false;
    announce(failed ? 'Time up.' : `Set solved with ${stars} stars.`);
  },
};

function hitButton(list, x, y) {
  return list.find(b => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) || null;
}

attachInput(canvas, {
  onMove({ x, y }) {
    g.mouse = { x, y };
    g.lens.x = x; g.lens.y = y;
    g.hoverCard = -1;
    if (g.mode === 'map') {
      SETS.forEach((_, i) => {
        const r = cardRect(i);
        if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) g.hoverCard = i;
      });
    }
  },
  onDown({ x, y }, button) {
    audio.unlock();
    g.mouse = { x, y }; g.lens.x = x; g.lens.y = y;
    if (button === 2) { g.lens.held = true; return; }
    if (button !== 0) return;
    if (g.mode === 'map') {
      if (g.hoverCard >= 0) api.startSet(g.hoverCard);
      else SETS.forEach((_, i) => {
        const r = cardRect(i);
        if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) api.startSet(i);
      });
      return;
    }
    if (g.mode === 'results') {
      const b = hitButton(RESULT_BUTTONS, x, y);
      if (!b) return;
      if (b.id === 'next' && !g.completeInfo.failed) api.nextSet();
      else if (b.id === 'replay') api.startSet(g.setIndex, true);
      else if (b.id === 'map') api.toMap();
      return;
    }
    const fb = hitButton(FOOTER_BUTTONS, x, y);
    if (fb) {
      if (fb.id === 'hint') api.useHint();
      else if (fb.id === 'lens') { g.lens.toggled = !g.lens.toggled; audio.ui(); }
      else if (fb.id === 'zen') api.toggleZen();
      else if (fb.id === 'map') api.toMap();
      return;
    }
    g.cursor.visible = false;
    api.markAt(x, y);
  },
  onUp(button) { if (button === 2) g.lens.held = false; },
  onKey(code, down) {
    if (code === 'Space') { g.lens.held = down; if (down) { g.lens.x = g.cursor.visible ? g.cursor.x : g.mouse.x; g.lens.y = g.cursor.visible ? g.cursor.y : g.mouse.y; } return; }
    if (!down) return;
    audio.unlock();
    if (code === 'KeyM') { toast(audio.toggleMute() ? '🔇 Muted' : '🔊 Sound on'); return; }
    if (g.mode === 'map') {
      const n = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6'].indexOf(code);
      if (n >= 0) api.startSet(n);
      if (code === 'KeyZ') api.toggleZen();
      return;
    }
    if (g.mode === 'results') {
      if (code === 'Enter' || code === 'KeyN') g.completeInfo.failed ? api.startSet(g.setIndex, true) : api.nextSet();
      if (code === 'Escape') api.toMap();
      if (code === 'KeyR') api.startSet(g.setIndex, true);
      return;
    }
    // play
    const step = 26;
    if (code.startsWith('Arrow')) {
      g.cursor.visible = true;
      if (code === 'ArrowLeft') g.cursor.x -= step;
      if (code === 'ArrowRight') g.cursor.x += step;
      if (code === 'ArrowUp') g.cursor.y -= step;
      if (code === 'ArrowDown') g.cursor.y += step;
      g.cursor.x = clamp(g.cursor.x, 24, W - 24);
      g.cursor.y = clamp(g.cursor.y, PANEL_Y + 10, PANEL_Y + PANEL_H - 10);
      g.lens.x = g.cursor.x; g.lens.y = g.cursor.y;
    }
    else if (code === 'Enter') { g.cursor.visible = true; api.markAt(g.cursor.x, g.cursor.y); }
    else if (code === 'KeyH') api.useHint();
    else if (code === 'KeyL') { g.lens.toggled = !g.lens.toggled; g.lens.x = g.cursor.visible ? g.cursor.x : g.mouse.x; g.lens.y = g.cursor.visible ? g.cursor.y : g.mouse.y; }
    else if (code === 'KeyZ') api.toggleZen();
    else if (code === 'Escape') api.toMap();
    else if (code === 'KeyR') api.startSet(g.setIndex, true);
  },
  onKeyRepeat(code) {
    if (g.mode === 'play' && code.startsWith('Arrow')) this.onKey(code, true);
  },
});

// Fit the 1280x720 stage into the window, letterboxed by CSS size.
function fit() {
  const scale = Math.min(innerWidth / W, innerHeight / H);
  canvas.style.width = `${Math.floor(W * scale)}px`;
  canvas.style.height = `${Math.floor(H * scale)}px`;
  canvas.style.margin = `${Math.floor((innerHeight - H * scale) / 2)}px auto`;
}
addEventListener('resize', fit);
fit();

const { shot, selftest } = shotMode();
if (shot) stageShot(g, api, shot);
else if (selftest) runSelfTest(g, api);
else repaint();

let last = performance.now();
let sceneTick = 0;
function frame(tms) {
  const dt = Math.min(0.05, (tms - last) / 1000);
  last = tms;
  if (!g.frozen) {
    g.now += dt;
    if (g.toastT > 0 && g.toastT < 90) g.toastT -= dt;
    if (g.shake > 0) g.shake = Math.max(0, g.shake - dt * 3.2);
    g.particles.update(dt);
    g.hint.update(dt);
    if (g.mode === 'play') {
      g.elapsed += dt;
      if (!g.zen) {
        g.timeLeft -= dt;
        const sec = Math.ceil(g.timeLeft);
        if (sec <= 10 && sec >= 1 && sec !== g.lastTickSecond) { g.lastTickSecond = sec; audio.tick(); }
        if (g.timeLeft <= 0) { g.timeLeft = 0; api.completeSet(true); }
      }
      // gentle scene life (water sparkle, steam) at ~8fps repaint
      sceneTick += dt;
      if (sceneTick > 0.12) { sceneTick = 0; repaint(); }
    }
  }
  if (g.mode === 'map') drawMap(ctx, g, thumbs);
  else if (g.mode === 'results') drawResults(ctx, g, panels);
  else drawPlay(ctx, g, panels);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

window.__twinTide = { g, api, SETS };
