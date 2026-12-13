import { describe, expect, it } from "vitest";
import { getProviderStatuses, hasConfiguredProvider } from "@/lib/ai/providers";
import { parseServerEnv } from "@/lib/env";

describe("provider registry", () => {
  it("reports only presence of keys, never values", () => {
    const statuses = getProviderStatuses(parseServerEnv({ OPENAI_API_KEY: "sk-secret" }));
    expect(statuses).toEqual([
      { id: "anthropic", label: "Anthropic", configured: false },
      { id: "openai", label: "OpenAI", configured: true },
      { id: "google", label: "Google", configured: false },
    ]);
    expect(JSON.stringify(statuses)).not.toContain("sk-secret");
  });

  it("detects whether any provider is configured", () => {
    expect(hasConfiguredProvider(parseServerEnv({}))).toBe(false);
    expect(hasConfiguredProvider(parseServerEnv({ GOOGLE_GENERATIVE_AI_API_KEY: "k" }))).toBe(true);
  });
});
