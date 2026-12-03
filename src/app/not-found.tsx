import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="landing min-h-screen bg-[#faf8f3] text-[#1a1a17] flex items-center justify-center px-6">
      <section className="max-w-xl border border-[#1a1a17]/20 p-8 md:p-12" aria-labelledby="not-found-title">
        <p className="mono text-[11px] tracking-[0.3em] uppercase text-[#5a6a3a] mb-5">
          Error 404
        </p>
        <h1 id="not-found-title" className="text-4xl md:text-6xl font-light tracking-tight">
          This page does not exist.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-[#1a1a17]/75">
          The address may be incorrect or the page may have been removed.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-11 items-center bg-[#1a1a17] px-5 py-3 text-[#faf8f3] hover:bg-[#5a6a3a] active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5a6a3a]"
        >
          Return to AlamOps
        </Link>
      </section>
    </div>
  );
}
