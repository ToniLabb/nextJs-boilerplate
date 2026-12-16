import { Link } from "@/i18n/navigation";
import { siteName } from "@/lib/site";
import { getTranslations } from "next-intl/server";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";

export async function SiteHeader() {
  const t = await getTranslations("Navigation");
  return (
    <header className="site-header">
      <Link className="brand" href="/">
        <span className="brand-mark" aria-hidden="true">
          N
        </span>
        {siteName}
      </Link>
      <nav className="site-nav" aria-label={t("primaryNavigation")}>
        <Link href="/">{t("home")}</Link>
        <Link href="/about">{t("about")}</Link>
      </nav>
      <div className="header-tools">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>
    </header>
  );
}
