import { describe, expect, it } from "vitest";
import { EnvValidationError, parseServerEnv } from "@/lib/env";

describe("parseServerEnv", () => {
  it("accepts an empty environment (all integrations optional)", () => {
    const env = parseServerEnv({});
    expect(env.DATABASE_URL).toBeUndefined();
    expect(env.NODE_ENV).toBe("development");
  });

  it("accepts a postgres connection string", () => {
    const env = parseServerEnv({ DATABASE_URL: "postgres://u:p@localhost:5432/db" });
    expect(env.DATABASE_URL).toBe("postgres://u:p@localhost:5432/db");
  });

  it("treats blank values as unset", () => {
    const env = parseServerEnv({ DATABASE_URL: "", OPENAI_API_KEY: "   " });
    expect(env.DATABASE_URL).toBeUndefined();
    expect(env.OPENAI_API_KEY).toBeUndefined();
  });

  it("rejects a non-postgres DATABASE_URL without leaking the value", () => {
    const secret = "mysql://admin:hunter2@db/prod";
    try {
      parseServerEnv({ DATABASE_URL: secret });
      expect.unreachable("should have thrown");
    } catch (error) {
      expect(error).toBeInstanceOf(EnvValidationError);
      expect((error as Error).message).toContain("DATABASE_URL");
      expect((error as Error).message).not.toContain("hunter2");
    }
  });
});
