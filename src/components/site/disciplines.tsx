"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "../locale-provider";
import { LogoMask } from "./logo-mask";
import { createPin } from "./pin";
import { mountShape } from "./shape-canvas";
import { SERVICE_SLUGS, servicePath } from "@/lib/services";

const technologies = ["aws", "azure", "gcp", "tf", "gh", "gl"] as const;
export function Disciplines() {
  const { t, locale } = useLocale();
  const track = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const controller = useRef<{ pin: ReturnType<typeof createPin>; shape: ReturnType<typeof mountShape> } | null>(null);
  const [active, setActive] = useState(0);
  const current = useRef(0);
  useEffect(() => {
    const element = track.current, cv = canvas.current;
    if (!element || !cv) return;
    const rows = Array.from(element.querySelectorAll<HTMLElement>(".disc"));
    const shape = mountShape(cv);
    shape.setStep(current.current, current.current / rows.length);
    const pin = createPin(element, { steps: rows.length, rows, onStep(index, local, total) {
      current.current = index;
      setActive(index);
      shape.setStep(index, total);
      rows.forEach((row, k) => {
        row.style.setProperty("--p", String(k < index ? 1 : k > index ? 0 : local));
        const body = row.querySelector<HTMLElement>(".disc-body");
        if (body) body.inert = k !== index && !element.classList.contains("scrolly");
      });
    } });
    controller.current = { pin, shape };
    return () => { pin.destroy(); shape.destroy(); controller.current = null; };
  }, [locale]);
  useEffect(() => {
    const element = track.current;
    element?.querySelectorAll<HTMLElement>(".disc-body").forEach((body, index) => { body.inert = index !== active && !element.classList.contains("scrolly"); });
  }, [active, locale]);
  const select = (index: number) => {
    if (controller.current?.pin.to(index)) return;
    current.current = index;
    setActive(index);
    controller.current?.shape.setStep(index, index / t.site.disciplines.items.length);
  };
  return <section className="help dark" id="services"><div className="track" ref={track}><div className="stage"><div className="wrap">
    <h2 className="h2">{t.site.disciplines.title} <em>{t.site.disciplines.accent}</em></h2>
    <div className="disc-grid"><div className="discs">{t.site.disciplines.items.map((item, index) => <div className={`disc${index === active ? " on" : ""}`} key={index}>
      <h3><button type="button" aria-expanded={index === active} aria-controls={`disc-${index}`} onClick={() => select(index)}>{item.title}<i aria-hidden="true" /></button></h3>
      <div className="disc-body" id={`disc-${index}`}><div><p>{item.description}</p><Link href={servicePath(SERVICE_SLUGS[index])}>{t.site.disciplines.link} <span className="ar" aria-hidden="true">→</span></Link></div></div>
    </div>)}</div><div className="shape-box"><canvas ref={canvas} aria-hidden="true" /></div></div>
    <div className="stack" aria-label={t.site.a11y.technologies}>{technologies.map(name => <span className="tech" key={name}><LogoMask name={name} />{t.site.technologies[name]}</span>)}</div>
  </div></div></div></section>;
}
