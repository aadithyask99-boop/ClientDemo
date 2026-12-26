import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { globe } from './globe';

gsap.registerPlugin(ScrollTrigger);
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wide = matchMedia('(min-width: 901px)').matches;
const pinned = wide && !calm;
const root = document.documentElement;
root.classList.add('js');
if (pinned) root.classList.add('pinned');

if (!calm && matchMedia('(pointer: fine)').matches) {
  const lenis = new Lenis({ lerp: 0.11 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* nav and sticky bar */
const nav = $('[data-nav]');
const sticky = $('[data-sticky]');
const blockers = $$('[data-why], [data-waves], [data-problem], [data-product], .billion, .apps, .give, .faq, .team, [data-comps], .calc, .traction, .reviews, main .btn-l, footer');
const onScroll = () => {
  nav.classList.toggle('small', scrollY > 80);
  const busy = blockers.some((el) => { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > innerHeight - 110; });
  sticky.classList.toggle('on', scrollY > innerHeight && !busy);
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* hero: words arrive blurred, then the reward word loops; film controls */
const h1 = $('[data-split]');
if (!calm) {
  const wrap = (node: Node) => {
    [...node.childNodes].forEach((c) => {
      if (c.nodeType === 3) {
        const f = document.createDocumentFragment();
        (c.textContent || '').split(/(\s+)/).forEach((p) => {
          if (!p.trim()) return f.append(p);
          const s = document.createElement('span');
          s.className = 'w';
          s.textContent = p;
          f.append(s);
        });
        c.replaceWith(f);
      } else wrap(c);
    });
  };
  wrap(h1);
  gsap.from($$('.w', h1), { opacity: 0, filter: 'blur(14px)', y: 14, duration: 0.9, stagger: 0.09, ease: 'power2.out' });
  gsap.from('.hero-body > :not(h1)', { opacity: 0, y: 20, duration: 0.8, delay: 0.7, stagger: 0.12 });
  const loop = $('[data-loop]');
  const words = loop.dataset.loop!.split(',');
  let n = 0;
  setInterval(() => {
    n = (n + 1) % words.length;
    gsap.to(loop, { opacity: 0, y: -10, filter: 'blur(6px)', duration: 0.3, onComplete: () => { loop.textContent = words[n]; gsap.fromTo(loop, { opacity: 0, y: 10 }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.4 }); } });
  }, 2200);
}
const film = $<HTMLVideoElement>('[data-film]');
const playB = $('[data-play]');
const muteB = $('[data-mute]');
const loopSrc = film.getAttribute('src')!;
let full = false;
const sync = () => {
  playB.textContent = film.paused ? 'Play' : 'Pause';
  playB.setAttribute('aria-label', `${playB.textContent} film`);
  muteB.textContent = full ? 'Back to loop' : 'Watch with sound';
};
const showFull = (on: boolean) => {
  if (on === full) return;
  full = on;
  film.src = on ? film.dataset.fullSrc! : loopSrc;
  film.muted = !on;
  $('[data-hero]').classList.toggle('watching', on);
  if (on || !calm) film.play();
  sync();
};
if (calm) film.pause();
film.addEventListener('play', sync);
film.addEventListener('pause', sync);
playB.addEventListener('click', () => (film.paused ? film.play() : film.pause()));
muteB.addEventListener('click', () => showFull(!full));
$('[data-full]').addEventListener('click', () => {
  showFull(true);
  film.controls = true;
  if (film.requestFullscreen) film.requestFullscreen().catch(() => {});
  else (film as any).webkitEnterFullscreen?.();
});
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) { film.controls = false; showFull(false); } });
sync();

/* count up */
$$('[data-count]').forEach((el) => {
  const to = Number(el.dataset.count);
  if (calm) return;
  const o = { v: 0 };
  ScrollTrigger.create({
    trigger: el, start: 'top 95%', once: true,
    onEnter: () => gsap.to(o, { v: to, duration: 1.6, ease: 'power3.out', onUpdate: () => { el.textContent = (el.dataset.prefix || '') + Math.round(o.v).toLocaleString('en-US') + (el.dataset.suffix || ''); } }),
  });
});

/* calculator */
const calc = $('[data-calc]');
const price = Number(calc.dataset.price);
const outstanding = Number(calc.dataset.pre) / price;
const tiers: { from: number; bonus: number }[] = JSON.parse(calc.dataset.tiers!);
const amt = $<HTMLInputElement>('#amt');
const range = $<HTMLInputElement>('.range');
const MIN = Number(amt.min), MAX = 100000;
const toAmt = (v: number) => Math.round((MIN * Math.pow(MAX / MIN, v / 1000)) / 25) * 25;
const toRange = (a: number) => Math.round((Math.log(a / MIN) / Math.log(MAX / MIN)) * 1000);
const stack = $('[data-stack]');
let blocks = -1, extra = -1;
const show = (a: number) => {
  const v = Math.max(MIN, a || MIN);
  const cash = Math.floor(v / price + 1e-6);
  const tier = [...tiers].reverse().find((t) => v >= t.from);
  const bonus = Math.floor(cash * (tier?.bonus ?? 0));
  const total = cash + bonus;
  $('[data-cash]').textContent = cash.toLocaleString('en-US');
  $('[data-bonus]').textContent = bonus.toLocaleString('en-US');
  $('[data-total]').textContent = total.toLocaleString('en-US');
  $('[data-eff]').textContent = `$${(v / total).toFixed(3)}`;
  const own = (total / outstanding) * 100;
  $('[data-own]').textContent = `${own.toFixed(own < 0.001 ? 5 : 4)}%`;
  $$('[data-tier]').forEach((b) => b.classList.toggle('on', Number(b.dataset.tier) === tier?.from));
  const per = total <= 30000 ? 500 : 2500;
  const k = Math.round(cash / per), kb = Math.round(bonus / per);
  $('[data-per]').textContent = `Each square is ${per.toLocaleString('en-US')} shares${kb ? ', lighter ones are bonus' : ''}`;
  if (k !== blocks || kb !== extra) {
    blocks = k; extra = kb;
    stack.innerHTML = '<i></i>'.repeat(k) + '<i class="b"></i>'.repeat(kb);
  }
};
amt.addEventListener('input', () => { show(Number(amt.value)); range.value = String(toRange(Math.min(MAX, Math.max(MIN, Number(amt.value))))); });
amt.addEventListener('change', () => { if (Number(amt.value) < MIN) { amt.value = String(MIN); show(MIN); } });
range.addEventListener('input', () => { amt.value = String(toAmt(Number(range.value))); show(Number(amt.value)); });
$$('[data-tier]').forEach((b) => b.addEventListener('click', () => { amt.value = b.dataset.tier!; range.value = String(toRange(Number(amt.value))); show(Number(amt.value)); }));
range.value = String(toRange(Number(amt.value)));
show(Number(amt.value));

/* videos: play inline on a real site; a sandboxed preview blocks outside players, so open them in a new tab there */
const framed = window.self !== window.top;
const watchUrl = (u: string) => u.replace(/player\.vimeo\.com\/video\/(\d+)(?:\?h=(\w+))?.*/, (_, id, h) => `vimeo.com/${id}${h ? '/' + h : ''}`).replace(/www\.youtube-nocookie\.com\/embed\/([\w-]+).*/, 'www.youtube.com/watch?v=$1');
function embed(box: Element, url: string, title: string) {
  if (framed) {
    const a = Object.assign(document.createElement('a'), { href: watchUrl(url), target: '_blank', rel: 'noopener' });
    a.click();
    return;
  }
  const f = document.createElement('iframe');
  f.src = `${url}${url.includes('?') ? '&' : '?'}autoplay=1`;
  f.allow = 'autoplay; fullscreen; picture-in-picture';
  f.title = title;
  box.append(f);
}
$$('a.vid').forEach((v) => v.addEventListener('click', (e) => {
  if (framed || v.querySelector('iframe')) return;
  e.preventDefault();
  embed(v, v.dataset.embed!, 'Video');
}));

/* why: four beats on one pinned stage */
const beats = $$('[data-beat]');
const nyse = $('.nyse .vid');
// The NYSE interview starts muted by itself; inside a sandboxed preview the poster stays.
const loadNyse = () => { if (!framed && !nyse.querySelector('iframe')) embed(nyse, `${nyse.dataset.embed}&muted=1`, 'FinTech TV interview at the NYSE'); };
if (pinned) {
  gsap.set(beats.slice(1), { autoAlpha: 0, scale: 0.9 });
  const tl = gsap.timeline({ scrollTrigger: { trigger: '[data-why] .pin', refreshPriority: 4, start: 'top top', end: '+=320%', pin: true, scrub: 0.6, onUpdate: (s) => { if (s.progress > 0.72) loadNyse(); } } });
  gsap.from(beats[0].children, { y: 60, opacity: 0, stagger: 0.1, duration: 0.8, scrollTrigger: { trigger: '[data-why]', start: 'top 65%' } });
  tl.to({}, { duration: 0.2 });
  beats.slice(1).forEach((b, i) => {
    tl.to(beats[i], { autoAlpha: 0, scale: 1.1, duration: 0.25 }, '+=0.8').to(b, { autoAlpha: 1, scale: 1, duration: 0.35 });
    if (i === 0) tl.from($$('.retail img', b), { x: 140, opacity: 0, stagger: 0.08, duration: 0.4 }, '<');
    if (i === 1) tl.from($('.sym', b), { scale: 2.4, duration: 0.6 }, '<');
  });
  tl.to({}, { duration: 0.9 });
} else {
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { loadNyse(); o.disconnect(); } }, { rootMargin: '200px' }).observe(nyse);
}

/* making waves carousel */
const rail = $('[data-rail]');
const stories = $$('[data-story]');
const dots = $$('[data-dots] i');
let cur = 1;
const place = () => {
  const open = stories[cur];
  const narrow = stories[cur === 0 ? 1 : 0].offsetWidth;
  const openW = innerWidth > 900 ? Math.min(820, innerWidth * 0.86) : innerWidth * 0.86;
  const smallW = innerWidth > 900 ? 280 : 200;
  void open; void narrow;
  rail.style.transform = `translateX(${innerWidth / 2 - (cur * (smallW + 16) + openW / 2)}px)`;
};
const go = (i: number) => {
  cur = (i + stories.length) % stories.length;
  stories.forEach((s, k) => {
    s.classList.toggle('on', k === cur);
    if (k !== cur) s.querySelector('iframe')?.remove();
  });
  dots.forEach((x, k) => x.classList.toggle('on', k === cur));
  place();
};
stories.forEach((s, i) => {
  s.addEventListener('click', (e) => {
    if (i !== cur) return go(i);
    const box = s.querySelector<HTMLElement>('[data-video]')!;
    if (box.dataset.video && (e.target as Element).closest('.shot') && !box.querySelector('iframe')) embed(box, box.dataset.video!, 'Video');
  });
});
$('[data-prev]').addEventListener('click', () => go(cur - 1));
$('[data-next]').addEventListener('click', () => go(cur + 1));
let sx = 0;
rail.addEventListener('pointerdown', (e) => (sx = e.clientX));
rail.addEventListener('pointerup', (e) => { if (Math.abs(e.clientX - sx) > 50) go(cur + (e.clientX < sx ? 1 : -1)); });
addEventListener('resize', place);
place();

$$<HTMLButtonElement>('.winshot').forEach((b) => b.addEventListener('click', () => { if (b.dataset.video && !b.querySelector('iframe')) embed(b, b.dataset.video, 'Winner video'); }));

/* globes */
const problemGlobe = globe($<HTMLCanvasElement>('[data-globe="problem"]'), { lon: 70, us: 0, calm });
globe($<HTMLCanvasElement>('[data-globe="drag"]'), { lon: -40, us: 1, lit: true, drag: true, spin: calm ? 0 : 3, calm });
globe($<HTMLCanvasElement>('[data-globe="comps"]'), { lon: -98, us: 1, spin: calm ? 0 : 6, calm });
if (calm) problemGlobe.set(-98, 1);
else {
  ScrollTrigger.create({
    trigger: '[data-problem]', start: 'top 80%', end: pinned ? '+=170%' : 'bottom 40%', scrub: true,
    onUpdate: (s) => problemGlobe.set(70 - 168 * Math.min(1, s.progress * 1.5), gsap.utils.clamp(0, 1, (s.progress - 0.45) * 3)),
  });
  if (pinned) {
    const tl = gsap.timeline({ scrollTrigger: { trigger: '[data-problem] .pin', refreshPriority: 3, start: 'top top', end: '+=110%', pin: true, scrub: 0.5 } });
    tl.from('[data-pnum]', { opacity: 0.08, y: 70, stagger: 0.35, duration: 0.6 }).to({}, { duration: 0.4 });
  }
}

/* vision headline lights word by word */
const words = $('[data-words]');
words.setAttribute('aria-label', words.textContent!);
words.innerHTML = words.textContent!.split(' ').map((w) => `<span aria-hidden="true">${w}</span>`).join(' ');
if (!calm) gsap.from($$('span', words), { opacity: 0.4, stagger: 0.1, scrollTrigger: { trigger: words, start: 'top 90%', end: 'top 55%', scrub: true } });

/* section headings and blocks rise as they arrive */
if (!calm) {
  $$('.calc h2, .waves h2, .manifesto > *, .ways h2, .money-flow h2, .billion-copy > h2, .apps-copy > *, .join > *, .traction h2, .target > *, .reviews h2, .team h2, .team h3, .faces li, .give-card > *, footer h2').forEach((el) => {
    gsap.from(el, { opacity: 0, y: 36, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });
  // scroll-linked movement, so these sections answer the scroll as the pinned ones do
  const drift = (targets: string, from: gsap.TweenVars, trigger: string, end = 'top 35%') =>
    gsap.from(targets, { ...from, ease: 'none', stagger: 0.08, scrollTrigger: { trigger, start: 'top bottom', end, scrub: 0.6 } });
  drift('.calc-grid > *, .tabs button', { y: 110 }, '.calc', 'top 15%');
  drift('[data-story]', { y: 140 }, '[data-waves]', 'top 20%');
  drift('.vision .stats p', { y: 130, opacity: 0.1 }, '.vision .stats', 'top 55%');
  drift('.billion .globe', { scale: 0.62, rotate: -18 }, '.billion', 'top top');
  drift('.giga', { scale: 0.55 }, '.billion', 'top 10%');
  drift('.faq details', { y: 90, opacity: 0.15 }, '.faq', 'top 25%');
  drift('.flow li', { y: 120, opacity: 0.12 }, '.flow', 'top 30%');
  $$('.flow .link').forEach((l) => gsap.from(l, { scaleY: 0, ease: 'none', scrollTrigger: { trigger: l, start: 'top 90%', end: 'top 55%', scrub: true } }));
  gsap.from('.field i', { scaleY: 0.04, ease: 'none', stagger: 0.02, scrollTrigger: { trigger: '.field', start: 'top bottom', end: 'bottom 55%', scrub: 0.6 } });
  gsap.fromTo('.give-art img', { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '[data-give]', start: 'top bottom', end: 'bottom top', scrub: true } });
}
$$('[data-chart], [data-insights]').forEach((el) => ScrollTrigger.create({ trigger: el, start: 'top 80%', once: true, onEnter: () => el.classList.add('in') }));

/* review wall: columns drift against each other with the scroll */
if (!calm) $$('.wcol').forEach((c, i) => gsap.fromTo(c, { y: 0 }, { y: i % 2 ? -110 : -240, ease: 'none', scrollTrigger: { trigger: '[data-wall]', start: 'top bottom', end: 'bottom top', scrub: true } }));

/* ten ways: the card nearest the middle grows as the rows pass */
if (!calm) {
  const ways = $$('.way');
  let seen = false;
  const lift = () => {
    const mid = innerWidth / 2;
    ways.forEach((w) => { const r = w.getBoundingClientRect(); w.style.scale = String(1 + 0.2 * Math.max(0, 1 - Math.abs(r.x + r.width / 2 - mid) / 380)); });
    if (seen) requestAnimationFrame(lift);
  };
  new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (seen && !was) lift(); }).observe($('.ways'));
}

/* product: the phone glides left, right, left */
const phone = $('[data-phone]');
const pbeats = $$('[data-pbeat]');
const pops = $('[data-pops]');
const steps = $$('.steps li');
if (pinned) {
  const off = () => Math.min(innerWidth * 0.24, 360);
  gsap.set(phone, { x: () => -off(), '--ry': '24deg' });
  gsap.set(pbeats.slice(1), { autoAlpha: 0 });
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '[data-product] .pin', refreshPriority: 2, start: 'top top', end: '+=300%', pin: true, scrub: 0.7, invalidateOnRefresh: true,
      onUpdate: (s) => {
        const at = Math.min(2, Math.floor(s.progress * 9));
        steps.forEach((li, i) => li.classList.toggle('on', i === at));
        pops.classList.toggle('on', s.progress > 0.74);
      },
    },
  });
  tl.to({}, { duration: 1 })
    .to(pbeats[0], { autoAlpha: 0, x: 80, duration: 0.35 })
    .to(phone, { x: off, '--ry': '-24deg', duration: 1, ease: 'power2.inOut' }, '<')
    .fromTo(pbeats[1], { x: -60 }, { autoAlpha: 1, x: 0, duration: 0.45, immediateRender: false }, '<0.65')
    .to({}, { duration: 0.6 })
    .to(pbeats[1], { autoAlpha: 0, x: -80, duration: 0.35 })
    .to(phone, { x: () => -off(), '--ry': '24deg', duration: 1, ease: 'power2.inOut' }, '<')
    .fromTo(pbeats[2], { x: 60 }, { autoAlpha: 1, x: 0, duration: 0.45, immediateRender: false }, '<0.65')
    .to({}, { duration: 0.8 });
}

/* value comps: connectors draw, then each card arrives */
if (pinned) {
  const tl = gsap.timeline({ scrollTrigger: { trigger: '[data-comps] .pin', refreshPriority: 1, start: 'top top', end: '+=180%', pin: true, scrub: 0.5 } });
  const wires = $$('[data-wire]');
  gsap.set(wires, { strokeDasharray: '1 2', strokeDashoffset: 1, autoAlpha: 0 });
  $$('[data-comp]').forEach((c, i) => {
    tl.set(wires[i], { autoAlpha: 1 }).to(wires[i], { strokeDashoffset: 0, duration: 0.4 }).from(c, { autoAlpha: 0, scale: 0.6, duration: 0.3 }, '-=0.1');
  });
  tl.to({}, { duration: 0.6 });
} else if (!calm) {
  gsap.from('[data-comp]', { scale: 0.5, opacity: 0, stagger: 0.12, scrollTrigger: { trigger: '.orbit', start: 'top 75%' } });
}

/* invest buttons are switched off in the concept */
const badge = $('[data-concept]');
let badgeT = 0;
document.addEventListener('click', (e) => {
  if (!(e.target as Element).closest('a[href="#concept"]')) return;
  e.preventDefault();
  badge.textContent = 'Investing is switched off: this is a concept design';
  badge.classList.add('loud');
  clearTimeout(badgeT);
  badgeT = window.setTimeout(() => { badge.textContent = 'Concept design, not Mode’s page'; badge.classList.remove('loud'); }, 3200);
});

/* sign-up: concept only */
$<HTMLFormElement>('[data-signup]').addEventListener('submit', (e) => {
  e.preventDefault();
  $('[data-signed]').textContent = 'Thank you. This is a concept page, so nothing was sent.';
});

/* easter eggs */
// 1. Hold the phone to charge it; coins drop (illustrative only).
const egg = $('[data-egg-phone]');
const fill = $('[data-charge]');
let hold: gsap.core.Tween | null = null;
const coins = () => {
  const r = egg.getBoundingClientRect();
  for (let i = 0; i < 14; i++) {
    const c = document.createElement('span');
    c.className = 'coin';
    c.textContent = '¢';
    c.setAttribute('aria-hidden', 'true');
    document.body.append(c);
    gsap.fromTo(c, { left: r.left + r.width / 2, top: r.top + 40 }, { left: r.left + r.width / 2 + gsap.utils.random(-220, 220), top: r.bottom + gsap.utils.random(-40, 80), opacity: 0, rotate: gsap.utils.random(-200, 200), duration: 1.5, delay: i * 0.05, ease: 'bounce.out', onComplete: () => c.remove() });
  }
};
const start = () => { hold?.kill(); hold = gsap.to(fill, { height: '100%', duration: 1.4, ease: 'none', onComplete: coins }); };
const stop = () => { hold?.kill(); gsap.to(fill, { height: 0, duration: 0.6 }); };
egg.addEventListener('pointerdown', start);
['pointerup', 'pointerleave', 'pointercancel'].forEach((t) => egg.addEventListener(t, stop));
egg.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.repeat) start(); });
egg.addEventListener('keyup', stop);
egg.addEventListener('contextmenu', (e) => e.preventDefault());
// 2. Type "mode" (or tap the logo five times) for a ticker tape.
const tape = $('[data-tape]');
const runTape = () => { tape.classList.add('on'); setTimeout(() => tape.classList.remove('on'), 6000); };
let typed = '', taps = 0, tapT = 0;
addEventListener('keydown', (e) => {
  if ((e.target as Element).closest('input')) return;
  typed = (typed + e.key.toLowerCase()).slice(-4);
  if (typed === 'mode') runTape();
});
$('[data-logo]').addEventListener('click', () => {
  clearTimeout(tapT);
  tapT = window.setTimeout(() => (taps = 0), 900);
  if (++taps >= 5) { taps = 0; runTape(); }
  else if (taps === 1) scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
});
// 3. Tap the footer Ø three times and it spins.
const oh = $('[data-egg-o]');
let os = 0;
oh.addEventListener('click', () => {
  if (++os % 3) return;
  oh.classList.remove('spin');
  void oh.offsetWidth;
  oh.classList.add('spin');
});

ScrollTrigger.sort();
addEventListener('load', () => ScrollTrigger.refresh());
document.fonts?.ready.then(() => ScrollTrigger.refresh());
