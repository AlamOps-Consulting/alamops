"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "../locale-provider";
import { LogoMask } from "./logo-mask";

const technologies = ["tf", "aws", "azure", "gcp", "gh", "gl"] as const;
export function IacDesign() {
  const { t } = useLocale();
  const video = useRef<HTMLVideoElement>(null);
  const manualPause = useRef<boolean | null>(null);
  const visible = useRef(false);
  const [paused, setPaused] = useState(true);
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      if (!visible.current || document.hidden || (manualPause.current ?? motion.matches)) element.pause();
      else { element.muted = true; void element.play().catch(() => {}); }
    };
    const observer = new IntersectionObserver(([entry]) => { visible.current = entry.isIntersecting; update(); }, { threshold: .3 });
    observer.observe(element);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); motion.removeEventListener("change", update); document.removeEventListener("visibilitychange", update); element.pause(); };
  }, []);
  const toggle = () => {
    const element = video.current;
    if (!element) return;
    manualPause.current = !element.paused;
    if (manualPause.current) element.pause();
    else { element.muted = true; void element.play().catch(() => {}); }
  };
  return <section className="plat" id="platform"><div className="wrap">
    <div className="iac"><div>
      <LogoMask name="iac" className="iac-logo" label={t.site.iac.name} />
      <h2><span>{t.site.iac.lines[0]}</span>{" "}<span style={{ fontSize: `${t.site.iac.ratio}em` }}>{t.site.iac.lines[1]}</span></h2>
      <p className="iac-p">{t.site.iac.text}</p>
      <a className="btn btn-night" href="https://iac.alamops.com/" target="_blank" rel="noopener noreferrer">{t.site.iac.button} <span className="ar" aria-hidden="true">↗</span></a>
    </div><figure className="iac-vid">
      <video ref={video} src="/site/iac-demo.mp4" poster="/site/iac-demo.jpg" width={1280} height={800} muted loop playsInline preload="metadata" aria-label={t.site.iac.videoLabel} onPlay={() => setPaused(false)} onPause={() => setPaused(true)} />
      <button type="button" className={`vid-btn${paused ? " off" : ""}`} aria-label={paused ? t.site.iac.play : t.site.iac.pause} onClick={toggle}><svg viewBox="0 0 16 16" aria-hidden="true"><path className="pa" d="M4 3h3v10H4zM9 3h3v10H9z" /><path className="pl" d="M5 2.8 13 8l-8 5.2z" /></svg></button>
    </figure></div>
    <ol className="iac-steps">{t.site.iac.steps.map((step, index) => <li data-reveal style={{ transitionDelay: `${index * .09}s` }} key={index}><strong>{step.title}</strong><span>{step.text}</span></li>)}</ol>
    <div className="compat" aria-label={t.site.iac.compat}><span>{t.site.iac.compat}</span>{technologies.map(name => <span className="tech" key={name}><LogoMask name={name} />{t.site.technologies[name]}</span>)}</div>
  </div></section>;
}
