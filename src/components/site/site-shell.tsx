"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { outfit, newsreader, jetbrains } from "@/app/site-fonts";
import "@/app/site.css";
import { Navbar } from "../navbar";
import { Footer } from "../footer";
import { useReveal } from "./use-reveal";

export function SiteShell({ children, navSolid = false }: { children: ReactNode; navSolid?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);
  useEffect(() => {
    const element = root.current;
    element?.classList.add("ready");
    return () => element?.classList.remove("ready");
  }, []);

  return (
    <div ref={root} className={`site ${outfit.variable} ${newsreader.variable} ${jetbrains.variable}`}>
      <Navbar navSolid={navSolid} />
      {children}
      <Footer />
    </div>
  );
}
