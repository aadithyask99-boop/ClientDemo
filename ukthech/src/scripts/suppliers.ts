// Every major supplier: heading lines rise, tiles rise in rows with a stagger, and each column drifts a little at its own speed
// while you scroll so the grid has depth. Without JS or with reduced motion the grid is simply there.
import { gsap, ScrollTrigger, reduced, desktop } from './core';

export default function init() {
  const root = document.querySelector<HTMLElement>('[data-suppliers]');
  if (!root || reduced) return;
  const tiles = [...root.querySelectorAll<HTMLElement>('[data-tile]')];
  const grid = root.querySelector<HTMLElement>('[data-grid]')!;

  gsap.fromTo(root.querySelectorAll('[data-sline]'), { yPercent: 110 }, {
    yPercent: 0, duration: 1.1, ease: 'power4.out', stagger: 0.1,
    scrollTrigger: { trigger: root, start: 'top 70%', once: true },
  });

  const cols = () => (matchMedia('(max-width: 599px)').matches ? 2 : matchMedia('(max-width: 1099px)').matches ? 3 : 5);
  gsap.set(tiles, { y: 60, opacity: 0 });
  ScrollTrigger.create({
    trigger: grid, start: 'top 85%', once: true,
    onEnter: () => {
      const c = cols();
      gsap.to(tiles, {
        y: 0, opacity: 1, duration: 1, ease: 'power4.out',
        delay: (i: number) => (Math.floor(i / c) * 0.12 + (i % c) * 0.05),
        onComplete: () => { if (!desktop()) gsap.set(tiles, { clearProps: 'transform,opacity' }); },
      });
    },
  });

  // Scrubbed column drift (wrapper-level translate on an inner span so the tile hover transform stays free)
  if (desktop()) {
    const c = cols();
    tiles.forEach((t, i) => {
      const col = i % c;
      gsap.fromTo(t.children, { y: (col % 2 ? 18 : -18) }, {
        y: (col % 2 ? -18 : 18), ease: 'none',
        scrollTrigger: { trigger: grid, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
      });
    });
  }
}
