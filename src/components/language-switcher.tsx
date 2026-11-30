"use client";

import { useLocale } from "./locale-provider";
import type { Locale } from "@/lib/i18n";

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLocale();
  const options: Locale[] = ["es", "en"];

  return (
    <div role="group" aria-label={t.site.a11y.language} className="lang">
      {options.map((option, index) => (
        <span key={option}>
          {index > 0 && <span aria-hidden="true"> / </span>}
          <button type="button" onClick={() => setLocale(option)} aria-pressed={locale === option}>
            {option.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );
}
