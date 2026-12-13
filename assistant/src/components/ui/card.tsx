import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Card({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return <section className={cn("rounded-card border border-line bg-surface p-5 sm:p-6", className)} {...props} />;
}

export function CardHeader({ title, action, id }: { title: ReactNode; action?: ReactNode; id?: string }) {
  return (
    <header className="mb-4 flex items-center justify-between gap-4">
      <h2 id={id} className="text-sm font-medium text-fg">
        {title}
      </h2>
      {action}
    </header>
  );
}
