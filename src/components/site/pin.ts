/** Progress is kept below one so the final step always has a valid index. */
export function pinProgress(top: number, height: number, viewport: number, steps: number) {
  const range = height - viewport;
  const total = range > 0 && steps > 0 ? Math.min(.9999, Math.max(0, -top / range)) : 0;
  const x = total * steps;
  const index = Math.floor(x);
  return { index, local: x - index, total };
}

export function shouldPin({ reduce, width, innerHeight, viewport }: { reduce: boolean; width: number; innerHeight: number; viewport: number }) {
  return !reduce && width > 920 && innerHeight + 84 <= viewport;
}

export interface PinOptions {
  steps: number;
  rows?: HTMLElement[];
  onStep(index: number, local: number, total: number): void;
}

export function createPin(track: HTMLElement, { steps, rows, onStep }: PinOptions) {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let pinned = false, scrolly = false, destroyed = false, raf = 0;
  let lastWidth = innerWidth, lastHeight = innerHeight;
  const measure = () => {
    if (destroyed) return;
    track.classList.remove("pin", "scrolly");
    const content = track.querySelector<HTMLElement>(".stage > .wrap");
    pinned = !!content && shouldPin({ reduce: motion.matches, width: innerWidth, innerHeight: content.offsetHeight, viewport: innerHeight });
    scrolly = !motion.matches && innerWidth <= 920 && !!rows;
    track.style.setProperty("--steps", String(steps));
    track.classList.toggle("pin", pinned);
    track.classList.toggle("scrolly", scrolly);
    rows?.forEach(row => { const body = row.querySelector<HTMLElement>(".disc-body"); if (body) body.inert = !scrolly && !row.classList.contains("on"); });
  };
  const tick = () => {
    raf = 0;
    if (destroyed) return;
    if (pinned) {
      const r = track.getBoundingClientRect();
      const { index, local, total } = pinProgress(r.top, r.height, innerHeight, steps);
      onStep(index, local, total);
    } else if (scrolly && rows?.length) {
      let best = 0, distance = Infinity;
      rows.forEach((row, index) => { const d = Math.abs(row.getBoundingClientRect().top + 60 - innerHeight * .62); if (d < distance) { best = index; distance = d; } });
      onStep(best, 1, best / steps);
    }
  };
  const ask = () => { if (!destroyed && !raf) raf = requestAnimationFrame(tick); };
  const resize = () => {
    if (innerWidth !== lastWidth || Math.abs(innerHeight - lastHeight) > 120) {
      lastWidth = innerWidth; lastHeight = innerHeight; measure();
    }
    ask();
  };
  const changeMotion = () => { measure(); ask(); };
  addEventListener("scroll", ask, { passive: true });
  addEventListener("resize", resize);
  motion.addEventListener("change", changeMotion);
  document.fonts?.ready.then(() => { if (!destroyed) { measure(); ask(); } });
  measure(); ask();
  return {
    to(index: number) {
      if (destroyed || index < 0 || index >= steps) return false;
      if (pinned) {
        const r = track.getBoundingClientRect();
        scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * (index + .5) / steps, behavior: "smooth" });
        return true;
      }
      if (scrolly && rows?.[index]) {
        scrollBy({ top: rows[index].getBoundingClientRect().top - innerHeight * .55, behavior: "smooth" });
        return true;
      }
      return false;
    },
    destroy() {
      destroyed = true;
      removeEventListener("scroll", ask);
      removeEventListener("resize", resize);
      motion.removeEventListener("change", changeMotion);
      cancelAnimationFrame(raf);
      track.classList.remove("pin", "scrolly");
      track.style.removeProperty("--steps");
      rows?.forEach(row => { row.style.removeProperty("--p"); const body = row.querySelector<HTMLElement>(".disc-body"); if (body) body.inert = false; });
    },
  };
}
