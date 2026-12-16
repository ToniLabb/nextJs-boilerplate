import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { absoluteUrl, buildPageMetadata } from "@/lib/seo";
import { SiteHeader } from "@/components/shared/site-header";
import { SiteFooter } from "@/components/shared/site-footer";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "About" });
  return buildPageMetadata({
    locale,
    href: "/about",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations("About");
  const url = absoluteUrl(locale, "/about");
  const data = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url,
    name: t("metaTitle"),
    description: t("metaDescription"),
    inLanguage: locale,
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />
      <main>
        <article className="content-page">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h1>{t("title")}</h1>
          <p className="lead">{t("description")}</p>
          <div className="prose">
            <h2>{t("sectionTitle")}</h2>
            <p>{t("sectionBody")}</p>
          </div>
        </article>
      </main>
      <SiteFooter text={t("footer")} />
    </>
  );
}
