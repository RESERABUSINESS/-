import type { ReactNode } from "react";

// The real root layout (with <html>/<body>) lives in app/[locale]/layout.tsx.
// This pass-through exists so app/not-found.tsx can render for non-locale paths.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
