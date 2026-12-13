import { beforeEach, describe, expect, it, vi } from "vitest";
import { resetServerEnvCache } from "@/lib/env";

describe("POST /api/chat", () => {
  beforeEach(() => {
    resetServerEnvCache();
    vi.stubEnv("ANTHROPIC_API_KEY", "");
    vi.stubEnv("OPENAI_API_KEY", "");
    vi.stubEnv("GOOGLE_GENERATIVE_AI_API_KEY", "");
  });

  async function post(body: string) {
    const { POST } = await import("@/app/api/chat/route");
    return POST(new Request("http://localhost/api/chat", { method: "POST", body }));
  }

  it("returns 400 for malformed JSON", async () => {
    const response = await post("{not json");
    expect(response.status).toBe(400);
    expect(await response.json()).toMatchObject({ error: { code: "invalid_request" } });
  });

  it("returns 503 provider_not_configured for a valid message without providers", async () => {
    const response = await post(JSON.stringify({ message: "Plan my week" }));
    expect(response.status).toBe(503);
    expect(await response.json()).toMatchObject({ error: { code: "provider_not_configured" } });
  });
});
