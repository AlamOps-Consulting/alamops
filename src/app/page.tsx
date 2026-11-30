import { SiteShell } from "@/components/site/site-shell";
import { Hero } from "@/components/site/hero";
import { Intro } from "@/components/site/intro";
import { Manifesto } from "@/components/site/manifesto";
import { Voices } from "@/components/site/voices";
import { Disciplines } from "@/components/site/disciplines";
import { IacDesign } from "@/components/site/iac-design";
import { ContactCta } from "@/components/site/contact-cta";

export default function Home() {
  return <SiteShell><Hero /><Intro /><Manifesto /><Voices /><Disciplines /><IacDesign /><ContactCta /></SiteShell>;
}
