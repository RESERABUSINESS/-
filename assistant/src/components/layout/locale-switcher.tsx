"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { GlobeIcon } from "@/components/ui/icons";

export function LocaleSwitcher() {
  const t = useTranslations("LocaleSwitcher");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  function onChange(next: Locale) {
    startTransition(() => {
      router.replace(pathname, { locale: next });
    });
  }

  return (
    <label className="flex h-9 items-center gap-2 rounded-lg px-3 text-sm text-fg-muted focus-within:text-fg hover:text-fg">
      <GlobeIcon />
      <span className="sr-only">{t("label")}</span>
      <select
        value={locale}
        disabled={isPending}
        onChange={(event) => onChange(event.target.value as Locale)}
        className="cursor-pointer appearance-none bg-transparent text-sm outline-none"
      >
        {routing.locales.map((value) => (
          <option key={value} value={value} lang={value} className="bg-surface text-fg">
            {t(value)}
          </option>
        ))}
      </select>
    </label>
  );
}
