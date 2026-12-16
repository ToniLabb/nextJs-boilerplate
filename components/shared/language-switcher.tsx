"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Button } from "@/components/ui/button";

const languages: Array<{ locale: Locale; flag: string; label: string }> = [
  { locale: "en", flag: "🇬🇧", label: "English" },
  { locale: "es", flag: "🇪🇸", label: "Español" },
];

export function LanguageSwitcher() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = languages.find((item) => item.locale === locale) ?? languages[0];

  useEffect(() => {
    function close(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  function select(nextLocale: Locale) {
    router.replace(pathname, { locale: nextLocale });
    setOpen(false);
  }

  return (
    <div className="language-switcher" ref={ref}>
      <Button
        className="border-[var(--line)] bg-[var(--surface)] px-3 text-[var(--ink)] hover:border-[var(--muted)] hover:bg-[var(--surface)]"
        variant="outline"
        type="button"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((value) => !value)}
      >
        <span>{current.flag}</span>
        <span>{current.label}</span>
        <span aria-hidden="true">⌄</span>
      </Button>
      {open && (
        <div className="language-menu" role="listbox">
          {languages.map((language) => (
            <Button
              className="grid h-auto w-full grid-cols-[24px_1fr_16px] justify-items-start rounded-lg border-0 px-2 py-2 text-[var(--ink)] hover:bg-[var(--line)]"
              key={language.locale}
              type="button"
              variant="ghost"
              role="option"
              aria-selected={language.locale === locale}
              onClick={() => select(language.locale)}
            >
              <span>{language.flag}</span>
              <span>{language.label}</span>
              <span>{language.locale === locale ? "✓" : ""}</span>
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
