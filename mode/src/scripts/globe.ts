// Dotted globe on a 2D canvas: orthographic projection of pre-computed land points.
import land from '../data/land.json';

type Opts = { lon: number; us: number; lit?: boolean; drag?: boolean; spin?: number; calm: boolean };

export function globe(cv: HTMLCanvasElement, o: Opts) {
  const g = cv.getContext('2d')!;
  let lon = o.lon, lat = 28, us = o.us, size = 0, seen = false, raf = 0, last = 0, held = false, px = 0, py = 0;
  const rad = Math.PI / 180;
  const pts = (land as [number, number, number][]).map(([x, y, u], i) => ({ x: x * rad, s: Math.sin(y * rad), c: Math.cos(y * rad), u, city: i % 11 === 0 }));

  function draw() {
    const R = size * 0.47, m = size / 2, l0 = lon * rad, s0 = Math.sin(lat * rad), c0 = Math.cos(lat * rad);
    g.clearRect(0, 0, size, size);
    const glow = g.createRadialGradient(m - R * 0.3, m - R * 0.35, R * 0.1, m, m, R);
    glow.addColorStop(0, 'rgba(85,0,255,.34)');
    glow.addColorStop(1, 'rgba(85,0,255,.07)');
    g.fillStyle = glow;
    g.beginPath();
    g.arc(m, m, R, 0, 7);
    g.fill();
    const d = Math.max(1.4, size / 300);
    for (const p of pts) {
      const dl = p.x - l0, cl = Math.cos(dl);
      const z = s0 * p.s + c0 * p.c * cl;
      if (z <= 0.02) continue;
      const x = m + R * p.c * Math.sin(dl);
      const y = m - R * (c0 * p.s - s0 * p.c * cl);
      const hot = p.u && us > 0;
      const bright = o.lit && p.city;
      g.globalAlpha = 0.25 + z * 0.75;
      g.fillStyle = bright ? '#ffffff' : hot ? `rgb(${120 + 80 * us},${70 + 80 * us},255)` : '#6f58b8';
      const r = bright ? d * 1.5 : hot ? d * (1 + 0.45 * us) : d;
      g.beginPath();
      g.arc(x, y, r, 0, 7);
      g.fill();
    }
    g.globalAlpha = 1;
  }

  function loop(t: number) {
    raf = 0;
    if (!seen) return;
    const dt = Math.min(0.05, (t - last) / 1000 || 0);
    last = t;
    if (!held) lon += (o.spin || 0) * dt;
    draw();
    if (o.spin) raf = requestAnimationFrame(loop);
  }
  const kick = () => { if (!raf && seen) raf = requestAnimationFrame(loop); };

  new ResizeObserver(() => {
    const w = cv.clientWidth, k = Math.min(devicePixelRatio, 2);
    size = w;
    cv.width = cv.height = w * k;
    g.setTransform(k, 0, 0, k, 0, 0);
    draw();
  }).observe(cv);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; kick(); }).observe(cv);

  if (o.drag) {
    cv.addEventListener('pointerdown', (e) => { held = true; px = e.clientX; py = e.clientY; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointerup', () => (held = false));
    cv.addEventListener('pointercancel', () => (held = false));
    cv.addEventListener('pointermove', (e) => {
      if (!held) return;
      lon -= (e.clientX - px) * 0.3;
      lat = Math.max(-50, Math.min(60, lat + (e.clientY - py) * 0.3));
      px = e.clientX; py = e.clientY;
      draw();
    });
  }
  return { set(nextLon: number, nextUs: number) { lon = nextLon; us = nextUs; draw(); } };
}
