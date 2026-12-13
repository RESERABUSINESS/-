import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function Brand({ onNavigate }: { onNavigate?: () => void }) {
  const t = useTranslations("Brand");
  return (
    <Link href="/" onClick={onNavigate} className="flex items-center gap-2.5 rounded-md">
      <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-md border border-line-strong bg-raised">
        <span className="h-2.5 w-2.5 rounded-full bg-accent" />
      </span>
      <span className="text-[15px] font-medium tracking-tight">{t("name")}</span>
    </Link>
  );
}
