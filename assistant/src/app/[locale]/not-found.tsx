import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { buttonClassName } from "@/components/ui/button";

export default function LocaleNotFound() {
  const t = useTranslations("Errors");
  return (
    <section className="mx-auto flex max-w-md flex-col items-center py-24 text-center">
      <h1 className="text-xl font-medium tracking-tight">{t("notFoundTitle")}</h1>
      <p className="mt-2 text-sm text-fg-muted">{t("notFoundBody")}</p>
      <Link href="/" className={buttonClassName({ variant: "secondary", className: "mt-6" })}>
        {t("backHome")}
      </Link>
    </section>
  );
}
