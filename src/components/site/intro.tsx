"use client";

import { Fragment, useEffect, useRef } from "react";
import { useLocale } from "../locale-provider";

export function Intro() {
  const { t, locale } = useLocale();
  const paragraph = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const element = paragraph.current;
    if (!element) return;
    const words = element.querySelectorAll(".w");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    const frame = () => {
      raf = 0;
      const rect = element.getBoundingClientRect();
      const count = motion.matches ? words.length : Math.round(Math.min(1, Math.max(0, (innerHeight * .85 - rect.top) / (rect.height + innerHeight * .3))) * words.length);
      words.forEach((word, index) => word.classList.toggle("on", index < count));
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(frame); };
    addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); motion.addEventListener("change", ask);
    frame();
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", ask); removeEventListener("resize", ask); motion.removeEventListener("change", ask); };
  }, [locale]);
  return <section className="intro" id="about"><div className="wrap">
    <p className="eyebrow">{t.site.intro.eyebrow}</p>
    <p className="words" ref={paragraph} data-words>{t.site.intro.text.split(/\s+/).map((word, index) => <Fragment key={index}>{index > 0 ? " " : ""}<span className="w">{word}</span></Fragment>)}</p>
  </div></section>;
}
