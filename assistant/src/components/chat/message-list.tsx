import { useTranslations } from "next-intl";
import { cn } from "@/lib/cn";
import type { LocalMessage } from "./types";

export function MessageList({ messages }: { messages: LocalMessage[] }) {
  const t = useTranslations("Chat");

  if (messages.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
        <h2 className="text-2xl font-medium tracking-tight">{t("emptyTitle")}</h2>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-fg-muted">{t("emptyBody")}</p>
      </div>
    );
  }

  return (
    <ol className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-5 py-8 sm:px-8" aria-live="polite">
      {messages.map((message) => (
        <li key={message.id} className={cn("flex flex-col gap-1.5", message.role === "user" && "items-end")}>
          <span className="text-xs text-fg-subtle">{message.role === "user" ? t("you") : null}</span>
          <div
            dir="auto"
            className={cn(
              "max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed",
              message.role === "user" ? "bg-raised text-fg" : "text-fg",
              message.status === "failed" && "opacity-70",
            )}
          >
            {message.content}
          </div>
          {message.status === "failed" && message.errorCode ? (
            <p role="alert" className="max-w-[85%] text-xs leading-relaxed text-danger">
              <span className="font-medium">{t("notDelivered")}</span> · {t(`errors.${message.errorCode}`)}
            </p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
