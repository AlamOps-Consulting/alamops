"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import { useLocale } from "../locale-provider";
import { createPin } from "./pin";
import { LogoMask } from "./logo-mask";

const logos = ["qabit", "krimda", "soaint"] as const;
const heights = [34, 26, 44];
export function Voices() {
  const { t, locale } = useLocale();
  const track = useRef<HTMLDivElement>(null);
  const pin = useRef<ReturnType<typeof createPin> | null>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const tabs = element.querySelectorAll<HTMLElement>(".voice-tab");
    const instance = createPin(element, { steps: logos.length, onStep(index, local) {
      setActive(index);
      tabs.forEach((tab, k) => tab.style.setProperty("--p", String(k < index ? 1 : k > index ? 0 : local)));
    } });
    pin.current = instance;
    return () => { instance.destroy(); pin.current = null; tabs.forEach(tab => tab.style.removeProperty("--p")); };
  }, [locale]);
  const select = (index: number, focus = false) => {
    if (!pin.current?.to(index)) setActive(index);
    if (focus) {
      setActive(index);
      track.current?.querySelectorAll<HTMLButtonElement>(".voice-tab")[index]?.focus();
    }
  };
  return <section className="work" id="cases"><div className="track" ref={track}><div className="stage"><div className="wrap">
    <div className="sec-head"><h2>{t.site.voices.heading}</h2></div>
    <div className="voices">{t.site.voices.items.map((item, index) => <article className={`voice${active === index ? " on" : ""}`} id={`voice-${index}`} role="tabpanel" aria-labelledby={`voice-tab-${index}`} key={index} inert={active !== index}>
      <blockquote>{item.quote.split(/\s+/).map((word, n) => <Fragment key={n}>{n > 0 ? " " : ""}<span className="vw" style={{ "--n": n } as CSSProperties}>{word}</span></Fragment>)}</blockquote>
      <footer><b>{item.name}</b><span>{item.role}</span></footer>
    </article>)}</div>
    <div className="voice-tabs" role="tablist" aria-label={t.site.a11y.clients}>{t.site.voices.items.map((item, index) => <button className="voice-tab" type="button" role="tab" id={`voice-tab-${index}`} aria-controls={`voice-${index}`} aria-label={item.company} aria-selected={active === index} tabIndex={active === index ? 0 : -1} key={index} onClick={() => select(index)} onKeyDown={event => {
      const next = event.key === "ArrowRight" ? (index + 1) % logos.length : event.key === "ArrowLeft" ? (index + logos.length - 1) % logos.length : event.key === "Home" ? 0 : event.key === "End" ? logos.length - 1 : null;
      if (next !== null) { event.preventDefault(); select(next, true); }
    }}><LogoMask name={logos[index]} height={heights[index]} /></button>)}</div>
  </div></div></div></section>;
}
