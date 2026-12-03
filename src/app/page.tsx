import { SiteShell } from "@/components/site/site-shell";
import { Hero } from "@/components/site/hero";
import { Intro } from "@/components/site/intro";
import { Manifesto } from "@/components/site/manifesto";
import { Voices } from "@/components/site/voices";
import { Disciplines } from "@/components/site/disciplines";
import { IacDesign } from "@/components/site/iac-design";
import { ContactCta } from "@/components/site/contact-cta";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
      "es-ES": "/",
    },
  },
};

export default function Home() {
  return <SiteShell><Hero /><Intro /><Manifesto /><Voices /><Disciplines /><IacDesign /><ContactCta /></SiteShell>;
}
