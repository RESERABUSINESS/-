"use client";

import { useTranslations } from "next-intl";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { Brand } from "./brand";
import { LocaleSwitcher } from "./locale-switcher";
import { NavLinks } from "./nav-links";

export function MobileNav() {
  const t = useTranslations("Navigation");
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  return (
    <div className="lg:hidden">
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-canvas/90 px-4 backdrop-blur">
        <Brand />
        <Button
          ref={triggerRef}
          variant="ghost"
          size="icon"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={t("openMenu")}
          onClick={() => setOpen(true)}
        >
          <MenuIcon />
        </Button>
      </header>

      {open ? (
        <div className="fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/60" aria-hidden="true" onClick={close} />
          <div
            id={panelId}
            role="dialog"
            aria-modal="true"
            aria-label={t("label")}
            className="absolute inset-y-0 start-0 flex w-72 max-w-[85vw] flex-col border-e border-line bg-surface p-4"
          >
            <div className="mb-6 flex items-center justify-between">
              <Brand onNavigate={close} />
              <Button ref={closeButtonRef} variant="ghost" size="icon" aria-label={t("closeMenu")} onClick={close}>
                <CloseIcon />
              </Button>
            </div>
            <nav aria-label={t("label")}>
              <NavLinks onNavigate={close} />
            </nav>
            <div className="mt-auto border-t border-line pt-3">
              <LocaleSwitcher />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
