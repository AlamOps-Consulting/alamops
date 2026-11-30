"use client";

import Link from "next/link";
import { useLocale } from "../locale-provider";

export function ContactCta() {
  const { t } = useLocale();
  return <section className="cta" id="contact"><div className="wrap">
    <h2 className="mega">{t.site.cta.title}</h2>
    <p className="big">{t.site.cta.text}</p>
    <Link className="btn btn-night" href="/contact">{t.site.cta.button} <span className="ar" aria-hidden="true">→</span></Link>
    <p className="note">{t.site.cta.noteBefore}<a href={`mailto:${t.site.cta.email}`}>{t.site.cta.email}</a>{t.site.cta.noteAfter}</p>
  </div></section>;
}
