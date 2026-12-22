// Statement: every word rises a little and brightens from 16 percent to full ink across the sentence as the section passes.
// The four sector words (the ones with the blue underline) keep full strength and only rise, so the sectors show before the sentence is read.
import { gsap, reduced } from './core';

export default function init() {
  const root = document.querySelector<HTMLElement>('[data-statement]');
  if (!root || reduced) return;
  const words = [...root.querySelectorAll<HTMLElement>('[data-w]')];
  if (!words.length) return;
  const plain = words.filter((w) => !w.querySelector('.st-sec'));
  const sectors = words.filter((w) => w.querySelector('.st-sec'));
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    gsap.set(plain, { opacity: 0.16, yPercent: 16 });
    gsap.set(sectors, { yPercent: 16 });
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top 66%', end: 'top -16%', scrub: 0.6 },
    });
    tl.to(words, { yPercent: 0, duration: 1, stagger: { each: 0.06 } }, 0);
    tl.to(plain, { opacity: 1, duration: 1, stagger: { each: 0.06 } }, 0);
  });
  // Phones: the screen is pinned (CSS sticky) and starts empty. Scrolling brings the words in one at a time, then the range strip.
  mm.add('(max-width: 899px)', () => {
    const range = root.querySelector<HTMLElement>('.st-range');
    gsap.set(words, { opacity: 0, yPercent: 40, filter: 'blur(6px)' });
    if (range) gsap.set(range, { opacity: 0 });
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.5 },
    });
    tl.to({}, { duration: 0.12 });
    tl.to(words, { opacity: 1, yPercent: 0, filter: 'blur(0px)', duration: 1, stagger: { each: 0.1 } }, 0.12);
    if (range) tl.to(range, { opacity: 1, duration: 0.5 }, '>+0.2');
    tl.to({}, { duration: 0.5 });
  });
}
