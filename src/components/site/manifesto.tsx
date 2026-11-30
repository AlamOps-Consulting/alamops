"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useLocale } from "../locale-provider";

export function Manifesto() {
  const { t, locale } = useLocale();
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const element = heading.current;
    if (!element) return;
    const lines = element.querySelectorAll<HTMLElement>(".ln");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    const frame = () => {
      raf = 0;
      const progress = Math.min(1, Math.max(0, (innerHeight - element.getBoundingClientRect().top) / (innerHeight * .9)));
      lines.forEach((line, index) => { line.style.transform = motion.matches ? "none" : `translateX(${((1 - progress) * (index % 2 ? 1 : -1) * 14).toFixed(2)}vw)`; });
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(frame); };
    addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); motion.addEventListener("change", ask); frame();
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", ask); removeEventListener("resize", ask); motion.removeEventListener("change", ask); lines.forEach(line => line.style.removeProperty("transform")); };
  }, [locale]);
  return <section className="manifesto" aria-labelledby="manifesto-title"><div className="wrap">
    <h2 className="mega stagger" id="manifesto-title" ref={heading}>{t.site.manifesto.lines.map((line, index) => <span className={`ln l${index + 1}`} key={index}>{line}{index === 3 && <span className="dot">.</span>}</span>)}</h2>
    <div className="m-foot"><p>{t.site.manifesto.text}</p><Link className="tlink" href="/#services">{t.site.manifesto.link} <span className="ar" aria-hidden="true">→</span></Link></div>
    <div className="facts" aria-label={t.site.a11y.facts}>{t.site.manifesto.facts.map(fact => <div className="fact" data-reveal key={fact.label}><strong>{fact.value}</strong><span>{fact.label}</span></div>)}</div>
  </div></section>;
}
