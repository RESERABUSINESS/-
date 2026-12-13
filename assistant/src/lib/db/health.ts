import "server-only";
import { getServerEnv } from "@/lib/env";
import { getSql } from "./client";

export type DatabaseStatus =
  | { state: "not_configured" }
  | { state: "connected"; latencyMs: number }
  | { state: "error"; reason: string };

const DEFAULT_TIMEOUT_MS = 3000;

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`timed out after ${ms}ms`)), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error: unknown) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}

/**
 * Performs a real round-trip (`select 1`) against the configured database.
 * The returned reason is a short, non-sensitive description (no credentials).
 */
export async function checkDatabase(timeoutMs = DEFAULT_TIMEOUT_MS): Promise<DatabaseStatus> {
  if (!getServerEnv().DATABASE_URL) return { state: "not_configured" };

  const started = performance.now();
  try {
    await withTimeout(getSql()`select 1`, timeoutMs);
    return { state: "connected", latencyMs: Math.round(performance.now() - started) };
  } catch (error) {
    const code =
      typeof error === "object" && error !== null && "code" in error ? String(error.code) : undefined;
    const message = error instanceof Error ? error.message : "unknown error";
    return { state: "error", reason: code ?? sanitize(message) };
  }
}

function sanitize(message: string): string {
  // Strip anything that looks like a connection string before surfacing it.
  return message.replace(/postgres(ql)?:\/\/\S+/gi, "[redacted]").slice(0, 200);
}
