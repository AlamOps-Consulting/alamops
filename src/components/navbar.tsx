"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { useLocale } from "./locale-provider";
import { LanguageSwitcher } from "./language-switcher";
import { BrandMark } from "./site/brand-mark";

export function Navbar({ navSolid = false }: { navSolid?: boolean }) {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const { nav, a11y } = t.site;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const desktop = window.matchMedia("(min-width: 921px)");
    const onResize = () => {
      if (desktop.matches) setOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      desktop.removeEventListener("change", onResize);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    { href: "/#services", label: nav.services },
    { href: "/#cases", label: nav.cases },
    { href: "/#about", label: nav.about },
    { href: "/news", label: nav.news },
    { href: "https://iac.alamops.com/", label: nav.iac, external: true },
  ];
  const renderLinks = () => links.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      target={link.external ? "_blank" : undefined}
      rel={link.external ? "noopener noreferrer" : undefined}
      onClick={() => setOpen(false)}
    >
      {link.label}{link.external && <span aria-hidden="true"> ↗</span>}
    </Link>
  ));

  return (
    <header className={`nav${navSolid || scrolled ? " solid" : ""}${open ? " open" : ""}`}>
      <div className="wrap">
        <div className="nav-in">
          <Link className="brand" href="/" aria-label={a11y.brand} onClick={() => setOpen(false)}>
            <BrandMark />{t.chat.bot}
          </Link>
          <nav className="nav-links" aria-label={a11y.primary}>{renderLinks()}</nav>
          <div className="nav-r">
            <LanguageSwitcher />
            <Link className="btn btn-acc" href="/contact">{nav.contact}</Link>
            <button
              ref={button}
              className="menu-btn"
              type="button"
              aria-expanded={open}
              aria-controls={menuId}
              aria-label={open ? a11y.closeMenu : a11y.openMenu}
              onClick={() => setOpen((value) => !value)}
            >
              <span aria-hidden="true" /><span aria-hidden="true" />
            </button>
          </div>
        </div>
        <nav className={`menu${open ? " open" : ""}`} id={menuId} aria-label={a11y.mobile} inert={!open}>
          {renderLinks()}
          <Link className="btn btn-acc" href="/contact" onClick={() => setOpen(false)}>{nav.contact}</Link>
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  );
}
