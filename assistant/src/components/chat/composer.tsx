"use client";

import { useTranslations } from "next-intl";
import { useId, useState, type FormEvent, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import { SendIcon } from "@/components/ui/icons";
import { MAX_MESSAGE_LENGTH } from "@/lib/chat/contracts";

export function Composer({ onSubmit, busy }: { onSubmit: (text: string) => void; busy: boolean }) {
  const t = useTranslations("Chat");
  const [value, setValue] = useState("");
  const inputId = useId();
  const hintId = useId();
  const canSend = value.trim().length > 0 && !busy;

  function submit() {
    if (!canSend) return;
    onSubmit(value.trim());
    setValue("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submit();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      submit();
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto w-full max-w-3xl px-4 pb-4 sm:px-8 sm:pb-6">
      <div className="flex items-end gap-2 rounded-2xl border border-line-strong bg-surface p-2 focus-within:border-fg-subtle">
        <label htmlFor={inputId} className="sr-only">
          {t("inputLabel")}
        </label>
        <textarea
          id={inputId}
          // Inherit page direction while empty so the placeholder aligns correctly.
          dir={value ? "auto" : undefined}
          rows={1}
          value={value}
          maxLength={MAX_MESSAGE_LENGTH}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={t("placeholder")}
          aria-describedby={hintId}
          className="field-sizing-content max-h-48 min-h-10 flex-1 resize-none bg-transparent px-3 py-2 text-[15px] leading-relaxed text-fg outline-none placeholder:text-fg-subtle"
        />
        <Button type="submit" size="icon" disabled={!canSend} aria-label={busy ? t("sending") : t("send")}>
          <SendIcon />
        </Button>
      </div>
      <p id={hintId} className="mt-2 hidden text-center text-xs text-fg-subtle sm:block">
        {t("hint")}
      </p>
    </form>
  );
}
