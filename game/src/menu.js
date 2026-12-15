// Campaign map + results cards. The map is the game's memory: six scene
// cards with live thumbnails, stars earned, lies planted and the clock each
// set allows. Finishing a set lands here via the results card.
import { W, H, GOLD, PAPER, fmtTime } from './config.js';
import { rr, text, circ } from './primitives.js';
import { SETS, TOTAL_LIES } from './scenes/index.js';
import { drawBackdrop, drawToast } from './renderer.js';

export const CARD = { w: 392, h: 218, gapX: 24, gapY: 20, x0: 28, y0: 196 };
export function cardRect(i) {
  return {
    x: CARD.x0 + (i % 3) * (CARD.w + CARD.gapX),
    y: CARD.y0 + Math.floor(i / 3) * (CARD.h + CARD.gapY),
    w: CARD.w, h: CARD.h,
  };
}
export function starsRow(c, x, y, earned, size = 26) {
  for (let i = 0; i < 3; i++) {
    text(c, i < earned ? '★' : '☆', x + i * (size + 6), y, size, i < earned ? GOLD : 'rgba(255,246,227,.4)', 'center', 900);
  }
}

export function drawMap(c, g, thumbs) {
  drawBackdrop(c, g.now);
  text(c, 'TWIN TIDE', W / 2, 52, 58, GOLD, 'center', 900);
  text(c, 'every harbor lies twice — 6 scenes · 57 hidden lies · one gold ring per truth',
    W / 2, 96, 21, PAPER, 'center', 700);
  const camp = g.campaign;
  rr(c, W / 2 - 320, 118, 640, 44, 22);
  c.fillStyle = 'rgba(255,246,227,.12)'; c.fill();
  c.strokeStyle = 'rgba(255,211,77,.55)'; c.lineWidth = 2.4; c.stroke();
  text(c, `★ ${camp.totalStars}/${camp.maxStars} stars   ·   ${TOTAL_LIES} lies planted   ·   click a scene or press 1–6`,
    W / 2, 141, 19, PAPER, 'center', 800);
  SETS.forEach((set, i) => {
    const r = cardRect(i);
    const unlocked = camp.unlocked(i);
    const hover = g.hoverCard === i && unlocked;
    rr(c, r.x, r.y, r.w, r.h, 18);
    c.fillStyle = hover ? 'rgba(255,211,77,.20)' : 'rgba(255,246,227,.08)';
    c.fill();
    c.strokeStyle = hover ? GOLD : set.accent; c.lineWidth = hover ? 4 : 2.6; c.stroke();
    // thumbnail (the truth panel, shrunk)
    c.save();
    rr(c, r.x + 14, r.y + 14, 196, 150, 12); c.clip();
    c.drawImage(thumbs[i], r.x + 14, r.y + 14, 196, 150);
    if (!unlocked) { c.fillStyle = 'rgba(13,18,51,.72)'; c.fillRect(r.x + 14, r.y + 14, 196, 150); }
    c.restore();
    if (!unlocked) text(c, '🔒', r.x + 112, r.y + 88, 44, PAPER);
    let titleSize = 23;
    c.font = `900 ${titleSize}px Verdana, sans-serif`;
    while (c.measureText(`${i + 1}. ${set.title}`).width > 156 && titleSize > 15) {
      titleSize -= 1; c.font = `900 ${titleSize}px Verdana, sans-serif`;
    }
    text(c, `${i + 1}. ${set.title}`, r.x + 226, r.y + 38, titleSize, PAPER, 'left', 900);
    text(c, set.difficulty, r.x + 226, r.y + 66, 17, set.accent, 'left', 900);
    text(c, `${set.diffs.length} lies`, r.x + 226, r.y + 94, 18, PAPER, 'left', 800);
    text(c, `⏱ ${fmtTime(set.time)}`, r.x + 226, r.y + 120, 18, PAPER, 'left', 800);
    starsRow(c, r.x + 240, r.y + 150, camp.stars[i], 25);
    text(c, unlocked ? (camp.best[i] ? `best ${camp.best[i]}` : 'not caught yet — hunt!') : 'finish the set before',
      r.x + 14, r.y + 190, 16, 'rgba(255,246,227,.8)', 'left', 700);
    if (set.subtitle.length <= 26) text(c, set.subtitle, r.x + r.w - 14, r.y + 190, 13, 'rgba(255,246,227,.55)', 'right', 600);
  });
  text(c, 'Click a lie in either picture · H hint · hold Space for the lens · Z Zen (no clock) · M mute',
    W / 2, 692, 18, 'rgba(255,246,227,.9)', 'center', 700);
  if (g.toastT > 0) drawToast(c, g.toast);
}

export const RESULT_BUTTONS = [
  { id: 'next', label: 'NEXT SET ▶', x: 400, y: 512, w: 220, h: 56 },
  { id: 'replay', label: '↻ REPLAY', x: 640, y: 512, w: 190, h: 56 },
  { id: 'map', label: '▦ MAP', x: 850, y: 512, w: 150, h: 56 },
];

export function drawResults(c, g, panels) {
  // keep the solved twins behind the card — proof of the hunt
  drawBackdrop(c, g.now);
  for (let p = 0; p < 2; p++) {
    c.save();
    rr(c, p === 0 ? 20 : 660, 100, 600, 560, 12); c.clip();
    c.globalAlpha = 0.5;
    c.drawImage(panels[p], p === 0 ? 20 : 660, 100);
    c.restore();
  }
  c.globalAlpha = 1;
  const info = g.completeInfo;
  rr(c, 290, 96, 700, 500, 26);
  c.fillStyle = 'rgba(16,23,54,.96)'; c.fill();
  c.strokeStyle = GOLD; c.lineWidth = 4; c.stroke();
  if (info.failed) {
    text(c, '⏰ TIME UP!', W / 2, 168, 52, '#ff7a6e', 'center', 900);
    text(c, `${g.set.title} still hides ${info.left} ${info.left === 1 ? 'lie' : 'lies'}.`,
      W / 2, 222, 24, PAPER, 'center', 700);
    text(c, 'The twins are patient. The clock is not.', W / 2, 258, 20, 'rgba(255,246,227,.75)');
  } else {
    text(c, '🎉 SET SOLVED!', W / 2, 152, 50, GOLD, 'center', 900);
    text(c, `${g.set.title} — all ${g.set.diffs.length} lies caught`, W / 2, 196, 24, PAPER, 'center', 800);
    for (let i = 0; i < 3; i++) {
      const pop = 1 + Math.max(0, Math.sin(Math.min(1, Math.max(0, g.now - g.completeAt - i * 0.22)) * Math.PI)) * 0.35;
      c.save(); c.translate(W / 2 + (i - 1) * 92, 268); c.scale(pop, pop);
      text(c, i < info.stars ? '★' : '☆', 0, 0, 76, i < info.stars ? GOLD : 'rgba(255,246,227,.35)', 'center', 900);
      c.restore();
    }
  }
  const rows = [
    ['Score', String(g.score)],
    ['Time', g.zen ? 'Zen (no clock)' : `${fmtTime(info.elapsed)} · ${fmtTime(g.timeLeft)} to spare`],
    ['Best streak', `×${g.bestStreak}`],
    ['Wrong clicks', String(g.mistakes)],
    ['Hints used', String(g.hint.used)],
    ['Campaign', g.campaign.summary()],
  ];
  rows.forEach(([k, v], i) => {
    const y = 344 + i * 30;
    text(c, k, 430, y, 19, 'rgba(255,246,227,.7)', 'left', 700);
    text(c, v, 850, y, 19, PAPER, 'right', 900);
  });
  for (const b of RESULT_BUTTONS) {
    if (b.id === 'next' && (info.failed || g.setIndex >= SETS.length - 1)) continue;
    const primary = b.id === 'next' || (info.failed && b.id === 'replay');
    rr(c, b.x, b.y, b.w, b.h, 16);
    c.fillStyle = primary ? GOLD : 'rgba(255,246,227,.14)'; c.fill();
    c.strokeStyle = primary ? '#101736' : 'rgba(255,246,227,.5)'; c.lineWidth = 2.6; c.stroke();
    text(c, info.failed && b.id === 'replay' ? '↻ TRY AGAIN' : b.label,
      b.x + b.w / 2, b.y + b.h / 2 + 1, 21, primary ? '#101736' : PAPER, 'center', 900);
  }
  if (!info.failed && g.setIndex >= SETS.length - 1) {
    text(c, '🏆 Campaign complete — every harbor told the truth.', W / 2, 486, 20, GOLD, 'center', 900);
  }
  circ(c, 0, 0, 0, 'rgba(0,0,0,0)');
}
