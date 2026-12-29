"use client";

import Link from "next/link";
import { useLocale } from "../locale-provider";
import { SERVICE_SLUGS, servicePath, type ServiceSlug } from "@/lib/services";

export function ServiceDetail({ slug }: { slug: ServiceSlug }) {
  const { t } = useLocale();
  const index = SERVICE_SLUGS.indexOf(slug);
  const service = t.site.disciplines.items[index];
  const detail = t.site.servicePage.items[index];
  const page = t.site.servicePage;

  return (
    <>
      <section className="service-hero dark" aria-labelledby="service-title">
        <div className="wrap">
          <Link className="service-back" href="/#services">
            <span aria-hidden="true">←</span> {page.back}
          </Link>
          <p className="eyebrow">{page.eyebrow}</p>
          <h1 id="service-title">{service.title}</h1>
          <p className="service-lead">{service.description}</p>
        </div>
      </section>

      <section className="service-content" aria-labelledby="service-focus-title">
        <div className="wrap service-layout">
          <div className="service-copy">
            <h2 id="service-focus-title">{page.focusTitle}</h2>
            <ul className="service-focus">
              {detail.focus.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <div className="service-approach">
              <h2>{page.approachTitle}</h2>
              <p>{page.approach}</p>
            </div>
          </div>

          <aside className="service-related" aria-labelledby="other-services-title">
            <h2 id="other-services-title">{page.otherTitle}</h2>
            <nav aria-label={page.otherTitle}>
              {t.site.disciplines.items.map((item, itemIndex) => {
                const itemSlug = SERVICE_SLUGS[itemIndex];
                return (
                  <Link
                    key={itemSlug}
                    href={servicePath(itemSlug)}
                    aria-current={itemSlug === slug ? "page" : undefined}
                  >
                    {item.title}
                  </Link>
                );
              })}
            </nav>
          </aside>
        </div>
      </section>

      <section className="service-cta" aria-labelledby="service-cta-title">
        <div className="wrap">
          <h2 id="service-cta-title">{page.ctaTitle}</h2>
          <p>{page.ctaText}</p>
          <Link className="btn btn-night" href="/contact">{page.ctaButton}</Link>
        </div>
      </section>
    </>
  );
}
