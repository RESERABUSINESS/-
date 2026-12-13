"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function LocaleError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("Errors");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section role="alert" className="mx-auto flex max-w-md flex-col items-center py-24 text-center">
      <h1 className="text-xl font-medium tracking-tight">{t("genericTitle")}</h1>
      <p className="mt-2 text-sm text-fg-muted">{t("genericBody")}</p>
      <Button variant="secondary" className="mt-6" onClick={reset}>
        {t("retry")}
      </Button>
    </section>
  );
}
