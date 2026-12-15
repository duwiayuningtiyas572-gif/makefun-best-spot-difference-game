// Input: mouse and keyboard, translated into game actions. Coordinates are
// mapped from the displayed canvas back to the 1280x720 stage so clicks land
// where the player sees them at any window size.
import { W, H } from './config.js';

export function stagePos(canvas, ev) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((ev.clientX - r.left) / r.width) * W,
    y: ((ev.clientY - r.top) / r.height) * H,
  };
}

export function attachInput(canvas, api) {
  canvas.addEventListener('mousemove', (ev) => api.onMove(stagePos(canvas, ev)));
  canvas.addEventListener('mousedown', (ev) => {
    ev.preventDefault();
    api.onDown(stagePos(canvas, ev), ev.button);
  });
  window.addEventListener('mouseup', (ev) => api.onUp(ev.button));
  canvas.addEventListener('contextmenu', (ev) => ev.preventDefault());
  canvas.addEventListener('touchstart', (ev) => {
    ev.preventDefault();
    const t = ev.changedTouches[0];
    api.onDown(stagePos(canvas, t), 0);
  }, { passive: false });
  window.addEventListener('keydown', (ev) => {
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(ev.code)) ev.preventDefault();
    if (!ev.repeat) api.onKey(ev.code, true);
    else api.onKeyRepeat(ev.code);
  });
  window.addEventListener('keyup', (ev) => api.onKey(ev.code, false));
}
