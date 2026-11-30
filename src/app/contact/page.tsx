import type { Metadata } from "next";
import { ContactSection } from "@/components/contact-section";
import { SiteShell } from "@/components/site/site-shell";
import { dict } from "@/lib/i18n";

export const metadata: Metadata = {
  title: dict.en.site.contactPage.title,
  description: dict.en.site.contactPage.description,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <SiteShell navSolid><ContactSection /></SiteShell>;
}
