export interface ShapeOptions {
  a?: string;
  b?: string;
  min?: number;
  cam?: number;
  turn?: number[];
  tilt?: number[];
  yaw?: number[];
}

/** The four seeded point clouds from the approved disciplines section. */
export function mountShape(cv: HTMLCanvasElement, opts: ShapeOptions = {}) {
  const o = { a: "--accent-t", b: "--cream", min: .16, cam: 3.6,
    turn: [.9, .6, .4, .55], tilt: [.2, .2, .2, .2], ...opts };
  const context = cv.getContext("2d");
  if (!context) return { setStep() {}, destroy() {} };
  const c = context;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const css = getComputedStyle(cv.closest(".site") ?? cv);
  const rgb = (v: string) => { const h = css.getPropertyValue(v).trim().slice(1); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)).join(','); };
  const A = rgb(o.a), B = rgb(o.b), N = 2600, TAU = 6.28318;
  let sd = 7; const R = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
  const sph = (r: number, p: number[]) => { const z = R() * 2 - 1, a = R() * TAU, k = Math.sqrt(1 - z * z); return [p[0] + r * k * Math.cos(a), p[1] + r * z, p[2] + r * k * Math.sin(a)]; };
  const mk = <T>(f: (index: number) => T): T[] => Array.from({ length: N }, (_, i) => f(i));
  // 1 · tres nubes alrededor de un núcleo
  const C = [[0, .74, 0], [-.72, -.46, .1], [.72, -.46, -.1]];
  const multi = mk(() => { const u = R(); if (u < .6) return sph(.31, C[(R() * 3) | 0]); if (u < .76) return sph(.13, [0, 0, 0]); if (u < .9) { const o = C[(R() * 3) | 0], k = .15 + R() * .52; return o.map(x => x * k); } const k = R(), i = (R() * 3) | 0, A = C[i], B = C[(i + 1) % 3], k2 = .22 + k * .56; return A.map((x, n) => x + (B[n] - x) * k2); });
  // 2 · escudo en capas con la marca dentro
  const edge = (t: number) => { const s = t < .5 ? -1 : 1, u = t < .5 ? 1 - t * 2 : t * 2 - 1; const y = .86 - u * 1.8, w = y > .1 ? .74 - .06 * (1 - (y - .1) / .76) : .7 * Math.pow(Math.max(0, (y + .94) / 1.04), .62); return [s * w * Math.min(1, .0 + u * 9), y - (u < .11 ? (u / .11) * .0 : 0) + (u < .11 ? (1 - u / .11) * .1 : 0)]; };
  const shield = mk(() => { const u = R(), e = edge(R()); if (u < .5) { const L = (R() * 3) | 0, k = 1 - L * .16; return [e[0] * k, e[1] * k, L * .13 - .13]; } if (u < .84) { const k = Math.sqrt(R()) * .95; return [e[0] * k, e[1] * k, -.22 + (1 - k) * .1]; } const k = R(), p = k < .34 ? [-.27 + k / .34 * .2, -.02 - k / .34 * .22] : [-.07 + (k - .34) / .66 * .4, -.24 + (k - .34) / .66 * .5]; return [p[0] + (R() - .5) * .05, p[1] + (R() - .5) * .05, .24]; });
  // 3 · lazo infinito por el que circulan los puntos
  const lu = mk(() => [R() * TAU, R() * TAU, .05 + .11 * Math.sqrt(R())]);
  const loopAt = (i: number, T: number) => { const [u0, v, r] = lu[i], u = u0 + T * .32, d = 1 + Math.sin(u) ** 2, x = 1.06 * Math.cos(u) / d, y = 1.25 * Math.sin(u) * Math.cos(u) / d; return [x + Math.cos(v) * r * .7, y + Math.sin(v) * r, Math.sin(u) * .24 + Math.cos(v) * r]; };
  // 4 · bloques que van bajando
  const bars = mk(() => { const b = (R() * 6) | 0, h = 1.55 - b * .23, x = -.92 + b * .37, f = R(); let a = R() - .5, d = R() - .5, y = R() * h; if (f < .34) a = Math.sign(a) * .5; else if (f < .68) d = Math.sign(d) * .5; else if (f < .86) y = h; else { a = Math.sign(a) * .5; d = Math.sign(d) * .5; } return [x + a * .25, -.8 + y, d * .34]; });
  const shapes = [multi, shield, loopAt, bars];
  const pos = mk(() => sph(1.5 * R(), [0, 0, 0])), sp = mk(() => .035 + R() * .075), br = mk(() => R() < .13);
  let cur = 0, W = 0, H = 0, D = 1, mx = 0, mt = 0, pr = 0, prT = 0;
  const size = () => { W = cv.clientWidth; H = cv.clientHeight; D = Math.min(2, devicePixelRatio || 1); cv.width = W * D; cv.height = H * D; };
  function draw(ms: number) {
    if (W !== cv.clientWidth || H !== cv.clientHeight) size();
    const T = reduce ? 0 : ms / 1000, S = Math.min(W * .39, H * .43), tl = o.tilt[cur]; mx += (mt - mx) * .06; pr += (prT - pr) * .08;
    const a = (reduce ? .4 : Math.sin(T * .45) * .5 + (pr * shapes.length % 1 - .5) * 1.2) * o.turn[cur] + mx + (o.yaw ? o.yaw[cur] : 0), ca = Math.cos(a), sa = Math.sin(a), ct = Math.cos(tl), st = Math.sin(tl);
    c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, W, H);
    for (let i = 0; i < N; i++) {
      const p = pos[i], sh = shapes[cur], g = typeof sh === 'function' ? sh(i, T) : sh[i], k = reduce ? 1 : sp[i];
      if (Math.abs(g[1] - p[1]) > 1.1 && g[3]) { p[0] = g[0]; p[1] = g[1]; p[2] = g[2]; }
      p[0] += (g[0] - p[0]) * k; p[1] += (g[1] - p[1]) * k; p[2] += (g[2] - p[2]) * k;
      const x = p[0] * ca + p[2] * sa, z = -p[0] * sa + p[2] * ca, y = p[1] * ct - z * st, zz = z * ct + p[1] * st, f = o.cam / (o.cam - zz), s = (br[i] ? 2.4 : 1.7) * f;
      c.fillStyle = 'rgba(' + (br[i] ? B : A) + ',' + Math.min(1, Math.max(o.min, .62 + zz * .55)).toFixed(2) + ')';
      c.fillRect(W / 2 + x * S * f - s / 2, H / 2 - y * S * f - s / 2, s, s);
    }
  }
  let raf = 0, visible = true, destroyed = false;
  const loop = (ms: number) => {
    raf = 0;
    if (destroyed || !visible || document.hidden) return;
    draw(ms);
    if (!reduce) raf = requestAnimationFrame(loop);
  };
  const resume = () => {
    if (!destroyed && visible && !document.hidden && !raf) raf = requestAnimationFrame(loop);
  };
  const resize = () => { if (destroyed) return; size(); if (visible && !document.hidden) draw(0); };
  const pointer = (event: PointerEvent) => { mt = W ? (event.offsetX / W - .5) * .7 : 0; };
  const leave = () => { mt = 0; };
  const visibility = () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else resume(); };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) { cancelAnimationFrame(raf); raf = 0; } else resume();
  });
  size(); resume(); observer.observe(cv);
  addEventListener("resize", resize);
  if (!reduce) { cv.addEventListener("pointermove", pointer); cv.addEventListener("pointerleave", leave); }
  document.addEventListener("visibilitychange", visibility);
  return {
    setStep(index: number, total: number) {
      if (destroyed) return;
      cur = Math.min(shapes.length - 1, Math.max(0, Math.floor(index)));
      prT = total;
      if (reduce && visible && !document.hidden) draw(0);
    },
    destroy() {
      destroyed = true; cancelAnimationFrame(raf); observer.disconnect();
      removeEventListener("resize", resize);
      cv.removeEventListener("pointermove", pointer); cv.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", visibility);
    },
  };
}
