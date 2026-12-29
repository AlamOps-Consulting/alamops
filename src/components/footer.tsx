"use client";

import { Facebook, Instagram, Linkedin } from "lucide-react";
import Link from "next/link";
import { useLocale } from "./locale-provider";
import { SERVICE_SLUGS, servicePath } from "@/lib/services";

export function Footer() {
  const { t } = useLocale();
  const { footer, nav, disciplines, a11y } = t.site;
  const socialLinks = [
    { href: "https://www.linkedin.com/company/105381523/", Icon: Linkedin },
    { href: "https://www.instagram.com/alamopsconsulting/", Icon: Instagram },
    { href: "https://www.facebook.com/profile.php?id=61583101425689", Icon: Facebook },
  ];

  return (
    <footer className="foot dark">
      <div className="hero-bg" aria-hidden="true" />
      <div className="wrap">
        <p className="wordmark" aria-hidden="true">{t.chat.bot}</p>
        <div className="foot-grid">
          <p>{footer.tagline}</p>
          <FooterCol title={footer.services} links={disciplines.items.map((item, index) => ({ label: item.title, href: servicePath(SERVICE_SLUGS[index]) }))} />
          <FooterCol title={footer.company} links={[
            { label: nav.cases, href: "/#cases" },
            { label: nav.about, href: "/#about" },
            { label: nav.news, href: "/news" },
            { label: footer.contact, href: "/contact" },
          ]} />
          <FooterCol title={footer.platform} links={[
            { label: nav.iac, href: "https://iac.alamops.com/", external: true },
            { label: footer.status, href: "/status" },
          ]} />
          <FooterCol title={footer.legal} links={[
            { label: footer.privacy, href: "/privacy" },
            { label: footer.terms, href: "/terms" },
          ]} />
        </div>
        <div className="foot-bot">
          <span>© {new Date().getFullYear()} {t.chat.bot} · {footer.location}</span>
          <div className="socials">
            {socialLinks.map(({ href, Icon }, index) => (
              <Link key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={a11y.socials[index]}>
                <Icon aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: readonly { label: string; href: string; external?: boolean }[] }) {
  return (
    <div>
      <h2 className="foot-heading">{title}</h2>
      <ul>{links.map((link) => (
        <li key={link.href + link.label}>
          <Link href={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noopener noreferrer" : undefined}>
            {link.label}{link.external && <span aria-hidden="true"> ↗</span>}
          </Link>
        </li>
      ))}</ul>
    </div>
  );
}
