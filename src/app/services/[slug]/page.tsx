import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/site/service-detail";
import { SiteShell } from "@/components/site/site-shell";
import { dict } from "@/lib/i18n";
import { isServiceSlug, SERVICE_SLUGS, servicePath } from "@/lib/services";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!isServiceSlug(slug)) return {};
  const index = SERVICE_SLUGS.indexOf(slug);
  const service = dict.en.site.disciplines.items[index];

  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: servicePath(slug) },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  if (!isServiceSlug(slug)) notFound();

  return <SiteShell navSolid><ServiceDetail slug={slug} /></SiteShell>;
}
