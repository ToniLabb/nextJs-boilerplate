import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "es"],
  defaultLocale: "en",
  localePrefix: "as-needed",
  localeDetection: false,
  pathnames: {
    "/": "/",
    "/about": { en: "/about", es: "/sobre-el-proyecto" },
  },
});

export type Locale = (typeof routing.locales)[number];
