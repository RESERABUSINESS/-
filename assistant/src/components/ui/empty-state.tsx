import type { ReactNode } from "react";

export function EmptyState({ title, hint, icon }: { title: string; hint?: string; icon?: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-1 rounded-lg border border-dashed border-line px-4 py-6">
      {icon ? <div className="mb-2 text-fg-subtle">{icon}</div> : null}
      <p className="text-sm text-fg-muted">{title}</p>
      {hint ? <p className="text-xs leading-relaxed text-fg-subtle">{hint}</p> : null}
    </div>
  );
}
