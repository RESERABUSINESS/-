import { getTranslations } from "next-intl/server";
import { Card, CardHeader } from "@/components/ui/card";
import type { ProviderStatus } from "@/lib/ai/providers";
import type { DatabaseStatus } from "@/lib/db/health";
import { cn } from "@/lib/cn";

type Tone = "ok" | "idle" | "bad";

function StatusDot({ tone }: { tone: Tone }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block h-2 w-2 shrink-0 rounded-full",
        tone === "ok" && "bg-success",
        tone === "idle" && "bg-fg-subtle",
        tone === "bad" && "bg-danger",
      )}
    />
  );
}

export async function SystemStatus({
  database,
  providers,
}: {
  database: DatabaseStatus;
  providers: ProviderStatus[];
}) {
  const t = await getTranslations("Dashboard.status");
  const configuredCount = providers.filter((p) => p.configured).length;

  const dbTone: Tone = database.state === "connected" ? "ok" : database.state === "error" ? "bad" : "idle";
  const dbLabel =
    database.state === "connected"
      ? t("connected", { latency: database.latencyMs })
      : database.state === "error"
        ? t("error", { reason: database.reason })
        : t("notConfigured");

  return (
    <Card aria-labelledby="status-title">
      <CardHeader id="status-title" title={t("title")} />
      <dl className="divide-y divide-line text-sm">
        <div className="flex items-center justify-between gap-4 py-3 first:pt-0">
          <dt className="text-fg-muted">{t("database")}</dt>
          <dd className="flex items-center gap-2 text-end">
            <StatusDot tone={dbTone} />
            <span dir="auto">{dbLabel}</span>
          </dd>
        </div>
        <div className="py-3 last:pb-0">
          <div className="flex items-center justify-between gap-4">
            <dt className="text-fg-muted">{t("providers")}</dt>
            <dd className="flex items-center gap-2">
              <StatusDot tone={configuredCount > 0 ? "ok" : "idle"} />
              {t("configuredCount", { count: configuredCount })}
            </dd>
          </div>
          <ul className="mt-3 flex flex-wrap gap-2">
            {providers.map((provider) => (
              <li
                key={provider.id}
                className="flex items-center gap-1.5 rounded-md border border-line px-2 py-1 text-xs text-fg-muted"
              >
                <StatusDot tone={provider.configured ? "ok" : "idle"} />
                <span dir="ltr">{provider.label}</span>
                <span className="sr-only">: {provider.configured ? t("configured") : t("missing")}</span>
              </li>
            ))}
          </ul>
        </div>
      </dl>
    </Card>
  );
}
