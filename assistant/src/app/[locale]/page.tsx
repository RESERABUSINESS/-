import { getTranslations, setRequestLocale } from "next-intl/server";
import { SystemStatus } from "@/components/dashboard/system-status";
import { buttonClassName } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ArrowIcon } from "@/components/ui/icons";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getProviderStatuses } from "@/lib/ai/providers";
import { checkDatabase } from "@/lib/db/health";
import { getServerEnv } from "@/lib/env";

// Status reflects live infrastructure, so render per request.
export const dynamic = "force-dynamic";

export default async function DashboardPage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations("Dashboard");

  const providers = getProviderStatuses(getServerEnv());
  const database = await checkDatabase();

  const sections = [
    { key: "recent", title: t("recent.title"), empty: t("recent.empty"), hint: t("recent.hint") },
    { key: "memory", title: t("memory.title"), empty: t("memory.empty"), hint: t("memory.hint") },
    { key: "tasks", title: t("tasks.title"), empty: t("tasks.empty"), hint: t("tasks.hint") },
  ] as const;

  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 lg:py-16">
      <header className="flex flex-col gap-6 border-b border-line pb-10 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-fg-subtle rtl:tracking-normal">
            {t("eyebrow")}
          </p>
          <h1 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">{t("title")}</h1>
          <p className="mt-3 text-[15px] leading-relaxed text-fg-muted">{t("subtitle")}</p>
        </div>
        <Link href="/chat" className={buttonClassName({ className: "self-start sm:self-auto" })}>
          {t("startChat")}
          <ArrowIcon />
        </Link>
      </header>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        <div className="grid gap-5 lg:col-span-2">
          {sections.map((section) => (
            <Card key={section.key} aria-labelledby={`${section.key}-title`}>
              <CardHeader id={`${section.key}-title`} title={section.title} />
              <EmptyState title={section.empty} hint={section.hint} />
            </Card>
          ))}
        </div>
        <div className="lg:col-span-1">
          <SystemStatus database={database} providers={providers} />
        </div>
      </div>
    </div>
  );
}
