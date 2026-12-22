// Most requested carousel. Native scroll-snap row, plus on fine pointers: mouse drag with momentum that settles on a card,
// keyboard arrows, round arrow buttons, a scrubbed drift of the whole track, pointer parallax inside each tile and a
// scroll-linked picture shift. Cards rise and unmask when the panel enters. Everything is visible without JS or with reduced motion.
import { gsap, ScrollTrigger, reduced, finePointer, desktop } from './core';
import { autoRun } from './autorun';

export default function init() {
  const root = document.querySelector<HTMLElement>('[data-schools]');
  if (!root) return;
  const view = root.querySelector<HTMLElement>('[data-view]')!;
  const track = root.querySelector<HTMLElement>('[data-track]')!;
  const cards = [...root.querySelectorAll<HTMLElement>('[data-card]')];
  const prev = root.querySelector<HTMLButtonElement>('[data-prev]')!;
  const next = root.querySelector<HTMLButtonElement>('[data-next]')!;
  const panel = root.querySelector<HTMLElement>('[data-panel]')!;
  if (!view || !cards.length) return;

  // Snap positions come from layout (offsetLeft), so they ignore the drift transform
  const pad = () => parseFloat(getComputedStyle(view).paddingLeft) || 0;
  const maxScroll = () => Math.max(0, view.scrollWidth - view.clientWidth);
  const snaps = () => cards.map((c) => Math.min(maxScroll(), Math.max(0, c.offsetLeft - pad())));
  const nearest = (x: number) => {
    const s = snaps();
    let best = 0;
    s.forEach((v, i) => { if (Math.abs(v - x) < Math.abs(s[best] - x)) best = i; });
    return best;
  };

  const setButtons = () => {
    const x = view.scrollLeft;
    prev.disabled = x <= 2;
    next.disabled = x >= maxScroll() - 3;
  };
  let tween: gsap.core.Tween | null = null;
  const goTo = (x: number, dur = 0.8) => {
    tween?.kill();
    view.style.scrollSnapType = 'none';
    if (reduced) { view.scrollLeft = x; view.style.scrollSnapType = ''; return; }
    const o = { x: view.scrollLeft };
    tween = gsap.to(o, {
      x, duration: dur, ease: 'power3.out',
      onUpdate: () => { view.scrollLeft = o.x; },
      onComplete: () => { view.style.scrollSnapType = ''; tween = null; },
      onInterrupt: () => { view.style.scrollSnapType = ''; },
    });
  };
  const step = (dir: number) => {
    const s = snaps();
    const cur = nearest(view.scrollLeft);
    const i = Math.min(s.length - 1, Math.max(0, cur + dir));
    // If we sit between cards, move to the next one in that direction
    let target = i;
    if (dir > 0 && s[cur] < view.scrollLeft - 4) target = Math.min(s.length - 1, cur + 1);
    if (dir < 0 && s[cur] > view.scrollLeft + 4) target = Math.max(0, cur - 1);
    goTo(s[target]);
  };
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  view.addEventListener('scroll', setButtons, { passive: true });
  window.addEventListener('resize', setButtons);
  view.addEventListener('keydown', (e) => {
    if (e.target !== view) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    if (e.key === 'Home') { e.preventDefault(); goTo(0); }
    if (e.key === 'End') { e.preventDefault(); goTo(maxScroll()); }
  });
  setButtons();
  // Images load lazily and change nothing in layout (fixed aspect), but fonts can: refresh once more
  window.addEventListener('load', setButtons);

  // Phones: the row runs on by itself, endlessly, and stops the moment it is touched or dragged
  const endless = window.matchMedia('(max-width: 899px)').matches;
  if (endless) {
    cards.forEach((c) => {
      const clone = c.cloneNode(true) as HTMLElement;
      clone.removeAttribute('data-card'); clone.setAttribute('aria-hidden', 'true'); clone.setAttribute('inert', '');
      clone.querySelectorAll('[data-tile],[data-par],[data-img],[data-cap]').forEach((n) => { ['data-tile', 'data-par', 'data-img', 'data-cap'].forEach((a) => n.removeAttribute(a)); });
      track.appendChild(clone);
    });
    const dupFirst = track.children[cards.length] as HTMLElement;
    autoRun(view, () => dupFirst.offsetLeft - cards[0].offsetLeft);
  }

  // Mouse drag with momentum, on fine pointers only (touch keeps native scrolling)
  if (finePointer && !endless) {
    let down = false, moved = 0, startX = 0, startScroll = 0, lastX = 0, lastT = 0, v = 0, pid = -1;
    view.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      const t = e.target as HTMLElement;
      if (t.closest('button')) return;
      down = true; moved = 0; pid = e.pointerId; startX = lastX = e.clientX; startScroll = view.scrollLeft; lastT = performance.now(); v = 0;
      tween?.kill();
      view.style.scrollSnapType = 'none';
    });
    window.addEventListener('pointermove', (e) => {
      if (!down || e.pointerId !== pid) return;
      const dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      if (moved > 4 && !view.classList.contains('is-drag')) { view.classList.add('is-drag'); try { view.setPointerCapture(pid); } catch {} }
      view.scrollLeft = startScroll - dx;
      const now = performance.now(), dt = Math.max(1, now - lastT);
      v = 0.8 * v + 0.2 * ((e.clientX - lastX) / dt); // px per ms
      lastX = e.clientX; lastT = now;
    });
    const release = (e: PointerEvent) => {
      if (!down || e.pointerId !== pid) return;
      down = false;
      view.classList.remove('is-drag');
      try { view.releasePointerCapture(pid); } catch {}
      if (moved < 4) { view.style.scrollSnapType = ''; return; }
      // Throw: project the velocity, then settle on the nearest card
      const throwTo = view.scrollLeft - v * 380;
      const idx = nearest(Math.max(0, Math.min(maxScroll(), throwTo)));
      const target = snaps()[idx];
      goTo(target, Math.min(1.4, 0.55 + Math.abs(target - view.scrollLeft) / 1600));
    };
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    // A drag is not a click on a button or link
    view.addEventListener('click', (e) => { if (moved > 4) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);
    view.addEventListener('dragstart', (e) => e.preventDefault());
  }

  if (reduced) return;

  // Pointer parallax inside each tile: the picture shifts opposite the pointer by up to 10px
  if (finePointer) {
    cards.forEach((c) => {
      const tile = c.querySelector<HTMLElement>('[data-tile]')!;
      const par = c.querySelector<HTMLElement>('[data-par]')!;
      const qx = gsap.quickTo(par, 'x', { duration: 0.7, ease: 'power3.out' });
      const qy = gsap.quickTo(par, 'y', { duration: 0.7, ease: 'power3.out' });
      tile.addEventListener('pointermove', (e) => {
        if (view.classList.contains('is-drag')) return;
        const r = tile.getBoundingClientRect();
        qx(-((e.clientX - r.left) / r.width - 0.5) * 20);
        qy(-((e.clientY - r.top) / r.height - 0.5) * 20);
      });
      tile.addEventListener('pointerleave', () => { qx(0); qy(0); });
    });
  }

  // Heading lines rise
  gsap.fromTo(root.querySelectorAll('[data-line]'), { yPercent: 110 }, {
    yPercent: 0, duration: 1.1, ease: 'power4.out', stagger: 0.1,
    scrollTrigger: { trigger: panel, start: 'top 80%', once: true },
  });

  // Cards rise 70px and unmask from the bottom, staggered 0.08 s, when the panel enters
  const tiles = cards.map((c) => c.querySelector<HTMLElement>('[data-tile]')!);
  const caps = cards.map((c) => c.querySelector<HTMLElement>('[data-cap]')!);
  gsap.set(tiles, { clipPath: 'inset(100% 0% 0% 0%)' });
  gsap.set(cards, { y: 70 });
  gsap.set(caps, { opacity: 0, y: 24 });
  const enter = gsap.timeline({
    paused: true,
    onComplete: () => { gsap.set(cards, { clearProps: 'transform' }); gsap.set(tiles, { clearProps: 'clipPath' }); gsap.set(caps, { clearProps: 'all' }); },
  });
  enter.to(cards, { y: 0, duration: 1.1, ease: 'power4.out', stagger: 0.08 }, 0)
    .to(tiles, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power4.out', stagger: 0.08 }, 0)
    .to(caps, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 }, 0.25);
  ScrollTrigger.create({ trigger: panel, start: 'top 72%', once: true, onEnter: () => enter.play() });

  // Whole track drifts about 6 percent as the section passes (centred it sits at rest)
  const drift = desktop() ? 90 : 26;
  if (!endless) gsap.fromTo(track, { x: drift }, {
    x: -drift, ease: 'none',
    scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true },
  });

  // Each picture also slides inside its tile as the row moves (scroll and drag)
  const imgs = cards.map((c) => c.querySelector<HTMLElement>('[data-img]')!);
  const setX = imgs.map((im) => gsap.quickSetter(im, 'x', 'px') as (v: number) => void);
  let raf = 0;
  const shift = () => {
    raf = 0;
    const vr = view.getBoundingClientRect();
    const mid = vr.left + vr.width / 2;
    cards.forEach((c, i) => {
      const r = c.getBoundingClientRect();
      if (r.right < vr.left - 40 || r.left > vr.right + 40) return;
      const d = ((r.left + r.width / 2) - mid) / vr.width; // -1 .. 1
      setX[i](-d * 22);
    });
  };
  const queue = () => { if (!raf) raf = requestAnimationFrame(shift); };
  view.addEventListener('scroll', queue, { passive: true });
  ScrollTrigger.create({ trigger: root, start: 'top bottom', end: 'bottom top', onUpdate: queue, onRefresh: queue });
  shift();
}
