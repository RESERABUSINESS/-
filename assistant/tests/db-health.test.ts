import { beforeEach, describe, expect, it, vi } from "vitest";
import { resetServerEnvCache } from "@/lib/env";

describe("checkDatabase", () => {
  beforeEach(() => resetServerEnvCache());

  it("reports not_configured when DATABASE_URL is unset", async () => {
    vi.stubEnv("DATABASE_URL", "");
    const { checkDatabase } = await import("@/lib/db/health");
    expect(await checkDatabase()).toEqual({ state: "not_configured" });
  });
});

// Real round-trip; runs only when a test database is provided explicitly.
const integrationUrl = process.env.TEST_DATABASE_URL;

describe.runIf(Boolean(integrationUrl))("checkDatabase (integration)", () => {
  beforeEach(() => resetServerEnvCache());

  it("connects to a live PostgreSQL instance", async () => {
    vi.stubEnv("DATABASE_URL", integrationUrl!);
    const { checkDatabase } = await import("@/lib/db/health");
    const status = await checkDatabase();
    expect(status.state).toBe("connected");
    const { getSql } = await import("@/lib/db/client");
    await getSql().end();
  });
});
