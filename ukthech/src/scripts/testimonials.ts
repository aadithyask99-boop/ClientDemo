// Kind words: heading lines rise, the two cards rise and fade with a stagger, avatars pop on a spring, the opening quote marks
// drift, and the quote words brighten one by one with scroll (30 percent to full). Without JS or with reduced motion all is finished.
import { gsap, ScrollTrigger, reduced, desktop } from './core';

export default function init() {
  const root = document.querySelector<HTMLElement>('[data-testimonials]');
  if (!root || reduced) return;
  const items = [...root.querySelectorAll<HTMLElement>('[data-item]')];
  const grid = root.querySelector<HTMLElement>('.tm-grid')!;

  gsap.fromTo(root.querySelectorAll('[data-tline]'), { yPercent: 110 }, {
    yPercent: 0, duration: 1.1, ease: 'power4.out', stagger: 0.1,
    scrollTrigger: { trigger: root, start: 'top 70%', once: true },
  });

  // Cards rise and fade in with a stagger; avatars pop with a small spring
  const avs = items.map((i) => i.querySelector<HTMLElement>('[data-av]')!);
  gsap.set(items, { y: 70, opacity: 0 });
  gsap.set(avs, { scale: 0 });
  const clear = (el: Element) => gsap.set(el, { clearProps: 'transform,opacity' });
  if (desktop()) {
    const enter = gsap.timeline({ paused: true, onComplete: () => items.forEach(clear) });
    enter.to(items, { y: 0, opacity: 1, duration: 1.1, ease: 'power4.out', stagger: 0.14 }, 0)
      .to(avs, { scale: 1, duration: 0.9, ease: 'back.out(2.4)', stagger: 0.14 }, 0.3);
    ScrollTrigger.create({ trigger: grid, start: 'top 82%', once: true, onEnter: () => enter.play() });
  } else {
    // Phones: each card enters on its own as it arrives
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
