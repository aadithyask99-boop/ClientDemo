// Hero option B: pills (or a 4.2 s timer) change sector: the word, the device and the panel colour move together; on fine pointers
// the device turns toward the cursor and the headline slides the other way. Reduced motion: no timer, no tilt.
import { site } from '../data/site';
import { reduced, finePointer } from './core';

export default function init() {
  const root = document.querySelector<HTMLElement>('[data-hero-b]');
  if (!root) return;
  const panel = root.querySelector<HTMLElement>('[data-hb-panel]')!;
  const words = [...root.querySelectorAll<HTMLElement>('[data-hb-word]')];
  const devs = [...root.querySelectorAll<HTMLElement>('[data-hb-dev]')];
  const lines = [...root.querySelectorAll<HTMLElement>('[data-hb-line]')];
  const cards = [...root.querySelectorAll<HTMLElement>('[data-hb-cards]')];
  const chips = [...root.querySelectorAll<HTMLButtonElement>('[data-hb-chip]')];
  const items = site.hero.deviceHero;
  let cur = 0, timer = 0;

  const show = (i: number) => {
    cur = (i + items.length) % items.length;
    words.forEach((w, k) => { w.classList.toggle('is-active', k === cur); w.setAttribute('aria-hidden', String(k !== cur)); });
    devs.forEach((d, k) => d.classList.toggle('is-active', k === cur));
    cards.forEach((c, k) => c.classList.toggle('is-active', k === cur));
    lines.forEach((l, k) => { l.classList.toggle('is-active', k === cur); l.setAttribute('aria-hidden', String(k !== cur)); });
    chips.forEach((c) => { const on = +(c.dataset.i || 0) === cur; c.classList.toggle('is-active', on); c.setAttribute('aria-pressed', String(on)); });
    root.style.setProperty('--hb-bg', items[cur].bg);
    root.style.setProperty('--hb-fg', items[cur].fg);
  };
  const arm = () => { window.clearInterval(timer); if (!reduced) timer = window.setInterval(() => { if (!document.hidden && root.offsetParent) show(cur + 1); }, 4200); };
  chips.forEach((c) => c.addEventListener('click', () => { show(+(c.dataset.i || 0)); arm(); }));
  arm();
  const chipRow = root.querySelector('.hb-chips')!;
  chipRow.addEventListener('pointerenter', () => window.clearInterval(timer));
  chipRow.addEventListener('pointerleave', arm);
  // Touch: hold the strip (and the timer) while a finger is on it
  const track = root.querySelector<HTMLElement>('[data-hb-track]')!;
  let hold = 0;
  chipRow.addEventListener('touchstart', () => { window.clearTimeout(hold); track.classList.add('is-held'); window.clearInterval(timer); }, { passive: true });
  const release = () => { window.clearTimeout(hold); hold = window.setTimeout(() => { track.classList.remove('is-held'); arm(); }, 1600); };
  chipRow.addEventListener('touchend', release, { passive: true });
  chipRow.addEventListener('touchcancel', release, { passive: true });

  if (!reduced && finePointer) {
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const loop = () => {
      x += (tx - x) * 0.08; y += (ty - y) * 0.08;
      panel.style.setProperty('--ry', `${(x * 11).toFixed(2)}deg`);
      panel.style.setProperty('--rx', `${(-y * 7).toFixed(2)}deg`);
      panel.style.setProperty('--tx', `${(x * 18).toFixed(1)}px`);
      panel.style.setProperty('--ty', `${(y * 10).toFixed(1)}px`);
      panel.style.setProperty('--px', `${(-x * 16).toFixed(1)}px`);
      raf = (Math.abs(tx - x) + Math.abs(ty - y) > 0.002) ? requestAnimationFrame(loop) : 0;
    };
    panel.addEventListener('pointermove', (e) => {
      const r = panel.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2; ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(loop);
    });
    panel.addEventListener('pointerleave', () => { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(loop); });
  }
}
