import { defineRouting } from "next-intl/routing";

export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  defaultLocale: "en",
  localePrefix: "always",
});

const rtlLocales: ReadonlySet<Locale> = new Set<Locale>(["ar"]);

export type Direction = "ltr" | "rtl";

export function getDirection(locale: Locale): Direction {
  return rtlLocales.has(locale) ? "rtl" : "ltr";
}
