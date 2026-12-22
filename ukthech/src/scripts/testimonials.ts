// Kind words: heading lines rise, the two cards rise and fade with a stagger, avatars pop on a spring, the opening quote marks
// drift, and the quote words brighten one by one with scroll (30 percent to full). Without JS or with reduced motion all is finished.
import { gsap, ScrollTrigger, reduced } from './core';

export default function init() {
  const root = document.querySelector<HTMLElement>('[data-testimonials]');
  if (!root || reduced) return;
  const mobile = window.matchMedia('(max-width: 599px)').matches;
  if (mobile) return marquee(root);
  const items = [...root.querySelectorAll<HTMLElement>('[data-item]:not([data-dup])')];

  gsap.fromTo(root.querySelectorAll('[data-tline]'), { yPercent: 110 }, {
    yPercent: 0, duration: 1.1, ease: 'power4.out', stagger: 0.1,
    scrollTrigger: { trigger: root, start: 'top 70%', once: true },
  });

  // Cards rise and fade in with a stagger; avatars pop with a small spring
  const avs = items.map((i) => i.querySelector<HTMLElement>('[data-av]')!);
  gsap.set(items, { y: 70, opacity: 0 });
  gsap.set(avs, { scale: 0 });
  const clear = (el: Element) => gsap.set(el, { clearProps: 'transform,opacity' });
  {
    // Each card enters on its own as it arrives
    items.forEach((it, i) => {
      const tl = gsap.timeline({ paused: true, onComplete: () => clear(it) });
      tl.to(it, { y: 0, opacity: 1, duration: 1, ease: 'power4.out' }, 0).to(avs[i], { scale: 1, duration: 0.9, ease: 'back.out(2.4)' }, 0.25);
      ScrollTrigger.create({ trigger: it, start: 'top 90%', once: true, onEnter: () => tl.play() });
    });
  }

  // Quote words brighten word by word, scrubbed to scroll
  items.forEach((it) => {
    const words = it.querySelectorAll<HTMLElement>('[data-w]');
    gsap.fromTo(words, { opacity: 0.3 }, {
      opacity: 1, ease: 'none', stagger: 1 / words.length * 0.9,
      scrollTrigger: { trigger: it, start: 'top 88%', end: 'top 40%', scrub: 0.5 },
    });
    const mark = it.querySelector<HTMLElement>('[data-mark]');
    if (mark) gsap.fromTo(mark, { y: -16 }, { y: 24, ease: 'none', scrollTrigger: { trigger: it, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
  });
}

// Phones: the cards run on by themselves, looping without a seam; a finger holds them, a swipe moves them, and they resume after a pause.
function marquee(root: HTMLElement) {
  gsap.fromTo(root.querySelectorAll('[data-tline]'), { yPercent: 110 }, {
    yPercent: 0, duration: 1.1, ease: 'power4.out', stagger: 0.1,
    scrollTrigger: { trigger: root, start: 'top 80%', once: true },
  });
  const rail = root.querySelector<HTMLElement>('[data-tm-rail]');
  const grid = root.querySelector<HTMLElement>('[data-tm-grid]');
  if (!rail || !grid) return;
  const half = () => grid.scrollWidth / 2;
  let held = false, resume = 0, visible = false, last = 0, pos = 0;
  const hold = () => { held = true; window.clearTimeout(resume); };
  const release = () => { window.clearTimeout(resume); resume = window.setTimeout(() => { held = false; pos = rail.scrollLeft; }, 1800); };
  rail.addEventListener('touchstart', hold, { passive: true });
  rail.addEventListener('touchend', release, { passive: true });
  rail.addEventListener('touchcancel', release, { passive: true });
  rail.addEventListener('pointerdown', hold);
  rail.addEventListener('pointerup', release);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.1 }).observe(rail);
  const tick = (t: number) => {
    const dt = Math.min(48, t - (last || t)); last = t;
    const h = half();
    if (!held && visible && !reduced && h > 0) { pos += dt * 0.03; if (pos >= h) pos -= h; rail.scrollLeft = pos; }
    else if (held) { pos = rail.scrollLeft; }
    if (held && h > 0) { if (rail.scrollLeft >= h) { rail.scrollLeft -= h; pos = rail.scrollLeft; } else if (rail.scrollLeft <= 0) { rail.scrollLeft += h; pos = rail.scrollLeft; } }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
