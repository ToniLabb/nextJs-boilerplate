import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { absoluteUrl, buildPageMetadata } from "@/lib/seo";
import { siteName, siteUrl } from "@/lib/site";
import { SiteFooter } from "@/components/shared/site-footer";
import { SiteHeader } from "@/components/shared/site-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "Home" });
  return buildPageMetadata({ locale, title: t("metaTitle"), description: t("metaDescription") });
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations("Home");
  const features = ["performance", "seo", "foundation"] as const;
  const pageUrl = absoluteUrl(locale);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: t("metaTitle"),
    description: t("metaDescription"),
    inLanguage: locale,
    isPartOf: { "@type": "WebSite", name: siteName, url: siteUrl },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />
      <main>
        <section className="hero">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h1>{t("title")}</h1>
          <p className="lead">{t("description")}</p>
          <div className="actions">
            <Button asChild>
              <a href="#features">{t("primaryCta")}</a>
            </Button>
            <Button asChild variant="outline">
              <a href="https://nextjs.org/docs" rel="noreferrer">
                {t("secondaryCta")}
              </a>
            </Button>
            <Button asChild variant="outline">
              <Link href="/about">{t("aboutCta")}</Link>
            </Button>
          </div>
        </section>
        <section className="features" id="features" aria-labelledby="features-title">
          <p className="eyebrow">{t("featuresEyebrow")}</p>
          <h2 id="features-title">{t("featuresTitle")}</h2>
          <div className="feature-grid">
            {features.map((feature, index) => (
              <Card className="feature-card" key={feature}>
                <CardHeader>
                  <span className="feature-number">0{index + 1}</span>
                  <CardTitle>{t(`${feature}Title`)}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{t(`${feature}Body`)}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter text={t("footer")} />
    </>
  );
}
