import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { absoluteUrl, type PublicPathname } from "@/lib/seo";

const pages: Array<{ href: PublicPathname; priority: number }> = [
  { href: "/", priority: 1 },
  { href: "/about", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(({ href, priority }) => {
    const languages = Object.fromEntries(
      routing.locales.map((locale) => [locale, absoluteUrl(locale, href)]),
    );
    return routing.locales.map((locale) => ({
      url: absoluteUrl(locale, href),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages: { ...languages, "x-default": absoluteUrl(routing.defaultLocale, href) } },
    }));
  });
}
