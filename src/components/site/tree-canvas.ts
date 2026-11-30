/** The approved mockup's seeded three-dimensional tree. */
export function mountTree(box: HTMLElement): () => void {
  const cv = box.querySelector("canvas");
  const context = cv?.getContext("2d");
  if (!cv || !context) return () => {};
  const c = context;
  const tags = [...box.querySelectorAll<HTMLElement>('.cloud')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = getComputedStyle(box.closest(".site") ?? box);
  const rgb = (v: string) => { const h = css.getPropertyValue(v).trim().slice(1); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)).join(','); };
  const OL = rgb('--accent-t'), CR = rgb('--cream');
  let seed = 11; const R = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const G = () => (R() + R() + R() - 1.5) / 1.5;
  const norm = (v: number[]) => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };

  // Segmentos: a -> b, padre, instante de aparición (0..1)
  const segs: { a: number[]; b: number[]; parent: number; t: number; w: number }[] = [], tips: { p: number[]; id: number; t: number; flash: number }[] = [];
  const add = (a: number[], b: number[], parent: number, t: number, w: number) => segs.push({ a, b, parent, t, w }) - 1;
  const base = [0, -.95, 0];
  const t1 = add(base, [.015, -.68, 0], -1, .16, 3.4);
  const t2 = add([.015, -.68, 0], [0, -.4, .01], t1, .24, 2.8);
  const grow = (p: number[], dir: number[], len: number, depth: number, parent: number, t: number): void => {
    const e = p.map((x, i) => x + dir[i] * len);
    const id = add(p, e, parent, t, Math.max(.8, 2.4 - depth * .36));
    if (depth >= 5) { tips.push({ p: e, id, t, flash: 0 }); return; }
    const n = depth < 2 ? 3 : 2, off = R() * 6.28;
    for (let k = 0; k < n; k++) {
      const an = off + k * 6.283 / n + G() * .5, sp = .5 + R() * .34;
      grow(e, norm([dir[0] + Math.cos(an) * sp, dir[1] * .86 + .17, dir[2] + Math.sin(an) * sp]), len * (.76 + R() * .12), depth + 1, id, t + .09);
    }
  };
  for (let k = 0; k < 4; k++) { const a = k * 1.571 + .5; grow([0, -.4, .01], norm([Math.cos(a) * .62, .7, Math.sin(a) * .62]), .25, 1, t2, .32); }
  grow([0, -.4, .01], [0, 1, 0], .3, 1, t2, .32);
  // Se normaliza la copa para que siempre quepa en el marco
  let mx = 0, my = -9; segs.forEach(s => { mx = Math.max(mx, Math.hypot(s.b[0], s.b[2])); my = Math.max(my, s.b[1]); });
  const kx = .8 / mx, ky = 1.3 / (my + .4);
  const fit = (p: number[]) => p[1] > -.4 ? [p[0] * kx, -.4 + (p[1] + .4) * ky, p[2] * kx] : p;
  segs.forEach(s => { s.a = fit(s.a); s.b = fit(s.b); }); tips.forEach(o => { o.p = fit(o.p); });
  const leaves: { p: number[]; i: number; s: number; ph: number; t: number }[] = [];
  tips.forEach((o, i) => { const n = Math.ceil(4600 / tips.length) ; for (let k = 0; k < n; k++) leaves.push({ p: [o.p[0] + G() * .17, o.p[1] + G() * .15, o.p[2] + G() * .17], i, s: R() < .1 ? 1 : 0, ph: R() * 6.28, t: o.t + R() * .2 }); });
  // Raíces: curvas hasta cada nube
  const ends = [[-.82, -1.02, .12], [.02, -1.02, .12], [.82, -1.02, .12]];
  const roots = ends.map(e => { const pts: number[][] = []; for (let k = 0; k <= 14; k++) { const u = k / 14, q = u * u * (3 - 2 * u); pts.push([e[0] * (1 - u), e[1] + (base[1] - e[1]) * q, e[2] * (1 - u)]); } return pts; });
  const ground: number[][] = []; for (let x = -9; x <= 9; x++) for (let z = -7; z <= 7; z++) { const d = Math.hypot(x / 9, z / 7); if (d < 1) ground.push([x * .16, -1.02, z * .16, 1 - d]); }
  const pathTo = (tip: { id: number }) => { const l: number[][] = []; for (let i = tip.id; i >= 0; i = segs[i].parent) l.unshift(segs[i].b); return l; };
  const pulses: { pts: number[][]; u: number; tp: number }[] = [];
  const spawn = () => { const tp = (Math.random() * tips.length) | 0; pulses.push({ pts: roots[(Math.random() * 3) | 0].concat([base], pathTo(tips[tp])), u: 0, tp }); };

  let W = 0, H = 0, D = 1, S = 1, ax = 0, axT = 0, t0 = 0, last = 0, next = 0;
  const size = () => { const r = box.getBoundingClientRect(); W = r.width; H = r.height; D = Math.min(2, devicePixelRatio || 1); cv.width = W * D; cv.height = H * D; S = Math.min(H * .36, W * .4); };
  let ca = 1, sa = 0; const tilt = .16, ct = Math.cos(tilt), stl = Math.sin(tilt);
  const P = (p: number[]) => { const x = p[0] * ca + p[2] * sa, z = -p[0] * sa + p[2] * ca, y = p[1] * ct - z * stl, zz = z * ct + p[1] * stl, f = 3.4 / (3.4 - zz); return [W * .5 + x * S * f, H * .47 - y * S * f, zz]; };
  const al = (z: number) => Math.min(1, Math.max(.22, .68 + z * .5));
  const line = (A: number[], B: number[]) => { c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.stroke(); };
  function draw(ms: number) {
    const T = ms / 1000, g = reduce ? 2 : Math.min(2, (ms - t0) / 1900);
    ax += (axT - ax) * .05;
    const a = reduce ? .2 : (Math.sin(T * .22) * .34 + ax) * (W < 500 ? .3 : .8); ca = Math.cos(a); sa = Math.sin(a);
    c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, W, H);
    ground.forEach(p => { const q = P(p); c.fillStyle = 'rgba(' + CR + ',' + (p[3] * .26).toFixed(3) + ')'; c.fillRect(q[0], q[1], 1.4, 1.4); });
    c.lineCap = 'round'; c.lineWidth = 1.3; c.strokeStyle = 'rgba(' + OL + ',.55)';
    roots.forEach(pts => { c.beginPath(); const m = Math.ceil(Math.min(1, g / .25) * (pts.length - 1)); for (let i = 0; i <= m; i++) { const q = P(pts[i]); if (i) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); } c.stroke(); });
    segs.forEach(s => { const k = Math.min(1, (g - s.t) / .12); if (k <= 0) return; const A = P(s.a), B = P(s.a.map((x, i) => x + (s.b[i] - x) * k)); c.lineWidth = s.w; c.strokeStyle = 'rgba(' + OL + ',' + (al(B[2]) * .6).toFixed(3) + ')'; line(A, B); });
    leaves.forEach(l => { if (g < l.t) return; const q = P(l.p), f = tips[l.i].flash, tw = .75 + .25 * Math.sin(T * 1.3 + l.ph), z = l.s ? 2.6 : 1.8; c.fillStyle = 'rgba(' + (l.s || f > .3 ? CR : OL) + ',' + Math.min(1, al(q[2]) * tw + f * .5).toFixed(3) + ')'; c.fillRect(q[0] - z / 2, q[1] - z / 2, z + f, z + f); });
    tips.forEach(o => { o.flash *= .95; });
    if (!reduce && g > 1 && ms > next) { spawn(); next = ms + 260; }
    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i]; p.u += Math.min(50, ms - last) / 1000 * 8.5;
      if (p.u >= p.pts.length - 1) { tips[p.tp].flash = 1; pulses.splice(i, 1); continue; }
      for (let k = 0; k < 6; k++) { const u = p.u - k * .22; if (u < 0) break; const j = u | 0, f = u - j, A = p.pts[j], B = p.pts[j + 1], q = P(A.map((x, n) => x + (B[n] - x) * f)), z = 3.4 - k * .42; c.fillStyle = 'rgba(' + CR + ',' + (.95 - k * .16) + ')'; c.fillRect(q[0] - z / 2, q[1] - z / 2, z, z); }
    }
    ends.forEach((e, i) => { const q = P(e), el = tags[i]; if (!el) return; const w = el.offsetWidth; el.style.transform = 'translate(' + Math.round(Math.min(W - w - 10, Math.max(8, q[0] - w / 2))) + 'px,' + Math.round(Math.min(H - 48, q[1] - 4)) + 'px)'; });
    last = ms;
  }
  let raf = 0, visible = true, destroyed = false;
  const loop = (ms: number) => {
    raf = 0;
    if (destroyed || !visible || document.hidden) return;
    if (!t0) t0 = ms;
    draw(ms);
    if (!reduce) raf = requestAnimationFrame(loop);
  };
  const resume = () => {
    if (destroyed || !visible || document.hidden || raf) return;
    raf = requestAnimationFrame(loop);
  };
  const resize = () => { if (destroyed) return; size(); if (visible && !document.hidden) draw(last || 1); };
  const pointer = (event: PointerEvent) => { axT = (event.clientX / innerWidth - .5) * .5; };
  const visibility = () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else resume(); };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) { cancelAnimationFrame(raf); raf = 0; } else resume();
  });
  size(); resume(); observer.observe(box);
  addEventListener("resize", resize);
  if (!reduce) addEventListener("pointermove", pointer, { passive: true });
  document.addEventListener("visibilitychange", visibility);
  return () => {
    destroyed = true; cancelAnimationFrame(raf); observer.disconnect();
    removeEventListener("resize", resize); removeEventListener("pointermove", pointer);
    document.removeEventListener("visibilitychange", visibility);
    tags.forEach(tag => tag.style.removeProperty("transform"));
  };
}
