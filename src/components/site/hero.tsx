"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useLocale } from "../locale-provider";
import { JustifiedLines } from "./justified-lines";
import { LogoMask } from "./logo-mask";
import { mountTree } from "./tree-canvas";

export function Hero() {
  const { t, locale } = useLocale();
  const tree = useRef<HTMLDivElement>(null);
  useEffect(() => { if (tree.current) return mountTree(tree.current); }, [locale]);
  return <section className="hero" id="home">
    <div className="hero-bg" aria-hidden="true" />
    <div className="wrap hero-in">
      <h1 className="mega rise"><JustifiedLines lines={t.site.hero.lines} ratios={t.site.hero.ratios} accentIndex={1} /></h1>
      <p className="lead">{t.site.hero.lead}</p>
      <div className="ctas">
        <Link className="btn btn-acc" href="/contact">{t.site.hero.expert} <span className="ar" aria-hidden="true">→</span></Link>
        <Link className="btn btn-ghost" href="/#services">{t.site.hero.services}</Link>
      </div>
    </div>
    <div className="tree" ref={tree} role="img" aria-label={t.site.a11y.tree}>
      <canvas aria-hidden="true" />
      {(["aws", "azure", "gcp"] as const).map(name => <span className="cloud" key={name} aria-hidden="true"><LogoMask name={name} />{t.site.technologies[name]}</span>)}
    </div>
  </section>;
}
