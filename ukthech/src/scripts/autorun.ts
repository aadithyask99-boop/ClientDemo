// An endless, self-running strip that stays in the visitor's hands. It drifts by itself, loops without a seam (the content is
// rendered twice), and the moment someone touches, drags with a mouse, wheels or swipes it, it stops and obeys them. A moment after
// they let go it carries on from wherever they left it. Native scrolling does the swiping, so momentum feels right on phones.
import { reduced } from './core';

export function autoRun(view: HTMLElement, period: () => number, speed = 0.035, resumeAfter = 1400) {
  let pos = view.scrollLeft, written = pos, last = 0, pressed = false, lastTouch = 0, visible = false;
  const bump = () => { lastTouch = performance.now(); };
  const down = () => { pressed = true; bump(); };
  const up = () => { pressed = false; bump(); };
  view.addEventListener('touchstart', down, { passive: true });
  view.addEventListener('touchend', up, { passive: true });
  view.addEventListener('touchcancel', up, { passive: true });
  view.addEventListener('wheel', bump, { passive: true });
  view.addEventListener('keydown', bump);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.1 }).observe(view);

  // Mouse drag (touch scrolls natively)
  let drag = false, sx = 0, ss = 0, moved = 0;
  view.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = true; moved = 0; sx = e.clientX; ss = view.scrollLeft; pressed = true; bump();
  });
  window.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx));
    if (moved > 4) view.classList.add('is-drag');
    view.scrollLeft = ss - dx; bump();
  });
  const end = () => { if (!drag) return; drag = false; pressed = false; view.classList.remove('is-drag'); bump(); };
  window.addEventListener('pointerup', end);
  window.addEventListener('pointercancel', end);
  view.addEventListener('click', (e) => { if (moved > 4) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);
  view.addEventListener('dragstart', (e) => e.preventDefault());

  const tick = (t: number) => {
    const dt = Math.min(48, t - (last || t)); last = t;
    const p = period();
    // Anything other than our own last write is the visitor moving it (swipe, momentum, drag, wheel)
    if (Math.abs(view.scrollLeft - written) > 1.5) { bump(); pos = view.scrollLeft; }
    if (p > 0) {
      if (view.scrollLeft >= p + 1) { view.scrollLeft -= p; pos = view.scrollLeft; written = pos; }
      else if (view.scrollLeft <= 0 && (pressed || performance.now() - lastTouch < resumeAfter)) { view.scrollLeft += p; pos = view.scrollLeft; written = pos; }
    }
    const idle = !pressed && performance.now() - lastTouch > resumeAfter;
    if (idle && visible && !reduced && p > 0 && !document.hidden) {
      pos += dt * speed; if (pos >= p) pos -= p;
      view.scrollLeft = pos; written = view.scrollLeft;
    } else { pos = view.scrollLeft; written = pos; }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
