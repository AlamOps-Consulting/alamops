import { NewsletterSection } from "@/components/newsletter-section";
import { API_URL } from "@/lib/utils";
import NewsPageClient from "@/components/news-page-client";
import { publicApiSignal } from "@/lib/api-request";
import type { Metadata } from "next";
import {
	FALLBACK_RAW,
	normalizeArticles,
} from "@/components/data/news-fallback";

export const metadata: Metadata = {
	title: "Cloud and DevOps news",
	description:
		"AlamOps articles about DevOps, cloud security, infrastructure automation, FinOps and multi-cloud operations.",
	alternates: { canonical: "/news" },
};

export default async function NewsPage() {
	if (!API_URL) {
		// Sin API_URL usamos fallback
		const initial = normalizeArticles(FALLBACK_RAW);
		return <><NewsPageClient initialArticles={initial} /><NewsletterSection /></>;
	}

	try {
		const res = await fetch(`${API_URL}/news?page=1&per_page=12`, {
			next: { revalidate: 60 },
			signal: publicApiSignal(),
		});

		if (!res.ok) {
			const initial = normalizeArticles(FALLBACK_RAW);
			return <><NewsPageClient initialArticles={initial} /><NewsletterSection /></>;
		}

		const payload = await res.json();
		const rawItems = payload.items ?? payload ?? [];
		const rawArray = Array.isArray(rawItems) ? rawItems : [rawItems];
		const initial = normalizeArticles(rawArray);

		return <><NewsPageClient initialArticles={initial} /><NewsletterSection /></>;
	} catch {
		const initial = normalizeArticles(FALLBACK_RAW);
		return <><NewsPageClient initialArticles={initial} /><NewsletterSection /></>;
	}
}
