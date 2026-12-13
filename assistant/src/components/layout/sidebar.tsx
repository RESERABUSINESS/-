import { useTranslations } from "next-intl";
import { Brand } from "./brand";
import { LocaleSwitcher } from "./locale-switcher";
import { NavLinks } from "./nav-links";

export function Sidebar() {
  const t = useTranslations("Navigation");
  return (
    <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-e border-line bg-surface/40 px-3 py-5 lg:flex">
      <div className="px-3 pb-8">
        <Brand />
      </div>
      <nav aria-label={t("label")}>
        <NavLinks />
      </nav>
      <div className="mt-auto border-t border-line pt-3">
        <LocaleSwitcher />
      </div>
    </aside>
  );
}
