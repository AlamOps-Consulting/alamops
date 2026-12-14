import { FALLBACK_RAW, normalizeArticles } from "@/components/data/news-fallback";
import type { MetadataRoute } from "next";
import type { RawArticle } from "@/components/data/news-fallback";
import { publicApiSignal } from "@/lib/api-request";
import { SERVICE_SLUGS, servicePath } from "@/lib/services";

const SITE_URL = "https://www.alamops.com";
const API_URL = process.env.NEXT_PUBLIC_API_URL;

const staticPages: MetadataRoute.Sitemap = [
  { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
  { url: `${SITE_URL}/contact`, changeFrequency: "yearly", priority: 0.8 },
  { url: `${SITE_URL}/news`, changeFrequency: "weekly", priority: 0.8 },
  { url: `${SITE_URL}/status`, changeFrequency: "hourly", priority: 0.7 },
  { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.3 },
  { url: `${SITE_URL}/terms`, changeFrequency: "yearly", priority: 0.3 },
  ...SERVICE_SLUGS.map((slug) => ({
    url: `${SITE_URL}${servicePath(slug)}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  })),
];

async function loadArticles(): Promise<RawArticle[]> {
  if (!API_URL) return FALLBACK_RAW;

  try {
    const response = await fetch(`${API_URL}/news?page=1&per_page=100`, {
      next: { revalidate: 3600 },
      signal: publicApiSignal(),
    });
    if (!response.ok) return FALLBACK_RAW;
    const payload = await response.json();
    return Array.isArray(payload?.items ?? payload) ? payload.items ?? payload : FALLBACK_RAW;
  } catch {
    return FALLBACK_RAW;
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = normalizeArticles(await loadArticles());
  const newsPages: MetadataRoute.Sitemap = articles
    .filter((article) => article.slug)
    .map((article) => ({
      url: `${SITE_URL}/news/${encodeURIComponent(article.slug)}`,
      lastModified: article.date,
      changeFrequency: "monthly",
      priority: 0.6,
    }));

  return [...staticPages, ...newsPages];
}
