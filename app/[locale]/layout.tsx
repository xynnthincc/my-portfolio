import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { SiteHeader } from "@/components/shell/site-header";
import { SiteFooter } from "@/components/shell/site-footer";
import { LocaleLangSync } from "@/components/shell/locale-lang-sync";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  const base = "https://xynnthinc.id";
  const title = `${dict.common.brand} — ${dict.common.role}`;
  return {
    metadataBase: new URL(base),
    title: {
      default: title,
      template: `%s — ${dict.common.brand}`,
    },
    description: dict.common.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", id: "/id", "x-default": "/en" },
    },
    openGraph: {
      title,
      description: dict.common.meta.description,
      url: `/${locale}`,
      siteName: dict.common.brand,
      locale: locale === "id" ? "id_ID" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: dict.common.meta.description,
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const dict = getDictionary(l);

  return (
    <>
      <LocaleLangSync locale={l} />
      <div className="studio-grain" aria-hidden="true" />
      <a className="skip-link" href="#content">
        {dict.common.actions.skip}
      </a>
      <SiteHeader locale={l} dict={dict} />
      <main id="content" className="min-h-[60vh]">
        {children}
      </main>
      <SiteFooter locale={l} dict={dict} />
    </>
  );
}
