// How an order works: one pinned scene. Scroll moves through five steps: the open step shows its line, the rest keep only their
// title; on the desk the matching document slides in on top of the last, which settles behind it. Inside the documents things
// happen: the two prices draw, the purchase order is stamped Accepted, the delivery sites tick in, the 30 days run.
// Phones and reduced motion keep the plain stack (everything shown, nothing pinned).
import { gsap, ScrollTrigger, reduced } from './core';

export default function init() {
  const root = document.querySelector<HTMLElement>('[data-process]');
  if (!root) return;

  gsap.fromTo(root.querySelectorAll('[data-pr-line]'), { yPercent: 110 }, {
    yPercent: 0, duration: 1.1, ease: 'power4.out', stagger: 0.1,
    scrollTrigger: { trigger: root, start: 'top 70%', once: true },
  });
  if (reduced) return;

  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    root.classList.add('is-pinned');
    const q = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
    const qa = (s: string) => [...root.querySelectorAll<HTMLElement>(s)];
    const steps = qa('[data-pr-step]');
    const texts = qa('[data-pr-text]');
    const docs = qa('[data-pr-doc]');
    const rot = docs.map((d) => +(d.dataset.r || 0));
    const held = q('[data-pr-held]'), ours = q('[data-pr-ours]'), save = q('[data-pr-save]');
    const stamp = q('[data-pr-stamp]');
    const sites = qa('[data-pr-site]');
    const days = q('[data-pr-days]');
    const panel = q('[data-pr-panel]');
    const N = steps.length, B = 20;               // 20 timeline units per step

    // Start poses
    gsap.set(panel, { scale: 0.965, transformOrigin: '50% 100%' });
    gsap.set(docs, { xPercent: -50, yPercent: -50, y: 0 });
    docs.forEach((d, i) => gsap.set(d, { rotation: rot[i], y: i === 0 ? 0 : 220, opacity: i === 0 ? 1 : 0, scale: 1 }));
    gsap.set(steps, { opacity: 0.72 }); gsap.set(steps[0], { opacity: 1 });
    gsap.set(texts, { height: 0, opacity: 0 }); gsap.set(texts[0], { height: 'auto', opacity: 1 });
    gsap.set(held, { scaleX: 0 }); gsap.set(ours, { scaleX: 0 }); gsap.set(save, { opacity: 0, y: 10 });
    gsap.set(stamp, { opacity: 0, scale: 2.4 });
    gsap.set(sites, { opacity: 0, x: 24 });
    gsap.set(days, { scaleX: 0, transformOrigin: 'left center' });

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: q('[data-pr-pin]'), start: 'top top', end: '+=' + N * 90 + '%', scrub: 0.6, pin: true, anticipatePin: 1, invalidateOnRefresh: true },
    });
    tl.to(panel, { scale: 1, duration: 6, ease: 'power2.out' }, 0);

    for (let i = 1; i < N; i++) {
      const at = i * B - 4;
      // text: close the last step's line, open this one
      tl.to(steps[i - 1], { opacity: 0.72, duration: 4 }, at)
        .to(texts[i - 1], { height: 0, opacity: 0, duration: 5, ease: 'power2.inOut' }, at)
        .to(steps[i], { opacity: 1, duration: 4 }, at + 1)
        .to(texts[i], { height: 'auto', opacity: 1, duration: 6, ease: 'power2.inOut' }, at + 1);
      // paper: the new document lands on the pile, the old one sinks and tilts a touch
      tl.to(docs[i], { y: 0, opacity: 1, duration: 8, ease: 'power3.out' }, at)
        .to(docs[i - 1], { scale: 0.93, y: -34, rotation: rot[i - 1] * 1.6, opacity: 0.6, duration: 8, ease: 'power2.inOut' }, at);
      if (i >= 2) tl.to(docs[i - 2], { opacity: 0.3, y: -64, scale: 0.88, duration: 6 }, at);
    }

    // Moments inside the documents
    tl.to(held, { scaleX: 1, duration: 5, ease: 'power2.out' }, 1 * B + 4)
      .to(ours, { scaleX: 1, duration: 6, ease: 'power2.out' }, 1 * B + 6)
      .to(save, { opacity: 1, y: 0, duration: 4, ease: 'back.out(2)' }, 1 * B + 11)
      .to(stamp, { opacity: 1, scale: 1, duration: 3, ease: 'power4.in' }, 2 * B + 8)
      .to(sites, { opacity: 1, x: 0, duration: 4, stagger: 2.2, ease: 'power2.out' }, 3 * B + 5)
      .to(days, { scaleX: 1, duration: 10, ease: 'power1.inOut' }, 4 * B + 5)
      .to({}, { duration: 6 }, N * B - 1);

    return () => {
      root.classList.remove('is-pinned');
      gsap.set([panel, ...docs, ...steps, ...texts, held, ours, save, stamp, ...sites, days], { clearProps: 'all' });
    };
  });

  // Phones: each step and its paperwork rise in as they arrive
  mm.add('(max-width: 899px)', () => {
    const items = [...root.querySelectorAll<HTMLElement>('[data-pr-step], [data-pr-doc]')];
    items.forEach((el) => {
      gsap.fromTo(el, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });
    return () => gsap.set(items, { clearProps: 'all' });
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());
}
