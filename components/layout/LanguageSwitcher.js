import Link from "next/link";

export default function LanguageSwitcher({ locale, labels }) {
  return (
    <nav className="flex items-center gap-2 text-sm font-medium" aria-label={labels.label}>
      <Link
        href="/"
        aria-current={locale === "es" ? "page" : undefined}
        className={`${locale === "es" ? "text-accent" : "text-muted"} rounded-sm px-1 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`}
      >
        {labels.spanish}
      </Link>
      <span aria-hidden="true" className="text-border">/</span>
      <Link
        href="/en"
        aria-current={locale === "en" ? "page" : undefined}
        className={`${locale === "en" ? "text-accent" : "text-muted"} rounded-sm px-1 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`}
      >
        {labels.english}
      </Link>
    </nav>
  );
}
