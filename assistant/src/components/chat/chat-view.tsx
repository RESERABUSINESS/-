"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Composer } from "./composer";
import { MessageList } from "./message-list";
import { sendChatMessage } from "./send-message";
import type { LocalMessage } from "./types";

function createId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function ChatView() {
  const t = useTranslations("Chat");
  const [messages, setMessages] = useState<LocalMessage[]>([]);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(text: string) {
    const id = createId();
    setMessages((prev) => [...prev, { id, role: "user", content: text, status: "pending" }]);
    setBusy(true);
    try {
      const result = await sendChatMessage({ message: text });
      setMessages((prev) =>
        prev.map((m) =>
          m.id === id
            ? result.ok
              ? { ...m, status: "delivered" }
              : { ...m, status: "failed", errorCode: result.code }
            : m,
        ),
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex h-[calc(100dvh-3.5rem)] flex-col lg:h-dvh">
      <header className="flex h-14 shrink-0 items-center gap-3 border-b border-line px-5 sm:px-8">
        <h1 className="text-sm font-medium">{t("title")}</h1>
        <span className="text-sm text-fg-subtle">{t("subtitle")}</span>
      </header>
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
        <MessageList messages={messages} />
      </div>
      <div className="shrink-0">
        <Composer onSubmit={handleSubmit} busy={busy} />
      </div>
    </div>
  );
}
