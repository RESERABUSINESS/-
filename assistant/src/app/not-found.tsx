import Link from "next/link";
import "./globals.css";

export default function GlobalNotFound() {
  return (
    <html lang="en" dir="ltr">
      <body className="flex min-h-dvh items-center justify-center bg-canvas p-6 text-fg">
        <main className="text-center">
          <h1 className="text-lg font-medium">Page not found</h1>
          <Link href="/" className="mt-4 inline-block text-sm text-fg-muted underline underline-offset-4">
            Back to home
          </Link>
        </main>
      </body>
    </html>
  );
}
