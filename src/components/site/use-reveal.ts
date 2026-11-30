"use client";

import { useEffect, type RefObject } from "react";
import { useLocale } from "../locale-provider";

export function useReveal(root: RefObject<HTMLElement | null>) {
  const { locale } = useLocale();
  useEffect(() => {
    const elements = root.current?.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!elements) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach(element => element.classList.add("in"));
      return;
    }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("in"); observer.unobserve(entry.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    elements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [root, locale]);
}
