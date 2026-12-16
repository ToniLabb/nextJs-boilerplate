import type { Metadata } from "next";
import { getPathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { siteName, siteUrl } from "@/lib/site";

const openGraphLocales = { en: "en_US", es: "es_ES" } as const;
export type PublicPathname = "/" | "/about";

export function localizedPath(locale: Locale, href: PublicPathname = "/") {
  return getPathname({ locale, href });
}

export function absoluteUrl(locale: Locale, href: PublicPathname = "/") {
  const path = localizedPath(locale, href);
  return path === "/" ? siteUrl : `${siteUrl}${path}`;
}

export function buildPageMetadata({
  locale,
  title,
  description,
  href = "/",
}: {
  locale: Locale;
  title: string;
  description: string;
  href?: PublicPathname;
}): Metadata {
  const pathname = localizedPath(locale, href);
  const languages = Object.fromEntries(
    routing.locales.map((language) => [language, localizedPath(language, href)]),
  );
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: pathname, languages: { ...languages, "x-default": localizedPath("en", href) } },
    openGraph: {
      type: "website",
      locale: openGraphLocales[locale],
      url: pathname,
      siteName,
      title,
      description,
      images: [{ url: "/og", width: 1200, height: 630, alt: `${siteName} preview` }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og"] },
  };
}
